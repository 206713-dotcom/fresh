// OFM Physics topic 20 — Oscillations: one lesson for the whole topic (beyond/FORMAT.md §7).
// Colours: displacement lime, velocity gold, force and acceleration rose, driving force violet, kinetic energy gold, potential energy blue.
(function () {
  const R = String.raw, PI = Math.PI, f1 = v => +v.toFixed(2);
  // a moving line, made of short pieces whose ends are expressions in t: pts is a list of [x, y], numbers or strings
  const chain = (pts, o) => pts.slice(1).map((p, i) => Object.assign({ t: 'arrow', x1: pts[i][0], y1: pts[i][1], x2: p[0], y2: p[1], hs: .01, dur: .01, w: 3, col: 'dim' }, o));
  // a spring lying along x from x0 to the moving point X (an expression), or hanging down from y0 to Y
  const zig = (n, a) => Array.from({ length: n + 1 }, (_, i) => [i / n, i < 2 || i > n - 2 ? 0 : (i % 2 ? a : -a)]);
  const springX = (x0, X, y, o, n = 20, a = 15) => chain(zig(n, a).map(([f, d]) => [`${x0}+${f1(f)}*(${X}-${x0})`, y + d]), o);
  const springY = (x, y0, Y, o, n = 16, a = 13) => chain(zig(n, a).map(([f, d]) => [x + d, `${y0}+${f1(f * 1)}*(${Y}-${y0})`]), o);
  const block = (x, y, s, o) => Object.assign({ t: 'art', x, y, dur: .4, paths: [{ d: `M${-s} ${-s}H${s}V${s}H${-s}Z`, fill: '#3b4a33', col: 'gold2', w: 2.6 }] }, o);
  const ball = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o);

  // a bar that grows and shrinks, as thin strips side by side (so its ends are square)
  const bar = (x, w, y0, Y, col, o) => Array.from({ length: 9 }, (_, i) => Object.assign({ t: 'arrow', x1: f1(x - w / 2 + w / 9 * (i + .5)), y1: y0, x2: f1(x - w / 2 + w / 9 * (i + .5)), y2: Y, hs: .01, dur: .01, w: f1(w / 9 + .6), col }, o));
  // a graph box: axes with their marks, and curves through the numbers a function gives
  const plot = (x, y, w, h, [a, b], [c, d]) => {
    const X = v => x + (v - a) / (b - a) * w, Y = v => y + h - (v - c) / (d - c) * h, x0 = X(Math.max(a, Math.min(b, 0))), y0 = Y(Math.max(c, Math.min(d, 0)));
    return {
      axes: (o, xt = [], yt = []) => [{ t: 'arrow', x1: x, y1: y0, x2: x + w + 14, y2: y0, col: 'axis', w: 1.8, hs: 9 }, { t: 'arrow', x1: x0, y1: y + h, x2: x0, y2: y - 12, col: 'axis', w: 1.8, hs: 9 },
        ...xt.flatMap(([v, s]) => [{ t: 'line', x1: X(v), y1: y0 - 5, x2: X(v), y2: y0 + 5, col: 'axis', w: 1.5 }, { t: 'text', x: X(v), y: y0 + 21, s, al: 'c', px: 17, col: 'dim' }]),
        ...yt.flatMap(([v, s]) => [{ t: 'line', x1: x0 - 5, y1: Y(v), x2: x0 + 5, y2: Y(v), col: 'axis', w: 1.5 }, { t: 'text', x: x0 - 11, y: Y(v), s, al: 'r', px: 17, col: 'dim' }])].map(i => Object.assign(i, o)),
      curve: (f, col, o, p = a, q = b) => Object.assign({ t: 'path', pts: Array.from({ length: 241 }, (_, i) => { const v = p + (q - p) * i / 240; return [f1(X(v)), f1(Y(f(v)))]; }), col, w: 3 }, o) };
  };
  const reso = Q => v => 1 / Math.sqrt((1 - v * v) ** 2 + (v / Q) ** 2);
  const gXva = [118, 258, 398].map(y => plot(120, y, 600, 100, [0, 2], [-1.15, 1.15])), gE = plot(110, 140, 560, 320, [-1.15, 1.15], [0, 1.15]), gTide = plot(600, 140, 310, 260, [-6.2, 6.2], [0, 9]);
  const gWell = plot(120, 125, 600, 350, [0, 5], [0, 1.5]), gDamp = plot(120, 130, 700, 350, [0, 3], [-1, 1.1]), gRes = plot(120, 120, 600, 350, [0, 2.2], [0, 8.6]), gBr = plot(120, 125, 470, 340, [0, 2], [0, 21]);

  // the bridge, seen from above: both edges of the deck, swaying more and more
  const SWAY = f => `${f1(46 * Math.sin(PI * f))}*(1-exp(-0.16*t))*sin(2.6*t)`;
  const edge = (y, at) => chain(Array.from({ length: 21 }, (_, i) => [90 + 39 * i, `${y}+${SWAY(i / 20)}`]), { col: 'ink', w: 3.4, at });
  const walkers = at => [[.12, -9], [.2, 8], [.29, -6], [.37, 9], [.44, -10], [.52, 6], [.6, -7], [.68, 9], [.77, -8], [.87, 7]].map(([f, d]) => ball(90 + 780 * f, `${300 + d}+${SWAY(f)}`, 6.5, 'gold', { at }));

  // liquid in a U-tube, level moving by 34 px
  const U = '34*cos(2.2*t)';

  BVL.add('ofm-t20', {
    title: 'Oscillations: the one equation behind everything that wobbles',
    intro: 'Springs, pendulums, tides and bridges all obey a = −ω²x. Find ω for any system, follow the energy, let it die away, then push it at the right moment. Covers SHM, damping and resonance.',
    chapters: [
      { t: 'The bridge that danced', sub: 'What a steady crowd can do', s: [
        { k: 'draw', h: 'London, June 2000',
          n: "In June two thousand, London opened a new footbridge. Two days later, it was shut. Nothing had broken. But with a crowd walking across, the deck swayed from side to side, more and more. So how do footsteps move a few hundred tonnes of steel?",
          items: [
            { t: 'path', pts: [[90, 110], [90, 500]], col: 'dim', w: 5, at: 0 }, { t: 'path', pts: [[870, 110], [870, 500]], col: 'dim', w: 5, at: 0 },
            
            { t: 'line', x1: 90, y1: 274, x2: 870, y2: 274, col: 'ink', w: 3.4, at: 0, until: 3 }, { t: 'line', x1: 90, y1: 326, x2: 870, y2: 326, col: 'ink', w: 3.4, at: 0, until: 3 },
            ...[[.12, -9], [.2, 8], [.29, -6], [.37, 9], [.44, -10], [.52, 6], [.6, -7], [.68, 9], [.77, -8], [.87, 7]].map(([f, d]) => ({ t: 'circle', x: 90 + 780 * f, y: 300 + d, r: 6, col: 'gold', fill: 'gold', at: 1, until: 3 })),
            ...edge(274, 3), ...edge(326, 3), ...walkers(3),
            { t: 'text', x: 480, y: 130, s: 'the deck seen from above, sway drawn much too large', al: 'c', px: 18, col: 'dim', at: 3 },
            { t: 'arrow', x1: 480, y1: 395, x2: 480, y2: 455, col: 'violet', at: 4 }, { t: 'arrow', x1: 480, y1: 220, x2: 480, y2: 160, col: 'violet', at: 4 },
            { t: 'text', x: 480, y: 485, s: 'each step pushes sideways, in time with the sway', al: 'c', col: 'violet', px: 18, at: 4 } ] },
        { k: 'pts', h: 'By the end you can', p: [R`Spot simple harmonic motion, and find $\omega$ for any system`, 'Get times, speeds and energies out of it', 'Describe how it dies away, with one number, $Q$', 'Say what happens when something keeps pushing'], at: [1, 1.4, 2, 2.5],
          n: "First, what things do when you leave them alone. Then what friction does to that. Then what a regular push does, and you have your answer." },
      ] },

      { t: 'Pulled back, in proportion', sub: 'What makes motion simple harmonic', s: [
        { k: 'draw', h: 'Pull it, and let go',
          n: "Here's a mass on a spring, resting in the middle. Pull it out by x. The spring pulls back with a force k x, the other way. Now let go. It flies through the middle, because nothing stops it there, and squashes the spring on the other side. Twice as far out, twice the pull, always aimed at the middle.",
          items: [
            { t: 'line', x1: 110, y1: 170, x2: 110, y2: 330, col: 'dim', w: 6, at: 0 }, { t: 'line', x1: 110, y1: 330, x2: 880, y2: 330, col: 'dim', w: 3, at: 0 },
            ...springX(110, '480', 290, { at: 0, until: 1 }), block(480, 290, 38, { at: 0, until: 1 }),
            { t: 'line', x1: 480, y1: 335, x2: 480, y2: 470, col: 'dim', dash: [5, 6], w: 1.6, at: 0.5 }, { t: 'text', x: 480, y: 490, s: '$x = 0$', al: 'c', px: 18, col: 'dim', at: 0.5 },
            ...springX(110, '680', 290, { at: 1, until: 4 }), block(680, 290, 38, { at: 1, until: 4 }),
            { t: 'arrow', x1: 480, y1: 400, x2: 680, y2: 400, col: 'lime', at: 1, until: 4 }, { t: 'text', x: 580, y: 426, s: '$x$', al: 'c', col: 'lime', at: 1 },
            { t: 'arrow', x1: 680, y1: 215, x2: 540, y2: 215, col: 'rose', w: 4, at: 2, until: 4 }, { t: 'text', x: 610, y: 185, s: '$F = -kx$', al: 'c', col: 'rose', at: 2 },
            ...springX(110, '(480+200*cos(1.7*t))', 290, { at: 4 }), block('480+200*cos(1.7*t)', 290, 38, { at: 4 }),
            { t: 'arrow', x1: 480, y1: 400, x2: '480+200*cos(1.7*t)', y2: 400, col: 'lime', at: 4, dur: .01 },
            { t: 'arrow', x1: '480+200*cos(1.7*t)', y1: 215, x2: '480+60*cos(1.7*t)', y2: 215, col: 'rose', w: 4, at: 4, dur: .01 } ] },
        { k: 'def', term: 'Simple harmonic motion', text: R`The acceleration is proportional to the displacement from a fixed point, and always directed towards that point: $a = -\omega^2x$. For a mass on a spring, $ma = -kx$, so $\omega^2 = k/m$.`,
          n: "Acceleration proportional to displacement, and always directed towards the centre: a equals minus omega squared x. Omega squared is whatever constant the system hands you. For our spring, it's k over m." },
        { k: 'draw', h: 'Where the sine curve comes from',
          n: "What motion does that equation give? Send a point round a circle at a steady angular speed, omega. Now look only at its height. That height rises and falls exactly like our mass, and drawn out in time, it's a sine curve. One full turn is one period: two pi over omega.",
          items: [
            { t: 'phasor', x: 230, y: 320, r: 118, w: 1.25, ph: [{ a: 1, p: 0, label: 'A', col: 'lime' }], wave: { x: 470, w: 420, cyc: 1.6 }, at: 1 },
            block(440, '320-118*sin(1.25*t)', 17, { at: 2 }) , { t: 'text', x: 230, y: 480, s: R`angle turned: $\omega t$`, al: 'c', px: 18, col: 'lime', at: 1 },
            { t: 'text', x: 440, y: 480, s: 'its height', al: 'c', px: 18, col: 'gold2', at: 2 },
            { t: 'text', x: 680, y: 480, s: 'the heights it had before', al: 'c', px: 18, col: 'dim', at: 3 },
            { t: 'text', x: 680, y: 148, s: R`$T = \dfrac{2\pi}{\omega}$`, al: 'c', px: 24, col: 'gold', at: 4.4 } ] },
      ] },

      { t: 'One solution, used everywhere', sub: 'Times, speeds and a tide', s: [
        { k: 'draw', h: 'Three curves, a quarter turn apart',
          n: "Release it at the far end, and x is A cos omega t. The slope of that curve is the velocity. Zero at the ends, fastest in the middle, and a quarter cycle ahead. The slope of the velocity is the acceleration: the displacement curve upside down. Follow the dots. Where x is biggest, v is zero, and a is largest, pointing back.",
          items: [
            ...gXva[0].axes({ at: 0 }), gXva[0].curve(v => Math.cos(2 * PI * v), 'lime', { at: 0 }), { t: 'text', x: 745, y: 150, s: R`$x = A\cos\omega t$`, col: 'lime', at: 0 },
            ...gXva[1].axes({ at: 1 }), gXva[1].curve(v => -Math.sin(2 * PI * v), 'gold', { at: 1 }), { t: 'text', x: 745, y: 290, s: R`$v = -\omega A\sin\omega t$`, col: 'gold', at: 1 },
            ...gXva[2].axes({ at: 3 }), gXva[2].curve(v => -Math.cos(2 * PI * v), 'rose', { at: 3 }), { t: 'text', x: 745, y: 430, s: R`$a = -\omega^2x$`, col: 'rose', at: 3 },
            { t: 'text', x: 745, y: 470, s: 'time $t$', px: 17, col: 'dim', at: 0 },
            ...[['cos', 168, 'lime', 1], ['sin', 308, 'gold', 1], ['cos', 448, 'rose', -1]].map(([f, y, col, s]) => ball('120+300*(0.3*t-2*floor(0.15*t))', `${y}${s > 0 && f === 'cos' ? '-' : '+'}43.5*${f}(1.88496*t)`, 8, col, { at: 4 })),
            { t: 'arrow', x1: '120+300*(0.3*t-2*floor(0.15*t))', y1: 112, x2: '120+300*(0.3*t-2*floor(0.15*t))', y2: 505, hs: .01, w: 1.4, col: 'dim', dur: .01, at: 4 } ] },
        { k: 'eq', h: 'Speed when you know the place, not the time', lines: [R`\cos^2\omega t + \sin^2\omega t = 1`, R`\frac{x^2}{A^2} + \frac{v^2}{\omega^2A^2} = 1`, R`v = \pm\,\omega\sqrt{A^2 - x^2}`], at: [1, 1.6, 2], box: 2, note: R`Fastest at the centre, $v_{\max} = \omega A$. Greatest acceleration at the ends, $\omega^2A$.`,
          n: "Often you know where it is, but not when. So remove the time. Cos squared plus sine squared is one, and out comes v equals omega root A squared minus x squared." },
        { k: 'calc', h: 'Getting a boat in', q: R`The depth of a harbour follows SHM with period $12.4\,\text{h}$, between $2.0\,\text{m}$ and $8.0\,\text{m}$. A boat needs $6.5\,\text{m}$. For how long at each high tide can it enter, and how fast is the water rising when it first can?`,
          qn: "A harbour's depth is simple harmonic, with a period of twelve point four hours, between two metres and eight. A boat needs six point five. How long can it enter for, around each high tide, and how fast is the water rising when it first can?",
          fig: [
            ...gTide.axes({}, [[-6.2, '−6.2'], [6.2, '6.2']], [[2, '2'], [5, '5'], [8, '8']]), gTide.curve(v => 5 + 3 * Math.cos(2 * PI * v / 12.4), 'lime'),
            { t: 'text', x: 755, y: 445, s: 'hours from high tide', al: 'c', px: 17, col: 'dim' }, { t: 'text', x: 600, y: 118, s: 'depth (m)', px: 17, col: 'dim' },
            { t: 'line', x1: 600, y1: 212.2, x2: 910, y2: 212.2, col: 'rose', dash: [7, 6], w: 2 }, { t: 'text', x: 905, y: 190, s: '6.5', al: 'r', px: 17, col: 'rose' },
            { t: 'brace', x1: 703, y1: 236, x2: 807, y2: 236, col: 'gold', step: 2 }, { t: 'text', x: 766, y: 262, s: R`$4.1\,\text{h}$`, px: 18, col: 'gold', step: 2 } ],
          steps: [
            { s: R`Centre $5.0\,\text{m}$, $A = 3.0\,\text{m}$. It needs $x \ge 1.5\,\text{m} = \tfrac12A$`, why: 'measure x from the middle of the motion', n: "Measure from the middle, five metres, so the amplitude is three. Six point five is one point five above the middle: half the amplitude." },
            { s: R`$\cos\omega t = \tfrac12 \;\Rightarrow\; \omega t = \pm 60^\circ$`, why: 'on the circle, half the radius is 60 degrees from the top', n: "On the circle, a height of half the radius is sixty degrees either side of the top." },
            { s: R`$120^\circ$ of $360^\circ$: $\tfrac13T = \tfrac{12.4}{3} = 4.1\,\text{h}$`, why: 'angle is proportional to time', n: "So that's a hundred and twenty degrees out of three sixty: a third of a period. Four point one hours." },
            { s: R`$v = \omega\sqrt{A^2-x^2} = \tfrac{2\pi}{12.4}\sqrt{3.0^2-1.5^2} = 1.3\,\text{m h}^{-1}$`, why: 'period in hours gives metres per hour', n: "And the speed is omega root A squared minus x squared. With the period in hours, that's one point three metres an hour." } ] },
        { k: 'q', q: 'An object in SHM has just stopped, for an instant, at one end of its motion. At that instant its acceleration is', qn: "An object in simple harmonic motion stops for an instant at one end. At that instant, what is its acceleration?",
          o: ['zero, because it is at rest', 'greatest, towards the centre', 'greatest, away from the centre', 'half its greatest value'], c: 1, a: 'Greatest, towards the centre',
          w: [R`$a = -\omega^2x$ and $|x| = A$ there: the biggest $a$ it ever has`, 'At rest means $v = 0$, not $a = 0$. If $a$ were zero it would stay there', 'The minus sign: towards the centre, never away'],
          an: "Greatest, towards the centre. It's as far out as it gets, so the pull is as big as it gets. At rest only means v is zero. If a were zero too, it would stay there for ever." },
      ] },

      { t: 'Follow the energy', sub: 'Same total, always changing hands', s: [
        { k: 'draw', h: 'Energy against position',
          n: "Now the energy. Stretching a spring by x stores a half k x squared: a valley shaped like a parabola. The total never changes, so draw it flat. The kinetic energy is whatever is left, so it's the same parabola turned over. Let it run. At the ends it's all stored. In the middle it's all motion. The bars always add to the same height.",
          items: [
            ...gE.axes({ at: 1 }, [[-1, '$-A$'], [1, '$A$']]), gE.curve(v => v * v, 'blue', { at: 1 }, -1, 1),
            { t: 'text', x: 682, y: 482, s: '$x$', col: 'dim', at: 1 }, { t: 'text', x: 648, y: 222, s: R`$\tfrac12kx^2$`, al: 'l', col: 'blue', at: 1 },
            { t: 'line', x1: 146.5, y1: 181.7, x2: 633.5, y2: 181.7, col: 'ink', w: 3, at: 2 }, { t: 'text', x: 490, y: 158, s: R`$E = \tfrac12kA^2$`, al: 'l', at: 2 },
            gE.curve(v => 1 - v * v, 'gold', { at: 3 }, -1, 1), { t: 'text', x: 402, y: 285, s: '$K = E - U$', col: 'gold', at: 3 },
            ball('390+243.5*cos(1.5*t)', '460-278.3*cos(1.5*t)^2', 9, 'blue', { at: 4 }), ball('390+243.5*cos(1.5*t)', '460-278.3*sin(1.5*t)^2', 9, 'gold', { at: 4 }),
            { t: 'line', x1: 745, y1: 460, x2: 905, y2: 460, col: 'dim', w: 2, at: 4 },
            ...bar(785, 44, 460, '460-278.3*cos(1.5*t)^2', 'blue', { at: 4 }), ...bar(865, 44, 460, '460-278.3*sin(1.5*t)^2', 'gold', { at: 4 }),
            { t: 'text', x: 785, y: 500, s: '$U$', al: 'c', col: 'blue', at: 4 }, { t: 'text', x: 865, y: 500, s: '$K$', al: 'c', col: 'gold', at: 4 } ] },
        { k: 'q', q: R`When the displacement is half the amplitude, $x = \tfrac12A$, the ratio of kinetic to potential energy is`, qn: "When the displacement is half the amplitude, what is the ratio of kinetic to potential energy?",
          o: ['$1$', '$2$', '$3$', '$4$'], c: 2, a: '$K : U = 3 : 1$',
          w: [R`$U \propto x^2$: at half way out, $U = \tfrac14E$`, R`So $K = \tfrac34E$, and $K/U = 3$`, R`$1$ takes half the distance as half the energy; that happens at $x = A/\sqrt2$`, '$4$ is $E/U$, the total over the potential'],
          an: "Three. Potential energy goes as x squared, so half way out it's a quarter of the total. That leaves three quarters as kinetic. Half the distance isn't half the energy." },
      ] },

      { t: 'Finding omega for anything', sub: 'Nudge it, find the force, divide', s: [
        { k: 'draw', h: 'Turn the spring upright',
          n: "Hang the spring up. Add a load, and it stretches by e, until k e equals m g. That's the new centre. Now pull it down by x. The spring pulls with k times e plus x. Take away the weight, and the k e cancels it exactly, leaving minus k x. Gravity moves the centre, and does nothing else.",
          items: [
            { t: 'line', x1: 90, y1: 110, x2: 580, y2: 110, col: 'dim', w: 6, at: 0 },
            ...springY(150, 110, '230', { at: 0 }), { t: 'text', x: 150, y: 262, s: 'no load', al: 'c', px: 17, col: 'dim', at: 0 },
            ...springY(320, 110, '310', { at: 1 }), block(320, 332, 22, { at: 1 }),
            { t: 'line', x1: 130, y1: 230, x2: 400, y2: 230, col: 'dim', dash: [5, 6], w: 1.5, at: 1 }, { t: 'line', x1: 290, y1: 310, x2: 580, y2: 310, col: 'dim', dash: [5, 6], w: 1.5, at: 1 },
            { t: 'brace', x1: 380, y1: 230, x2: 380, y2: 310, col: 'gold', at: 1 }, { t: 'text', x: 394, y: 268, s: '$e$', col: 'gold', at: 1 },
            { t: 'text', x: 320, y: 382, s: '$ke = mg$', al: 'c', px: 18, at: 1.5 },
            ...springY(500, 110, '(310+75*cos(2*t))', { at: 3 }), block(500, '332+75*cos(2*t)', 22, { at: 3 }),
            { t: 'arrow', x1: 560, y1: 310, x2: 560, y2: '310+75*cos(2*t)', col: 'lime', dur: .01, at: 3 }, { t: 'text', x: 574, y: 330, s: '$x$', col: 'lime', at: 3 },
            { t: 'text', x: 620, y: 180, s: 'net downward force', px: 18, col: 'dim', at: 4 }, { t: 'text', x: 620, y: 222, s: '$= mg - k(e + x)$', col: 'rose', at: 4 }, { t: 'text', x: 620, y: 264, s: '$= -kx$', col: 'rose', at: 5 },
            { t: 'text', x: 620, y: 400, s: R`$T = 2\pi\sqrt{\dfrac{m}{k}}$`, px: 26, col: 'gold', at: 6 } ] },
        { k: 'draw', h: 'The pendulum',
          n: "Two forces act on a pendulum bob: the tension, along the string, and the weight. Only the part of the weight along the arc speeds it up: m g sine theta, back towards the bottom. That isn't proportional to theta. But for small angles, sine theta is nearly theta, and then it is. Mass cancels, and omega squared is g over L. Even from ten degrees, the period is out by only a fifth of one percent.",
          items: [
            { t: 'line', x1: 220, y1: 110, x2: 440, y2: 110, col: 'dim', w: 6, at: 0 }, { t: 'line', x1: 330, y1: 112, x2: 330, y2: 470, col: 'dim', dash: [5, 6], w: 1.6, at: 0 },
            { t: 'line', x1: 330, y1: 112, x2: 462, y2: 385, col: 'ink', w: 2.6, at: 0, until: 5 }, { t: 'circle', x: 462, y: 385, r: 15, col: 'gold2', fill: '#3b4a33', at: 0, until: 5 }, { t: 'text', x: 408, y: 228, s: '$L$', at: 0, until: 5 },
            { t: 'angle', x: 330, y: 112, r: 70, a0: -PI / 2, a1: -PI / 2 + .45, col: 'violet', at: 0, until: 5 }, { t: 'text', x: 352, y: 204, s: R`$\theta$`, al: 'c', col: 'violet', at: 0, until: 5 },
            { t: 'arrow', x1: 456, y1: 371, x2: 419, y2: 295, col: 'ink', at: 1, until: 5 }, { t: 'arrow', x1: 462, y1: 400, x2: 462, y2: 515, col: 'ink', at: 1, until: 5 }, { t: 'text', x: 474, y: 508, s: '$mg$', at: 1, until: 5 },
            { t: 'arrow', x1: 448, y1: 391, x2: 388, y2: 420, col: 'rose', w: 4, at: 2, until: 5 }, { t: 'text', x: 344, y: 446, s: R`$mg\sin\theta$`, al: 'l', col: 'rose', at: 2, until: 5 },
            { t: 'arrow', x1: 330, y1: 112, x2: '330+303*sin(0.45*cos(1.8*t))', y2: '112+303*cos(0.45*cos(1.8*t))', hs: .01, col: 'ink', w: 2.6, dur: .01, at: 5 }, ball('330+303*sin(0.45*cos(1.8*t))', '112+303*cos(0.45*cos(1.8*t))', 15, 'gold2', { at: 5 }),
            { t: 'text', x: 590, y: 180, s: R`$mL\ddot\theta = -mg\sin\theta$`, col: 'rose', at: 3 }, { t: 'text', x: 590, y: 232, s: R`$\approx -mg\,\theta$ (radians)`, col: 'rose', at: 4 },
            { t: 'text', x: 590, y: 310, s: R`$\omega^2 = \dfrac{g}{L}$`, px: 24, col: 'gold', at: 5 }, { t: 'text', x: 590, y: 400, s: R`$T = 2\pi\sqrt{\dfrac{L}{g}}$`, px: 26, col: 'gold', at: 5.5 } ] },
        { k: 'draw', h: 'Why it turns up everywhere',
          n: "And here's why this is everywhere. Take almost any energy valley, however lopsided. Zoom in on the bottom, and it looks like a parabola. So any small wobble about a stable point is simple harmonic, and omega squared is the curvature of the valley over the mass.",
          items: [
            ...gWell.axes({ at: 1 }), gWell.curve(v => (1 - Math.exp(1.4 - v)) ** 2, 'blue', { at: 1 }, .6), { t: 'text', x: 740, y: 478, s: 'position $x$', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 136, y: 112, s: 'energy $U$', px: 17, col: 'dim', at: 1 },
            { t: 'text', x: 560, y: 245, s: 'the real valley', px: 18, col: 'blue', at: 1 },
            gWell.curve(v => (v - 1.4) ** 2, 'gold', { at: 2, dash: [8, 7] }, .25, 2.58), { t: 'text', x: 440, y: 165, s: 'the parabola that fits the bottom', px: 18, col: 'gold', at: 2 },
            ball('288+36*cos(2.4*t)', '466-233.3*(1-exp(-0.3*cos(2.4*t)))^2', 9, 'gold2', { at: 3 }),
            { t: 'text', x: 560, y: 360, s: R`$\omega^2 = \dfrac{U''(x_0)}{m}$`, px: 26, col: 'gold', at: 3.5 } ] },
        { k: 'calc', h: 'Water in a U-tube', q: R`Water fills a U-tube of uniform bore. The column is $0.40\,\text{m}$ long, measured along the tube. One level is pushed down a little and released. Find the period. Take $g = 9.81\,\text{m s}^{-2}$.`,
          qn: "Water fills a U tube, in a column zero point four metres long, measured along the tube. Push one level down a little and let go. What is the period?",
          fig: [
            { t: 'path', pts: [[640, 130], [640, 400], [660, 440], [700, 460], [760, 460], [800, 440], [820, 400], [820, 130]], col: 'dim', w: 3 }, { t: 'path', pts: [[690, 130], [690, 395], [705, 410], [755, 410], [770, 395], [770, 130]], col: 'dim', w: 3 },
            { t: 'line', x1: 610, y1: 250, x2: 850, y2: 250, col: 'dim', dash: [5, 6], w: 1.5 },
            ...bar(665, 46, 402, '250+' + U, '#4f86b4', { at: 0 }), ...bar(795, 46, 402, '250-' + U, '#4f86b4', { at: 0 }),
            { t: 'path', pts: [[665, 400], [684, 428], [710, 435], [750, 435], [776, 428], [795, 400]], col: '#4f86b4', w: 46 },
            { t: 'text', x: 862, y: 250, s: 'rest', px: 17, col: 'dim' }, { t: 'text', x: 730, y: 500, s: R`levels differ by $2y$`, al: 'c', px: 18, col: 'lime', step: 0 } ],
          steps: [
            { s: R`One side down $y$, the other up $y$: unbalanced height $2y$`, why: 'the volume of water cannot change', n: "One side goes down by y, so the other comes up by y. That leaves a column two y high with nothing to balance it." },
            { s: R`$F = -\rho S(2y)g$`, why: 'the weight of that extra water, cross-section S', n: "The force is the weight of that extra water: two rho S g y, pushing back." },
            { s: R`$\rho S\ell\,\ddot y = -2\rho Sg\,y \;\Rightarrow\; \omega^2 = \dfrac{2g}{\ell}$`, why: 'all the water moves, not only the extra piece', n: "Now the mass. All of the water moves, so it's rho S times the whole length. Rho and S cancel. Omega squared is two g over the length." },
            { s: R`$T = 2\pi\sqrt{\dfrac{\ell}{2g}} = 2\pi\sqrt{\dfrac{0.40}{19.62}} = 0.90\,\text{s}$`, n: "So the period is zero point nine zero seconds. Mercury would give exactly the same.", why: 'no density in the answer' } ] },
        { k: 'tip', warn: true, h: 'Bigger swings', wrong: 'Pull it further, and it takes longer.', strikeAt: 1, p: R`In SHM, $T = 2\pi/\omega$ has no $A$ in it. Twice as far, but twice the force at every stage, so twice the speed. Same time.`,
          n: "It has further to go, so it takes longer. Sensible, and wrong. Twice as far out means twice the force, so twice the speed, and the same time." },
        { k: 'q', q: 'A mass hangs on a spring and bounces with period $T$. The spring is cut in half, and the same mass is hung from one half. The new period is', qn: "A mass bounces on a spring with period T. Cut the spring in half, and hang the same mass on one half. What is the new period?",
          o: [R`$T/2$`, R`$T/\sqrt2$`, '$T$', R`$\sqrt2\,T$`], c: 1, a: R`$T/\sqrt2$`,
          w: [R`Under the same force, half the coils stretch half as far: $k$ becomes $2k$`, R`$T = 2\pi\sqrt{m/k}$, so $T$ is divided by $\sqrt2$`, '$T/2$ forgets the square root', R`$\sqrt2\,T$ has the half spring weaker, when it is stiffer`],
          an: "T over root two. Half the coils stretch half as far under the same force, so a half spring is twice as stiff. Period goes as one over root k. T over two forgets the root." },
      ] },

      { t: 'Letting it die', sub: 'Damping, and the number Q', s: [
        { k: 'draw', h: 'Three ways to come to rest',
          n: "Give our mass a drag force, minus b v. With a little drag, it still swings, but each peak is the same fraction of the one before. Add more, until it only just fails to overshoot. That's critical damping, the quickest way home. Add more still, and it creeps. Race them: the critical one is home first. That's why a car's dampers are set close to it.",
          items: [
            { t: 'text', x: 640, y: 120, s: '$F = -bv$', col: 'rose', at: 0 },
            ...gDamp.axes({ at: 1 }), gDamp.curve(v => Math.exp(-.9425 * v) * (Math.cos(6.2121 * v) + .1517 * Math.sin(6.2121 * v)), 'lime', { at: 1 }),
            { t: 'text', x: 832, y: 340, s: 'time', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 832, y: 290, s: 'light', px: 18, col: 'lime', at: 1 }, { t: 'text', x: 110, y: 155, s: '$x$', al: 'r', col: 'dim', at: 1 },
            gDamp.curve(v => (1 + 2 * PI * v) * Math.exp(-2 * PI * v), 'gold', { at: 3 }), { t: 'text', x: 470, y: 400, s: R`critical: $b = 2\sqrt{km}$`, px: 18, col: 'gold', at: 3 }, { t: 'line', x1: 462, y1: 392, x2: 330, y2: 322, col: 'gold', w: 1.5, at: 3 },
            gDamp.curve(v => 1.07735 * Math.exp(-1.68357 * v) - .07735 * Math.exp(-23.449 * v), 'rose', { at: 4 }), { t: 'text', x: 250, y: 222, s: 'heavy', px: 18, col: 'rose', at: 4 },
            ...[['exp(-0.9425*Z)*(cos(6.2121*Z)+0.1517*sin(6.2121*Z))', 'lime'], ['(1+6.2832*Z)*exp(-6.2832*Z)', 'gold'], ['(1.07735*exp(-1.68357*Z)-0.07735*exp(-23.449*Z))', 'rose']].map(([f, c]) => { const Z = '(0.35*t-3*floor(0.35*t/3))'; return ball(`120+233.333*${Z}`, `313.33-166.667*${f.replace(/Z/g, Z)}`, 9, c, { at: 5 }); }) ] },
        { k: 'eq', h: 'Equal times, equal fractions', lines: [R`x = A_0e^{-\gamma t}\cos\omega't, \qquad \gamma = \frac{b}{2m}`, R`E \propto A^2 \;\Rightarrow\; E = E_0e^{-2\gamma t}`, R`Q = \frac{\omega_0}{2\gamma} = 2\pi\,\frac{\text{energy stored}}{\text{energy lost per cycle}}`], at: [0, 1, 2], box: 2, note: R`$\omega' = \sqrt{\omega_0^2 - \gamma^2}$, a shade below $\omega_0$. Ratio of neighbouring peaks: $\ln(A_n/A_{n+1}) \approx \pi/Q$.`, noteAt: 3.5,
          n: "For light damping, the amplitude falls as e to the minus gamma t. Energy, as amplitude squared, dies twice as fast. And one number says how good an oscillator is: Q, two pi times the energy stored over the energy lost each cycle. A playground swing might have a Q of thirty, and lose a fifth of its energy every swing. A tuning fork, thousands." },
        { k: 'q', q: R`The amplitude of a lightly damped oscillator halves in $4$ cycles. After $12$ cycles, its energy is what fraction of the energy at the start?`, qn: "The amplitude of a lightly damped oscillator halves in four cycles. After twelve cycles, what fraction of its energy is left?",
          o: [R`$1/6$`, R`$1/8$`, R`$1/36$`, R`$1/64$`], c: 3, a: R`$1/64$`,
          w: [R`Three halvings of the amplitude: $(\tfrac12)^3 = \tfrac18$`, R`$E \propto A^2$: $(\tfrac18)^2 = \tfrac1{64}$`, R`$1/8$ stops at the amplitude`, R`$1/6$ and $1/36$ divide by the number of halvings: factors multiply`],
          an: "One sixty fourth. Twelve cycles is three halvings, so the amplitude is an eighth. Square it for the energy. An eighth is only the amplitude. A sixth and one over thirty six come from adding, when factors multiply." },
      ] },

      { t: 'Pushing it', sub: 'Forced oscillations and resonance', s: [
        { k: 'draw', h: "Barton's pendulums",
          n: "Now keep pushing. A heavy pendulum hangs from a string, with three light ones. Set it swinging, and let the others settle. They all swing at the driver's frequency. But look at the sizes. The short one barely moves, in step. The long one barely moves, in the opposite sense. The one with the driver's length goes wild, a quarter cycle behind. That's resonance.",
          items: [
            { t: 'line', x1: 80, y1: 120, x2: 880, y2: 120, col: 'dim', w: 4, at: 1 },
            ...[[170, 170, 'violet', 17], [370, 85, 'blue', 10], [590, 170, 'gold', 10], [790, 340, 'rose', 10]].flatMap(([x, l, c, r]) => [{ t: 'line', x1: x, y1: 120, x2: x, y2: 120 + l, col: 'ink', w: 2, at: 1, until: 2 }, { t: 'circle', x, y: 120 + l, r, col: c, fill: c, at: 1, until: 2 }]),
            ...[[170, 170, 'violet', 17, '34*sin(2*t)'], [370, 85, 'blue', 10, '18*sin(2*t-0.14)'], [590, 170, 'gold', 10, '-90*cos(2*t)'], [790, 340, 'rose', 10, '9*sin(2*t-3.0)']].flatMap(([x, l, c, r, X]) => [{ t: 'arrow', x1: x, y1: 120, x2: `${x}+${X}`, y2: `120+sqrt(${l * l}-(${X})^2)`, hs: .01, w: 2, col: 'ink', dur: .01, at: 2 }, ball(`${x}+${X}`, `120+sqrt(${l * l}-(${X})^2)`, r, c, { at: 2 })]),
            { t: 'text', x: 170, y: 340, s: 'driver', al: 'c', px: 18, col: 'violet', at: 1 },
            { t: 'text', x: 370, y: 255, s: 'in step', al: 'c', px: 18, col: 'blue', at: 5 }, { t: 'text', x: 770, y: 490, s: 'opposite', al: 'r', px: 18, col: 'rose', at: 6 }, { t: 'text', x: 590, y: 340, s: R`a quarter cycle behind`, al: 'c', px: 18, col: 'gold', at: 7 } ] },
        { k: 'draw', h: 'Amplitude against driving frequency',
          n: "Now change the driving frequency. Push very slowly, and the mass simply follows: the static stretch, F nought over k. Push very fast, and it has no time to respond. Push at its own rhythm, and it climbs to Q times the static stretch. With less damping, the peak is taller and narrower. With more, it's low and broad, and a touch to the left. Its width is the natural frequency over Q.",
          items: [
            ...gRes.axes({ at: 0 }, [[1, '1'], [2, '2']], [[1, '1'], [4, '4'], [8, '8']]), gRes.curve(reso(4), 'gold', { at: 0 }),
            { t: 'text', x: 730, y: 494, s: R`$\omega/\omega_0$`, col: 'dim', at: 0 }, { t: 'text', x: 136, y: 112, s: R`amplitude $\div\ F_0/k$`, px: 17, col: 'dim', at: 0 },
            { t: 'circle', x: 124, y: 429, r: 8, col: 'violet', at: 1 }, { t: 'text', x: 134, y: 382, s: 'slow: it follows', px: 17, col: 'violet', at: 1 }, { t: 'text', x: 560, y: 425, s: 'fast: it hardly moves', px: 18, col: 'violet', at: 2 },
            ball('120+272.727*(1.1-1.1*cos(0.5*t))', '470-40.698/sqrt((1-(1.1-1.1*cos(0.5*t))^2)^2+((1.1-1.1*cos(0.5*t))/4)^2)', 8, 'gold2', { at: 3 }), { t: 'text', x: 352, y: 300, s: '$Q = 4$', al: 'r', px: 18, col: 'gold', at: 3 },
            gRes.curve(reso(8), 'lime', { at: 4 }), { t: 'text', x: 415, y: 150, s: '$Q = 8$', px: 18, col: 'lime', at: 4 },
            gRes.curve(reso(1.5), 'rose', { at: 5 }), { t: 'text', x: 352, y: 440, s: '$Q = 1.5$', al: 'c', px: 18, col: 'rose', at: 5 },
            { t: 'text', x: 560, y: 220, s: R`width $\Delta\omega = \dfrac{\omega_0}{Q}$`, px: 22, col: 'gold', at: 6 } ] },
        { k: 'draw', h: 'Back to the bridge',
          n: "So, the bridge. Each footstep gives a small push sideways, and the sway itself made people fall into step. Hundreds of tiny pushes, all at the right moment, and very little damping. So the engineers added dampers. Q fell, the peak collapsed, and the bridge reopened in two thousand and two.",
          items: [
            ...gBr.axes({ at: 1 }, [[1, '1']]), gBr.curve(reso(20), 'rose', { at: 1 }), { t: 'text', x: 610, y: 490, s: 'pushes per cycle', al: 'r', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 136, y: 112, s: 'sway', px: 17, col: 'dim', at: 1 },
            { t: 'line', x1: 355, y1: 465, x2: 355, y2: 130, col: 'violet', dash: [6, 6], w: 2, at: 2 }, { t: 'text', x: 372, y: 200, s: 'light damping', px: 18, col: 'rose', at: 2 }, { t: 'text', x: 342, y: 260, s: 'footsteps', al: 'r', px: 18, col: 'violet', at: 2 },
            gBr.curve(reso(2.5), 'lime', { at: 4 }), { t: 'text', x: 432, y: 408, s: 'with dampers', px: 18, col: 'lime', at: 4 },
            ...chain(Array.from({ length: 13 }, (_, i) => [640 + 22 * i, `230+${f1(40 * Math.sin(PI * i / 12))}*sin(2.6*t)*exp(-0.35*t)`]), { col: 'ink', w: 4, at: 4 }), ...chain(Array.from({ length: 13 }, (_, i) => [640 + 22 * i, `230+${f1(44 * Math.sin(PI * i / 12))}*sin(2.6*t)*(1-exp(-0.15*t))`]), { col: 'ink', w: 4, at: 1, until: 4 }), { t: 'text', x: 772, y: 300, s: 'the sway dies away', al: 'c', px: 18, at: 4 } ] },
        { k: 'q', q: R`A mass whose natural frequency is $2.0\,\text{Hz}$ is pushed by a steady periodic force at $3.0\,\text{Hz}$. After a long time it oscillates at`, qn: "A mass with a natural frequency of two hertz is pushed by a periodic force at three hertz. After a long time, at what frequency does it oscillate?",
          o: [R`$1.0\,\text{Hz}$`, R`$2.0\,\text{Hz}$`, R`$2.5\,\text{Hz}$`, R`$3.0\,\text{Hz}$`], c: 3, a: R`$3.0\,\text{Hz}$, the driver's frequency`,
          w: ['Its own 2 Hz motion gets no energy, so damping kills it', 'What is left follows the driver, at 3 Hz, with a smaller amplitude', '2 Hz is the free motion; 1 Hz is the beat between the two, only while it settles'],
          an: "Three hertz. Its own two hertz motion isn't fed, so it dies out. What's left follows the driver. Two is the popular wrong answer. One is only the beat while it settles." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'A rolling cylinder, a loaded spring', s: [
        { k: 'tip', oly: true, h: 'When the forces are messy, write the energy', p: R`If $E = \tfrac12M\dot q^2 + \tfrac12Kq^2$, then $\omega^2 = \dfrac{K}{M}$. $q$ can be any coordinate: an angle, a level, a position. $M$ and $K$ are whatever multiplies it.`,
          n: "When the forces get messy, skip them. Write the total energy with a single coordinate. What multiplies the speed squared acts as the mass. What multiplies the position squared acts as the spring. Omega squared is spring over mass." },
        { k: 'calc', h: 'A cylinder on a spring', q: R`A solid cylinder of mass $2.0\,\text{kg}$ rolls without slipping. A spring, $k = 75\,\text{N m}^{-1}$, joins its axle to a wall. It is released $0.10\,\text{m}$ from equilibrium. Find the period and its greatest speed.`,
          qn: "A solid cylinder, two kilograms, rolls without slipping, with its axle tied to a wall by a spring of seventy five newtons per metre. It's released ten centimetres out. Find the period and the greatest speed.",
          fig: [
            { t: 'line', x1: 590, y1: 200, x2: 590, y2: 380, col: 'dim', w: 6 }, { t: 'line', x1: 590, y1: 380, x2: 930, y2: 380, col: 'dim', w: 3 },
            ...springX(590, '(780+50*cos(1.8*t))', 320, { at: 0 }, 16, 12),
            { t: 'circle', x: '780+50*cos(1.8*t)', y: 320, r: 60, col: 'gold2', w: 3, at: 0, dur: .01 },
            { t: 'arrow', x1: '780+50*cos(1.8*t)-60*sin(0.8333*cos(1.8*t))', y1: '320+60*cos(0.8333*cos(1.8*t))', x2: '780+50*cos(1.8*t)+60*sin(0.8333*cos(1.8*t))', y2: '320-60*cos(0.8333*cos(1.8*t))', hs: .01, w: 2, col: 'gold2', at: 0, dur: .01 },
            ball('780+50*cos(1.8*t)', 320, 5, 'ink', { at: 0 }),
            { t: 'text', x: 755, y: 440, s: R`rolls: $v = R\,\Omega$`, al: 'c', px: 18, col: 'gold' } ],
          steps: [
            { s: R`$K = \tfrac12mv^2 + \tfrac12\left(\tfrac12mR^2\right)\left(\dfrac vR\right)^2 = \tfrac34mv^2$`, why: 'it moves and it spins; I is a half m R squared for a solid cylinder', n: "It moves and it spins. The spin adds half as much again: three quarters m v squared in all. The radius cancels." },
            { s: R`$E = \tfrac12\left(\tfrac32m\right)v^2 + \tfrac12kx^2$`, why: 'put it in the standard form', n: "So it behaves like a mass of three halves m on the same spring." },
            { s: R`$\omega = \sqrt{\dfrac{k}{\frac32m}} = \sqrt{\dfrac{75}{3.0}} = 5.0\,\text{rad s}^{-1}$`, n: "So omega is the root of seventy five over three: five radians per second.", why: 'K over M' },
            { s: R`$T = \dfrac{2\pi}{5.0} = 1.26\,\text{s}$, $\quad v_{\max} = \omega A = 0.50\,\text{m s}^{-1}$`, why: 'on a smooth floor it would be quicker: 1.03 s', n: "The period is one point two six seconds, and the top speed is omega A: half a metre per second." } ] },
        { k: 'tip', h: '"Show that the motion is simple harmonic"', p: R`1. Say where $x$ is measured from. 2. Find the net force as $-(\text{constant})\,x$. 3. Write: "the acceleration is proportional to the displacement and directed towards the equilibrium position, so the motion is SHM." Step 3 carries a mark.`,
          n: "Say where x is measured from. Get the net force as minus a constant times x. Then write the sentence: proportional to the displacement, and directed towards equilibrium. Leave it out, and you lose a mark." },
        { k: 'xq', ctx: R`A $0.20\,\text{kg}$ load hangs at rest from a light spring, stretching it by $0.049\,\text{m}$. It is pulled down a further $0.030\,\text{m}$ and released. Take $g = 9.81\,\text{m s}^{-2}$.`,
          ctxn: "A zero point two kilogram load hangs from a light spring, stretching it by four point nine centimetres. It's pulled down three centimetres more, and released.",
          parts: [
            { q: 'Show that the load moves with SHM.', m: 3,
              a: [R`M1 At rest $ke = mg$; displaced by $x$, net force $= mg - k(e + x)$`, R`A1 $= -kx$, so $a = -\dfrac kmx$`, 'B1 $a$ is proportional to $x$ and directed towards the equilibrium position, so SHM'],
              an: "One mark for the net force at displacement x. One for minus k x. And one for the sentence: proportional to x, and directed towards equilibrium." },
            { q: 'Find the period, the greatest speed and the greatest tension in the spring.', m: 4,
              a: [R`M1 $k = \dfrac{mg}{e} = \dfrac{(0.20)(9.81)}{0.049} = 40\,\text{N m}^{-1}$`, R`A1 $T = 2\pi\sqrt{m/k} = 0.44\,\text{s}$`, R`A1 $v_{\max} = \omega A = (14.1)(0.030) = 0.42\,\text{m s}^{-1}$`, R`A1 Lowest point: $40(0.049 + 0.030) = 3.2\,\text{N}$`],
              w: R`Using $k \times 0.030$ alone forgets the stretch it already had.`, an: "K is forty newtons per metre, so the period is zero point four four seconds. Omega A gives zero point four two metres per second. The tension is greatest at the bottom: three point two newtons. Remember the stretch it already had." },
            { q: 'The support is now shaken gently up and down, its frequency rising slowly from zero. Describe and explain what happens to the load, and how hanging it in water would change this.', m: 3,
              a: [R`B1 The amplitude grows to a maximum near $2.3\,\text{Hz}$, then falls`, 'B1 The driving frequency then equals the natural frequency: resonance', 'B1 In water: more damping, so a lower, broader peak at a slightly lower frequency'],
              an: "One mark for a peak near two point three hertz. One for why: the driving frequency matches the natural one. And one for the water: more damping, so a lower, broader peak, at a slightly lower frequency." } ] },
        { k: 'sum', p: [R`SHM: $a = -\omega^2x$. Nudge, find the force, divide by the mass`, R`$v = \pm\omega\sqrt{A^2-x^2}$; $T = 2\pi/\omega$, whatever the amplitude`, R`$E = \tfrac12m\omega^2A^2$, passed between $K$ and $U$`, R`Damping: equal fractions in equal times; $Q = \omega_0/2\gamma$`, R`Driven: the driver's frequency; at resonance $Q$ times the static stretch, a quarter cycle behind`],
          n: "So: nudge it, find the force, divide by the mass, and you have omega. The period ignores the amplitude. The energy goes back and forth, and leaks away in equal fractions. Push in time, and it builds to Q times the static stretch. Next time a washing machine starts to walk across the floor, you'll know which curve it's on." },
      ] },
    ],
  });
})();
