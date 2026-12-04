/* Elements lecture — Differentiation from first principles (Pearson Edexcel 9MA0, Pure 7.1–7.3). About 17 minutes. */
(function () {
  const EL = window.EL, C = EL.lec.COL, ease = EL.ease;
  const T = (b, tex, x, y, o) => [b, tex, x, y, o || {}];
  const sq = (x) => x * x;
  /* chord from x to x + h on y = f(x), extended across the view */
  function chord(g, v, f, x, h, col, ext = 2.2) {
    const m = (f(x + h) - f(x)) / h, a = x - ext, b = x + h + ext;
    g.line(v.X(a), v.Y(f(x) + m * (a - x)), v.X(b), v.Y(f(x) + m * (b - x)), col, 3);
    g.dot(v.X(x), v.Y(f(x)), 10, C.gold); g.dot(v.X(x + h), v.Y(f(x + h)), 9, C.pink);
    return m;
  }

  EL.lec.def({ id: 'ma-diff1', topic: 'ma-diff1', title: 'Differentiation from first principles', chapters: [
    ['Speed at an instant', [
      { say: ['Welcome to Elements. This lecture builds the derivative from nothing: from first principles, as the Edexcel specification puts it.',
          'We will find out what a gradient means for a curve, define the derivative as a limit, and use the definition to differentiate x squared, x cubed, and sine x.', 1.5],
        draw: (g, S) => {
          g.text('Differentiation', 800, 360, { size: 92, weight: 600, italic: true, a: S.at(0, 1.2) });
          g.text('from first principles', 800, 450, { size: 44, italic: true, col: C.ink, a: S.at(0, 1.2, 0.4) });
          g.text('Pearson Edexcel 9MA0 · Pure 7', 800, 530, { size: 28, sans: true, col: C.cyan, a: S.at(0, 1.2, 0.8) });
          const v = g.view(-0.5, 3.5, -0.5, 9, 300, 120, 1000, 660);
          g.alpha(0.3, () => { g.plot(v, sq, -0.5, 3, S.at(0, 3), C.blue, 3); const x = 1.5 + Math.sin(S.w * 0.5); const m = 2 * x; g.line(v.X(x - 1), v.Y(x * x - m), v.X(x + 1), v.Y(x * x + m), C.gold, 3); });
        } },
      { say: ['Start with a car. It pulls away from traffic lights, and its distance from the lights, in metres, after t seconds, is s equals t squared.',
          'Its average speed over the first three seconds is easy: it travels nine metres in three seconds, so three metres per second.',
          'But the speedometer does not show an average. At the exact moment t equals three, the speedometer shows one number. What is it?',
          'Speed is distance divided by time. At a single instant, no time passes and no distance is covered. Zero divided by zero tells us nothing.',
          'This puzzle troubled mathematicians for a long time. Newton and Leibniz solved it in the sixteen hundreds, and their answer is calculus. The key word is limit.', 1],
        tex: [T(0, 's = t^2', 80, 14, { size: 1.3 }), T(1, '\\bar v = \\dfrac{9 - 0}{3 - 0} = 3\\ \\text{m/s}', 76, 32), T(3, '\\dfrac{0}{0}\\;?', 76, 54, { cls: 'pink', size: 1.6 })],
        draw: (g, S) => {
          const v = g.view(0, 4, 0, 16, 150, 110, 800, 640);
          g.axes(v, { xl: 't', yl: 's', sx: 1, sy: 4 }); g.plot(v, sq, 0, 4, S.at(0, 3), C.blue);
          if (S.b >= 1) g.line(v.X(0), v.Y(0), v.X(3), v.Y(9), C.cyan, 3, S.at(1, 1.5));
          if (S.b >= 2) g.dot(v.X(3), v.Y(9), 12 + 3 * Math.sin(S.w * 4), C.gold);
          /* the car on a road */
          const tt = (S.w * 0.6) % 4; g.rect(150 + Math.min(1, (tt * tt) / 16) * 760 - 30, 820, 60, 26, C.gold, 'rgba(255,210,122,.4)'); g.line(120, 850, 960, 850, C.dim, 2);
        } }
    ]],
    ['Chords and tangents', [
      { say: ['A straight line has one gradient everywhere: rise over run. A curve does not. Its steepness changes as you move along it.',
          'So what could the gradient of a curve at a point mean? Picture zooming in on the curve, closer and closer, near the point.', 2,
          'Zoom in far enough and the curve looks straight. The gradient of that almost-straight line is what we mean by the gradient of the curve at the point. That line is the tangent.',
          'We cannot measure the tangent directly. But we can measure chords. A chord joins two points on the curve, and its gradient is just rise over run.', 1],
        draw: (g, S) => {
          const z = S.b >= 1 ? Math.pow(0.05, ease(S.since(1) / 7)) : 1, x0 = 3, f = sq;
          const v = g.view(x0 - 3 * z, x0 + 3 * z, 9 - 7 * z, 9 + 7 * z, 200, 100, 1200, 700);
          g.plot(v, f, x0 - 3 * z, x0 + 3 * z, S.at(0, 2), C.blue, 5);
          g.dot(v.X(x0), v.Y(9), 11, C.gold);
          if (S.b >= 2) g.line(v.X(x0 - 3 * z), v.Y(9 - 6 * 3 * z), v.X(x0 + 3 * z), v.Y(9 + 6 * 3 * z), C.gold, 3, S.at(2, 1.5), [14, 10]);
          g.text(z < 0.99 ? `zoom × ${(1 / z).toFixed(0)}` : '', 1360, 790, { sans: true, size: 28, col: C.dim });
        } },
      { say: ['Take the curve y equals x squared and the point where x equals three. Now take a second point, a little further along, at x equals three plus h.',
          'The rise is three plus h, all squared, minus three squared. The run is h. The gradient of the chord is the rise divided by the run.',
          'When h is one, the second point is at four, and the chord has gradient sixteen minus nine, over one: seven.', 1.5,
          'Now slide the second point towards the first. As h shrinks, the chord swings round and settles towards the tangent.', 4,
          'The gradient of the chord settles too. It gets closer and closer to one number. That number is the gradient of the tangent, and so the gradient of the curve at x equals three.', 2],
        tex: [T(1, 'm_{\\text{chord}} = \\dfrac{(3 + h)^2 - 3^2}{h}', 76, 18, { size: 1.05 })],
        draw: (g, S) => {
          const v = g.view(0, 5.2, -2, 25, 140, 90, 900, 740); g.axes(v, { sx: 1, sy: 5 }); g.plot(v, sq, 0, 5, 1, C.blue);
          let h = 1; if (S.b >= 3) h = Math.max(0.02, 1 - ease(S.since(3) / 9) * 0.98);
          const m = chord(g, v, sq, 3, h, C.cyan);
          g.text('h = ' + h.toFixed(3), 1250, 450, { sans: true, size: 36, col: C.pink });
          g.text('gradient = ' + m.toFixed(3), 1250, 510, { sans: true, size: 36, col: C.cyan });
          if (S.b >= 4) g.line(v.X(0.8), v.Y(9 - 6 * 2.2), v.X(5.2), v.Y(9 + 6 * 2.2), C.gold, 2.5, S.at(4), [12, 10]);
        } }
    ]],
    ['The limit', [
      { say: ['Let us watch the numbers. With h equal to one, the chord gradient is seven.',
          'With h equal to nought point one, the second point is at three point one. Three point one squared is nine point six one, so the gradient is nought point six one over nought point one: six point one.',
          'With h equal to nought point nought one, it is six point nought one. With h equal to nought point nought nought one, six point nought nought one.', 1,
          'The pattern is clear. The gradient is six plus h. As h gets closer to zero, the gradient gets as close to six as we like.',
          'We say: the limit, as h tends to zero, of the chord gradient is six. And we define the gradient of the curve at x equals three to be that limit.',
          'Notice we never put h equal to zero. At h equals zero the two points are the same point, and we are back to nought over nought. A limit asks where the values are heading, not what happens at the destination.', 1],
        tex: [T(0, '\\begin{array}{c|c} h & m_{\\text{chord}} \\\\ \\hline 1 & 7 \\end{array}', 30, 30, { until: 1 }),
          T(1, '\\begin{array}{c|c} h & m_{\\text{chord}} \\\\ \\hline 1 & 7 \\\\ 0.1 & 6.1 \\end{array}', 30, 32, { until: 2 }),
          T(2, '\\begin{array}{c|c} h & m_{\\text{chord}} \\\\ \\hline 1 & 7 \\\\ 0.1 & 6.1 \\\\ 0.01 & 6.01 \\\\ 0.001 & 6.001 \\end{array}', 30, 38),
          T(3, 'm_{\\text{chord}} = 6 + h', 72, 30, { size: 1.15 }), T(4, '\\lim_{h \\to 0}\\,(6 + h) = 6', 72, 50, { cls: 'gold box', size: 1.2 }), T(5, 'h \\ne 0', 72, 70, { cls: 'pink' })] },
      { say: ['Now do the same thing at every point at once. Replace the three with a general x.',
          'For a function f, the chord from x to x plus h has gradient f of x plus h, minus f of x, all over h.',
          'The derivative of f, written f dash of x, is the limit of that as h tends to zero. This is the definition of the derivative. Learn it exactly: you may be asked to state it and use it.',
          'In Leibniz notation, the derivative of y with respect to x is written d y by d x. The d stands for a tiny difference: a small change in y divided by a small change in x, in the limit.',
          'Differentiation from first principles means: start from this definition, and do the algebra and the limit yourself, rather than using a rule.', 1],
        tex: [T(1, '\\dfrac{f(x + h) - f(x)}{h}', 50, 26, { size: 1.1 }), T(2, "f'(x) = \\lim_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}", 50, 50, { cls: 'gold box', size: 1.35 }), T(3, '\\dfrac{dy}{dx} = \\lim_{\\delta x \\to 0}\\dfrac{\\delta y}{\\delta x}', 50, 76)] }
    ]],
    ['First principles in practice', [
      { say: ['Let us prove that the derivative of x squared is two x.',
          'f of x is x squared, so f of x plus h is x plus h, all squared, which expands to x squared plus two x h plus h squared.',
          'Subtract f of x. The x squared terms cancel, leaving two x h plus h squared.',
          'Divide by h. Every term has a factor of h, so this gives two x plus h. This step is allowed because h is not zero.',
          'Now let h tend to zero. Two x plus h tends to two x. So f dash of x equals two x.',
          'At x equals three this gives six, exactly the number we found from the table. The definition works.', 1],
        tex: [T(0, 'f(x) = x^2', 50, 9), T(1, 'f(x + h) = x^2 + 2xh + h^2', 50, 21), T(2, 'f(x + h) - f(x) = 2xh + h^2', 50, 34), T(3, '\\dfrac{2xh + h^2}{h} = 2x + h', 50, 49), T(4, "f'(x) = \\lim_{h \\to 0}(2x + h) = 2x", 50, 66, { cls: 'gold box', size: 1.2 }), T(5, "f'(3) = 6\\ \\checkmark", 50, 84)] },
      { say: ['The same method works for x cubed. f of x plus h is x plus h, all cubed. Expand it with the binomial expansion: x cubed plus three x squared h plus three x h squared plus h cubed.',
          'Subtract x cubed and divide by h: three x squared plus three x h plus h squared.',
          'As h tends to zero, the last two terms vanish, because each still contains a factor of h. So the derivative of x cubed is three x squared.',
          'Do you see a pattern? x squared gives two x. x cubed gives three x squared. In general, the binomial expansion of x plus h to the n begins x to the n plus n x to the n minus one h, and every later term has h squared or more.',
          'So the derivative of x to the n is n x to the n minus one. That is the rule you have been using. Now you know where it comes from.',
          'The rule works for any real power n, including negative powers and fractions, though proving that needs more tools.', 1],
        tex: [T(0, '(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3', 50, 12), T(1, '\\dfrac{(x+h)^3 - x^3}{h} = 3x^2 + 3xh + h^2', 50, 28), T(2, '\\dfrac{d}{dx}x^3 = 3x^2', 50, 44, { cls: 'gold' }), T(3, '(x + h)^n = x^n + nx^{n-1}h + \\underbrace{\\tbinom n2 x^{n-2}h^2 + \\cdots}_{\\text{each has } h^2}', 50, 62, { size: 0.95 }), T(4, '\\dfrac{d}{dx}x^n = nx^{n-1}', 50, 82, { cls: 'gold box', size: 1.3 })] },
      { say: ['A typical exam question reads: prove, from first principles, that the derivative of five x squared is ten x.',
          'The marks go for clear steps. Write f of x plus h. Expand. Subtract f of x. Divide by h. And only then take the limit.',
          'Five times x plus h all squared is five x squared plus ten x h plus five h squared. Subtract five x squared: ten x h plus five h squared. Divide by h: ten x plus five h.',
          'Then write limit as h tends to zero of ten x plus five h, equals ten x. Keep writing limit, h tends to zero, on every line until the very last step. Examiners look for it.',
          'Pause, and try one yourself.', 1],
        tex: [T(0, "\\text{Prove } \\tfrac{d}{dx}(5x^2) = 10x", 50, 12), T(2, '\\dfrac{5(x+h)^2 - 5x^2}{h} = \\dfrac{10xh + 5h^2}{h} = 10x + 5h', 50, 36, { size: 0.95 }), T(3, '\\lim_{h \\to 0}(10x + 5h) = 10x', 50, 56, { cls: 'gold' })],
        ask: { q: 'Prove from first principles that the derivative of $f(x) = x^2 - 4x$ is $2x - 4$.', a: '$f(x + h) - f(x) = (x + h)^2 - 4(x + h) - x^2 + 4x = 2xh + h^2 - 4h$. Divide by $h$: $2x + h - 4$. So $f\'(x) = \\lim_{h \\to 0}(2x + h - 4) = 2x - 4$.' } }
    ]],
    ['The gradient function', [
      { say: ['The derivative is not just one number. It is a new function: for each x it gives the gradient of the curve there. So it has a graph of its own.',
          'Let us build it. Take the cubic y equals x cubed minus three x. Move a tangent along the curve, and at each x plot its gradient as a height on a second graph.', 9,
          'Where the curve is rising, the gradient is positive, and the lower graph is above the axis. Where the curve is falling, the gradient is negative.',
          'At the two turning points the tangent is horizontal. Its gradient is zero, so the gradient graph crosses the axis exactly there.',
          'And the gradient graph is a parabola: three x squared minus three. Which is exactly what the rule gives, because the derivative of x cubed minus three x is three x squared minus three.', 1],
        tex: [T(0, 'y = x^3 - 3x', 86, 10), T(4, "\\dfrac{dy}{dx} = 3x^2 - 3", 86, 62, { cls: 'gold' })],
        draw: (g, S) => {
          const f = (x) => x ** 3 - 3 * x, d = (x) => 3 * x * x - 3;
          const v1 = g.view(-2.4, 2.4, -4, 4, 200, 40, 1100, 390), v2 = g.view(-2.4, 2.4, -4, 10, 200, 470, 1100, 400);
          g.axes(v1, { ticks: false }); g.plot(v1, f, -2.4, 2.4, 1, C.blue);
          g.axes(v2, { ticks: false, yl: "y'" });
          const p = S.b >= 1 ? Math.min(1, S.since(1) / 9) : 0, x = -2.3 + 4.6 * p;
          if (S.b >= 1) {
            g.plot(v2, d, -2.3, x, 1, C.gold);
            const m = d(x); g.line(v1.X(x - 0.6), v1.Y(f(x) - 0.6 * m), v1.X(x + 0.6), v1.Y(f(x) + 0.6 * m), C.gold, 3); g.dot(v1.X(x), v1.Y(f(x)), 9, C.gold);
            g.line(v1.X(x), v1.Y(f(x)), v2.X(x), v2.Y(m), 'rgba(255,210,122,.35)', 2, 1, [6, 8]); g.dot(v2.X(x), v2.Y(m), 8, C.gold);
          }
          if (S.b >= 3) [-1, 1].forEach((xx) => { g.dot(v1.X(xx), v1.Y(f(xx)), 11 * S.at(3), C.pink); g.dot(v2.X(xx), v2.Y(0), 11 * S.at(3), C.pink); });
        } }
    ]],
    ['Sine from first principles', [
      { say: ['The specification also asks you to differentiate sine x and cosine x from first principles. Here x must be in radians. You will see why.',
          'Start the same way. The chord gradient is sine of x plus h, minus sine x, all over h.',
          'Expand sine of x plus h with the addition formula: sine x cos h plus cos x sine h.',
          'Group the terms. Sine x times, cos h minus one, over h. Plus cos x times, sine h over h.',
          'So everything depends on two limits: what happens to sine h over h, and to cos h minus one over h, as h tends to zero.', 1],
        tex: [T(1, '\\dfrac{\\sin(x + h) - \\sin x}{h}', 50, 14), T(2, '= \\dfrac{\\sin x\\cos h + \\cos x\\sin h - \\sin x}{h}', 50, 32, { size: 0.95 }), T(3, '= \\sin x\\left(\\dfrac{\\cos h - 1}{h}\\right) + \\cos x\\left(\\dfrac{\\sin h}{h}\\right)', 50, 52, { size: 0.95 }), T(4, '\\dfrac{\\sin h}{h} \\to\\ ? \\qquad \\dfrac{\\cos h - 1}{h} \\to\\ ?', 50, 74, { cls: 'gold' })] },
      { say: ['Look at a unit circle. An angle h, in radians, cuts off an arc of length exactly h, because radians are defined that way. The height of the point is sine h.',
          'As the angle shrinks, the arc and the vertical height become almost the same length. So sine h over h tends to one. This is the small angle approximation: sine h is roughly h.',
          'And cos h is roughly one minus h squared over two. So cos h minus one, over h, is roughly minus h over two, which tends to zero.',
          'Put these in. The first bracket tends to zero, the second to one. So the derivative of sine x is cos x.',
          'In degrees the arc would not equal the angle, and an awkward factor of pi over one hundred and eighty would appear. That is why calculus always uses radians.', 1],
        tex: [T(1, '\\dfrac{\\sin h}{h} \\to 1', 82, 24, { cls: 'gold' }), T(2, '\\cos h \\approx 1 - \\tfrac{h^2}{2} \\;\\Rightarrow\\; \\dfrac{\\cos h - 1}{h} \\to 0', 70, 44, { size: 0.9 }), T(3, '\\dfrac{d}{dx}\\sin x = \\cos x', 76, 66, { cls: 'gold box', size: 1.25 }), T(4, '\\text{radians!}', 76, 86, { cls: 'pink' })],
        draw: (g, S) => {
          const cx = 440, cy = 470, R = 320; g.circle(cx, cy, R, C.dim, 2.5);
          g.line(cx - R - 40, cy, cx + R + 40, cy, C.dim, 2); g.line(cx, cy + R + 40, cx, cy - R - 40, C.dim, 2);
          const h = S.b >= 1 ? 1.1 * Math.pow(0.12, ease(Math.min(1, S.since(1) / 7))) : 1.1;
          const px = cx + R * Math.cos(h), py = cy - R * Math.sin(h);
          g.line(cx, cy, px, py, C.ink, 3); g.line(px, py, px, cy, C.pink, 4);
          const ctx = g.ctx; ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.shadowColor = C.gold; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(cx, cy, R, -h, 0); ctx.stroke(); ctx.restore();
          g.text('h', cx + R + 40, cy - R * Math.sin(h / 2) - 10, { italic: true, col: C.gold, size: 34 });
          g.text('sin h', px - 70, (py + cy) / 2, { italic: true, col: C.pink, size: 30 });
          g.text('sin h / h = ' + (Math.sin(h) / h).toFixed(4), cx, cy + R + 80, { sans: true, size: 30, col: C.cyan });
        } },
      { say: ['The same method, with the formula for cos of x plus h, shows that the derivative of cos x is minus sine x.',
          'Picture both graphs. Where sine x is steepest, at zero, cos x is at its maximum. Where sine x has a peak, cos x is zero. The gradient of sine is cosine.',
          'Pause, and try this yourself: write down the first principles expression for the derivative of cos x, and show where the two special limits are used.', 1],
        tex: [T(0, '\\dfrac{d}{dx}\\cos x = -\\sin x', 50, 12, { cls: 'gold' })],
        draw: (g, S) => {
          const v = g.view(-0.3, 2 * Math.PI + 0.3, -1.4, 1.4, 160, 220, 1280, 520); g.axes(v, { ticks: false });
          g.plot(v, Math.sin, 0, 2 * Math.PI, S.at(0, 2), C.blue); g.plot(v, Math.cos, 0, 2 * Math.PI, S.at(1, 2), C.gold);
          g.text('sin x', v.X(1.6), v.Y(1.22), { italic: true, col: C.blue }); if (S.b >= 1) g.text('cos x', v.X(0.25), v.Y(1.22), { italic: true, col: C.gold, a: S.at(1) });
          if (S.b >= 1) { const x = (S.w * 0.6) % (2 * Math.PI), m = Math.cos(x); g.line(v.X(x - 0.5), v.Y(Math.sin(x) - 0.5 * m), v.X(x + 0.5), v.Y(Math.sin(x) + 0.5 * m), C.pink, 3); g.dot(v.X(x), v.Y(Math.sin(x)), 8, C.pink); g.dot(v.X(x), v.Y(m), 8, C.gold); }
        },
        ask: { q: 'Write the first-principles expression for $\\frac{d}{dx}\\cos x$ and simplify it.', a: '$\\dfrac{\\cos(x + h) - \\cos x}{h} = \\cos x\\left(\\dfrac{\\cos h - 1}{h}\\right) - \\sin x\\left(\\dfrac{\\sin h}{h}\\right) \\to \\cos x \\cdot 0 - \\sin x \\cdot 1 = -\\sin x$.' } }
    ]],
    ['Tangents, normals and turning points', [
      { say: ['Now use the derivative. The tangent to a curve at a point has gradient equal to the derivative there. The normal is the line at right angles to the tangent, so its gradient is minus one over the tangent gradient.',
          'Example. Find the tangent and normal to y equals x squared minus four x plus five at the point where x equals three.',
          'The derivative is two x minus four. At x equals three it is two. The point on the curve is three, two, since nine minus twelve plus five is two.',
          'The tangent: y minus two equals two times x minus three. So y equals two x minus four.',
          'The normal has gradient minus one half: y minus two equals minus a half, times x minus three.', 1],
        tex: [T(1, 'y = x^2 - 4x + 5,\\quad x = 3', 74, 12), T(2, "\\dfrac{dy}{dx} = 2x - 4 = 2", 74, 26), T(3, '\\text{tangent: } y = 2x - 4', 74, 42, { cls: 'gold' }), T(4, '\\text{normal: } y - 2 = -\\tfrac12(x - 3)', 74, 58, { cls: 'cyan' })],
        draw: (g, S) => {
          const f = (x) => x * x - 4 * x + 5, v = g.view(-0.5, 6, -1, 9, 120, 120, 760, 680); g.axes(v, { sx: 1, sy: 2 }); g.plot(v, f, -0.4, 5.6, S.at(0, 2), C.blue);
          if (S.b >= 2) g.dot(v.X(3), v.Y(2), 11, C.gold);
          if (S.b >= 3) g.line(v.X(0.5), v.Y(-3), v.X(5.5), v.Y(7), C.gold, 3, S.at(3, 1.4));
          if (S.b >= 4) g.line(v.X(-0.4), v.Y(2 + 1.7), v.X(6), v.Y(2 - 1.5), C.cyan, 3, S.at(4, 1.4));
        } },
      { say: ['At a turning point the tangent is horizontal, so the derivative is zero. Points where the derivative is zero are called stationary points.',
          'To tell a maximum from a minimum, differentiate again. The second derivative measures how the gradient is changing. If it is positive at a stationary point, the gradient is increasing through zero, from negative to positive: a minimum.',
          'If it is negative there, the gradient goes from positive to negative: a maximum.',
          'For y equals x cubed minus three x: the derivative three x squared minus three is zero at x equals plus or minus one. The second derivative is six x. At one it is six, positive, a minimum. At minus one it is minus six, negative, a maximum.',
          'The second derivative also tells you the shape. Where it is positive the curve is convex, bending upwards; where it is negative, concave. Where it changes sign is a point of inflection.', 1],
        tex: [T(0, "f'(x) = 0", 76, 14, { cls: 'gold' }), T(1, "f''(x) > 0 \\Rightarrow \\text{minimum}", 76, 30), T(2, "f''(x) < 0 \\Rightarrow \\text{maximum}", 76, 44), T(3, "f''(x) = 6x", 76, 60, { cls: 'cyan' })],
        draw: (g, S) => {
          const f = (x) => x ** 3 - 3 * x, v = g.view(-2.3, 2.3, -3.5, 3.5, 120, 110, 840, 680); g.axes(v, { ticks: false }); g.plot(v, f, -2.2, 2.2, 1, C.blue);
          [[-1, C.pink, 'max'], [1, C.green, 'min']].forEach(([x, c, l], k) => { if (S.b >= 1 + k) { g.dot(v.X(x), v.Y(f(x)), 11, c); g.line(v.X(x - 0.6), v.Y(f(x)), v.X(x + 0.6), v.Y(f(x)), c, 3); g.text(l, v.X(x), v.Y(f(x)) + (k ? 44 : -44), { sans: true, col: c, size: 30 }); } });
        } },
      { say: ['The sign of the derivative also tells you where a function is increasing or decreasing. If f dash of x is positive on an interval, the function is increasing there; if it is negative, decreasing.',
          'Here is an exam-style question. A curve has equation y equals two x cubed minus nine x squared plus twelve x minus four. Find the coordinates of its stationary points and determine their nature.',
          'Differentiate: d y by d x equals six x squared minus eighteen x plus twelve. Set it equal to zero and divide by six: x squared minus three x plus two equals zero, so x minus one, times x minus two, equals zero.',
          'So x equals one or x equals two. Substitute back into the original equation, not the derivative: at x equals one, y equals two minus nine plus twelve minus four, which is one. At x equals two, y equals sixteen minus thirty six plus twenty four minus four, which is zero.',
          'The second derivative is twelve x minus eighteen. At x equals one it is minus six, negative, so one, one is a maximum. At x equals two it is six, positive, so two, nought is a minimum.',
          'And between one and two the derivative is negative, so the curve is decreasing there. Always finish by stating the coordinates and the nature of each point clearly.', 1],
        tex: [T(1, 'y = 2x^3 - 9x^2 + 12x - 4', 72, 12), T(2, "\\dfrac{dy}{dx} = 6x^2 - 18x + 12 = 0", 72, 26, { size: 0.95 }), T(2, '(x - 1)(x - 2) = 0', 72, 39, { size: 0.9 }), T(3, '(1, 1),\\quad (2, 0)', 72, 52, { cls: 'gold' }), T(4, "\\dfrac{d^2y}{dx^2} = 12x - 18", 72, 66, { size: 0.95 }), T(4, '(1, 1)\\ \\text{max},\\quad (2, 0)\\ \\text{min}', 72, 80, { cls: 'gold box' })],
        draw: (g, S) => {
          const f = (x) => 2 * x ** 3 - 9 * x * x + 12 * x - 4, v = g.view(-0.2, 3, -2.5, 3, 110, 110, 780, 680); g.axes(v, { sx: 1, sy: 1 }); g.plot(v, f, -0.1, 2.9, S.at(1, 2.5), C.blue);
          if (S.b >= 3) { g.dot(v.X(1), v.Y(1), 11, C.pink); g.dot(v.X(2), v.Y(0), 11, C.green); }
          if (S.b >= 5) g.plot(v, f, 1, 2, 1, C.gold, 6);
        } }
    ]],
    ['Summary', [
      { say: ['To finish. The gradient of a curve at a point is the gradient of its tangent, and we reach the tangent as the limit of chords.',
          'The derivative is defined as the limit, as h tends to zero, of f of x plus h minus f of x, all over h. Know this definition by heart.',
          'From first principles: write f of x plus h, expand, subtract, divide by h, and only then let h tend to zero.',
          'This gives the power rule, n x to the n minus one, and, using the small angle limits in radians, the derivatives of sine and cosine.',
          'The derivative gives tangents, normals and stationary points, and the second derivative sorts the maximum from the minimum.',
          'Now try the practice questions on this page. They are generated fresh each time, so you can keep going until it feels easy.', 2],
        tex: [T(1, "f'(x) = \\lim_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}", 50, 20, { cls: 'gold box', size: 1.2 }), T(3, '\\tfrac{d}{dx}x^n = nx^{n-1}\\qquad \\tfrac{d}{dx}\\sin x = \\cos x\\qquad \\tfrac{d}{dx}\\cos x = -\\sin x', 50, 46), T(4, "m_{\\text{normal}} = -\\dfrac{1}{f'(a)}\\qquad f'(x) = 0 \\text{ at stationary points}", 50, 68, { size: 0.9 })] }
    ]]
  ] });
})();
