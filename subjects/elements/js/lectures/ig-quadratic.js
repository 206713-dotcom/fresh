/* Elements lecture — Quadratic equations (Cambridge IGCSE 0580, E2.5). About 17 minutes. */
(function () {
  const EL = window.EL, C = EL.lec.COL, ease = EL.ease, clamp = EL.clamp;
  const T = (b, tex, x, y, o) => [b, tex, x, y, o || {}];
  /* the ball: h = 2 + 9t − 5t² */
  const ball = (t) => 2 + 9 * t - 5 * t * t;

  function title(g, S, big, small) {
    g.text(big, 800, 380, { size: 92, weight: 600, italic: true, a: S.at(0, 1.2) });
    g.text(small, 800, 480, { size: 30, sans: true, col: C.cyan, a: S.at(0, 1.2, 0.5) });
    const v = g.view(-3, 3, -1, 9, 300, 120, 1000, 660);
    g.alpha(0.35 * S.at(0, 2), () => g.plot(v, (x) => x * x, -3, 3, S.at(0, 3), C.blue, 3));
  }

  EL.lec.def({ id: 'ig-quadratic', topic: 'ig-quadratic', title: 'Quadratic equations', chapters: [
    ['Why quadratics?', [
      { say: ['Welcome to Elements. This lecture is about quadratic equations: what they are, what their graphs look like, and three different ways to solve them.',
          'By the end you will be able to solve any quadratic you meet in an IGCSE paper. You will also know which method to choose, and why each one works.', 1.5],
        draw: (g, S) => title(g, S, 'Quadratic equations', 'Cambridge IGCSE 0580 · E2.5') },
      { say: ['Start with a question. A ball is thrown upwards from the top of a wall. Its height in metres, t seconds later, is h equals two, plus nine t, minus five t squared.',
          'When does it hit the ground? The ground is where the height is zero. So we need the value of t that makes two plus nine t minus five t squared equal to zero.',
          'There is a t squared in it. That single squared term is what makes this a quadratic equation, and it is why our usual method is not enough on its own.',
          'A quadratic is any expression of the form a x squared plus b x plus c, where a, b and c are numbers, and a is not zero. If a were zero there would be no squared term, and the graph would just be a straight line.', 1],
        tex: [T(0, 'h = 2 + 9t - 5t^2', 76, 18), T(1, '2 + 9t - 5t^2 = 0', 76, 32), T(3, 'ax^2 + bx + c,\\qquad a \\ne 0', 50, 88, { size: 1.15 })],
        draw: (g, S) => {
          const v = g.view(0, 2.3, 0, 7, 140, 110, 780, 600);
          g.axes(v, { xl: 't', yl: 'h', sx: 0.5, sy: 1, a: S.at(0) });
          g.rect(v.X(0) - 70, v.Y(2), 60, v.Y(0) - v.Y(2), C.dim, 'rgba(120,170,255,.12)');
          g.plot(v, ball, 0, 2, S.at(0, 4), C.blue, 4);
          const tt = (S.w * 0.55) % 2.6; if (tt < 2) g.dot(v.X(tt), v.Y(ball(tt)), 13, C.gold);
          if (S.b >= 1) g.dot(v.X(2), v.Y(0), 10 + 3 * Math.sin(S.w * 4), C.pink);
          if (S.b >= 1) g.text('lands: h = 0', v.X(2), v.Y(0) - 50, { italic: true, col: C.pink, size: 30, a: S.at(1) });
        } }
    ]],
    ['The parabola', [
      { say: ['Before solving anything, let us look at what a quadratic looks like. The simplest one is y equals x squared.',
          'Take some values. When x is zero, y is zero. When x is one, y is one. When x is two, y is four. When x is three, y is nine.',
          'Now the negative values. Minus one squared is one. Minus two squared is four. Minus three squared is nine. The same heights again.',
          'So the graph is symmetrical. The y axis is a mirror line, called the line of symmetry, and the lowest point, here at the origin, is called the vertex, or turning point.',
          'This curve is called a parabola. Every quadratic graph is a parabola: the same shape, perhaps stretched, flipped or moved.', 1.5],
        tex: [T(0, 'y = x^2', 80, 16, { size: 1.3 })],
        draw: (g, S) => {
          const v = g.view(-3.6, 3.6, -1, 10, 260, 90, 1080, 740);
          g.axes(v, { a: S.at(0) });
          [0, 1, 2, 3].forEach((x, k) => S.at(1, 0.5, k * 0.6) > 0 && g.dot(v.X(x), v.Y(x * x), 9, C.gold));
          [-1, -2, -3].forEach((x, k) => S.at(2, 0.5, k * 0.6) > 0 && g.dot(v.X(x), v.Y(x * x), 9, C.cyan));
          g.plot(v, (x) => x * x, -3.2, 3.2, S.at(3, 2.5), C.blue);
          if (S.b >= 3) { g.line(v.X(0), v.Y(-0.8), v.X(0), v.Y(9.8), C.pink, 3, S.at(3, 1.5), [12, 10]); g.dot(v.X(0), v.Y(0), 12, C.pink); }
          if (S.b >= 4) g.text('parabola', v.X(2.6), v.Y(5), { italic: true, size: 40, col: C.blue, a: S.at(4) });
        } },
      { say: ['The number in front of x squared controls the shape. Watch what happens as a changes.', 3,
          'When a is bigger than one, the parabola is narrower. Between zero and one, it is wider. And when a is negative, the parabola turns upside down, like a hill instead of a valley.', 2,
          'That matches the ball. Its height had minus five t squared in it: a negative a. So its graph is a hill: up, over the top, and down.',
          'Now move it. The graph of y equals x minus two, all squared, minus three, is the same parabola slid two to the right and three down. Its vertex is at the point two, minus three.',
          'Keep this picture in mind. Solving a x squared plus b x plus c equals zero means finding where the parabola crosses the x axis, because that is where y is zero.',
          'And a parabola can cross the axis twice, touch it once, or miss it completely. So a quadratic equation has two solutions, one, or none. We will meet all three.', 1],
        tex: [T(0, 'y = ax^2', 82, 14, { until: 4, size: 1.2 }), T(4, 'y = (x-2)^2 - 3', 80, 14, { size: 1.2 })],
        draw: (g, S) => {
          if (S.b < 7) {
            const v = g.view(-4.5, 4.5, -5, 8, 250, 80, 1100, 760); g.axes(v);
            let a = 1;
            if (S.b >= 1) a = 1 + 1.5 * Math.sin(S.since(1) * 0.9) ** 2;
            if (S.b >= 3) { const u = (S.since(3) * 0.45) % 3; a = u < 1 ? EL.lerp(2.2, 0.35, ease(u)) : u < 2 ? EL.lerp(0.35, -1, ease(u - 1)) : EL.lerp(-1, 2.2, ease(u - 2)); }
            if (S.b >= 5) a = 1;
            const sx = S.b >= 5 ? 2 * S.at(5, 2) : 0, sy = S.b >= 5 ? -3 * S.at(5, 2) : 0;
            g.plot(v, (x) => a * (x - sx) ** 2 + sy, -4.5, 4.5, 1, a < 0 ? C.pink : C.blue);
            if (S.b < 5) g.text('a = ' + a.toFixed(2), 1250, 760, { sans: true, size: 34, col: C.gold });
            if (S.b >= 5) g.dot(v.X(sx), v.Y(sy), 11, C.gold);
            if (S.b >= 6) [2 - Math.sqrt(3), 2 + Math.sqrt(3)].forEach((x) => g.dot(v.X(x), v.Y(0), 10 * S.at(6), C.pink));
          } else {
            [[-1, (x) => x * x - 2, '2 solutions'], [0, (x) => x * x, '1 solution'], [1, (x) => x * x + 1.5, 'no solutions']].forEach(([k, f, lab], j) => {
              const p = S.at(7, 1, j * 0.8), v = g.view(-2.4, 2.4, -3, 5, 120 + j * 480, 220, 400, 460);
              g.alpha(p, () => { g.axes(v, { ticks: false, xl: '', yl: '' }); g.plot(v, f, -2.4, 2.4, p, C.blue); g.text(lab, v.X(0), 760, { sans: true, size: 32, col: C.cyan });
                if (k < 0) [-Math.SQRT2, Math.SQRT2].forEach((x) => g.dot(v.X(x), v.Y(0), 9, C.gold)); if (k === 0) g.dot(v.X(0), v.Y(0), 9, C.gold); });
            });
          }
        } }
    ]],
    ['Solving by factorising', [
      { say: ['The first method rests on one simple fact about multiplication. If two numbers multiply to give zero, then at least one of them must be zero.',
          'So if we can write a quadratic as one bracket times another, the equation splits into two easy linear equations.',
          'For example: x minus two, times x plus five, equals zero. Either x minus two is zero, which gives x equals two; or x plus five is zero, which gives x equals minus five.',
          'Check it on the graph. The parabola y equals x minus two, times x plus five, crosses the x axis at exactly two and minus five. The algebra and the picture agree.', 1.5],
        tex: [T(0, 'AB = 0 \\;\\Longrightarrow\\; A = 0 \\;\\text{ or }\\; B = 0', 50, 14, { size: 1.2 }), T(2, '(x-2)(x+5) = 0', 25, 40), T(2, 'x - 2 = 0 \\;\\text{ or }\\; x + 5 = 0', 25, 54), T(2, 'x = 2 \\;\\text{ or }\\; x = -5', 25, 68, { cls: 'gold' })],
        draw: (g, S) => {
          if (S.b < 3) return;
          const v = g.view(-7, 4, -14, 8, 820, 220, 680, 600); const f = (x) => (x - 2) * (x + 5);
          g.axes(v, { sx: 2, sy: 4, a: S.at(3) }); g.plot(v, f, -7, 4, S.at(3, 2.5), C.blue);
          [2, -5].forEach((x, k) => S.at(3, 0.4, 2 + k * 0.5) > 0 && g.dot(v.X(x), v.Y(0), 11, C.gold));
        } },
      { say: ['But equations rarely arrive already factorised. Usually you are given something like x squared plus seven x plus twelve equals zero, and you have to find the brackets yourself.',
          'Here is a way to see it. Think of x squared plus seven x plus twelve as an area made of tiles: one big x by x square, seven long x by one strips, and twelve small unit squares.',
          'If we can arrange all of the tiles into a single rectangle, then its width and its height are the two brackets.', 1,
          'Put the strips along two sides of the square: three down one side and four along the other. The corner then needs a three by four block, which is exactly twelve unit squares. It fits.',
          'So the rectangle is x plus three wide and x plus four tall. x squared plus seven x plus twelve equals x plus three, times x plus four.',
          'Notice what made it work. Three and four add to seven, the middle number, and multiply to twelve, the last number. That is the rule you use every time: find two numbers that multiply to c and add to b.',
          'Then the solutions are x equals minus three and x equals minus four. Be careful with the signs: x plus three is zero when x is minus three, not three.', 1],
        tex: [T(0, 'x^2 + 7x + 12 = 0', 50, 9, { size: 1.15 }), T(4, 'x^2 + 7x + 12 = (x+3)(x+4)', 74, 40), T(5, '3 + 4 = 7,\\qquad 3 \\times 4 = 12', 74, 56, { cls: 'gold' }), T(6, 'x = -3 \\;\\text{ or }\\; x = -4', 74, 72)],
        draw: (g, S) => {
          const s = 260, u = 34, x0 = 220, y0 = 260, p = S.at(3, 2.4), q = 1 - S.at(1, 0.01) * 0 ;
          const show = S.at(1, 1);
          g.alpha(show, () => {
            /* the big square */
            g.rect(x0, y0, s, s, C.blue, 'rgba(90,169,255,.25)'); g.text('x²', x0 + s / 2, y0 + s / 2, { italic: true, size: 46 });
            /* seven strips: 4 go right (vertical strips), 3 go below (horizontal strips) */
            for (let k = 0; k < 7; k++) {
              const right = k < 4, j = right ? k : k - 4;
              const sx = x0 + s + 40 + k * (u + 10), sy = y0 - 120;       /* start: a row of upright strips above */
              const ex = right ? x0 + s + j * u : x0, ey = right ? y0 : y0 + s + j * u;
              const X = EL.lerp(sx, ex, p), Y = EL.lerp(sy, ey, p);
              const w = right ? u : EL.lerp(u, s, p), h = right ? s : EL.lerp(s, u, p);
              g.rect(X, Y, w, h, C.cyan, 'rgba(124,231,255,.16)');
            }
            /* twelve unit squares */
            for (let k = 0; k < 12; k++) {
              const i = k % 4, j = Math.floor(k / 4), sx = 1100 + (k % 6) * (u + 8), sy = 150 + Math.floor(k / 6) * (u + 8);
              const X = EL.lerp(sx, x0 + s + i * u, p), Y = EL.lerp(sy, y0 + s + j * u, p);
              g.rect(X, Y, u, u, C.gold, 'rgba(255,210,122,.25)');
            }
          });
          if (S.b >= 4) { const a = S.at(4); g.text('x + 4', x0 + (s + 4 * u) / 2, y0 - 40, { italic: true, size: 36, col: C.gold, a }); g.text('x + 3', x0 - 70, y0 + (s + 3 * u) / 2, { italic: true, size: 36, col: C.gold, a }); }
        } },
      { say: ['Now with negative numbers. Solve x squared minus x minus six equals zero.',
          'We need two numbers that multiply to minus six and add to minus one. A negative product means one number is positive and one is negative. Try minus three and plus two: they multiply to minus six, and add to minus one.',
          'So it factorises as x minus three, times x plus two, and the solutions are x equals three or x equals minus two.', 1,
          'When the number in front of x squared is not one, there is one extra step. Go back to the ball. We needed two plus nine t minus five t squared equals zero.',
          'First tidy it up. Multiply every term by minus one and reorder, so that the t squared term is positive: five t squared, minus nine t, minus two, equals zero.',
          'Multiply a and c. Five times minus two is minus ten. Now find two numbers that multiply to minus ten and add to minus nine. They are minus ten and plus one.',
          'Use them to split the middle term: five t squared minus ten t, plus t minus two. Then factorise in pairs: five t, times t minus two, plus one, times t minus two.',
          'Both pairs contain t minus two, so the whole expression is five t plus one, times t minus two.',
          'So t equals two, or t equals minus one fifth. A time of minus one fifth of a second is before the ball was thrown, so we reject it. The ball lands after exactly two seconds.',
          'That last step matters. A quadratic gives every number that satisfies the equation. You still have to ask whether each one makes sense in the real situation.', 1],
        tex: [T(0, 'x^2 - x - 6 = 0', 28, 14), T(1, '(-3) \\times 2 = -6,\\quad (-3) + 2 = -1', 28, 26, { size: 0.85 }), T(2, '(x-3)(x+2) = 0 \\Rightarrow x = 3 \\text{ or } -2', 28, 38, { size: 0.85 }),
          T(5, '5t^2 - 9t - 2 = 0', 72, 14), T(6, 'ac = -10:\\quad -10 + 1 = -9', 72, 26, { size: 0.85 }), T(7, '5t^2 - 10t + t - 2', 72, 38, { size: 0.85 }), T(7, '5t(t - 2) + 1(t - 2)', 72, 50, { size: 0.85 }), T(8, '(5t + 1)(t - 2) = 0', 72, 62, { cls: 'gold' }), T(9, 't = 2 \\quad (t = -\\tfrac15 \\text{ rejected})', 72, 76)],
        draw: (g, S) => {
          if (S.b >= 9) { const v = g.view(-0.4, 2.3, -2, 7, 140, 520, 620, 330); g.axes(v, { ticks: false, xl: 't', yl: 'h', a: S.at(9) }); g.plot(v, ball, -0.3, 2.1, S.at(9, 2), C.blue, 3.5); g.dot(v.X(2), v.Y(0), 9, C.gold); g.dot(v.X(-0.2), v.Y(0), 8, C.pink); }
        } },
      { say: ['Your turn. Pause here and solve x squared plus two x minus fifteen equals zero by factorising. The answer appears when you continue.', 1],
        tex: [T(0, 'x^2 + 2x - 15 = 0', 50, 45, { size: 1.6 })],
        ask: { q: 'Solve $x^2 + 2x - 15 = 0$ by factorising.', a: 'Two numbers that multiply to $-15$ and add to $2$: $5$ and $-3$. So $(x + 5)(x - 3) = 0$, giving $x = -5$ or $x = 3$.' } }
    ]],
    ['Completing the square', [
      { say: ['Factorising is quick, but it only works when the numbers are friendly. Try x squared plus six x plus two equals zero. We need two numbers that multiply to two and add to six. No whole numbers do that.',
          'Yet the graph shows that the equation does have solutions. The parabola crosses the x axis twice, at about minus five point six and minus nought point four. They are just not whole numbers.',
          'So we need a method that always works. It is called completing the square, and once again a picture explains it.', 1],
        tex: [T(0, 'x^2 + 6x + 2 = 0', 50, 12, { size: 1.2 })],
        draw: (g, S) => {
          const v = g.view(-7, 1.5, -8, 6, 260, 150, 1080, 680), f = (x) => x * x + 6 * x + 2;
          g.axes(v, { sx: 1, sy: 2, a: S.at(0) }); g.plot(v, f, -7, 1.2, S.at(1, 2.5), C.blue);
          [-3 - Math.sqrt(7), -3 + Math.sqrt(7)].forEach((x, k) => S.at(1, 0.5, 2 + k * 0.4) > 0 && g.dot(v.X(x), v.Y(0), 11, C.gold));
        } },
      { say: ['Take x squared plus six x. Draw it as an x by x square, together with a strip six wide.', 1,
          'Cut the strip in half, into two strips of width three. Put one on the right of the square and one underneath.', 2,
          'It is almost a bigger square, x plus three on each side. Only the corner is missing: a three by three square, with area nine.',
          'So x squared plus six x is the big square, x plus three all squared, minus the missing nine.',
          'In general: halve the coefficient of x, write the bracket squared, and subtract the square of that half. x squared plus b x equals x plus b over two, all squared, minus b over two, squared.', 1.5],
        tex: [T(3, 'x^2 + 6x = (x + 3)^2 - 9', 72, 46, { cls: 'gold' }), T(4, 'x^2 + bx = \\left(x + \\tfrac{b}{2}\\right)^2 - \\left(\\tfrac{b}{2}\\right)^2', 72, 66)],
        draw: (g, S) => {
          const s = 300, u = 30, x0 = 200, y0 = 220, p = S.at(1, 2.5);
          g.rect(x0, y0, s, s, C.blue, 'rgba(90,169,255,.25)'); g.text('x²', x0 + s / 2, y0 + s / 2, { italic: true, size: 50, a: S.at(0) });
          /* strip of width 6u to the right, splitting into two 3u strips */
          const R = [x0 + s, y0, 3 * u, s], Bfrom = [x0 + s + 3 * u, y0, 3 * u, s], Bto = [x0, y0 + s, s, 3 * u];
          g.rect(...R, C.cyan, 'rgba(124,231,255,.18)');
          g.rect(EL.lerp(Bfrom[0], Bto[0], p), EL.lerp(Bfrom[1], Bto[1], p), EL.lerp(Bfrom[2], Bto[2], p), EL.lerp(Bfrom[3], Bto[3], p), C.cyan, 'rgba(124,231,255,.18)');
          g.text(S.b < 1 ? '6x' : '3x', x0 + s + 45, y0 + s / 2, { italic: true, size: 32, col: C.cyan });
          if (S.b >= 2) { const a = 0.5 + 0.5 * Math.sin(S.w * 3); g.rect(x0 + s, y0 + s, 3 * u, 3 * u, C.pink, `rgba(255,143,177,${0.15 + 0.2 * a})`); g.text('9', x0 + s + 45, y0 + s + 45, { size: 30, col: C.pink }); }
          if (S.b >= 2) { g.text('x + 3', x0 + (s + 3 * u) / 2, y0 - 36, { italic: true, size: 34, col: C.gold, a: S.at(2) }); g.text('x + 3', x0 - 66, y0 + (s + 3 * u) / 2, { italic: true, size: 34, col: C.gold, a: S.at(2) }); }
        } },
      { say: ['Now solve the equation. Replace x squared plus six x by x plus three all squared, minus nine. The equation becomes x plus three squared, minus nine, plus two, equals zero.',
          'Tidy the numbers. x plus three squared, minus seven, equals zero. So x plus three, squared, equals seven.',
          'Now take the square root of both sides, and do not forget that seven has two square roots, a positive one and a negative one. x plus three equals plus or minus root seven.',
          'Subtract three. x equals minus three plus root seven, or minus three minus root seven. To two decimal places, that is minus nought point three five, and minus five point six five: exactly where the graph crossed.',
          'The plus or minus sign is where the two solutions come from. Leaving it out is the most common way to lose a mark here.', 1],
        tex: [T(0, '(x+3)^2 - 9 + 2 = 0', 50, 16), T(1, '(x + 3)^2 = 7', 50, 30), T(2, 'x + 3 = \\pm\\sqrt{7}', 50, 44), T(3, 'x = -3 \\pm \\sqrt 7', 50, 58, { cls: 'gold', size: 1.2 }), T(3, 'x \\approx -0.35 \\;\\text{ or }\\; x \\approx -5.65', 50, 72), T(4, '\\pm', 50, 88, { cls: 'pink', size: 1.6 })] },
      { say: ['Completing the square gives a bonus. In the form x plus three squared minus seven, you can read off the turning point straight away.',
          'A square is never negative. So x plus three, squared, is smallest, zero, when x is minus three, and then y is minus seven. The vertex is at minus three, minus seven.',
          'In general, y equals x plus p all squared, plus q, has its turning point at minus p, q. Notice the change of sign on the x coordinate.',
          1],
        tex: [T(0, 'y = (x+3)^2 - 7', 78, 16, { size: 1.15 }), T(2, 'y = (x + p)^2 + q \\;\\Rightarrow\\; \\text{vertex } (-p,\\, q)', 66, 86, { cls: 'gold' })],
        draw: (g, S) => {
          const v = g.view(-7.5, 1.5, -8.5, 6, 160, 110, 900, 620), f = (x) => (x + 3) ** 2 - 7;
          g.axes(v, { sx: 1, sy: 2 }); g.plot(v, f, -7.5, 1.5, 1, C.blue);
          if (S.b >= 1) { const a = S.at(1, 1.5); g.line(v.X(-3), v.Y(0), v.X(-3), v.Y(-7), C.pink, 3, a, [10, 8]); g.dot(v.X(-3), v.Y(-7), 12, C.gold); g.text('(−3, −7)', v.X(-3) + 120, v.Y(-7), { size: 34, col: C.gold, a }); }
        } },
      { say: ['If the number in front of x squared is not one, divide the whole equation by it first, then complete the square as before.',
          'Try this one. Pause, and write x squared minus eight x plus five in the form x plus p, all squared, plus q. Then give the coordinates of the turning point of its graph.', 1],
        tex: [T(1, 'x^2 - 8x + 5 = (x + p)^2 + q', 50, 45, { size: 1.4 })],
        ask: { q: 'Write $x^2 - 8x + 5$ in the form $(x + p)^2 + q$, and give the turning point of $y = x^2 - 8x + 5$.', a: 'Half of $-8$ is $-4$: $x^2 - 8x + 5 = (x - 4)^2 - 16 + 5 = (x - 4)^2 - 11$. The turning point is $(4, -11)$.' } }
    ]],
    ['The quadratic formula', [
      { say: ['Completing the square always works. So let us do it once and for all, with letters instead of numbers. The result is a formula you can use on any quadratic.',
          'Start from a x squared plus b x plus c equals zero. Divide every term by a.',
          'Complete the square on the first two terms. x plus b over two a, all squared, minus b squared over four a squared, plus c over a, equals zero.',
          'Move the constant terms to the right, and put them over a common denominator. x plus b over two a, all squared, equals b squared minus four a c, all over four a squared.',
          'Square root both sides, keeping the plus or minus. The square root of four a squared is two a.',
          'Finally, subtract b over two a. x equals minus b, plus or minus the square root of b squared minus four a c, all over two a. That is the quadratic formula.',
          'It is not magic, and it is not just something to memorise. It is completing the square, done once, in general.', 1.5],
        tex: [T(0, 'ax^2 + bx + c = 0', 50, 9), T(1, 'x^2 + \\tfrac{b}{a}x + \\tfrac{c}{a} = 0', 50, 21), T(2, '\\left(x + \\tfrac{b}{2a}\\right)^2 - \\tfrac{b^2}{4a^2} + \\tfrac{c}{a} = 0', 50, 34), T(3, '\\left(x + \\tfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}', 50, 49), T(4, 'x + \\tfrac{b}{2a} = \\pm\\dfrac{\\sqrt{b^2 - 4ac}}{2a}', 50, 64), T(5, 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', 50, 82, { cls: 'gold box', size: 1.35 })] },
      { say: ['Use it on two x squared, minus three x, minus four, equals zero. Write down a, b and c first, with their signs. a is two, b is minus three, c is minus four.',
          'Substitute carefully, with brackets around the negative numbers. x equals minus, minus three, plus or minus the square root of minus three squared, minus four, times two, times minus four, all over four.',
          'Minus minus three is plus three. Inside the root, nine plus thirty two is forty one. So x equals three, plus or minus root forty one, over four.',
          'On a calculator that is two point three five, or minus nought point eight five, to two decimal places.',
          'Write down the substituted formula before you press any buttons. If you then slip on the calculator, the method mark is still yours.', 1],
        tex: [T(0, '2x^2 - 3x - 4 = 0', 50, 12), T(0, 'a = 2,\\; b = -3,\\; c = -4', 50, 24, { cls: 'cyan' }), T(1, 'x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4(2)(-4)}}{2(2)}', 50, 42), T(2, 'x = \\dfrac{3 \\pm \\sqrt{41}}{4}', 50, 62), T(3, 'x \\approx 2.35 \\;\\text{ or }\\; x \\approx -0.85', 50, 78, { cls: 'gold' })] },
      { say: ['Look again at the part under the square root: b squared minus four a c. It decides how many solutions there are, so it has its own name: the discriminant.',
          'If it is positive, there are two different square roots, plus and minus, and so two solutions. The parabola crosses the axis twice.',
          'If it is zero, plus zero and minus zero are the same, so the two solutions merge into one. The parabola just touches the axis at its vertex.',
          'If it is negative, there is no real square root at all, and so no real solutions. The parabola never reaches the axis.',
          'So before you solve anything, b squared minus four a c tells you what to expect. This idea comes back strongly at A Level.', 1],
        tex: [T(0, '\\Delta = b^2 - 4ac', 50, 12, { size: 1.3 }), T(1, '\\Delta > 0', 19, 30, { cls: 'gold' }), T(2, '\\Delta = 0', 50, 30, { cls: 'gold' }), T(3, '\\Delta < 0', 81, 30, { cls: 'gold' })],
        draw: (g, S) => {
          [[(x) => x * x - 2, 1], [(x) => (x - 0.5) ** 2, 2], [(x) => x * x + 1.4, 3]].forEach(([f, k], j) => {
            const p = S.at(k, 1.5), v = g.view(-2.4, 2.4, -2.5, 5, 90 + j * 490, 340, 440, 460);
            g.alpha(p, () => { g.axes(v, { ticks: false, xl: '', yl: '' }); g.plot(v, f, -2.4, 2.4, p, C.blue);
              if (j === 0) [-Math.SQRT2, Math.SQRT2].forEach((x) => g.dot(v.X(x), v.Y(0), 10, C.gold)); if (j === 1) g.dot(v.X(0.5), v.Y(0), 10 + 3 * Math.sin(S.w * 4), C.gold); });
          });
        } },
      { say: ['Pause, and use the formula. Solve three x squared plus five x minus one equals zero, giving your answers to two decimal places.', 1],
        tex: [T(0, '3x^2 + 5x - 1 = 0', 50, 45, { size: 1.6 })],
        ask: { q: 'Solve $3x^2 + 5x - 1 = 0$, giving your answers to 2 decimal places.', a: '$a = 3,\\ b = 5,\\ c = -1$: $x = \\dfrac{-5 \\pm \\sqrt{25 + 12}}{6} = \\dfrac{-5 \\pm \\sqrt{37}}{6}$, so $x = 0.18$ or $x = -1.85$.' } }
    ]],
    ['An exam question', [
      { say: ['Here is a typical exam question. A rectangle has length x plus five centimetres, and width x minus two centimetres. Its area is sixty square centimetres. Show that x squared plus three x minus seventy equals zero, and then find the perimeter.', 1,
          'Area is length times width. So x plus five, times x minus two, equals sixty.',
          'Expand. x squared, minus two x, plus five x, minus ten, equals sixty. Collect terms: x squared plus three x minus ten equals sixty. Subtract sixty: x squared plus three x minus seventy equals zero. That is the show that, done.',
          'Now solve. Two numbers that multiply to minus seventy and add to three: plus ten and minus seven. So x plus ten, times x minus seven, equals zero.',
          'x equals minus ten, or x equals seven. If x were minus ten the width would be minus twelve, which is impossible, so x must be seven.',
          'Then the rectangle is twelve centimetres by five centimetres, and its perimeter is thirty four centimetres.',
          'Three things earned the marks. Showing every line of the show that. Rejecting the impossible root, with a reason. And answering the question that was actually asked: the perimeter, not just x.', 1],
        tex: [T(1, '(x+5)(x-2) = 60', 72, 16), T(2, 'x^2 + 3x - 10 = 60', 72, 28, { size: 0.9 }), T(2, 'x^2 + 3x - 70 = 0', 72, 40, { cls: 'gold' }), T(3, '(x + 10)(x - 7) = 0', 72, 52, { size: 0.9 }), T(4, 'x = 7 \\quad (x = -10 \\text{ rejected})', 72, 64, { size: 0.9 }), T(5, 'P = 2(12 + 5) = 34\\ \\text{cm}', 72, 78, { cls: 'gold box' })],
        draw: (g, S) => {
          const a = S.at(0, 1.2), w = S.b >= 5 ? 12 : 9, h = S.b >= 5 ? 5 : 4, sc = 42, x0 = 120, y0 = 300;
          g.alpha(a, () => {
            g.rect(x0, y0, w * sc, h * sc, C.blue, 'rgba(90,169,255,.16)');
            g.text(S.b >= 5 ? '12 cm' : 'x + 5', x0 + (w * sc) / 2, y0 - 34, { italic: S.b < 5, size: 34, col: C.gold });
            g.text(S.b >= 5 ? '5 cm' : 'x − 2', x0 + w * sc + 74, y0 + (h * sc) / 2, { italic: S.b < 5, size: 34, col: C.gold });
            g.text('area 60 cm²', x0 + (w * sc) / 2, y0 + (h * sc) / 2, { size: 32 });
          });
        } }
    ]],
    ['Summary', [
      { say: ['Let us gather it all up. A quadratic equation has the form a x squared plus b x plus c equals zero, and its graph is a parabola.',
          'The solutions are where the parabola crosses the x axis: two, one or none, decided by the discriminant, b squared minus four a c.',
          'Factorise when you can spot two numbers that multiply to a c and add to b. It is the fastest method.',
          'Complete the square when you need the turning point, or when the question asks for that form.',
          'Use the formula when the numbers are not friendly, or when the answers must be decimals. It always works.',
          'And always check that your answers make sense. Now try the practice questions on this page. Each one is new every time, with a worked solution when you check.', 2],
        tex: [T(0, 'ax^2 + bx + c = 0', 50, 12, { size: 1.2 }), T(1, 'b^2 - 4ac', 50, 27), T(2, '\\text{Factorise}', 20, 50, { cls: 'gold' }), T(3, '\\text{Complete the square}', 50, 50, { cls: 'gold' }), T(4, '\\text{Formula}', 80, 50, { cls: 'gold' }),
          T(2, '(x - p)(x - q) = 0', 20, 64, { size: 0.8 }), T(3, '(x + p)^2 + q', 50, 64, { size: 0.8 }), T(4, '\\tfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', 80, 64, { size: 0.8 })],
        draw: (g, S) => { const v = g.view(-4, 4, -2, 10, 200, 620, 1200, 260); g.alpha(0.5, () => g.plot(v, (x) => x * x - 1, -3.2, 3.2, S.at(0, 3), C.blue, 3)); } }
    ]]
  ] });
})();
