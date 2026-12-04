/* Elements lecture — Complex numbers (Pearson Edexcel 9FM0, Core Pure 2.1–2.5). About 17 minutes. */
(function () {
  const EL = window.EL, C = EL.lec.COL, ease = EL.ease;
  const T = (b, tex, x, y, o) => [b, tex, x, y, o || {}];
  /* an Argand diagram: returns the view */
  function argand(g, a = 1, box = [180, 90, 1000, 720], R = 5) {
    const asp = box[2] / box[3], v = g.view(-R * asp, R * asp, -R, R, ...box);
    g.axes(v, { xl: 'Re', yl: 'Im', a, sx: 1, sy: 1, nums: false });
    return v;
  }
  const pt = (g, v, x, y, col, lab, r = 10) => { g.dot(v.X(x), v.Y(y), r, col); if (lab) g.text(lab, v.X(x) + 18, v.Y(y) - 26, { col, size: 30, align: 'left', italic: true }); };

  EL.lec.def({ id: 'fm-complex1', topic: 'fm-complex1', title: 'Complex numbers', chapters: [
    ['A number that should not exist', [
      { say: ['Welcome to Elements. This lecture opens Further Mathematics with complex numbers: numbers built from the square root of minus one.',
          'We will learn to calculate with them, draw them on the Argand diagram, write them in modulus–argument form, and see that multiplying by a complex number is a rotation and an enlargement.', 1.5],
        draw: (g, S) => {
          g.text('Complex numbers', 800, 380, { size: 92, weight: 600, italic: true, a: S.at(0, 1.2) });
          g.text('Pearson Edexcel 9FM0 · Core Pure 2', 800, 480, { size: 28, sans: true, col: C.cyan, a: S.at(0, 1.2, 0.6) });
          const ctx = g.ctx; g.alpha(0.35 * S.at(0, 2), () => { for (let k = 0; k < 12; k++) { const a = S.w * 0.2 + (k * Math.PI) / 6; g.dot(800 + 300 * Math.cos(a), 450 + 300 * Math.sin(a), 6, C.cyan, false); } ctx.globalAlpha *= 0.6; g.circle(800, 450, 300, C.blue, 2); });
        } },
      { say: ['Some equations have no solution among the numbers you know. x squared plus one equals zero needs x squared to be minus one. But every real number squared is positive or zero.',
          'On a graph, the parabola y equals x squared plus one sits above the axis. It never crosses. Its discriminant is negative.',
          'For a long time, mathematicians simply said: no solution. Then, in the fifteen hundreds, Italian mathematicians solving cubic equations hit a strange problem.',
          'Their formula for cubics, applied to equations with three perfectly ordinary real answers, passed through square roots of negative numbers on the way. Rafael Bombelli decided to calculate with them anyway, following the usual rules, and the impossible parts cancelled to give the right real answers.',
          'So these numbers are not just a curiosity. They are needed to get real answers. Today they are essential in electrical engineering, signal processing and quantum mechanics.', 1],
        tex: [T(0, 'x^2 + 1 = 0', 76, 16, { size: 1.3 }), T(3, 'x^3 = 15x + 4 \\quad\\Rightarrow\\quad x = \\sqrt[3]{2 + \\sqrt{-121}} + \\sqrt[3]{2 - \\sqrt{-121}}', 50, 86, { size: 0.85 })],
        draw: (g, S) => {
          const v = g.view(-3, 3, -1, 8, 150, 90, 820, 600); g.axes(v, { sx: 1, sy: 2 }); g.plot(v, (x) => x * x + 1, -2.6, 2.6, S.at(1, 2), C.blue);
          if (S.b >= 1) g.text('no crossings', v.X(0), v.Y(-0.5) + 10, { italic: true, col: C.pink, size: 30, a: S.at(1, 1, 1.5) });
        } }
    ]],
    ['The imaginary unit', [
      { say: ['So we define a new number, i, with one property: i squared equals minus one.',
          'A complex number is a real number plus a real multiple of i: a plus b i. We call a the real part and b the imaginary part. Both a and b are real.',
          'The real numbers are included: they are the complex numbers with b equal to zero. Numbers like three i, with a equal to zero, are called purely imaginary.',
          'Now x squared plus one equals zero has two solutions, i and minus i. And any quadratic with a negative discriminant can be solved. For example, x squared minus four x plus thirteen equals zero.',
          'Use the formula. x equals four plus or minus the square root of sixteen minus fifty two, over two. That is four plus or minus root minus thirty six, over two.',
          'The square root of minus thirty six is six i, since six i, all squared, is thirty six times i squared, which is minus thirty six. So x equals two plus three i, or two minus three i.',
          'Notice the two roots are a pair: the same, except for the sign of the imaginary part. That is no accident, and we will come back to it.', 1],
        tex: [T(0, 'i^2 = -1', 50, 12, { cls: 'gold box', size: 1.5 }), T(1, 'z = a + bi,\\quad a = \\operatorname{Re}(z),\\; b = \\operatorname{Im}(z)', 50, 28), T(3, 'x^2 - 4x + 13 = 0', 50, 44), T(4, 'x = \\dfrac{4 \\pm \\sqrt{16 - 52}}{2} = \\dfrac{4 \\pm \\sqrt{-36}}{2}', 50, 60, { size: 0.95 }), T(5, 'x = 2 \\pm 3i', 50, 78, { cls: 'gold', size: 1.3 })] },
      { say: ['Arithmetic works just as in algebra, treating i like a letter, except that whenever i squared appears you replace it with minus one.',
          'Add and subtract by collecting real and imaginary parts. Three plus two i, plus one minus five i, is four minus three i.',
          'Multiply by expanding the brackets. Three plus two i, times one minus five i. That is three, minus fifteen i, plus two i, minus ten i squared.',
          'Minus ten i squared is plus ten. So the product is thirteen minus thirteen i.',
          'Powers of i cycle. i, i squared is minus one, i cubed is minus i, i to the four is one, and then the pattern repeats.', 1],
        tex: [T(1, '(3 + 2i) + (1 - 5i) = 4 - 3i', 50, 18), T(2, '(3 + 2i)(1 - 5i) = 3 - 15i + 2i - 10i^2', 50, 36), T(3, '= 13 - 13i', 50, 50, { cls: 'gold' }), T(4, 'i,\\; i^2 = -1,\\; i^3 = -i,\\; i^4 = 1,\\; i^5 = i, \\ldots', 50, 72)] },
      { say: ['Division needs one more idea: the complex conjugate. The conjugate of z equals a plus b i is a minus b i, written z star.',
          'Multiply a number by its conjugate and the imaginary parts cancel. a plus b i times a minus b i is a squared minus b squared i squared, which is a squared plus b squared: a real number.',
          'So to divide, multiply the top and bottom by the conjugate of the bottom. This is just like rationalising a surd denominator.',
          'Example: five plus i, over two minus three i. Multiply top and bottom by two plus three i.',
          'The bottom becomes four plus nine, which is thirteen. The top is ten plus fifteen i plus two i plus three i squared, which is seven plus seventeen i. So the answer is seven thirteenths plus seventeen thirteenths i.', 1],
        tex: [T(0, 'z^* = a - bi', 50, 12, { cls: 'gold' }), T(1, 'zz^* = a^2 + b^2', 50, 26), T(3, '\\dfrac{5 + i}{2 - 3i} \\times \\dfrac{2 + 3i}{2 + 3i}', 50, 46), T(4, '= \\dfrac{7 + 17i}{13} = \\tfrac{7}{13} + \\tfrac{17}{13}i', 50, 68, { cls: 'gold' })] },
      { say: ['Two complex numbers are equal only when their real parts are equal and their imaginary parts are equal. This simple fact, comparing real and imaginary parts, solves many problems.',
          'For example, find the square roots of five plus twelve i. Suppose a plus b i, all squared, equals five plus twelve i, with a and b real.',
          'Expand the left side: a squared minus b squared, plus two a b i. Compare the parts. The real parts give a squared minus b squared equals five. The imaginary parts give two a b equals twelve.',
          'From the second equation b equals six over a. Substitute: a squared minus thirty six over a squared equals five. Multiply by a squared: a to the four minus five a squared minus thirty six equals zero.',
          'That is a quadratic in a squared: a squared minus nine, times a squared plus four, equals zero. Since a is real, a squared is nine, so a is three or minus three, and b is two or minus two.',
          'The square roots are three plus two i and minus three minus two i. Check: three plus two i, squared, is nine plus twelve i plus four i squared, which is five plus twelve i.', 1],
        tex: [T(1, '(a + bi)^2 = 5 + 12i', 50, 12), T(2, 'a^2 - b^2 = 5,\\qquad 2ab = 12', 50, 28, { cls: 'cyan' }), T(3, 'a^4 - 5a^2 - 36 = 0', 50, 44), T(4, '(a^2 - 9)(a^2 + 4) = 0 \\Rightarrow a = \\pm 3', 50, 58), T(5, '\\pm(3 + 2i)', 50, 76, { cls: 'gold box', size: 1.3 })] },
      { say: ['Pause, and try one. Express two plus i, over one plus i, in the form a plus b i.', 1],
        tex: [T(0, '\\dfrac{2 + i}{1 + i}', 50, 45, { size: 1.8 })],
        ask: { q: 'Express $\\dfrac{2 + i}{1 + i}$ in the form $a + bi$.', a: 'Multiply by $\\dfrac{1 - i}{1 - i}$: $\\dfrac{(2 + i)(1 - i)}{1 + 1} = \\dfrac{2 - 2i + i - i^2}{2} = \\dfrac{3 - i}{2} = \\tfrac32 - \\tfrac12 i$.' } }
    ]],
    ['The Argand diagram', [
      { say: ['A real number is a point on a line. A complex number has two parts, so it needs two dimensions: a plane.',
          'In the Argand diagram, the complex number a plus b i is the point with coordinates a, b. The horizontal axis is the real axis; the vertical axis is the imaginary axis.',
          'Here are three plus two i, minus two plus i, and minus one minus three i. And here is i itself: one unit straight up.',
          'Addition is now vector addition. To add two complex numbers, put the arrows nose to tail. The sum is the fourth corner of a parallelogram.',
          'The conjugate is a reflection in the real axis. A real polynomial’s non-real roots, like two plus three i and two minus three i, are mirror images of each other.', 1],
        draw: (g, S) => {
          const v = argand(g, S.at(0), [200, 90, 1000, 720]);
          if (S.b >= 2) { pt(g, v, 3, 2, C.gold, '3 + 2i'); pt(g, v, -2, 1, C.cyan, '−2 + i'); pt(g, v, -1, -3, C.pink, '−1 − 3i'); pt(g, v, 0, 1, C.ink, 'i', 8); }
          if (S.b >= 3) {
            const p = S.at(3, 2);
            g.arrow(v.X(0), v.Y(0), v.X(3), v.Y(2), C.gold, 3.5); g.arrow(v.X(0), v.Y(0), v.X(-2), v.Y(1), C.cyan, 3.5);
            g.arrow(v.X(3), v.Y(2), v.X(1), v.Y(3), C.cyan, 3, p); if (p > 0.95) { g.arrow(v.X(0), v.Y(0), v.X(1), v.Y(3), C.green, 4); pt(g, v, 1, 3, C.green, '1 + 3i'); }
          }
          if (S.b >= 4) { const a = S.at(4, 1.5); g.alpha(a, () => { pt(g, v, 2, 3, C.blue, 'z'); pt(g, v, 2, -3, C.blue, 'z*'); g.line(v.X(2), v.Y(3), v.X(2), v.Y(-3), C.dim, 2, 1, [8, 8]); }); }
        },
        tex: [T(3, '(3 + 2i) + (-2 + i) = 1 + 3i', 84, 20, { size: 0.8 })] }
    ]],
    ['Modulus and argument', [
      { say: ['A point in the plane can also be described by how far it is from the origin and in which direction. For complex numbers these are the modulus and the argument.',
          'The modulus of z, written with vertical bars, is the distance from the origin. By Pythagoras, the modulus of a plus b i is the square root of a squared plus b squared.',
          'The argument of z is the angle from the positive real axis to the line joining the origin to z, measured anticlockwise, in radians. Edexcel uses the principal argument, between minus pi and pi.',
          'For three plus four i, the modulus is five, and the argument is the inverse tangent of four over three, about nought point nine two seven radians.', 1],
        tex: [T(1, '|z| = \\sqrt{a^2 + b^2}', 80, 20, { cls: 'gold' }), T(2, '\\arg z = \\theta,\\quad -\\pi < \\theta \\le \\pi', 80, 36), T(3, '|3 + 4i| = 5', 80, 54), T(3, '\\arg(3 + 4i) \\approx 0.927', 80, 68)],
        draw: (g, S) => {
          const v = argand(g, 1, [120, 90, 1000, 720], 5.4);
          const z = [3, 4]; g.line(v.X(0), v.Y(0), v.X(z[0]), v.Y(z[1]), C.gold, 4, S.at(1, 1.2)); pt(g, v, ...z, C.gold, '3 + 4i');
          if (S.b >= 1) { g.line(v.X(3), v.Y(0), v.X(3), v.Y(4), C.dim, 2, S.at(1), [8, 8]); g.text('5', v.X(1.2), v.Y(2.4), { col: C.gold, size: 34 }); }
          if (S.b >= 2) { const ctx = g.ctx, th = Math.atan2(4, 3) * S.at(2, 1.5); ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.X(0), v.Y(0), 90, 0, -th, true); ctx.stroke(); ctx.restore(); g.text('θ', v.X(0) + 120, v.Y(0) - 40, { italic: true, col: C.cyan, size: 34 }); }
        } },
      { say: ['Be careful with the quadrant. The inverse tangent button only returns angles between minus a half pi and a half pi, so it cannot tell you which quadrant you are in.',
          'Take minus two plus two i. It is in the second quadrant. The inverse tangent of two over minus two is minus pi over four, which points into the fourth quadrant. Wrong.',
          'Always sketch the point first. Here the line makes an angle of pi over four with the negative real axis, so the argument is pi minus pi over four: three pi over four.',
          'In the third quadrant, subtract from minus pi instead. Minus two minus two i has argument minus three pi over four.',
          'Losing marks on the quadrant is the most common mistake in this topic. A ten second sketch prevents it.', 1],
        tex: [T(1, '\\arctan\\left(\\dfrac{2}{-2}\\right) = -\\tfrac{\\pi}{4}\\;\\; \\times', 80, 22, { cls: 'pink', size: 0.9 }), T(2, '\\arg(-2 + 2i) = \\tfrac{3\\pi}{4}', 80, 40, { cls: 'gold' }), T(3, '\\arg(-2 - 2i) = -\\tfrac{3\\pi}{4}', 80, 58)],
        draw: (g, S) => {
          const v = argand(g, 1, [120, 90, 1000, 720], 3.4), ctx = g.ctx;
          pt(g, v, -2, 2, C.gold, '−2 + 2i'); g.line(v.X(0), v.Y(0), v.X(-2), v.Y(2), C.gold, 4);
          if (S.b >= 1) { g.alpha(1 - S.at(2), () => { pt(g, v, 2, -2, C.pink, '', 8); g.line(v.X(0), v.Y(0), v.X(2), v.Y(-2), C.pink, 2, 1, [8, 8]); }); }
          if (S.b >= 2) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.X(0), v.Y(0), 80, 0, -(3 * Math.PI / 4) * S.at(2, 1.5), true); ctx.stroke(); ctx.restore(); }
          if (S.b >= 3) { pt(g, v, -2, -2, C.blue, '−2 − 2i'); ctx.save(); ctx.strokeStyle = C.blue; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.X(0), v.Y(0), 110, 0, (3 * Math.PI / 4) * S.at(3, 1.5)); ctx.stroke(); ctx.restore(); }
        } },
      { say: ['The modulus and argument give a second way to write a complex number. Since a equals r cos theta and b equals r sine theta, z equals r times, cos theta plus i sine theta.',
          'This is called modulus–argument form. For example, one plus i has modulus root two and argument pi over four, so it is root two, times cos pi over four plus i sine pi over four.',
          'Why bother with a second form? Because multiplication, which is messy in a plus b i form, becomes beautifully simple in this one.', 1],
        tex: [T(0, 'z = r(\\cos\\theta + i\\sin\\theta)', 50, 22, { cls: 'gold box', size: 1.3 }), T(1, '1 + i = \\sqrt2\\left(\\cos\\tfrac{\\pi}{4} + i\\sin\\tfrac{\\pi}{4}\\right)', 50, 48)] },
      { say: ['Pause, and find the modulus and argument of minus one plus root three i. Sketch it first.', 1],
        tex: [T(0, 'z = -1 + \\sqrt{3}\\,i', 50, 45, { size: 1.6 })],
        ask: { q: 'Find $|z|$ and $\\arg z$ for $z = -1 + \\sqrt3\\,i$.', a: '$|z| = \\sqrt{1 + 3} = 2$. The point is in the second quadrant, at angle $\\arctan\\sqrt3 = \\frac{\\pi}{3}$ from the negative real axis, so $\\arg z = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$.' } }
    ]],
    ['Multiplication is rotation', [
      { say: ['Watch what multiplying by i does. Take two plus i. Times i, it becomes two i plus i squared: minus one plus two i.',
          'On the diagram, the point has turned through a right angle, anticlockwise, about the origin. Multiply by i again: minus two minus i. Another quarter turn. And again, and again, back to the start.',
          'So multiplying by i is a rotation by ninety degrees. That is what i really is: half of the half turn that multiplying by minus one gives you. Two quarter turns make a half turn, and i times i is minus one.', 2],
        draw: (g, S) => {
          const v = argand(g, 1, [200, 90, 1000, 720], 3.2), pts = [[2, 1], [-1, 2], [-2, -1], [1, -2], [2, 1]];
          const k = S.b >= 1 ? Math.min(4, S.since(1) / 2.2) : 0, j = Math.floor(k), f = ease(k - j);
          for (let m = 0; m <= Math.min(j, 3); m++) pt(g, v, ...pts[m], [C.gold, C.cyan, C.pink, C.green][m], ['2 + i', '−1 + 2i', '−2 − i', '1 − 2i'][m], 9);
          const a = Math.atan2(1, 2) + (Math.PI / 2) * (j + f), r = Math.sqrt(5);
          if (S.b >= 1 && k < 4) { g.line(v.X(0), v.Y(0), v.X(r * Math.cos(a)), v.Y(r * Math.sin(a)), C.gold, 3); g.dot(v.X(r * Math.cos(a)), v.Y(r * Math.sin(a)), 10, C.gold); }
          g.circle(v.X(0), v.Y(0), v.X(r) - v.X(0), 'rgba(124,231,255,.25)', 2);
        },
        tex: [T(0, '(2 + i) \\times i = -1 + 2i', 84, 14, { size: 0.85 }), T(2, '\\times i = \\text{rotate } 90^\\circ', 84, 30, { cls: 'gold', size: 0.9 })] },
      { say: ['In general, multiply two numbers in modulus–argument form. Expand r one times, cos theta one plus i sine theta one, times r two times, cos theta two plus i sine theta two.',
          'The real part collects into cos theta one cos theta two minus sine theta one sine theta two, which is cos of theta one plus theta two. The imaginary part becomes sine of theta one plus theta two. These are the addition formulae from A Level.',
          'So the product has modulus r one r two, and argument theta one plus theta two. Multiply the moduli, add the arguments.',
          'Geometrically: multiplying by w scales every point by the modulus of w and rotates it by the argument of w. The whole plane turns and stretches about the origin.',
          'Division does the opposite: divide the moduli and subtract the arguments.', 3],
        tex: [T(0, 'z_1 z_2 = r_1 r_2\\big[(\\cos\\theta_1\\cos\\theta_2 - \\sin\\theta_1\\sin\\theta_2) + i(\\ldots)\\big]', 50, 12, { size: 0.85 }), T(1, '= r_1r_2\\big[\\cos(\\theta_1 + \\theta_2) + i\\sin(\\theta_1 + \\theta_2)\\big]', 50, 26, { size: 0.9 }), T(2, '|z_1z_2| = |z_1||z_2|,\\qquad \\arg(z_1z_2) = \\arg z_1 + \\arg z_2', 50, 42, { cls: 'gold', size: 0.95 }), T(4, '\\left|\\dfrac{z_1}{z_2}\\right| = \\dfrac{|z_1|}{|z_2|},\\qquad \\arg\\dfrac{z_1}{z_2} = \\arg z_1 - \\arg z_2', 50, 88, { size: 0.85 })],
        draw: (g, S) => {
          if (S.b < 3) return;
          const v = g.view(-3.2, 3.2, -1.8, 1.8, 400, 470, 800, 400), p = ease(((S.since(3) * 0.35) % 2) < 1 ? (S.since(3) * 0.35) % 1 : 1 - ((S.since(3) * 0.35) % 1));
          const s = 1 + 0.3 * p, th = 0.7 * p;
          for (let k = -4; k <= 4; k++) { const ln = (a, b) => [a * s * Math.cos(th) - b * s * Math.sin(th), a * s * Math.sin(th) + b * s * Math.cos(th)];
            const A = ln(k * 0.4, -1.6), B = ln(k * 0.4, 1.6), Cc = ln(-1.6, k * 0.4), D = ln(1.6, k * 0.4);
            g.line(v.X(A[0]), v.Y(A[1]), v.X(B[0]), v.Y(B[1]), 'rgba(124,231,255,.35)', 2); g.line(v.X(Cc[0]), v.Y(Cc[1]), v.X(D[0]), v.Y(D[1]), 'rgba(124,231,255,.35)', 2); }
          g.text('× w : turn by arg w, stretch by |w|', 800, 880, { sans: true, size: 26, col: C.cyan });
        } }
    ]],
    ['Loci', [
      { say: ['Because the modulus of z minus a is the distance between the points z and a, simple equations describe shapes in the Argand diagram. These sets of points are called loci.',
          'The modulus of z minus two minus i equals three. All the points at distance three from two plus i: a circle, centre two plus i, radius three.',
          'Inequalities give regions. Modulus of z minus two minus i less than or equal to three is the disc: the inside of the circle and the circle itself.',
          'The modulus of z minus a equals the modulus of z minus b: points the same distance from a and from b. That is the perpendicular bisector of the line joining them.',
          'And the argument of z minus a equals theta is a half-line starting at a, at angle theta to the horizontal. The point a itself is not included, since zero has no argument.', 1],
        tex: [T(1, '|z - (2 + i)| = 3', 82, 14, { cls: 'gold' }), T(3, '|z - a| = |z - b|', 82, 40, { cls: 'cyan' }), T(4, '\\arg(z - a) = \\theta', 82, 66, { cls: 'pink' })],
        draw: (g, S) => {
          const v = argand(g, 1, [100, 90, 1000, 720], 5.2), ctx = g.ctx, R = v.X(3) - v.X(0);
          if (S.b >= 1) { if (S.b >= 2) { ctx.save(); ctx.fillStyle = `rgba(255,210,122,${0.18 * S.at(2)})`; ctx.beginPath(); ctx.arc(v.X(2), v.Y(1), R, 0, 7); ctx.fill(); ctx.restore(); } g.circle(v.X(2), v.Y(1), R, C.gold, 4, S.at(1, 2)); pt(g, v, 2, 1, C.gold, '', 7); }
          if (S.b >= 3) { const A = [-3, -2], B = [1, -4]; pt(g, v, ...A, C.cyan, 'a', 8); pt(g, v, ...B, C.cyan, 'b', 8); const mx = -1, my = -3, dx = 2, dy = 4; g.line(v.X(mx - dx * 1.4), v.Y(my - dy * 1.4), v.X(mx + dx * 1.4), v.Y(my + dy * 1.4), C.cyan, 3, S.at(3, 1.5)); }
          if (S.b >= 4) { const a = [-4, 2], th = Math.PI / 6; g.circle(v.X(a[0]), v.Y(a[1]), 7, C.pink, 3); g.line(v.X(a[0]), v.Y(a[1]), v.X(a[0] + 8 * Math.cos(th)), v.Y(a[1] + 8 * Math.sin(th)), C.pink, 4, S.at(4, 1.5)); }
        } },
      { say: ['Exam questions often combine loci. Shade the region where the modulus of z minus two minus i is at most three, and the argument of z minus two minus i lies between zero and a half pi.',
          'The first condition is the disc we drew: centre two plus i, radius three, boundary included.',
          'The second condition: the half-lines from two plus i at angle zero and at angle a half pi, and every direction in between. That is the quarter-plane up and to the right of the centre.',
          'The region satisfying both is the quarter of the disc in that corner: a sector, with angle a right angle, at the centre two plus i.',
          'Its area is a quarter of pi times three squared: nine pi over four. Draw the boundary carefully, and say which edges are included.', 1],
        tex: [T(0, '|z - 2 - i| \\le 3,\\quad 0 \\le \\arg(z - 2 - i) \\le \\tfrac{\\pi}{2}', 50, 9, { size: 0.9 }), T(4, '\\text{area} = \\tfrac14\\pi(3)^2 = \\tfrac{9\\pi}{4}', 82, 82, { cls: 'gold' })],
        draw: (g, S) => {
          const v = argand(g, 1, [100, 110, 1000, 720], 5.2), ctx = g.ctx, R = v.X(3) - v.X(0), cx = v.X(2), cy = v.Y(1);
          if (S.b >= 1) g.circle(cx, cy, R, C.gold, 3, S.at(1, 1.6));
          if (S.b >= 2) { g.line(cx, cy, cx + R * 1.5, cy, C.pink, 3, S.at(2)); g.line(cx, cy, cx, cy - R * 1.5, C.pink, 3, S.at(2)); }
          if (S.b >= 3) { ctx.save(); ctx.fillStyle = `rgba(255,210,122,${0.35 * S.at(3)})`; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, 0, -Math.PI / 2, true); ctx.closePath(); ctx.fill(); ctx.restore(); }
          pt(g, v, 2, 1, C.gold, '2 + i', 7);
        } }
    ]],
    ['Roots of real polynomials', [
      { say: ['Earlier, the quadratic x squared minus four x plus thirteen had roots two plus three i and two minus three i: a conjugate pair. This always happens when the coefficients are real.',
          'If a polynomial has real coefficients and z is a root, then z star is also a root. Taking the conjugate of the whole equation changes z into z star but leaves the real coefficients alone.',
          'So non-real roots come in conjugate pairs, and a cubic with real coefficients has either three real roots, or one real root and one conjugate pair.',
          'Example. Given that two minus i is a root of z cubed minus five z squared plus nine z minus five equals zero, solve it.',
          'Two plus i is also a root. Together they give the quadratic factor z minus two plus i, times z minus two minus i. The sum of the roots is four and the product is four plus one, five: so the factor is z squared minus four z plus five.',
          'Divide, or compare coefficients: z cubed minus five z squared plus nine z minus five is z squared minus four z plus five, times z minus one. So the roots are one, two plus i and two minus i.', 1],
        tex: [T(1, 'f(z) = 0 \\;\\Rightarrow\\; f(z^*) = 0', 50, 12, { cls: 'gold' }), T(3, 'z^3 - 5z^2 + 9z - 5 = 0,\\quad 2 - i \\text{ a root}', 50, 30, { size: 0.95 }), T(4, '(z - (2 - i))(z - (2 + i)) = z^2 - 4z + 5', 50, 46, { size: 0.95 }), T(5, '= (z^2 - 4z + 5)(z - 1)', 50, 60), T(5, 'z = 1,\\; 2 \\pm i', 50, 74, { cls: 'gold box', size: 1.2 })],
        draw: (g, S) => {
          if (S.b < 5) return; const v = g.view(-1, 4, -2, 2, 1180, 600, 360, 280); g.axes(v, { ticks: false, xl: '', yl: '', a: S.at(5) });
          pt(g, v, 1, 0, C.gold, '', 8); pt(g, v, 2, 1, C.cyan, '', 8); pt(g, v, 2, -1, C.cyan, '', 8);
        },
        ask: { q: 'Given that $3i$ is a root of $z^3 - 2z^2 + 9z - 18 = 0$, find the other roots.', a: '$-3i$ is also a root, giving the factor $(z - 3i)(z + 3i) = z^2 + 9$. Then $z^3 - 2z^2 + 9z - 18 = (z^2 + 9)(z - 2)$, so the roots are $3i,\\ -3i,\\ 2$.' } }
    ]],
    ['Summary', [
      { say: ['Let us summarise. The imaginary unit i is defined by i squared equals minus one, and a complex number is a plus b i.',
          'Add by collecting parts; multiply by expanding and replacing i squared by minus one; divide by multiplying top and bottom by the conjugate.',
          'On the Argand diagram, a plus b i is the point a, b. The modulus is its distance from the origin and the argument its angle, between minus pi and pi. Always sketch to get the quadrant right.',
          'In modulus–argument form, multiplying multiplies the moduli and adds the arguments: a rotation and an enlargement.',
          'Loci: the modulus of z minus a is a distance, giving circles and perpendicular bisectors; the argument of z minus a gives half-lines.',
          'And the non-real roots of real polynomials come in conjugate pairs. Next in Core Pure: the exponential form, and de Moivre’s theorem. Now try the practice questions.', 2],
        tex: [T(0, 'i^2 = -1', 20, 14, { cls: 'gold' }), T(1, 'zz^* = |z|^2', 50, 14), T(2, 'z = r(\\cos\\theta + i\\sin\\theta)', 80, 14),
          T(3, '|z_1z_2| = |z_1||z_2|,\\;\\; \\arg(z_1z_2) = \\arg z_1 + \\arg z_2', 50, 38, { cls: 'gold' }), T(4, '|z - a| = r,\\qquad |z - a| = |z - b|,\\qquad \\arg(z - a) = \\theta', 50, 60), T(5, 'f(z) = 0 \\Rightarrow f(z^*) = 0', 50, 80)] }
    ]]
  ] });
})();
