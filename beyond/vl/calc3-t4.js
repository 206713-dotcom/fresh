// Calculus 3, topic 4: Multiple integrals. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the surface lime, the piece being added gold, the first direction blue, the second rose, angles violet.
(function () {
  const PI = Math.PI, GOLD = 'rgba(232,189,98,.30)', LIME = 'rgba(228,238,178,.16)', BLUE = 'rgba(140,200,255,.26)', ROSE = 'rgba(246,165,138,.30)';
  const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1e3) / 1e3;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 19 }, o);
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const poly = (L, open) => 'M' + L.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L') + (open ? '' : 'Z');
  const ell = (a, b) => `M${r1(-a)} 0A${r1(a)} ${r1(b)} 0 1 0 ${r1(a)} 0A${r1(a)} ${r1(b)} 0 1 0 ${r1(-a)} 0Z`;
  const at0 = (paths, o) => Object.assign({ t: 'art', x: '0', y: '0', paths }, o);
  // space seen from one side: x comes towards us and to the left, y goes right, z goes up. S pixels a unit on the floor, Z a unit of height
  const space = (ox, oy, S, Z, yaw = -2.17, pit = .45) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    return { c, s, cp, sp, S, Z, ox, oy, yaw,
      P: (x, y, z) => [ox + S * (x * c - y * s), oy - S * sp * (x * s + y * c) - Z * cp * (z || 0)],
      // the same with expressions in t
      E: (x, y, z) => [`${r1(ox)}+${r3(S * c)}*(${x})-${r3(S * s)}*(${y})`.replace('--', '+'), `${r1(oy)}-${r3(S * sp * s)}*(${x})-${r3(S * sp * c)}*(${y})-${r3(Z * cp)}*(${z || 0})`.replace(/--/g, '+')],
      dep: (x, y) => x * s + y * c };
  };
  const seg = (a, b, o) => Object.assign({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, o);
  const plot = (x, y, w, h, xr, yr) => ({ X: v => r1(x + (v - xr[0]) / (xr[1] - xr[0]) * w), Y: v => r1(y + h - (v - yr[0]) / (yr[1] - yr[0]) * h), sx: w / (xr[1] - xr[0]), sy: h / (yr[1] - yr[0]), g: (fns, o) => Object.assign({ t: 'graph', x, y, w, h, xr, yr, fns }, o) });

  // 1. the bell curve, then the same curve spun into a hill that keeps turning
  const A = plot(150, 130, 660, 300, [-3, 3], [0, 1.1]);
  const H = space(480, 395, 132, 275), bell = r => Math.exp(-r * r), rings = [.35, .7, 1.05, 1.4, 1.75, 2.1, 2.45];
  const hill = (M, o, n = 12, w = .35) => list(n, i => list(14, j => { const q = k => { const r = 2.45 * k / 14; return [`${M.ox}+${r1(M.S * r)}*cos(${r3(i * 2 * PI / n)}+${w}*t)`, `${r1(M.oy - M.Z * M.cp * bell(r))}-${r1(M.S * M.sp * r)}*sin(${r3(i * 2 * PI / n)}+${w}*t)`]; }; return seg(q(j), q(j + 1), Object.assign({ col: 'lime', w: 1.7, dur: .5 }, o)); })).flat();
  const hoops = (M, o) => rings.map(r => ({ t: 'art', x: M.ox, y: r1(M.oy - M.Z * M.cp * bell(r)), paths: [{ d: ell(M.S * r, M.S * r * M.sp), col: 'rgba(228,238,178,.5)', w: 1.4 }], ...o }));
  // 2. columns under z = 4 − x² − y² over the unit square
  const B = space(330, 418, 265, 62), top = (x, y) => 4 - x * x - y * y, pB = (x, y, z) => B.P(x - .5, y - .5, z);
  const cols = (n, o) => { const L = []; list(n, i => list(n, j => L.push([i, j]))); L.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
    return at0(L.map(([i, j]) => { const x0 = i / n, x1 = (i + 1) / n, y0 = j / n, y1 = (j + 1) / n, z = top((x0 + x1) / 2, (y0 + y1) / 2);
      return [{ d: poly([pB(x1, y0, 0), pB(x1, y1, 0), pB(x1, y1, z), pB(x1, y0, z)]), fill: '#8a7440', col: '#2b2a1a', w: 1.2 }, { d: poly([pB(x0, y1, 0), pB(x1, y1, 0), pB(x1, y1, z), pB(x0, y1, z)]), fill: '#64592f', col: '#2b2a1a', w: 1.2 }, { d: poly([pB(x0, y0, z), pB(x1, y0, z), pB(x1, y1, z), pB(x0, y1, z)]), fill: '#d9b45e', col: '#2b2a1a', w: 1.2 }]; }).flat(), o); };
  const roof = o => at0([0, .25, .5, .75, 1].map(a => [{ d: poly(list(13, i => pB(a, i / 12, top(a, i / 12))), 1), col: 'lime', w: 2 }, { d: poly(list(13, i => pB(i / 12, a, top(i / 12, a))), 1), col: 'lime', w: 2 }]).flat(), o);
  const base = o => at0([{ d: poly([pB(0, 0, 0), pB(1, 0, 0), pB(1, 1, 0), pB(0, 1, 0)]), col: 'dim', fill: 'rgba(159,179,164,.12)', w: 2 }].concat([[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => ({ d: poly([pB(x, y, 0), pB(x, y, top(x, y))], 1), col: 'dim', w: 1.5 }))), o);
  // 3. one slice of it, moving
  const X3 = '(0.5+0.48*sin(0.7*t))', curtain = list(17, i => { const y = i / 16, a = B.E(`${X3}-0.5`, y - .5, 0), b = B.E(`${X3}-0.5`, y - .5, `${r3(4 - y * y)}-${X3}^2`); return seg(a, b, { col: 'rgba(232,189,98,.55)', w: 9, at: 1, dur: .6 }); })
    .concat(list(12, i => { const q = k => { const y = k / 12; return B.E(`${X3}-0.5`, y - .5, `${r3(4 - y * y)}-${X3}^2`); }; return seg(q(i), q(i + 1), { col: 'gold2', w: 3, at: 1, dur: .6 }); }));
  const C = plot(640, 214, 240, 212, [0, 1], [0, 4.2]);
  // 4. the sliver between x² and x, cut up and then across
  const D = plot(110, 130, 370, 370, [0, 1.05], [0, 1.05]), s4 = '(0.5+0.44*sin(0.9*t))';
  const sliver = poly(list(21, i => [D.X(i / 20), D.Y(i * i / 400)]).concat([[D.X(1), D.Y(1)]])) ;
  // 5. cells of a web: the same steps in r and theta, near and far
  const W = { x: 130, y: 490, u: 112 }, arc = (r, a, b, n = 14) => list(n + 1, i => { const q = a + (b - a) * i / n; return [W.x + W.u * r * Math.cos(q), W.y - W.u * r * Math.sin(q)]; });
  const cellW = (r, d, a, da) => poly(arc(r - d / 2, a, a + da).concat(arc(r + d / 2, a, a + da).reverse()));
  const R5 = '(1.95+1.0*sin(0.8*t))', pW = (r, a) => [`${W.x}+${r1(W.u * Math.cos(a))}*(${r})`, `${W.y}-${r1(W.u * Math.sin(a))}*(${r})`];
  const slide = [-.25, .25].map(d => list(8, i => seg(pW(`${R5}+${d}`, .95 + .3 * i / 8), pW(`${R5}+${d}`, .95 + .3 * (i + 1) / 8), { col: 'violet', w: 3.4, at: 5, dur: .5 }))).flat().concat([.95, 1.25].map(a => seg(pW(`${R5}-0.25`, a), pW(`${R5}+0.25`, a), { col: 'violet', w: 3.4, at: 5, dur: .5 })));
  // 6. the hill cut into tubes
  const H6 = space(260, 430, 92, 270), r6 = '(1.15-0.95*cos(0.6*t))', G6 = plot(590, 170, 310, 260, [0, 2.7], [0, 3]);
  const tube = [{ t: 'art', x: 260, y: 430, s: `${r6}`, at: 1, dur: .5, paths: [{ d: ell(92, 92 * H6.sp), col: 'gold', w: 2 }] }, { t: 'art', x: 260, y: `430-${r1(270 * H6.cp)}*exp(-${r6}^2)`, s: `${r6}`, at: 1, dur: .5, paths: [{ d: ell(92, 92 * H6.sp), col: 'gold2', w: 3.4 }] }]
    .concat(list(28, i => { const a = i * PI / 14, x = `260+${r1(92 * Math.cos(a))}*${r6}`, y = `430-${r1(92 * H6.sp * Math.sin(a))}*${r6}`; return seg([x, y], [x, `${y}-${r1(270 * H6.cp)}*exp(-${r6}^2)`], { col: 'rgba(232,189,98,.5)', w: 4, at: 1, dur: .5 }); }));
  // 7. a half disc and its strips
  const d7 = { x: 320, y: 440, R: 250 }, y7 = '(0.47-0.42*cos(0.7*t))';
  // 8. a tile held over a fixed shadow
  const K = space(330, 430, 165, 165), g8 = '(0.55-0.5*cos(0.6*t))', tz = x => `${r3(.5 - x)}*sin(${g8})/cos(${g8})`, pK = (x, y) => K.E(x, y, tz(x));
  const tile = list(9, i => { const y = -.5 + i / 8; return seg(pK(.5, y), pK(-.5, y), { col: i % 8 ? 'rgba(232,189,98,.6)' : 'gold', w: i % 8 ? 2 : 3.4, at: 2, dur: .5 }); }).concat(list(9, i => { const x = -.5 + i / 8; return seg(pK(x, -.5), pK(x, .5), { col: i % 8 ? 'rgba(232,189,98,.6)' : 'gold', w: i % 8 ? 2 : 3.4, at: 2, dur: .5 }); }));
  const G8 = plot(600, 170, 280, 260, [0, 65], [0, 2.5]), mid8 = K.E(0, 0, tz(0)), nrm8 = K.E(`0.75*sin(${g8})`, 0, `${tz(0)}+0.75*cos(${g8})`), up8 = K.E(0, 0, `${tz(0)}+0.75`);
  // 9. a bowl, and one upright stick in it
  const U = space(300, 443, 92, 69), bowl = (o) => at0([.5, 1, 1.5, 2].map(r => { const c = U.P(0, 0, r * r); return { d: poly(list(41, i => { const q = U.P(r * Math.cos(i * PI / 20), r * Math.sin(i * PI / 20), r * r); return q; })), col: r === 2 ? 'lime' : 'rgba(228,238,178,.45)', w: r === 2 ? 3 : 1.5, fill: r === 2 ? LIME : null }; }).concat(list(10, k => ({ d: poly(list(13, i => { const r = i / 6, a = k * PI / 5 + .2; return U.P(r * Math.cos(a), r * Math.sin(a), r * r); }), 1), col: 'rgba(228,238,178,.45)', w: 1.5 }))), o);
  const r9 = '(1.05+0.9*sin(0.8*t))', a9 = 1.9, st = z => U.E(`${r3(Math.cos(a9))}*${r9}`, `${r3(Math.sin(a9))}*${r9}`, z);
  // 10. a globe with two runners, and the box at one of them
  const Q = space(290, 320, 185, 185), sph = (r, f, a) => Q.P(r * Math.sin(f) * Math.cos(a), r * Math.sin(f) * Math.sin(a), r * Math.cos(f));
  const lat = f => poly(list(49, i => sph(1, f, i * PI / 24))), runner = (f, col, at) => ({ t: 'mover', x: `290+${r1(185 * Math.sin(f))}*cos(-2.6+0.9*t)`, y: `${r1(320 - 185 * Q.cp * Math.cos(f))}-${r1(185 * Q.sp * Math.sin(f))}*sin(-2.6+0.9*t)`, r: 8, col, trail: 1.1, at });
  const ed = (f, col) => ({ d: poly(list(7, i => sph(...f(i / 6))), 1), col, w: 2.6 }), [wa, wb, wc, wd, we, wf] = [.6, 1, .8, 1.2, 1, 1.5], mixr = (a, b, k) => a + (b - a) * k;
  const wedge = [{ d: poly([...list(7, i => sph(wb, mixr(wc, wd, i / 6), we)), ...list(7, i => sph(wb, wd, mixr(we, wf, i / 6))), ...list(7, i => sph(wb, mixr(wd, wc, i / 6), wf)), ...list(7, i => sph(wb, wc, mixr(wf, we, i / 6)))]), fill: 'rgba(232,189,98,.42)' }, { d: poly([...list(7, i => sph(wb, mixr(wc, wd, i / 6), we)), ...list(7, i => sph(wa, mixr(wd, wc, i / 6), we))]), fill: 'rgba(232,189,98,.24)' }]
    .map(f => ({ ...f, col: 'rgba(0,0,0,0)' })).concat([wa, wb].map(r => [we, wf].map(a => ed(k => [r, mixr(wc, wd, k), a], 'violet')).concat([wc, wd].map(f => ed(k => [r, f, mixr(we, wf, k)], 'rose')))).flat(), [wc, wd].map(f => [we, wf].map(a => ed(k => [mixr(wa, wb, k), f, a], 'gold2'))).flat());
  // 12. u = xy, v = y/x: the rectangle and the region it becomes
  const L12 = plot(90, 150, 260, 320, [0, 3.4], [0, 4.4]), R12 = plot(560, 130, 330, 350, [0, 2], [0, 3.7]), xy = (u, v) => [Math.sqrt(u / v), Math.sqrt(u * v)], v12 = '(2.3-1.2*cos(0.7*t))';
  const gu = [1, 1.5, 2, 2.5, 3], gv = [1, 1.5, 2, 2.5, 3, 3.5, 4], bend = (M, o) => at0(gu.map(u => ({ d: poly(list(25, i => { const p = xy(u, 1 + i / 8); return [M.X(p[0]), M.Y(p[1])]; }), 1), col: u === 1 || u === 3 ? 'blue' : 'rgba(140,200,255,.5)', w: u === 1 || u === 3 ? 3 : 1.5 })).concat(gv.map(v => ({ d: poly([xy(1, v), xy(3, v)].map(p => [M.X(p[0]), M.Y(p[1])]), 1), col: v === 1 || v === 4 ? 'rose' : 'rgba(246,165,138,.5)', w: v === 1 || v === 4 ? 3 : 1.5 }))), o);
  const e12 = (u, v) => [`${R12.X(0)}+${r1(R12.sx)}*sqrt(${u}/(${v}))`, `${R12.Y(0)}-${r1(R12.sy)}*sqrt(${u}*(${v}))`], f12 = (u, v) => [`${L12.X(u)}`, `${L12.Y(0)}-${r1(L12.sy)}*(${v})`];
  const cell12 = [e12, f12].map(f => [0, .1, .2, .3, .4, .5].map(d => seg(f(2, `${v12}+${d}`), f(2.5, `${v12}+${d}`), { col: 'gold', w: d === 0 || d === .5 ? 3.4 : 2, at: 3, dur: .5 })).concat([2, 2.1, 2.2, 2.3, 2.4, 2.5].map(u => seg(f(u, v12), f(u, `${v12}+0.5`), { col: 'gold', w: u === 2 || u === 2.5 ? 3.4 : 2, at: 3, dur: .5 })))).flat();
  // figures beside the examples
  const V1 = plot(620, 140, 220, 300, [0, 1.25], [0, 2.3]), S2 = plot(595, 140, 320, 300, [-1.55, 1.55], [0, 300 / 320 * 3.1]), V3 = plot(620, 130, 280, 312, [0, 2], [0, 3.7]);
  const cream = poly([[S2.X(0), S2.Y(0)]].concat(list(21, i => { const a = PI / 4 + i * PI / 40; return [S2.X(2 * Math.cos(a)), S2.Y(2 * Math.sin(a))]; })));

  BVL.add('calc3-t4', {
    title: 'Multiple integrals',
    intro: 'Why the area under the bell curve is the square root of pi, when there is no circle in sight: columns, slices, strips, rings and wedges, and the one factor that lets you integrate in any coordinates you like.',
    chapters: [
      { t: 'A pi with no circle', sub: 'The bell curve', s: [
        { k: 'draw', h: 'Where does the $\\pi$ come from?',
          n: "This is e to the minus x squared, the bell curve. Nobody can write its antiderivative with ordinary functions. Yet the area under it is known exactly. It's the square root of pi. So where's the circle? You won't find one in this picture. Spin the curve about its middle, and it becomes a hill. The hill is full of circles, and its volume is pi. That's the whole trick.",
          items: [A.g([{ f: 'exp(-x^2)', col: 'gold', fill: GOLD }], { at: 0, until: 6, xt: [-2, -1, 1, 2] }), T(640, 190, '$y = e^{-x^2}$', { col: 'gold', px: 22, at: 0, until: 6 }), T(840, A.Y(0) - 16, '$x$', { col: 'dim', at: 0, until: 6 }), T(480, 490, 'area $= \\sqrt\\pi = 1.772\\ldots$', { al: 'c', px: 23, at: 3, until: 6 }),
            ...hoops(H, { at: 6 }), ...hill(H, { at: 6 }), T(700, 180, '$z = e^{-(x^2+y^2)}$', { col: 'lime', px: 22, at: 6.3 }), T(130, 180, 'volume $= \\pi$', { col: 'gold2', px: 23, at: 7 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Turn a volume into two ordinary integrals, in either order', 'Read limits off a picture, and swap them safely', 'Use rings, wedges and your own coordinates, with the right stretch factor', 'Prove that the bell curve has area $\\sqrt\\pi$'],
          n: "By the end you'll prove that yourself. You'll also weigh a plate, fill an ice cream cone, and make up coordinates of your own." },
      ] },

      { t: 'Add up columns', sub: 'The double integral', s: [
        { k: 'draw', h: 'Volume, one column at a time',
          n: "Take a square floor, one by one, with a curved roof over it. How much space is under there? Chop the floor into four, and stand a column on each. Height times floor area, added up, gives three point three eight. Sixteen columns give three point three four. The limit, as the pieces shrink, is the double integral. If the height were a density, the same sum would give a mass.",
          items: [base({ at: 0 }), cols(2, { at: 2, until: 4 }), cols(4, { at: 4 }), roof({ at: 0 }), T(620, 180, 'roof: $z = 4-x^2-y^2$', { col: 'lime', at: 0 }), T(620, 222, 'floor: $0\\le x,y\\le1$', { col: 'dim', at: 0.5 }), T(620, 290, '4 columns: $3.38$', { col: 'gold', at: 3 }), T(620, 326, '16 columns: $3.34$', { col: 'gold', at: 4 }), T(620, 398, '$\\displaystyle\\iint_R(4-x^2-y^2)\\,dA$', { px: 24, at: 5 })] },
        { k: 'draw', h: 'Cut it like a loaf',
          n: "Adding columns by hand is hopeless, so slice. Hold x still and cut straight down. That slice has an area, which is an ordinary integral in y, with x frozen. It comes to eleven thirds minus x squared. Now let x run, and add up the slices. That's a second ordinary integral, and it gives ten thirds. Slice the other way and you get ten thirds again. That's Fubini's theorem.",
          items: [base({ at: 0 }), ...curtain, roof({ at: 0 }), T(600, 114, '$A(x) = \\int_0^1(4-x^2-y^2)\\,dy$', { at: 3 }), T(655, 154, '$= \\frac{11}3-x^2$', { at: 4 }), C.g([{ f: '11/3-x^2', col: 'gold', fill: GOLD }], { at: 1, xt: [1], yt: [2, 4], trace: { f: 0, x: '0.5+0.48*sin(0.7*t)' } }), T(C.X(1) + 20, C.Y(0) - 12, '$x$', { col: 'dim', at: 1 }), T(C.X(0) + 14, 198, 'slice area', { col: 'dim', px: 17, at: 1 }), T(600, 490, 'volume $= \\int_0^1A(x)\\,dx = \\frac{10}3$', { col: 'gold2', at: 5 })] },
        { k: 'q', q: '$R$ is $0\\le x\\le1,\\ 0\\le y\\le2$. What is $\\displaystyle\\iint_Ry\\,e^{xy}\\,dA$?', qn: 'The rectangle has x from zero to one, and y from zero to two. Integrate y times e to the x y over it. Choose your order first.',
          o: ['$e^2-1$', '$e^2-3$', '$\\frac12(e^2-3)$', 'impossible: no antiderivative'], c: 1, a: '$e^2-3\\approx4.39$',
          w: ['$x$ first: $\\int_0^1y\\,e^{xy}\\,dx = e^y-1$, since $y$ is the derivative of $xy$', 'Then $\\int_0^2(e^y-1)\\,dy = e^2-3$', 'A forgets the lower limit $x = 0$; C gives $x$ the limits of $y$; D met parts in $y$ and gave up'],
          an: "E squared minus three. Do x first, because y is just what the chain rule wants. That gives e to the y, minus one. The first option drops the minus one, and the third swaps the limits. Same answer either way, but one order is two lines and the other is a page." },
      ] },

      { t: 'Floors with curved edges', sub: 'Strips, and swapping them', s: [
        { k: 'draw', h: 'Read the limits off a strip',
          n: "Most floors aren't rectangles. Here's the sliver between y equals x squared and y equals x. Draw one upright strip. It enters at the lower curve and leaves at the upper one. Those are the inner limits. Then the strip slides from nought to one, and those are the outer limits. Now lay the strip flat. It enters at x equals y and leaves at root y. Same floor, new limits.",
          items: [D.g([{ f: 'x^2', col: 'blue', b: 1.03 }, { f: 'x', col: 'rose', b: 1.03 }], { at: 0, seq: false }), at0([{ d: sliver, fill: LIME }], { at: 1 }), T(D.X(.74), D.Y(.34), '$y = x^2$', { col: 'blue', at: 1 }), T(D.X(.36), D.Y(.56), '$y = x$', { col: 'rose', al: 'c', at: 1 }), T(D.X(1), D.Y(0) + 20, '$1$', { col: 'dim', al: 'c', at: 0 }), T(D.X(1.05) + 20, D.Y(0), '$x$', { col: 'dim', at: 0 }), T(D.X(0) - 14, D.Y(1), '$1$', { col: 'dim', al: 'r', at: 0 }), T(D.X(0) - 14, D.Y(1.05) - 12, '$y$', { col: 'dim', al: 'r', at: 0 }),
            seg([`${D.X(0)}+${r1(D.sx)}*${s4}`, `${D.Y(0)}-${r1(D.sy)}*${s4}^2`], [`${D.X(0)}+${r1(D.sx)}*${s4}`, `${D.Y(0)}-${r1(D.sy)}*${s4}`], { col: 'gold', w: 9, at: 2, until: 6, dur: .5 }),
            seg([`${D.X(0)}+${r1(D.sx)}*${s4}`, `${D.Y(0)}-${r1(D.sy)}*${s4}`], [`${D.X(0)}+${r1(D.sx)}*sqrt(${s4})`, `${D.Y(0)}-${r1(D.sy)}*${s4}`], { col: 'gold', w: 9, at: 6, dur: .5 }),
            T(560, 200, '$\\displaystyle\\int_0^1\\!\\int_{x^2}^{x}f\\;dy\\,dx$', { px: 24, at: 4 }), T(560, 262, 'upright: lower to upper curve', { col: 'dim', px: 18, at: 4.2 }), T(560, 360, '$\\displaystyle\\int_0^1\\!\\int_{y}^{\\sqrt y}f\\;dx\\,dy$', { px: 24, at: 7 }), T(560, 422, 'flat: left to right curve', { col: 'dim', px: 18, at: 7.2 })] },
        { k: 'calc', h: 'Impossible as written', q: 'Evaluate $\\displaystyle\\int_0^2\\!\\int_{y/2}^{1}e^{x^2}\\,dx\\,dy$.', qn: 'Integrate e to the x squared. The inner integral has x from y over two up to one. The outer one has y from nought to two.',
          fig: [V1.g([{ f: '2*x', col: 'rose', b: 1.1 }]), at0([{ d: poly([[V1.X(0), V1.Y(0)], [V1.X(1), V1.Y(0)], [V1.X(1), V1.Y(2)]]), fill: LIME, col: 'lime', w: 2 }]), T(V1.X(.42), V1.Y(1.25), '$y = 2x$', { col: 'rose', al: 'r' }), T(V1.X(1), V1.Y(0) + 20, '$1$', { col: 'dim', al: 'c' }), T(V1.X(0) - 12, V1.Y(2), '$2$', { col: 'dim', al: 'r' }), T(V1.X(1.25) + 20, V1.Y(0), '$x$', { col: 'dim' }), T(V1.X(0) + 12, 122, '$y$', { col: 'dim' }),
            seg([`${V1.X(.5)}+${r1(V1.sx * .44)}*sin(0.9*t)`, V1.Y(0)], [`${V1.X(.5)}+${r1(V1.sx * .44)}*sin(0.9*t)`, `${V1.Y(1)}-${r1(V1.sy * .88)}*sin(0.9*t)`], { col: 'gold', w: 9, step: 1 })],
          steps: [
            { s: '$\\int e^{x^2}dx$ has no formula, so change the order', why: 'the inner integral is the stuck one', n: "The inner integral has no formula, so this order is stuck. Redraw the floor." },
            { s: 'Triangle: $0\\le x\\le1,\\ 0\\le y\\le2x$', why: '$x = y/2$ is the line $y = 2x$', n: "It's a triangle under the line y equals two x. Upright strips run from nought up to two x." },
            { s: '$\\displaystyle\\int_0^1\\!\\int_0^{2x}e^{x^2}\\,dy\\,dx = \\int_0^12x\\,e^{x^2}\\,dx$', why: '$e^{x^2}$ is a constant while $y$ moves', n: "Now y goes first, and e to the x squared is only a constant. So you pick up a factor of two x." },
            { s: '$= \\bigl[e^{x^2}\\bigr]_0^1 = e-1\\approx1.72$', why: '$2x$ is the derivative of $x^2$', n: "And two x is exactly what was missing. The answer is e minus one." } ] },
        { k: 'tip', warn: true, h: 'Limits are not luggage', wrong: '$\\displaystyle\\int_0^1\\!\\int_0^{x}f\\,dy\\,dx = \\int_0^{x}\\!\\int_0^1f\\,dx\\,dy$', p: 'Redraw the floor: $\\displaystyle\\int_0^1\\!\\int_y^1f\\,dx\\,dy$. The outer limits are always numbers.',
          n: "The common mistake is to swap the two signs and carry the limits along. That can't be right. An x is left in the answer. Redraw the floor every time. The outer limits are always plain numbers.", strikeAt: 1 },
        { k: 'q', q: 'Which integral equals $\\displaystyle\\int_0^1\\!\\int_0^{x^2}f\\,dy\\,dx$?', qn: 'The floor lies under y equals x squared, from nought to one. Turn the strips flat. Which integral is it?',
          o: ['$\\int_0^1\\!\\int_0^{\\sqrt y}f\\,dx\\,dy$', '$\\int_0^{x^2}\\!\\int_0^1f\\,dx\\,dy$', '$\\int_0^1\\!\\int_{\\sqrt y}^1f\\,dx\\,dy$', '$\\int_0^1\\!\\int_0^{y^2}f\\,dx\\,dy$'], c: 2, a: '$\\displaystyle\\int_0^1\\!\\int_{\\sqrt y}^{1}f\\,dx\\,dy$',
          w: ['A flat strip enters at the curve, $x = \\sqrt y$, and leaves at the wall $x = 1$', 'A is the floor above the curve, on the other side', 'B has a variable outside; D forgets to solve $y = x^2$ for $x$'],
          an: "The third. A flat strip enters at the curve, where x is root y, and leaves at the wall, x equals one. The first option is the tempting one, but that's the floor on the other side of the curve." },
      ] },

      { t: 'Round floors', sub: 'The extra r, and the square root of pi', s: [
        { k: 'draw', h: 'Why $dA = r\\,dr\\,d\\theta$',
          n: "For a round floor, use circles and rays. Step a little in r and a little in theta, and you cut out a cell. Here's one near the centre. Take the same two steps further out, and the cell is three times the size. One side is d r, but the other is an arc, r times d theta. Slide the cell out and watch the arc grow. So the area is r d r d theta.",
          items: [at0([.5, 1, 1.5, 2, 2.5, 3, 3.5].map(r => ({ d: poly(arc(r, 0, PI / 2, 24), 1), col: 'rgba(228,238,178,.4)', w: 1.4 })).concat(list(6, i => ({ d: poly([[W.x, W.y], ...arc(3.5, i * .3, i * .3 + .001, 1).slice(0, 1)], 1), col: 'rgba(228,238,178,.4)', w: 1.4 }))), { at: 0 }),
            at0([{ d: cellW(1, .5, .3, .3), fill: GOLD, col: 'gold', w: 3.4 }], { at: 2 }), at0([{ d: cellW(3, .5, .3, .3), fill: GOLD, col: 'gold', w: 3.4 }], { at: 3 }),
            T(W.x + 112 * 3.62 * Math.cos(.45), W.y - 112 * 3.62 * Math.sin(.45), '$r\\,d\\theta$', { col: 'blue', px: 21, at: 4 }), T(W.x + 112 * 3.25 * Math.cos(.2), W.y - 112 * 3.25 * Math.sin(.2), '$dr$', { al: 'c', col: 'rose', px: 21, at: 4 }), ...slide,
            T(610, 200, 'near: $r = 1$', { at: 2 }), T(610, 236, 'far: $r = 3$, area $\\times3$', { at: 3 }), T(610, 310, '$dA = r\\,dr\\,d\\theta$', { px: 27, col: 'gold2', at: 6 })] },
        { k: 'draw', h: 'The hill, cut into tubes',
          n: "Back to the hill. Cut it into thin tubes. A tube of radius r is two pi r round, and e to the minus r squared tall. Plot that product against r. It starts at nothing, peaks, and dies away. And look at what the factor r has done. Now there is an antiderivative: it's minus pi, e to the minus r squared. So the volume is exactly pi.",
          items: [...hoops(H6, { at: 0 }), ...hill(H6, { at: 0, w: 1.1, col: 'rgba(228,238,178,.5)' }, 14, 0), ...tube, G6.g([{ f: '2*3.14159265*x*exp(-x^2)', col: 'gold', fill: GOLD }], { at: 1, xt: [1, 2], yt: [1, 2, 3], trace: { f: 0, x: '1.15-0.95*cos(0.6*t)' } }), T(G6.X(2.7) + 20, G6.Y(0) - 12, '$r$', { col: 'dim', at: 1 }), T(680, 140, '$2\\pi r\\,e^{-r^2}$', { col: 'gold', px: 21, at: 3 }), T(745, 484, '$\\displaystyle\\int_0^\\infty2\\pi r\\,e^{-r^2}dr = \\pi$', { al: 'c', px: 21, col: 'gold2', at: 7 })] },
        { k: 'eq', h: 'Now slice the same hill straight', lines: ['V = \\int_{-\\infty}^{\\infty}\\!\\int_{-\\infty}^{\\infty}e^{-x^2}e^{-y^2}\\,dy\\,dx', '= \\Bigl(\\int_{-\\infty}^{\\infty}e^{-x^2}dx\\Bigr)\\Bigl(\\int_{-\\infty}^{\\infty}e^{-y^2}dy\\Bigr) = I^2', 'I^2 = \\pi\\ \\Rightarrow\\ I = \\sqrt\\pi'], box: 2, at: [0, 2, 3], note: 'Fair, because the hill is never negative: big squares and big discs close in on the same volume.',
          n: "Slice the same hill in straight lines instead. The height is a product: an x part times a y part. So the double integral splits into the bell area times itself. The bell area, squared, is pi. Done. Squares and discs both fill the plane, and since the hill is never negative, they agree." },
        { k: 'q', q: 'What is the volume under $z = 4-x^2-y^2$ and above $z = 0$?', qn: 'A dome has height four, minus x squared, minus y squared. Find the volume between it and the floor.',
          o: ['$\\frac{32\\pi}3$', '$4\\pi$', '$16\\pi$', '$8\\pi$'], c: 3, a: '$\\displaystyle\\int_0^{2\\pi}\\!\\int_0^2(4-r^2)\\,r\\,dr\\,d\\theta = 8\\pi$',
          w: ['The dome meets the floor at $r = 2$', '$\\int_0^2(4r-r^3)\\,dr = 8-4 = 4$, times $2\\pi$', 'A leaves out the factor $r$; B goes only half way round; C is the cylinder the dome sits in'],
          an: "Eight pi. The dome meets the floor at radius two. Keep the extra r, and the inner integral is four, times two pi. Thirty two pi over three is what you get if you forget the r. That's the mistake everyone makes once." },
      ] },

      { t: 'Balance and slope', sub: 'Centres of mass, and the area of a roof', s: [
        { k: 'draw', h: 'Where does half a disc balance?',
          n: "Cut a half disc out of card. Where does it balance? Its centre of mass is the average height of all its bits. Low strips are wide and high strips are narrow, so it sits below halfway. Integrate y over the plate: two thirds of R cubed. Divide by the area. You get four R over three pi, about nought point four two of R.",
          items: [at0([{ d: poly(list(41, i => [d7.x + d7.R * Math.cos(i * PI / 40), d7.y - d7.R * Math.sin(i * PI / 40)])), fill: LIME, col: 'lime', w: 3 }], { at: 0 }), seg([`${d7.x}-${d7.R}*sqrt(1-${y7}^2)`, `${d7.y}-${d7.R}*${y7}`], [`${d7.x}+${d7.R}*sqrt(1-${y7}^2)`, `${d7.y}-${d7.R}*${y7}`], { col: 'rgba(232,189,98,.7)', w: 9, at: 2, dur: .5 }),
            seg([d7.x - 290, d7.y - 125], [d7.x + 290, d7.y - 125], { col: 'dim', dash: [6, 7], w: 1.6, at: 3 }), T(d7.x + 296, d7.y - 125, '$\\frac R2$', { col: 'dim', at: 3 }), T(d7.x, d7.y + 24, '$R$ either side', { al: 'c', col: 'dim', px: 17, at: 0 }),
            { t: 'circle', x: d7.x, y: r1(d7.y - d7.R * 4 / (3 * PI)), r: 8, fill: 'rose', col: 'ink', at: 5 }, T(d7.x + 16, d7.y - d7.R * .424 + 16, 'balances here', { col: 'rose', at: 5 }),
            T(660, 155, '$\\bar y = \\dfrac1{\\text{area}}\\displaystyle\\iint_Dy\\,dA$', { px: 22, at: 1 }), T(660, 268, '$= \\dfrac{\\frac23R^3}{\\frac12\\pi R^2}$', { px: 22, at: 4 }), T(660, 385, '$= \\dfrac{4R}{3\\pi}\\approx0.42R$', { px: 22, col: 'gold2', at: 5 })] },
        { k: 'draw', h: 'How big is a sloping roof?',
          n: "Here's a different question: the area of the roof itself. Start with a square shadow on the floor. Hold a tile above it, and tip it. The shadow stays the same, but the tile has to stretch. At an angle gamma it's one over cosine gamma times as big. So to measure a curved roof, add up shadows, each one scaled up. In slopes, the factor is the root of one plus both slopes squared.",
          items: [at0([{ d: poly([K.P(.5, -.5), K.P(.5, .5), K.P(-.5, .5), K.P(-.5, -.5)]), fill: 'rgba(5,12,10,.75)', col: 'dim', w: 2 }], { at: 1 }), T(K.P(.5, .5)[0], K.P(.5, .5)[1] + 24, 'shadow $dA$', { al: 'c', col: 'dim', at: 1 }), ...[[.5, -.5], [.5, .5], [-.5, -.5], [-.5, .5]].map(([x, y]) => seg(K.P(x, y).map(r1), pK(x, y), { col: 'dim', w: 1.3, dash: [4, 5], at: 2 })), ...tile,
            seg(mid8, up8, { col: 'dim', dash: [5, 5], w: 1.8, at: 2 }), { t: 'arrow', x1: mid8[0], y1: mid8[1], x2: nrm8[0], y2: nrm8[1], col: 'violet', at: 2 }, T(40, 140, 'violet arrow:', { col: 'violet', px: 17, at: 4 }), T(40, 166, 'square to the tile,', { col: 'violet', px: 17, at: 4 }), T(40, 192, '$\\gamma$ from vertical', { col: 'violet', px: 17, at: 4 }),
            G8.g([{ f: '1/cos(x*3.14159265/180)', col: 'gold' }], { at: 2, xt: [[30, '30°'], [60, '60°']], yt: [1, 2], trace: { f: 0, x: '57.2958*(0.55-0.5*cos(0.6*t))' } }), T(G8.X(65) + 18, G8.Y(0) - 12, '$\\gamma$', { col: 'dim', at: 2 }), T(620, 140, 'tile ÷ shadow $= \\dfrac1{\\cos\\gamma}$', { col: 'gold', at: 4 }), T(740, 496, '$\\displaystyle\\iint_D\\sqrt{1+f_x^2+f_y^2}\\;dA$', { al: 'c', px: 21, col: 'gold2', at: 6 })] },
        { k: 'tip', more: true, h: 'The paper lantern', p: "Schwarz's lantern: fill a cylinder with $2mn$ tiny triangles, all corners on it. With $m = n$ the area tends to $2\\pi$ (radius and height $1$). With $m = n^3$ it tends to infinity: the triangles lie almost flat, like pleats.",
          n: "Going further. Why tilt tiles, and not just join dots on the surface? Because Schwarz built a cylinder from tiny triangles, every corner touching it, whose total area runs off to infinity. The corners are right, but the slopes are wrong. Slopes are what matter." },
      ] },

      { t: 'Filling solids', sub: 'Sticks, tubes and wedges', s: [
        { k: 'draw', h: 'A stick, then its shadow',
          n: "For a solid you need three integrals. Here's a bowl, filled up to height four. Stand one thin stick inside. It starts at the surface, at r squared, and stops at the lid. That's the z integral. Then slide the stick over the shadow, which is a disc of radius two. Polar with a height is called cylindrical, and its volume piece is r d z d r d theta.",
          items: [at0([{ d: poly(list(41, i => U.P(2 * Math.cos(i * PI / 20), 2 * Math.sin(i * PI / 20), 0))), fill: 'rgba(5,12,10,.55)', col: 'dim', w: 1.8 }], { at: 5 }), bowl({ at: 1 }), seg(st(`${r9}^2`), st('4'), { col: 'gold', w: 9, at: 2, dur: .5 }), seg(st('0'), st(`${r9}^2`), { col: 'dim', w: 1.6, dash: [4, 5], at: 2, dur: .5 }), { t: 'mover', x: st('0')[0], y: st('0')[1], col: 'rose', r: 6, at: 2 },
            T(590, 170, 'lid: $z = 4$', { col: 'lime', at: 1 }), T(590, 206, 'bowl: $z = x^2+y^2 = r^2$', { col: 'lime', at: 1 }), T(590, 268, 'stick: $r^2\\le z\\le4$', { col: 'gold', at: 4 }), T(590, 304, 'shadow: $0\\le r\\le2$', { col: 'rose', at: 5 }), T(590, 340, 'full turn: $0\\le\\theta\\le2\\pi$', { col: 'rose', at: 5.5 }), T(590, 410, '$dV = r\\,dz\\,dr\\,d\\theta$', { px: 26, col: 'gold2', at: 6 })] },
        { k: 'draw', h: 'A wedge of a globe',
          n: "For balls, use the distance rho, the angle phi down from the pole, and theta round the axis. Two runners circle the globe in step. Near the pole one barely moves, while near the equator the other has to sprint. Both turn through the same d theta. So that side of a wedge is rho sine phi, d theta. The others are d rho, and rho d phi. Multiply them: rho squared, sine phi.",
          items: [{ t: 'circle', x: 290, y: 320, r: 185, col: 'rgba(228,238,178,.5)', w: 2, at: 0 }, at0([.35, .75, 1.15, PI / 2].map(f => ({ d: lat(f), col: 'rgba(228,238,178,.35)', w: 1.3 })), { at: 0 }), seg(Q.P(0, 0, 0).map(r1), Q.P(0, 0, 1.15).map(r1), { col: 'dim', w: 2, at: 0 }),
            at0(wedge, { at: 4 }), seg(Q.P(0, 0, 0).map(r1), sph(1, 1.2, 1).map(r1), { col: 'blue', w: 3, at: 0 }), T(sph(.4, 1.2, 1)[0] - 4, sph(.4, 1.2, 1)[1] + 22, '$\\rho$', { col: 'blue', px: 22, al: 'c', at: 0 }), at0([{ d: poly(list(9, i => sph(.3, 1.2 * i / 8, 1)), 1), col: 'violet', w: 2.4 }], { at: 0.4 }), T(Q.P(0, 0, .44)[0] + 24, Q.P(0, 0, .44)[1] + 4, '$\\varphi$', { col: 'violet', al: 'c', at: 0.4 }),
            runner(.35, 'rose', 1), runner(1.15, 'rose', 1), T(590, 170, '$d\\rho$', { px: 22, col: 'gold2', at: 5 }), T(590, 210, '$\\rho\\,d\\varphi$', { px: 22, col: 'violet', at: 5 }), T(590, 250, '$\\rho\\sin\\varphi\\,d\\theta$', { px: 22, col: 'rose', at: 4 }), T(590, 340, '$dV = \\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$', { px: 24, col: 'gold2', at: 6 })] },
        { k: 'calc', h: 'An ice cream cone', q: 'Find the volume above the cone $z = \\sqrt{x^2+y^2}$ and inside the sphere $x^2+y^2+z^2 = 4$.', qn: 'An ice cream cone. It lies above z equals the root of x squared plus y squared, and inside a sphere of radius two. Find its volume.',
          fig: [S2.g([], { }), at0([{ d: cream, fill: GOLD, col: 'gold', w: 3 }]), T(S2.X(0) + 14, 118, '$z$', { col: 'dim' }), T(S2.X(1.2), S2.Y(.8), '$z = r$', { col: 'lime', al: 'c' }), T(S2.X(.55), S2.Y(2.2), '$\\rho = 2$', { col: 'blue' }), { t: 'angle', x: S2.X(0), y: S2.Y(0), r: 62, a0: PI / 4, a1: PI / 2, col: 'violet', step: 1 }, T(S2.X(.27), S2.Y(.78), '$\\frac\\pi4$', { col: 'violet', al: 'c', step: 1 }), seg([S2.X(0), S2.Y(0)], [`${S2.X(0)}+${r1(2 * S2.sx)}*sin(0.785*sin(0.8*t))`, `${S2.Y(0)}-${r1(2 * S2.sy)}*cos(0.785*sin(0.8*t))`], { col: 'gold2', w: 3, step: 0 })],
          steps: [
            { s: 'Sphere: $0\\le\\rho\\le2$', why: 'every ray from the tip leaves at the sphere', n: "Shoot a ray from the tip. Every one leaves through the sphere, so rho runs from nought to two." },
            { s: 'Cone: $z = r$ means $\\varphi = \\frac\\pi4$, so $0\\le\\varphi\\le\\frac\\pi4$', why: '$\\rho\\cos\\varphi = \\rho\\sin\\varphi$', n: "On the cone, height equals radius, so phi is pi over four. Above it, phi is smaller." },
            { s: '$V = \\displaystyle\\int_0^{2\\pi}\\!d\\theta\\int_0^{\\pi/4}\\!\\sin\\varphi\\,d\\varphi\\int_0^2\\rho^2\\,d\\rho$', why: 'constant limits and a product: it splits', n: "All the limits are numbers and the pieces multiply, so it splits into three easy integrals." },
            { s: '$= 2\\pi\\Bigl(1-\\frac{\\sqrt2}2\\Bigr)\\frac83\\approx4.91$', why: 'the whole ball is $33.5$', n: "Two pi, times one minus root two over two, times eight thirds. That's about four point nine one, out of thirty three point five for the whole ball." } ] },
        { k: 'q', q: '$B$ is the ball of radius $1$. What is $\\displaystyle\\iiint_B(x^2+y^2+z^2)\\,dV$?', qn: 'Over the ball of radius one, integrate x squared plus y squared plus z squared.',
          o: ['$\\frac{4\\pi}5$', '$\\frac{4\\pi}3$', '$\\frac{2\\pi^2}3$', '$\\frac{2\\pi^2}5$'], c: 0, a: '$\\displaystyle2\\pi\\cdot2\\cdot\\int_0^1\\rho^2\\cdot\\rho^2\\,d\\rho = \\frac{4\\pi}5$',
          w: ['The integrand is $\\rho^2$, and $dV$ brings another $\\rho^2$', '$\\int_0^\\pi\\sin\\varphi\\,d\\varphi = 2$', 'B puts $\\rho = 1$ everywhere; C leaves out $\\rho^2\\sin\\varphi$; D leaves out only $\\sin\\varphi$'],
          an: "Four pi over five. The integrand is rho squared, and the volume piece brings another. Four pi over three treats rho as one everywhere, but that's only true on the skin. If you see pi squared, the sine has gone missing." },
      ] },

      { t: 'Invent your own coordinates', sub: 'The Jacobian', s: [
        { k: 'draw', h: 'How much does a map stretch?',
          n: "All these factors are one idea. Here's a grid, and a map that moves it. The unit square becomes a parallelogram, and its area is the determinant. Here it's two and a half. Every other square grows by the same amount. A curved map does this too, close up, but the factor changes from place to place. That factor is called the Jacobian. Always take its size: areas aren't negative.",
          items: [{ t: 'plane', x: 0, y: 96, w: 960, h: 444, u: 78, ox: 300, oy: 440, m0: [1, 0, 0, 1], seq: [{ m: [2, 1, .5, 1.5], at: 2, dur: 3 }], basis: 'bare', shape: [{ p: 'square', area: true, at: 1 }, { p: [[2, -1], [3, -1], [3, 0], [2, 0]], col: 'blue', area: true, at: 4 }], at: 0 },
            { t: 'rect', x: 640, y: 112, w: 300, h: 120, col: 'rgba(0,0,0,0)', fill: 'rgba(10,25,20,.92)', at: 6 }, T(790, 172, '$\\dfrac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix}x_u&x_v\\\\y_u&y_v\\end{vmatrix}$', { al: 'c', px: 21, col: 'gold2', at: 6 })] },
        { k: 'draw', h: 'Make the floor a rectangle',
          n: "Now the fun part: choose the coordinates. This floor is trapped between two hyperbolas and two lines. It would be horrible in x and y. So call the product x y by the name u, and y over x by the name v. In u and v it's a rectangle. Move a cell up the rectangle, and its picture slides between the lines, getting smaller as it goes. The Jacobian keeps score.",
          items: [L12.g([], { at: 3, xt: [1, 3], yt: [1, 4] }), bend(R12, { at: 1 }), R12.g([], { at: 1, xt: [1], yt: [1, 2, 3] }), at0(gu.map(u => ({ d: poly([[L12.X(u), L12.Y(1)], [L12.X(u), L12.Y(4)]], 1), col: u === 1 || u === 3 ? 'blue' : 'rgba(140,200,255,.5)', w: u === 1 || u === 3 ? 3 : 1.5 })).concat(gv.map(v => ({ d: poly([[L12.X(1), L12.Y(v)], [L12.X(3), L12.Y(v)]], 1), col: v === 1 || v === 4 ? 'rose' : 'rgba(246,165,138,.5)', w: v === 1 || v === 4 ? 3 : 1.5 }))), { at: 4 }),
            ...cell12.map(c => ({ ...c, at: 5 })), { t: 'arrow', x1: 400, y1: 300, x2: 500, y2: 300, col: 'ink', at: 4 }, T(450, 330, '$x = \\sqrt{u/v}$', { al: 'c', px: 18, at: 4 }), T(450, 360, '$y = \\sqrt{uv}$', { al: 'c', px: 18, at: 4 }),
            T(L12.X(3.4) + 20, L12.Y(0), '$u$', { col: 'blue', at: 4 }), T(L12.X(0) - 14, 138, '$v$', { col: 'rose', al: 'r', at: 4 }), T(R12.X(2) + 20, R12.Y(0), '$x$', { col: 'dim', at: 1 }), T(R12.X(0) - 14, 118, '$y$', { col: 'dim', al: 'r', at: 1 }), T(R12.X(1.02), R12.Y(3.62), '$y = 4x$', { col: 'rose', al: 'c', at: 1 }), T(R12.X(1.86), R12.Y(2.02), '$y = x$', { col: 'rose', al: 'c', at: 1 }), T(R12.X(1.42), R12.Y(2.95), '$xy = 3$', { col: 'blue', al: 'l', at: 1 }), T(R12.X(.42), R12.Y(1.35), '$xy = 1$', { col: 'blue', al: 'r', at: 1 })] },
        { k: 'calc', h: 'The area of that floor', q: 'Find the area in the first quadrant between $xy = 1$, $xy = 3$, $y = x$ and $y = 4x$.', qn: 'Find the area of that floor: between x y equals one and x y equals three, and between the lines y equals x and y equals four x.',
          fig: [bend(V3, {}), V3.g([], { xt: [1], yt: [1, 2, 3] }), T(V3.X(2) + 18, V3.Y(0), '$x$', { col: 'dim' }), T(V3.X(0) - 12, 120, '$y$', { col: 'dim', al: 'r' }), T(V3.X(1.5), V3.Y(2.75), '$u = 3$', { col: 'blue' }), T(V3.X(.42), V3.Y(1.35), '$u = 1$', { col: 'blue', al: 'r' }), T(V3.X(1.06), V3.Y(3.62), '$v = 4$', { col: 'rose', al: 'c' }), T(V3.X(1.5), V3.Y(1.2), '$v = 1$', { col: 'rose', al: 'l' })],
          steps: [
            { s: '$u = xy,\\ v = \\dfrac yx$: $\\ 1\\le u\\le3,\\ 1\\le v\\le4$', why: 'each edge is a constant $u$ or $v$', n: "With u as x y, and v as y over x, the limits are one to three, and one to four." },
            { s: '$\\dfrac{\\partial(u,v)}{\\partial(x,y)} = \\begin{vmatrix}y&x\\\\-\\frac y{x^2}&\\frac1x\\end{vmatrix} = \\dfrac{2y}x = 2v$', why: 'easier this way round: no need to solve for $x$ and $y$', n: "Work out the Jacobian the easy way round, u and v in terms of x and y. It comes to two y over x, which is two v." },
            { s: '$dA = \\dfrac1{2v}\\,du\\,dv$', why: 'the map back shrinks by the reciprocal', n: "That's the stretch from x y to u v. Going back, we need one over it." },
            { s: '$\\displaystyle\\int_1^4\\!\\int_1^3\\frac{du\\,dv}{2v} = \\int_1^4\\frac{dv}v = \\ln4\\approx1.39$', why: 'the $u$ integral gives $2$', n: "The u integral gives two, which cancels the half. One over v integrates to a log. The area is log four, about one point three nine." } ] },
        { k: 'q', q: '$u = x+y$ and $v = x-y$. What is $dA$ in terms of $du\\,dv$?', qn: 'Let u be x plus y, and v be x minus y. What does d A become?',
          o: ['$2\\,du\\,dv$', '$-\\frac12\\,du\\,dv$', '$\\frac12\\,du\\,dv$', '$du\\,dv$'], c: 2, a: '$dA = \\frac12\\,du\\,dv$',
          w: ['$\\dfrac{\\partial(u,v)}{\\partial(x,y)} = \\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix} = -2$, so $u,v$ areas are twice as big', 'Coming back, divide by the size, $2$', 'A multiplies instead; B keeps the sign: an area cannot be negative; D forgets the factor'],
          an: "A half. The determinant is minus two, so areas in u and v are twice as big. Coming back, you divide by two. The minus sign only says that the map flips the plane over, and a flipped area is still an area." },
      ] },

      { t: 'Put it to work', sub: 'An exam question', s: [
        { k: 'tip', h: 'Draw, limits, factor', p: 'Write three things before you integrate: a sketch with one strip or stick on it, every limit as an inequality (with $\\theta$ too), and the factor: $r$, $\\rho^2\\sin\\varphi$ or $|J|$. Most of the marks sit there.',
          n: "Exam tip. Before you integrate anything, put three things on paper: a sketch with one stick on it, every limit, and the factor. Most of the marks are there. The rest is arithmetic." },
        { k: 'xq', ctx: 'A solid dome of constant density fills the region $0\\le z\\le9-x^2-y^2$.', ctxn: 'A solid dome of constant density lies above the floor, and below z equals nine, minus x squared, minus y squared.',
          parts: [
            { q: 'Find its volume.', qn: 'Find its volume.', m: 3, a: ['B1 The shadow is the disc $0\\le r\\le3$, $0\\le\\theta\\le2\\pi$', 'M1 $V = \\displaystyle\\int_0^{2\\pi}\\!\\int_0^3(9-r^2)\\,r\\,dr\\,d\\theta$', 'A1 $2\\pi\\bigl(\\frac{81}2-\\frac{81}4\\bigr) = \\frac{81\\pi}2$'], w: 'No factor $r$, no M1.',
              an: 'The shadow is a disc of radius three. The method mark is for the integral with its r in place. The volume is eighty one pi over two.' },
            { q: 'How high is its centre of mass?', qn: 'How high is its centre of mass?', m: 4, a: ['M1 $\\displaystyle\\iiint z\\,dV = \\int_0^{2\\pi}\\!\\int_0^3\\!\\int_0^{9-r^2}z\\,r\\,dz\\,dr\\,d\\theta$', 'A1 $= \\pi\\displaystyle\\int_0^3(9-r^2)^2\\,r\\,dr = \\frac{243\\pi}2$', 'M1 Divides by the volume', 'A1 $\\bar z = 3$'],
              an: 'Integrate z over the dome: two hundred and forty three pi over two. Divide by the volume, and you get three. A third of the way up.' },
            { q: 'Find the area of its curved surface.', qn: 'Find the area of its curved surface.', m: 4, a: ['M1 $f_x = -2x,\\ f_y = -2y$: factor $\\sqrt{1+4x^2+4y^2}$', 'A1 $\\displaystyle\\int_0^{2\\pi}\\!\\int_0^3\\sqrt{1+4r^2}\\;r\\,dr\\,d\\theta$', 'M1 Substitutes $w = 1+4r^2$, or sees the chain rule', 'A1 $\\dfrac\\pi6\\bigl(37\\sqrt{37}-1\\bigr)\\approx117$'],
              w: 'The $r$ outside the root is from $dA$, and is not optional.',
              an: 'The slope factor is the root of one plus four r squared, and the area piece brings another r. That r is exactly what the substitution needs. About one hundred and seventeen.' } ] },
        { k: 'sum', p: ['A double integral adds height $\\times$ floor area; slice it either way (Fubini)', 'Limits come from a sketch; outer limits are numbers', '$dA = r\\,dr\\,d\\theta$, $\\ dV = r\\,dz\\,dr\\,d\\theta$, $\\ dV = \\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$', 'Any coordinates: multiply by $\\Bigl|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\Bigr|$', 'One hill, sliced two ways: $\\displaystyle\\int_{-\\infty}^\\infty e^{-x^2}dx = \\sqrt\\pi$'],
          n: "So, cut the region up, multiply by the size of each piece, and add. The order is your choice, and so are the coordinates, as long as you pay the stretch factor. That one extra r turned an integral nobody could do into pi. Next time you meet a pi with no circle, look for the hill." },
      ] },
    ],
  });
})();
