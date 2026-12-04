/* Elements — the three Books and their propositions (topics).
   Book I follows Cambridge IGCSE Mathematics 0580 (Extended, syllabus for 2025–2027).
   Book II follows Pearson Edexcel A Level Mathematics 9MA0; Book III follows Edexcel Further Mathematics 9FM0.
   Each topic: id, chapter, title, syllabus reference, symbol, one-line summary, key ideas (notes) and the usual trap. */
(function () {
  const EL = (window.EL = window.EL || {});
  const R = String.raw;

  EL.books = [
    { id: 'ig', n: 'I', short: 'IGCSE', title: 'IGCSE Mathematics', board: 'Cambridge IGCSE 0580 · Extended', sym: '√',
      blurb: 'Number, algebra, geometry, trigonometry, vectors, probability and statistics, to the Extended tier.' },
    { id: 'ma', n: 'II', short: 'A Level', title: 'A Level Mathematics', board: 'Pearson Edexcel 9MA0', sym: '∫',
      blurb: 'Pure mathematics with statistics and mechanics, in Year 1 and Year 2 order.' },
    { id: 'fm', n: 'III', short: 'Further', title: 'A Level Further Mathematics', board: 'Pearson Edexcel 9FM0', sym: 'ℂ',
      blurb: 'Core Pure in Year 1 and Year 2 order, then the optional papers.' }
  ];

  EL.chapters = {
    ig: [['num', 'Number'], ['alg', 'Algebra and graphs'], ['coord', 'Coordinate geometry'], ['geo', 'Geometry'], ['mens', 'Mensuration'], ['trig', 'Trigonometry'], ['vec', 'Transformations and vectors'], ['prob', 'Probability'], ['stat', 'Statistics']],
    ma: [['y1p', 'Year 1 · Pure'], ['y1s', 'Year 1 · Statistics'], ['y1m', 'Year 1 · Mechanics'], ['y2p', 'Year 2 · Pure'], ['y2s', 'Year 2 · Statistics'], ['y2m', 'Year 2 · Mechanics']],
    fm: [['cp1', 'Core Pure · Year 1'], ['cp2', 'Core Pure · Year 2'], ['opt', 'Optional papers']]
  };

  const T = [];
  const t = (b, ch, id, title, ref, sym, s, k, x) => T.push({ b, ch, id, title, ref, sym, s, k, x });

  /* ===================== Book I · Cambridge IGCSE 0580 ===================== */
  t('ig', 'num', 'ig-types', 'Types of number and sets', 'E1.1–E1.2', 'ℕ', 'Primes, factors, HCF and LCM, and Venn diagrams with set notation.', [
    R`Every whole number above 1 is a product of primes in exactly one way, e.g. $360 = 2^3 \times 3^2 \times 5$.`,
    R`HCF: take the lowest power of each common prime. LCM: take the highest power of every prime that appears.`,
    R`Rational numbers can be written $\frac{p}{q}$; $\sqrt 2$, $\pi$ are irrational. Recurring decimals are rational.`,
    R`Sets: $A \cup B$ (union), $A \cap B$ (intersection), $A'$ (complement), $n(A)$ (number of elements), $\varnothing$ (empty set).`
  ], R`$\pi$ is not $\frac{22}{7}$; that is only an approximation. And 1 is not prime.`);
  t('ig', 'num', 'ig-powers', 'Powers, roots and indices', 'E1.3, E1.7', 'xⁿ', 'Squares, cubes, roots and the laws of indices, including zero, negative and fractional powers.', [
    R`$a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$.`,
    R`$a^0 = 1$, $\;a^{-n} = \dfrac{1}{a^n}$, $\;a^{\frac{1}{n}} = \sqrt[n]{a}$, $\;a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$.`,
    R`Evaluate fractional powers root first: $27^{\frac23} = (\sqrt[3]{27})^2 = 9$.`
  ], R`$2^{-3}$ is $\frac18$, not $-8$. A negative power means a reciprocal, never a negative number.`);
  t('ig', 'num', 'ig-fdp', 'Fractions, decimals and percentages', 'E1.4–E1.6', '¾', 'Converting between forms, ordering, and the four operations with fractions and negatives.', [
    R`To convert a recurring decimal: if $x = 0.\dot 4\dot 5$ then $100x - x = 45$, so $x = \frac{45}{99} = \frac{5}{11}$.`,
    R`Divide by a fraction by multiplying by its reciprocal: $\frac23 \div \frac45 = \frac23 \times \frac54 = \frac{5}{6}$.`,
    R`Order of operations: brackets, indices, division and multiplication, addition and subtraction.`
  ], R`Mixed numbers must be made improper before multiplying or dividing.`);
  t('ig', 'num', 'ig-stdform', 'Standard form', 'E1.8', '10ⁿ', R`Writing numbers as $A\times10^n$ with $1 \le A < 10$, and calculating with them.`, [
    R`$A \times 10^n$ with $1 \le A < 10$ and $n$ an integer: $0.000\,72 = 7.2 \times 10^{-4}$.`,
    R`Multiply: multiply the $A$ parts, add the powers, then readjust so $A$ is between 1 and 10.`,
    R`Add or subtract: write both with the same power of 10 first (or convert to ordinary numbers).`
  ], R`$34 \times 10^5$ is not in standard form; it is $3.4 \times 10^6$.`);
  t('ig', 'num', 'ig-accuracy', 'Estimation and limits of accuracy', 'E1.9–E1.10', '≈', 'Rounding, estimating, and upper and lower bounds in calculations.', [
    R`A length of 7.3 cm to 1 d.p. lies in $7.25 \le l < 7.35$.`,
    R`For a maximum quotient $\frac{a}{b}$, use the upper bound of $a$ and the lower bound of $b$.`,
    R`For a maximum difference $a - b$: upper bound of $a$ minus lower bound of $b$.`
  ], R`The upper bound of $7.3$ is $7.35$, not $7.34$ or $7.349$.`);
  t('ig', 'num', 'ig-ratio', 'Ratio, proportion and rates', 'E1.11–E1.12', ':', 'Sharing in a ratio, direct proportion, speed, density, pressure and other compound measures.', [
    R`Share 60 in the ratio $2:3$: there are $5$ parts, each $12$, giving $24$ and $36$.`,
    R`$\text{speed} = \dfrac{\text{distance}}{\text{time}}$, $\;\text{density} = \dfrac{\text{mass}}{\text{volume}}$, $\;\text{pressure} = \dfrac{\text{force}}{\text{area}}$.`,
    R`Convert units before calculating: $72\ \text{km/h} = \frac{72\,000}{3600} = 20\ \text{m/s}$.`
  ], R`Average speed for a journey is total distance ÷ total time, not the average of the speeds.`);
  t('ig', 'num', 'ig-percent', 'Percentages and money', 'E1.13, E1.16', '%', 'Percentage change, reverse percentages, simple and compound interest.', [
    R`An increase of $r\%$ multiplies by $1 + \frac{r}{100}$; a decrease multiplies by $1 - \frac{r}{100}$.`,
    R`Reverse percentage: after a 20% rise the price is \$48, so the original is $48 \div 1.2 = 40$.`,
    R`Compound interest: $A = P\left(1 + \frac{r}{100}\right)^n$. Simple interest: $I = \frac{PRT}{100}$.`
  ], R`Undoing a 20% rise is not a 20% fall: divide by 1.2.`);
  t('ig', 'num', 'ig-growth', 'Exponential growth and decay', 'E1.17', 'eˣ', 'Repeated percentage change, depreciation and half-life style problems.', [
    R`Value after $n$ periods: $V = V_0 \times m^n$, where $m$ is the multiplier per period.`,
    R`Depreciation of 15% a year: $m = 0.85$. Population growth of 3% a year: $m = 1.03$.`,
    R`To find when a value passes a target, try successive values of $n$ (trial and improvement).`
  ], R`Each year's change is a percentage of the current value, not of the starting value.`);
  t('ig', 'num', 'ig-surds', 'Surds', 'E1.18', '√2', 'Simplifying surds and rationalising the denominator.', [
    R`$\sqrt{ab} = \sqrt a \sqrt b$: $\sqrt{72} = \sqrt{36}\sqrt 2 = 6\sqrt 2$.`,
    R`Rationalise: $\dfrac{6}{\sqrt 3} = \dfrac{6\sqrt3}{3} = 2\sqrt 3$.`,
    R`With a bracket use the conjugate: $\dfrac{1}{3 + \sqrt2} = \dfrac{3 - \sqrt2}{9 - 2} = \dfrac{3 - \sqrt 2}{7}$.`
  ], R`$\sqrt{a + b} \ne \sqrt a + \sqrt b$. Test it: $\sqrt{9+16} = 5$, but $3 + 4 = 7$.`);

  t('ig', 'alg', 'ig-manip', 'Expanding and factorising', 'E2.1–E2.2', '( )', 'Expanding products of brackets and factorising, including the difference of two squares.', [
    R`Expand $(2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15$.`,
    R`Difference of two squares: $a^2 - b^2 = (a - b)(a + b)$, e.g. $9x^2 - 25 = (3x - 5)(3x + 5)$.`,
    R`Factorise $ax^2 + bx + c$: find two numbers with product $ac$ and sum $b$, then split the middle term.`,
    R`Always take out the highest common factor first: $6x^2 - 24 = 6(x - 2)(x + 2)$.`
  ], R`$(x + 3)^2 = x^2 + 6x + 9$, not $x^2 + 9$.`);
  t('ig', 'alg', 'ig-algfrac', 'Algebraic fractions', 'E2.3', 'a/b', 'Simplifying, adding and dividing algebraic fractions.', [
    R`Factorise first, then cancel whole factors: $\dfrac{x^2 - 9}{x^2 + 3x} = \dfrac{(x-3)(x+3)}{x(x+3)} = \dfrac{x-3}{x}$.`,
    R`Add with a common denominator: $\dfrac{2}{x} + \dfrac{3}{x+1} = \dfrac{2(x+1) + 3x}{x(x+1)} = \dfrac{5x + 2}{x(x+1)}$.`
  ], R`You may only cancel factors, never terms: $\frac{x + 3}{3} \ne x$.`);
  t('ig', 'alg', 'ig-indices2', 'Indices in algebra', 'E2.4', 'aᵐ', 'Using the laws of indices with letters, including fractional and negative powers.', [
    R`$(2x^3)^4 = 16x^{12}$, $\;\left(\dfrac{8x^6}{27}\right)^{\frac13} = \dfrac{2x^2}{3}$.`,
    R`Solve $2^{x+1} = 32$: write $32 = 2^5$, so $x + 1 = 5$, $x = 4$.`
  ], R`$(2x^3)^4$ raises the 2 to the power 4 as well.`);
  t('ig', 'alg', 'ig-linear', 'Linear and simultaneous equations', 'E2.5', '=', 'Linear equations, changing the subject, and simultaneous equations (linear and linear–quadratic).', [
    R`Do the same to both sides; to change the subject, undo operations in reverse order.`,
    R`Simultaneous equations: eliminate one variable (match coefficients, add or subtract) or substitute.`,
    R`Linear with quadratic: substitute the linear one into the quadratic and solve the quadratic. Expect two pairs.`
  ], R`Write the solutions as pairs: $x = 2, y = 5$ and $x = -1, y = -1$, matched correctly.`);
  t('ig', 'alg', 'ig-quadratic', 'Quadratic equations', 'E2.5', 'x²', 'Solving quadratics by factorising, completing the square and the formula, and what the parabola shows.', [
    R`Factorise and use: if $AB = 0$ then $A = 0$ or $B = 0$. So $(x - 2)(x + 5) = 0$ gives $x = 2$ or $x = -5$.`,
    R`Completing the square: $x^2 + bx + c = \left(x + \frac b2\right)^2 - \frac{b^2}{4} + c$. The turning point is at $\left(-\frac b2,\; c - \frac{b^2}{4}\right)$.`,
    R`The quadratic formula: $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.`,
    R`The roots are where the parabola $y = ax^2 + bx + c$ crosses the $x$-axis; the vertex is halfway between them.`
  ], R`Rearrange to $= 0$ first. $x(x - 3) = 10$ does not give $x = 10$ or $x - 3 = 10$.`);
  t('ig', 'alg', 'ig-ineq', 'Inequalities', 'E2.6', '<', 'Solving linear and quadratic inequalities and showing regions on graphs.', [
    R`Multiplying or dividing by a negative number reverses the inequality: $-2x < 6 \Rightarrow x > -3$.`,
    R`For a region, draw each boundary (solid for $\le$, dashed for $<$) and shade as the question asks.`
  ], R`Check which side to shade by testing a point such as $(0, 0)$.`);
  t('ig', 'alg', 'ig-seq', 'Sequences', 'E2.7', 'uₙ', 'Linear, quadratic, geometric and cubic sequences and their $n$th terms.', [
    R`Linear: $u_n = dn + (u_1 - d)$, where $d$ is the common difference.`,
    R`Quadratic: the second difference is $2a$; find $an^2$, subtract it, then the rest is linear.`,
    R`Geometric: $u_n = a r^{n-1}$.`
  ], R`For a quadratic sequence the coefficient of $n^2$ is half the second difference.`);
  t('ig', 'alg', 'ig-prop', 'Direct and inverse proportion', 'E2.8', '∝', R`Variation: $y \propto x^n$ and $y \propto \frac{1}{x^n}$.`, [
    R`Write the equation with a constant: $y = kx^2$ or $y = \dfrac{k}{\sqrt x}$; find $k$ from the given pair.`,
    R`If $y \propto x^2$ and $x$ doubles, $y$ is multiplied by $4$.`
  ], R`Find $k$ first, then answer the question. Do not skip writing the equation.`);
  t('ig', 'alg', 'ig-graphs', 'Graphs of functions', 'E2.9–E2.11', '⌒', 'Plotting and sketching linear, quadratic, cubic, reciprocal and exponential graphs; gradients and solving with graphs.', [
    R`Shapes: $y = x^2$ (parabola), $y = x^3$ (S-shape), $y = \frac{1}{x}$ (two branches, asymptotes on the axes), $y = a^x$ (exponential).`,
    R`Solve $f(x) = g(x)$ graphically: read the $x$-coordinates where the two graphs cross.`,
    R`Estimate a gradient by drawing a tangent and finding $\dfrac{\text{rise}}{\text{run}}$.`
  ], R`Join plotted points with a smooth curve, not straight segments.`);
  t('ig', 'alg', 'ig-diff', 'Differentiation', 'E2.12', 'd/dx', 'Differentiating powers of $x$, gradients and turning points.', [
    R`$\dfrac{d}{dx}(ax^n) = nax^{n-1}$. Constants differentiate to $0$.`,
    R`The gradient of the curve at a point is $\frac{dy}{dx}$ evaluated there.`,
    R`Turning points: solve $\frac{dy}{dx} = 0$; then use $\frac{d^2y}{dx^2}$: positive is a minimum, negative a maximum.`
  ], R`Rewrite $\frac{3}{x^2}$ as $3x^{-2}$ before differentiating.`);
  t('ig', 'alg', 'ig-func', 'Functions', 'E2.13', 'f(x)', 'Function notation, composite functions and inverse functions.', [
    R`$fg(x)$ means do $g$ first, then $f$: $fg(x) = f(g(x))$.`,
    R`Inverse: write $y = f(x)$, swap $x$ and $y$, then make $y$ the subject. $f^{-1}$ undoes $f$.`
  ], R`$f^{-1}(x)$ is the inverse function, not $\frac{1}{f(x)}$.`);

  t('ig', 'coord', 'ig-lines', 'Straight lines', 'E3.1–E3.7', '╱', 'Gradient, $y = mx + c$, midpoint and length, and parallel and perpendicular lines.', [
    R`Gradient $m = \dfrac{y_2 - y_1}{x_2 - x_1}$; the line is $y = mx + c$.`,
    R`Midpoint $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$; length $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
    R`Parallel lines have equal gradients; perpendicular gradients multiply to $-1$: $m_2 = -\dfrac{1}{m_1}$.`
  ], R`Rearrange $2y = 3x + 4$ to $y = 1.5x + 2$ before reading the gradient.`);

  t('ig', 'geo', 'ig-construct', 'Constructions and scale drawings', 'E4.1–E4.3', '⊙', 'Geometrical terms, ruler-and-compass constructions, bearings and scale drawings.', [
    R`Perpendicular bisector: equal arcs from both ends of the segment; join the crossings.`,
    R`Angle bisector: an arc from the vertex, then equal arcs from where it meets the arms.`,
    R`Bearings are measured clockwise from north and written with three figures: $045^\circ$.`
  ], R`Leave the construction arcs visible; they earn the marks.`);
  t('ig', 'geo', 'ig-similar', 'Similarity', 'E4.4', '∽', 'Similar shapes, and how lengths, areas and volumes scale.', [
    R`If lengths scale by $k$, areas scale by $k^2$ and volumes by $k^3$.`,
    R`Match corresponding sides carefully; redraw the triangles the same way round if needed.`
  ], R`An area ratio of 9 : 25 means a length ratio of 3 : 5, not 9 : 25.`);
  t('ig', 'geo', 'ig-angles', 'Angles, polygons and symmetry', 'E4.5–E4.6', '∠', 'Angle facts, parallel lines, polygon angles and symmetry.', [
    R`Angles in a triangle add to $180^\circ$; exterior angles of any polygon add to $360^\circ$.`,
    R`Interior angle sum of an $n$-gon: $(n - 2) \times 180^\circ$.`,
    R`Parallel lines: alternate angles are equal, corresponding angles are equal, co-interior angles add to $180^\circ$.`
  ], R`Give a reason for every angle: name the fact, e.g. "alternate angles are equal".`);
  t('ig', 'geo', 'ig-circles', 'Circle theorems', 'E4.7–E4.8', '◯', 'Angles in circles, tangents, cyclic quadrilaterals and the alternate segment theorem.', [
    R`The angle at the centre is twice the angle at the circumference; the angle in a semicircle is $90^\circ$.`,
    R`Angles in the same segment are equal; opposite angles of a cyclic quadrilateral add to $180^\circ$.`,
    R`A tangent is perpendicular to the radius; two tangents from a point are equal in length.`,
    R`Alternate segment theorem: the angle between tangent and chord equals the angle in the alternate segment.`
  ], R`Use the exact wording of the theorem as your reason.`);

  t('ig', 'mens', 'ig-area', 'Perimeter, area and circles', 'E5.1–E5.3', '◔', 'Units, areas of plane shapes, arcs and sectors.', [
    R`Circle: $C = 2\pi r$, $A = \pi r^2$. Sector of angle $\theta$: arc $= \frac{\theta}{360} \times 2\pi r$, area $= \frac{\theta}{360} \times \pi r^2$.`,
    R`Trapezium: $\frac12(a + b)h$. Triangle: $\frac12 ab\sin C$.`,
    R`Area units: $1\ \text{m}^2 = 10\,000\ \text{cm}^2$. Volume: $1\ \text{m}^3 = 10^6\ \text{cm}^3$.`
  ], R`The perimeter of a sector includes the two radii.`);
  t('ig', 'mens', 'ig-volume', 'Surface area and volume', 'E5.4–E5.5', '⬡', 'Prisms, cylinders, pyramids, cones and spheres, and compound shapes.', [
    R`Prism: $V = $ cross-section area $\times$ length. Cylinder: $V = \pi r^2 h$.`,
    R`Pyramid and cone: $V = \frac13 \times$ base area $\times h$. Sphere: $V = \frac43\pi r^3$, $A = 4\pi r^2$.`,
    R`Curved surface of a cone: $\pi r l$, where $l$ is the slant height.`
  ], R`Use the slant height for a cone's surface, the vertical height for its volume.`);

  t('ig', 'trig', 'ig-pyth', 'Pythagoras and right-angled trigonometry', 'E6.1–E6.2', '△', 'Pythagoras’ theorem and SOH CAH TOA, including angles of elevation and depression.', [
    R`$a^2 + b^2 = c^2$, with $c$ the hypotenuse.`,
    R`$\sin\theta = \dfrac{\text{opp}}{\text{hyp}}$, $\;\cos\theta = \dfrac{\text{adj}}{\text{hyp}}$, $\;\tan\theta = \dfrac{\text{opp}}{\text{adj}}$.`
  ], R`Check your calculator is in degrees.`);
  t('ig', 'trig', 'ig-trigfun', 'Exact values and trigonometric graphs', 'E6.3–E6.4', '∿', 'Exact values for 30°, 45°, 60°, the graphs of sin, cos and tan, and solving trig equations.', [
    R`$\sin 30^\circ = \frac12$, $\cos 30^\circ = \frac{\sqrt3}{2}$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt3$.`,
    R`$\sin x = k$ has two solutions in $0^\circ \le x \le 360^\circ$: $x$ and $180^\circ - x$.`,
    R`$\cos x = k$: $x$ and $360^\circ - x$. $\tan$ repeats every $180^\circ$.`
  ], R`Your calculator gives only one solution. Use the graph to find the rest.`);
  t('ig', 'trig', 'ig-sincos', 'Sine rule, cosine rule and area', 'E6.5', 'sin', R`Non-right-angled triangles: the sine and cosine rules and $\frac12 ab\sin C$.`, [
    R`Sine rule: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$.`,
    R`Cosine rule: $a^2 = b^2 + c^2 - 2bc\cos A$; for an angle, $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$.`,
    R`Area $= \frac12 ab\sin C$, with $C$ the angle between sides $a$ and $b$.`
  ], R`Finding an angle with the sine rule can give an obtuse answer too: $180^\circ - \theta$.`);
  t('ig', 'trig', 'ig-3d', 'Trigonometry in three dimensions', 'E6.6', '⧉', 'Lengths and angles in cuboids and pyramids, and the angle between a line and a plane.', [
    R`Space diagonal of a cuboid: $\sqrt{a^2 + b^2 + c^2}$.`,
    R`Angle between a line and a plane: drop a perpendicular to the plane and use the right-angled triangle it makes.`
  ], R`Draw the flat right-angled triangle you are using, separately, with its lengths.`);

  t('ig', 'vec', 'ig-transform', 'Transformations', 'E7.1', '↻', 'Reflection, rotation, translation and enlargement, including negative and fractional scale factors.', [
    R`Describe fully: reflection (mirror line), rotation (centre, angle, direction), translation (vector), enlargement (centre, scale factor).`,
    R`A negative scale factor puts the image on the other side of the centre, upside down.`
  ], R`One transformation only: "rotation then translation" scores nothing when one single transformation is asked for.`);
  t('ig', 'vec', 'ig-vectors', 'Vectors', 'E7.2–E7.4', '→', 'Column vectors, magnitude, and proving geometric facts with vectors.', [
    R`Magnitude: $\left|\begin{pmatrix} x \\ y\end{pmatrix}\right| = \sqrt{x^2 + y^2}$.`,
    R`$\overrightarrow{AB} = \mathbf b - \mathbf a$. Parallel vectors are multiples of each other.`,
    R`Collinear: show $\overrightarrow{AB} = k\overrightarrow{BC}$ and state that they share point $B$.`
  ], R`Follow the route along known vectors; going backwards along a vector reverses its sign.`);

  t('ig', 'prob', 'ig-prob', 'Probability', 'E8.1–E8.2', 'P', 'Probability scale, relative frequency and expected frequency.', [
    R`$P(A') = 1 - P(A)$. Probabilities of all outcomes add to 1.`,
    R`Relative frequency $= \dfrac{\text{frequency}}{\text{number of trials}}$; expected frequency $= np$.`
  ], R`A probability can never be more than 1 or negative.`);
  t('ig', 'prob', 'ig-combined', 'Combined and conditional probability', 'E8.3–E8.4', '⋔', 'Tree diagrams, Venn diagrams, independent events, and conditional probability.', [
    R`Along branches multiply; between outcomes add. Independent: $P(A \cap B) = P(A)P(B)$.`,
    R`Without replacement, the second-stage probabilities change: from $\frac{5}{8}$ to $\frac{4}{7}$.`,
    R`Conditional: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$; read it from the Venn diagram's region $B$.`
  ], R`"At least one" is fastest as $1 - P(\text{none})$.`);

  t('ig', 'stat', 'ig-averages', 'Averages and spread', 'E9.1–E9.3', 'x̄', 'Data types, mean, median, mode, range, quartiles and the interquartile range, including grouped data.', [
    R`Mean from a frequency table: $\bar x = \dfrac{\sum fx}{\sum f}$; for grouped data use the midpoints (an estimate).`,
    R`Interquartile range $= Q_3 - Q_1$; it ignores the extremes, so outliers do not affect it.`
  ], R`Divide by the total frequency $\sum f$, not by the number of rows.`);
  t('ig', 'stat', 'ig-charts', 'Charts and scatter diagrams', 'E9.4–E9.5', '⁘', 'Bar charts, pie charts, stem-and-leaf, and scatter diagrams with correlation and lines of best fit.', [
    R`Pie chart angle $= \dfrac{\text{frequency}}{\text{total}} \times 360^\circ$.`,
    R`Correlation: positive, negative or none. A line of best fit passes through the mean point $(\bar x, \bar y)$.`,
    R`Predicting outside the data's range (extrapolation) is unreliable.`
  ], R`Correlation does not show that one variable causes the other.`);
  t('ig', 'stat', 'ig-cumfreq', 'Cumulative frequency', 'E9.6', '∫f', 'Cumulative frequency curves, median, quartiles and percentiles.', [
    R`Plot cumulative frequency at the upper class boundary; join with a smooth curve.`,
    R`For $n$ values: median at $\frac n2$, $Q_1$ at $\frac n4$, $Q_3$ at $\frac{3n}{4}$ on the vertical axis.`
  ], R`Plot at the upper end of each class, not the midpoint.`);
  t('ig', 'stat', 'ig-histo', 'Histograms', 'E9.7', '▥', 'Histograms with unequal class widths and frequency density.', [
    R`Frequency density $= \dfrac{\text{frequency}}{\text{class width}}$; the area of a bar is its frequency.`
  ], R`Plot frequency density on the vertical axis, never frequency, when widths differ.`);

  /* ===================== Book II · Edexcel 9MA0 ===================== */
  t('ma', 'pure', 'ma-proof', 'Proof', 'Pure 1', '∴', 'Proof by deduction, exhaustion, counter-example and contradiction.', [
    R`Deduction: start from known facts and argue step by step. Use $2n$ for even and $2n + 1$ for odd integers.`,
    R`Contradiction: assume the opposite and reach something impossible. Classic: $\sqrt 2$ is irrational; there are infinitely many primes.`,
    R`One counter-example disproves a general statement.`
  ], R`Checking a few examples is not a proof (unless you check every case: exhaustion).`);
  t('ma', 'pure', 'ma-algebra', 'Indices, surds and quadratics', 'Pure 2.1–2.3', 'Δ', 'Laws of indices, surds, completing the square and the discriminant.', [
    R`$ax^2 + bx + c = a(x + p)^2 + q$ gives the turning point $(-p, q)$.`,
    R`Discriminant $b^2 - 4ac$: $> 0$ two real roots, $= 0$ one repeated root, $< 0$ no real roots.`
  ], R`For "no real roots" you need $b^2 - 4ac < 0$, a strict inequality.`);
  t('ma', 'pure', 'ma-ineq', 'Simultaneous equations and inequalities', 'Pure 2.4', '≷', 'Linear–quadratic simultaneous equations, quadratic inequalities and regions.', [
    R`Quadratic inequality: find the roots, sketch the parabola, then read off where it is above or below the axis.`,
    R`$x^2 - x - 6 > 0$: roots $-2$ and $3$, so $x < -2$ or $x > 3$ (set notation: $\{x : x < -2\} \cup \{x : x > 3\}$).`
  ], R`Never divide an inequality by an expression that could be negative.`);
  t('ma', 'pure', 'ma-poly', 'Polynomials and the factor theorem', 'Pure 2.5–2.6', 'p(x)', 'Algebraic division, the factor theorem and manipulating polynomials.', [
    R`Factor theorem: $(x - a)$ is a factor of $f(x)$ exactly when $f(a) = 0$.`,
    R`Divide by the factor (long division or matching coefficients) to reduce a cubic to a quadratic.`
  ], R`For $(2x - 1)$ test $f\left(\frac12\right)$, not $f(1)$.`);
  t('ma', 'pure', 'ma-graphs', 'Graphs, transformations and modulus', 'Pure 2.7–2.9', '↕', 'Curve sketching, proportion graphs, transformations and the modulus function.', [
    R`$y = f(x) + a$: up $a$. $\;y = f(x + a)$: left $a$. $\;y = af(x)$: stretch vertically by $a$. $\;y = f(ax)$: stretch horizontally by $\frac1a$.`,
    R`$y = |f(x)|$ reflects the negative parts in the $x$-axis; $y = f(|x|)$ copies the right half onto the left.`
  ], R`Inside the bracket the change goes the opposite way: $f(x + 3)$ moves left.`);
  t('ma', 'pure', 'ma-functions', 'Functions', 'Pure 2.8', '∘', 'Domain, range, composite and inverse functions.', [
    R`The inverse exists only for a one-one function; its graph is the reflection of $y = f(x)$ in $y = x$.`,
    R`Domain of $f^{-1}$ = range of $f$, and the other way round.`
  ], R`$fg(x)$ is $f$ applied to $g(x)$: inner function first.`);
  t('ma', 'pure', 'ma-partial', 'Partial fractions', 'Pure 2.10', '⅟', 'Splitting rational functions, including repeated linear factors.', [
    R`$\dfrac{3x + 1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$; use the cover-up rule: $A = \frac43$, $B = \frac53$.`,
    R`Repeated factor: $\dfrac{A}{x + 1} + \dfrac{B}{(x + 1)^2} + \dfrac{C}{x - 3}$.`
  ], R`If the top's degree is not less than the bottom's, divide first.`);
  t('ma', 'pure', 'ma-coord', 'Coordinate geometry and circles', 'Pure 3.1–3.2', '⊕', 'Straight lines in all forms, and circles $(x - a)^2 + (y - b)^2 = r^2$.', [
    R`Line through $(x_1, y_1)$ with gradient $m$: $y - y_1 = m(x - x_1)$.`,
    R`Complete the square to find centre and radius: $x^2 + y^2 - 6x + 4y - 3 = 0 \Rightarrow (x - 3)^2 + (y + 2)^2 = 16$.`,
    R`The perpendicular from the centre bisects a chord; a tangent is perpendicular to the radius.`
  ], R`The radius is $\sqrt{16} = 4$; the equation shows $r^2$.`);
  t('ma', 'pure', 'ma-param', 'Parametric equations', 'Pure 3.3–3.4', '(t)', 'Curves given as $x = f(t)$, $y = g(t)$, converting to Cartesian form and modelling.', [
    R`Eliminate $t$: from $x = 2t$, $y = t^2$ get $y = \frac{x^2}{4}$.`,
    R`For trig parameters use identities: $x = 3\cos t$, $y = 3\sin t$ gives $x^2 + y^2 = 9$.`
  ], R`State any restriction on $x$ and $y$ that the range of $t$ forces.`);
  t('ma', 'pure', 'ma-binomial', 'Binomial expansion', 'Pure 4.1', 'ⁿCᵣ', 'Expanding $(a + bx)^n$ for positive integers and for any rational $n$.', [
    R`$(1 + x)^n = 1 + nx + \dfrac{n(n-1)}{2!}x^2 + \dfrac{n(n-1)(n-2)}{3!}x^3 + \cdots$`,
    R`For non-integer $n$ the series is infinite and valid only for $|x| < 1$. Take out a factor: $(4 + x)^{\frac12} = 2\left(1 + \frac x4\right)^{\frac12}$, valid for $|x| < 4$.`
  ], R`When taking out the factor, raise it to the power too.`);
  t('ma', 'pure', 'ma-series', 'Sequences and series', 'Pure 4.2–4.9', 'Σ', 'Arithmetic and geometric series, sigma notation, recurrence relations and sum to infinity.', [
    R`Arithmetic: $u_n = a + (n - 1)d$, $\;S_n = \frac n2\big(2a + (n - 1)d\big)$.`,
    R`Geometric: $u_n = ar^{n-1}$, $\;S_n = \dfrac{a(1 - r^n)}{1 - r}$, $\;S_\infty = \dfrac{a}{1 - r}$ for $|r| < 1$.`,
    R`Recurrence $u_{n+1} = f(u_n)$ can be increasing, decreasing or periodic.`
  ], R`A sum to infinity exists only when $|r| < 1$.`);
  t('ma', 'pure', 'ma-trigratio', 'Trigonometric ratios', 'Pure 5.1', '△', 'The sine and cosine rules, the area of a triangle, and the graphs of sine, cosine and tangent.', [
    R`Sine rule: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$. Cosine rule: $a^2 = b^2 + c^2 - 2bc\cos A$. Area $= \frac12 ab\sin C$.`,
    R`Use the cosine rule when you know two sides and the angle between them, or all three sides. Otherwise, the sine rule.`,
    R`The ambiguous case: an angle found with the sine rule may also be $180^\circ - \theta$; check whether both fit the triangle.`
  ], R`Your calculator must be in degrees here; radians come in Year 2.`);
  t('ma', 'pure', 'ma-trig1', 'Trigonometric identities and equations', 'Pure 5.3, 5.7', 'sin', 'Using $\\sin^2\\theta + \\cos^2\\theta = 1$ and $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, and solving equations in a given interval.', [
    R`$\sin^2\theta + \cos^2\theta = 1$ and $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$.`,
    R`Solve $\sin x = k$: one answer from the calculator, the other is $180^\circ - x$; for $\cos x = k$ it is $360^\circ - x$; $\tan$ repeats every $180^\circ$.`,
    R`For $\sin 2x = k$ on $0^\circ \le x < 360^\circ$, solve for $2x$ on $0^\circ \le 2x < 720^\circ$ first, then halve: expect four answers.`,
    R`A quadratic in $\sin x$: factorise, then reject any factor such as $\sin x = 2$ that has no solutions.`
  ], R`Never divide both sides by $\sin x$: you lose the solutions where $\sin x = 0$. Factorise instead.`);
  t('ma', 'pure', 'ma-radians', 'Radians', 'Pure 5.1–5.2', 'rad', 'Radian measure, arc length and sector area, and the small-angle approximations.', [
    R`$\pi$ radians $= 180^\circ$. Arc length $s = r\theta$; sector area $A = \frac12 r^2\theta$, with $\theta$ in radians.`,
    R`Small angles: $\sin\theta \approx \theta$, $\;\cos\theta \approx 1 - \frac{\theta^2}{2}$, $\;\tan\theta \approx \theta$.`,
    R`Exact values: $\sin\frac{\pi}{6} = \frac12$, $\cos\frac{\pi}{4} = \frac{\sqrt2}{2}$, $\tan\frac{\pi}{3} = \sqrt3$.`
  ], R`The formulae $s = r\theta$ and $A = \frac12 r^2\theta$ need radians, never degrees.`);
  t('ma', 'pure', 'ma-trig2', 'Further trigonometry', 'Pure 5.6–5.9', 'R', R`sec, cosec, cot, inverse trig, compound and double angles, and $R\cos(\theta + \alpha)$.`, [
    R`$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$, $\;\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$.`,
    R`$\sin 2A = 2\sin A\cos A$, $\;\cos 2A = 1 - 2\sin^2 A = 2\cos^2 A - 1$.`,
    R`$a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$ with $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \frac ba$.`
  ], R`$1 + \tan^2\theta = \sec^2\theta$ and $1 + \cot^2\theta = \operatorname{cosec}^2\theta$; do not mix them up.`);
  t('ma', 'pure', 'ma-explog', 'Exponentials and logarithms', 'Pure 6', 'ln', R`The laws of logarithms, $e^x$ and $\ln x$, and turning curves into straight lines.`, [
    R`$\log_a x = n \iff a^n = x$. $\;\log(xy) = \log x + \log y$, $\;\log x^k = k\log x$.`,
    R`$\frac{d}{dx}e^{kx} = ke^{kx}$: the rate of change is proportional to the value.`,
    R`$y = ax^n \Rightarrow \log y = n\log x + \log a$; $\;y = kb^x \Rightarrow \log y = x\log b + \log k$.`
  ], R`$\log(a + b) \ne \log a + \log b$.`);
  t('ma', 'pure', 'ma-diff1', 'Differentiation from first principles', 'Pure 7.1–7.3', 'dy', 'The derivative as a limit, gradients, tangents, normals and stationary points.', [
    R`$f'(x) = \displaystyle\lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$: the gradient of the chord as the chord shrinks to a tangent.`,
    R`$\dfrac{d}{dx}x^n = nx^{n-1}$, $\;\dfrac{d}{dx}\sin x = \cos x$, $\;\dfrac{d}{dx}\cos x = -\sin x$ (radians).`,
    R`Tangent: gradient $f'(a)$. Normal: gradient $-\dfrac{1}{f'(a)}$.`,
    R`$f'(x) > 0$: increasing; $f''(x) > 0$: convex; a point of inflection is where $f''$ changes sign.`
  ], R`Show the limit: write $\lim_{h \to 0}$ until the very last step, and only then let $h \to 0$.`);
  t('ma', 'pure', 'ma-diff2', 'Further differentiation', 'Pure 7.4–7.6', '∂', 'Chain, product and quotient rules, implicit and parametric differentiation, and rates of change.', [
    R`Chain: $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}$. Product: $(uv)' = u'v + uv'$. Quotient: $\left(\dfrac uv\right)' = \dfrac{u'v - uv'}{v^2}$.`,
    R`Implicit: differentiate $y^2$ to $2y\dfrac{dy}{dx}$. Parametric: $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$.`
  ], R`In the quotient rule the order on top matters: $u'v - uv'$.`);
  t('ma', 'pure', 'ma-int1', 'Integration', 'Pure 8.1–8.3', '∫', 'Integration as the reverse of differentiation, definite integrals and areas.', [
    R`$\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c$ for $n \ne -1$; $\displaystyle\int \frac1x\,dx = \ln|x| + c$.`,
    R`$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$: the signed area under the curve.`,
    R`Area below the axis comes out negative; split at the roots and add the sizes.`
  ], R`Remember $+c$ on indefinite integrals.`);
  t('ma', 'pure', 'ma-int2', 'Further integration and differential equations', 'Pure 8.4–8.10', '∮', 'Substitution, by parts, partial fractions, the trapezium rule and separable differential equations.', [
    R`By parts: $\displaystyle\int u\frac{dv}{dx}dx = uv - \int v\frac{du}{dx}dx$; choose $u$ to get simpler when differentiated.`,
    R`Separable: $\dfrac{dy}{dx} = f(x)g(y) \Rightarrow \displaystyle\int \frac{1}{g(y)}dy = \int f(x)\,dx$.`,
    R`Trapezium rule: $\displaystyle\int_a^b y\,dx \approx \frac h2\big(y_0 + 2(y_1 + \cdots + y_{n-1}) + y_n\big)$.`
  ], R`With a substitution, change the limits too (or change back to $x$).`);
  t('ma', 'pure', 'ma-numeric', 'Numerical methods', 'Pure 9', '≈', 'Locating roots by sign change, iteration, and the Newton–Raphson method.', [
    R`A sign change of a continuous $f$ on $[a, b]$ shows a root in between.`,
    R`Iteration $x_{n+1} = g(x_n)$ converges when $|g'(x)| < 1$ near the root (staircase or cobweb).`,
    R`Newton–Raphson: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$; fails if $f'(x_n) \approx 0$.`
  ], R`A sign change can fail to find a root if the function is not continuous (e.g. $\frac1x$).`);
  t('ma', 'pure', 'ma-vectors', 'Vectors', 'Pure 10', 'ijk', 'Vectors in two and three dimensions: magnitude, direction, position vectors and geometry.', [
    R`$|a\mathbf i + b\mathbf j + c\mathbf k| = \sqrt{a^2 + b^2 + c^2}$; a unit vector is $\dfrac{\mathbf a}{|\mathbf a|}$.`,
    R`Distance between points $= |\mathbf b - \mathbf a|$.`
  ], R`Position vectors start at the origin; displacement vectors do not.`);
  t('ma', 'stats', 'ma-sampling', 'Sampling and data', 'Stats 1–2', '⋯', 'Populations, samples, sampling methods, data presentation and the large data set.', [
    R`Methods: simple random, systematic, stratified, quota, opportunity. Know one advantage and one disadvantage of each.`,
    R`Outliers: often beyond $Q_3 + 1.5\,\text{IQR}$ or $Q_1 - 1.5\,\text{IQR}$, or $\bar x \pm 2\sigma$.`,
    R`$\sigma^2 = \dfrac{\sum x^2}{n} - \bar x^2$. Coding $y = \frac{x - a}{b}$ divides the s.d. by $b$.`
  ], R`Stratified sampling means proportional to group sizes, then random within each group.`);
  t('ma', 'stats', 'ma-prob', 'Probability', 'Stats 3', '∩', 'Venn and tree diagrams, mutually exclusive and independent events, and conditional probability.', [
    R`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
    R`Independent: $P(A \mid B) = P(A)$. Mutually exclusive: $P(A \cap B) = 0$.`
  ], R`Independent and mutually exclusive are different ideas; non-trivial events cannot be both.`);
  t('ma', 'stats', 'ma-binom', 'The binomial distribution', 'Stats 4.1', 'B', R`$X \sim B(n, p)$: conditions, probabilities and cumulative tables.`, [
    R`Conditions: fixed $n$, two outcomes, constant $p$, independent trials.`,
    R`$P(X = r) = \binom nr p^r(1 - p)^{n - r}$. $\;P(X \ge 3) = 1 - P(X \le 2)$.`
  ], R`$P(X < 5) = P(X \le 4)$ for a discrete variable.`);
  t('ma', 'stats', 'ma-normal', 'The normal distribution', 'Stats 4.2–4.3', 'N', R`$X \sim N(\mu, \sigma^2)$, standardising, and the normal approximation to the binomial.`, [
    R`$Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)$. About 68% within $1\sigma$, 95% within $2\sigma$.`,
    R`Approximate $B(n, p)$ by $N(np, np(1 - p))$ when $n$ is large and $p$ near $\frac12$, with a continuity correction.`
  ], R`The second parameter is the variance $\sigma^2$, not $\sigma$.`);
  t('ma', 'stats', 'ma-hyp', 'Hypothesis testing', 'Stats 5', 'H₀', 'Tests for a binomial proportion, the mean of a normal distribution and correlation.', [
    R`State $H_0$ and $H_1$ in terms of the parameter, find the probability of the result or worse, compare with the significance level.`,
    R`Conclude in context, without certainty: "there is sufficient evidence to suggest…".`,
    R`For a normal mean, $\bar X \sim N\left(\mu, \frac{\sigma^2}{n}\right)$.`
  ], R`In a two-tailed test, compare with half the significance level in each tail.`);
  t('ma', 'stats', 'ma-corr', 'Correlation and tests for the mean', 'Stats 5.2–5.3', 'ρ', 'Regression and the PMCC, testing for correlation, and testing the mean of a normal distribution.', [
    R`The product moment correlation coefficient $r$ lies between $-1$ and $1$; test $H_0: \rho = 0$ by comparing $r$ with the critical value for the sample size.`,
    R`For the mean of a normal population with known $\sigma$: $\bar X \sim N\!\left(\mu, \dfrac{\sigma^2}{n}\right)$ under $H_0$.`,
    R`Find $P(\bar X \ge \bar x)$ (or $\le$) and compare with the significance level; conclude in context.`
  ], R`The sample mean's standard deviation is $\frac{\sigma}{\sqrt n}$, not $\sigma$.`);
  t('ma', 'mech', 'ma-kinematics', 'Kinematics', 'Mech 6–7', 'suvat', 'Constant acceleration with the suvat equations, and variable acceleration with calculus.', [
    R`$v = u + at$, $\;s = ut + \frac12at^2$, $\;v^2 = u^2 + 2as$, $\;s = \frac{(u + v)t}{2}$, $\;s = vt - \frac12at^2$.`,
    R`List $s, u, v, a, t$; three known values give the other two. Under gravity alone, $a = 9.8\ \text{m s}^{-2}$ downwards.`,
    R`Variable acceleration: $v = \dfrac{ds}{dt}$, $a = \dfrac{dv}{dt}$; integrate to go back, using the initial conditions for the constant.`
  ], R`Choose a positive direction and stick to it; $g$ is then $-9.8$ if up is positive.`);
  t('ma', 'mech', 'ma-forces', 'Forces and Newton’s laws', 'Mech 8', 'F', 'Newton’s three laws, resolving forces, and connected particles over pulleys.', [
    R`Newton's second law: resultant force $= ma$, along the direction of the acceleration.`,
    R`Connected particles: write $F = ma$ for each particle (or for the whole system); a light inextensible string has the same tension throughout and both particles share the acceleration.`,
    R`Over a smooth pulley with masses $m_1 > m_2$: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$.`
  ], R`Draw a force diagram for each particle before writing any equation.`);
  t('ma', 'mech', 'ma-friction', 'Forces and friction', 'Mech 8.5', 'μ', 'Friction, inclined planes and resolving forces in two directions.', [
    R`Friction $F \le \mu R$; when moving or on the point of moving, $F = \mu R$, acting against the motion.`,
    R`On a slope at angle $\alpha$: weight components $mg\sin\alpha$ down the slope and $mg\cos\alpha$ into it, so $R = mg\cos\alpha$ if nothing else acts.`,
    R`Resolve parallel and perpendicular to the slope, not horizontally and vertically.`
  ], R`The normal reaction is not always $mg$; resolve perpendicular to the surface.`);
  t('ma', 'mech', 'ma-projectiles', 'Projectiles', 'Mech 7.4', '⌒', 'Motion under gravity in two dimensions: time of flight, range and greatest height.', [
    R`Split the motion: horizontally the velocity is constant, $x = (u\cos\alpha)t$; vertically, $a = -g$.`,
    R`Time of flight on level ground: $\dfrac{2u\sin\alpha}{g}$. Greatest height: $\dfrac{(u\sin\alpha)^2}{2g}$. Range: $\dfrac{u^2\sin 2\alpha}{g}$.`,
    R`Projected horizontally from height $h$: the time to land is $\sqrt{2h/g}$, and the horizontal distance is $u\sqrt{2h/g}$.`
  ], R`Use the vertical motion to find the time, then the horizontal motion to find the distance.`);
  t('ma', 'mech', 'ma-moments', 'Moments', 'Mech 9', '⟲', 'Turning effects, equilibrium of rigid bodies, and ladders.', [
    R`Moment $=$ force $\times$ perpendicular distance from the pivot.`,
    R`In equilibrium the resultant force is zero and the total moment about any point is zero.`
  ], R`Take moments about a point where unknown forces act to remove them.`);

  /* ===================== Book III · Edexcel 9FM0 ===================== */
  t('fm', 'core', 'fm-proof', 'Proof by induction', 'CP 1', 'n+1', 'Induction for sums, divisibility, matrix powers and recurrence relations.', [
    R`Basis: show the statement for $n = 1$. Assume it for $n = k$. Show it follows for $n = k + 1$.`,
    R`Conclude: "true for $n = 1$, and if true for $n = k$ then true for $n = k + 1$; so true for all $n \in \mathbb Z^+$."`
  ], R`The final concluding sentence carries a mark; always write it.`);
  t('fm', 'core', 'fm-complex1', 'Complex numbers', 'CP 2.1–2.5', 'ℂ', 'Arithmetic with $a + bi$, the Argand diagram, modulus–argument form and loci.', [
    R`$i^2 = -1$. Divide by multiplying top and bottom by the conjugate $z^* = a - bi$.`,
    R`$z = r(\cos\theta + i\sin\theta)$ with $r = |z|$, $\theta = \arg z \in (-\pi, \pi]$.`,
    R`Multiplying multiplies moduli and adds arguments: $|z_1 z_2| = |z_1||z_2|$, $\arg(z_1 z_2) = \arg z_1 + \arg z_2$.`,
    R`Loci: $|z - a| = r$ is a circle; $|z - a| = |z - b|$ a perpendicular bisector; $\arg(z - a) = \theta$ a half-line.`
  ], R`Find $\arg z$ from a sketch: $\arctan\frac ba$ alone gives the wrong quadrant for $a < 0$.`);
  t('fm', 'core', 'fm-complex2', 'Exponential form and de Moivre', 'CP 2.6–2.9', 'eⁱᶿ', 'Euler’s form, de Moivre’s theorem, roots of unity and trigonometric identities.', [
    R`$e^{i\theta} = \cos\theta + i\sin\theta$, so $z = re^{i\theta}$.`,
    R`de Moivre: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`,
    R`The $n$th roots of $w$ lie on a circle, equally spaced by $\frac{2\pi}{n}$; the roots of unity sum to 0.`
  ], R`Give all $n$ roots: add $\frac{2k\pi}{n}$ for $k = 0, 1, \ldots, n - 1$.`);
  t('fm', 'core', 'fm-matrices', 'Matrices', 'CP 3', '[ ]', 'Matrix algebra, determinants, inverses, linear transformations and invariant points.', [
    R`$\det\begin{pmatrix} a & b \\ c & d\end{pmatrix} = ad - bc$ is the area scale factor; negative means a reflection.`,
    R`$\begin{pmatrix} a & b \\ c & d\end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$; $(AB)^{-1} = B^{-1}A^{-1}$.`,
    R`$AB$ means do $B$ first, then $A$.`
  ], R`Matrix multiplication is not commutative: $AB \ne BA$ in general.`);
  t('fm', 'core', 'fm-roots', 'Roots of polynomials', 'CP 4.1', 'αβ', 'Sums and products of roots, and equations with transformed roots.', [
    R`For $az^3 + bz^2 + cz + d = 0$: $\sum\alpha = -\frac ba$, $\sum\alpha\beta = \frac ca$, $\alpha\beta\gamma = -\frac da$.`,
    R`Real polynomials have non-real roots in conjugate pairs.`
  ], R`$\alpha^2 + \beta^2 + \gamma^2 = (\sum\alpha)^2 - 2\sum\alpha\beta$.`);
  t('fm', 'core', 'fm-series', 'Series', 'CP 4.2', 'Σr²', 'The standard sums of $r$, $r^2$ and $r^3$, and using them to sum other series.', [
    R`$\sum r = \frac12 n(n + 1)$, $\;\sum r^2 = \frac16 n(n + 1)(2n + 1)$, $\;\sum r^3 = \frac14 n^2(n + 1)^2$.`,
    R`Split a sum: $\sum (2r^2 - 3r) = 2\sum r^2 - 3\sum r$.`,
    R`Sum from $r = k$ to $n$: $\sum_{r=k}^{n} = \sum_{r=1}^{n} - \sum_{r=1}^{k-1}$.`
  ], R`$\sum_{r=1}^{n} 1 = n$, not 1.`);
  t('fm', 'core', 'fm-volumes', 'Volumes of revolution', 'CP 5.3', '⟳', 'Volumes of solids formed by rotating a region about the $x$- or $y$-axis.', [
    R`About the $x$-axis: $V = \pi\displaystyle\int_a^b y^2\,dx$. About the $y$-axis: $V = \pi\displaystyle\int_c^d x^2\,dy$.`,
    R`For a region between two curves, subtract the volumes (outer minus inner).`,
    R`Models of real objects (a vase, a bowl): state the units and any assumption, such as negligible thickness.`
  ], R`Square $y$ before integrating; $\pi\int y\,dx$ is not a volume.`);
  t('fm', 'core', 'fm-maclaurin', 'Maclaurin series and differences', 'CP 4.3', 'Σxⁿ', 'Maclaurin series of standard functions, and summing series by the method of differences.', [
    R`$f(x) = f(0) + f'(0)x + \dfrac{f''(0)}{2!}x^2 + \cdots + \dfrac{f^{(r)}(0)}{r!}x^r + \cdots$`,
    R`$e^x = 1 + x + \frac{x^2}{2!} + \cdots$, $\;\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ for $-1 < x \le 1$, $\;\sin x = x - \frac{x^3}{3!} + \cdots$`,
    R`Method of differences: write the term as $f(r) - f(r + 1)$, list the first and last few terms, and cancel.`
  ], R`Replace $x$ by $2x$ everywhere, including inside the powers: $(2x)^2 = 4x^2$.`);
  t('fm', 'core', 'fm-calc', 'Methods in calculus', 'CP 5.1–5.2', '∫∞', 'Improper integrals, the mean value of a function, and integrals that give inverse trigonometric functions.', [
    R`Improper integral: replace the infinite limit by $t$ and let $t \to \infty$: $\displaystyle\int_0^\infty e^{-kx}dx = \frac1k$.`,
    R`Mean value of $f$ on $[a, b]$: $\dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$.`,
    R`$\displaystyle\int \frac{1}{a^2 + x^2}dx = \frac1a\arctan\frac xa + c$, $\;\displaystyle\int \frac{1}{\sqrt{a^2 - x^2}}dx = \arcsin\frac xa + c$.`
  ], R`Mean value is $\frac{1}{b - a}\int_a^b f(x)\,dx$, not the average of $f(a)$ and $f(b)$.`);
  t('fm', 'core', 'fm-vectors', 'Lines and planes', 'CP 6', '⟂', 'Vector and Cartesian equations of lines and planes, the scalar product, angles and distances.', [
    R`Line: $\mathbf r = \mathbf a + \lambda\mathbf d$. Plane: $\mathbf r\cdot\mathbf n = \mathbf a\cdot\mathbf n$, i.e. $ax + by + cz = d$.`,
    R`$\cos\theta = \dfrac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}$. Distance from a point to a plane: $\dfrac{|ax_0 + by_0 + cz_0 - d|}{\sqrt{a^2 + b^2 + c^2}}$.`
  ], R`The angle between a line and a plane uses $\sin$, since $\mathbf n$ is perpendicular to the plane.`);
  t('fm', 'core', 'fm-polar', 'Polar coordinates', 'CP 7', 'r,θ', 'Polar curves, area enclosed and tangents parallel or perpendicular to the initial line.', [
    R`$x = r\cos\theta$, $y = r\sin\theta$, $r^2 = x^2 + y^2$.`,
    R`Area $= \frac12\displaystyle\int_\alpha^\beta r^2\,d\theta$.`,
    R`Tangent parallel to the initial line: $\dfrac{d}{d\theta}(r\sin\theta) = 0$; perpendicular: $\dfrac{d}{d\theta}(r\cos\theta) = 0$.`
  ], R`In Edexcel, $r \ge 0$: points where the formula gives $r < 0$ are not drawn.`);
  t('fm', 'core', 'fm-hyper', 'Hyperbolic functions', 'CP 8', 'cosh', 'sinh, cosh, tanh, their inverses, identities and calculus.', [
    R`$\cosh x = \frac{e^x + e^{-x}}{2}$, $\;\sinh x = \frac{e^x - e^{-x}}{2}$, $\;\cosh^2 x - \sinh^2 x = 1$.`,
    R`$\operatorname{arsinh} x = \ln\left(x + \sqrt{x^2 + 1}\right)$, $\;\operatorname{arcosh} x = \ln\left(x + \sqrt{x^2 - 1}\right)$, $x \ge 1$.`
  ], R`Osborn's rule: swap trig to hyperbolic, and change the sign of any product of two sines.`);
  t('fm', 'core', 'fm-de', 'Differential equations', 'CP 9', 'y″', 'First order with integrating factors, second order with constant coefficients, SHM and coupled systems.', [
    R`$\dfrac{dy}{dx} + P(x)y = Q(x)$: multiply by $e^{\int P\,dx}$, then the left side is $\dfrac{d}{dx}\left(ye^{\int P\,dx}\right)$.`,
    R`$ay'' + by' + cy = 0$: auxiliary equation $am^2 + bm + c = 0$; real roots, a repeated root, or complex roots $p \pm qi$ giving $e^{px}(A\cos qx + B\sin qx)$.`,
    R`General solution $=$ complementary function $+$ particular integral.`
  ], R`If the trial particular integral already appears in the complementary function, multiply it by $x$.`);
  t('fm', 'opt', 'fm-fp1', 'Further Pure 1', 'Option 3A', 'FP1', 'Vectors (cross product), conics, inequalities, $t$-formulae, Taylor series, numerical methods for differential equations.', [
    R`$t = \tan\frac\theta2$: $\sin\theta = \dfrac{2t}{1 + t^2}$, $\cos\theta = \dfrac{1 - t^2}{1 + t^2}$.`,
    R`Parabola $y^2 = 4ax$ has focus $(a, 0)$ and directrix $x = -a$; ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $b^2 = a^2(1 - e^2)$.`
  ], R`Inequalities with fractions: multiply by the square of the denominator, never by the denominator.`);
  t('fm', 'opt', 'fm-fp2', 'Further Pure 2', 'Option 4A', 'FP2', 'Number theory, groups, further complex numbers, further matrices and recurrence relations.', [
    R`Euclid's algorithm finds $\gcd(a, b)$ and, run backwards, integers $x, y$ with $ax + by = \gcd(a, b)$.`,
    R`A group needs closure, an identity, inverses and associativity. Lagrange: the order of a subgroup divides the order of the group.`
  ], R`Check closure explicitly; it is the axiom most often assumed.`);
  t('fm', 'opt', 'fm-fs1', 'Further Statistics 1', 'Option 3B', 'FS1', R`Discrete distributions, Poisson and geometric, $\chi^2$ tests, the central limit theorem and probability generating functions.`, [
    R`$X \sim \text{Po}(\lambda)$: $P(X = r) = \dfrac{e^{-\lambda}\lambda^r}{r!}$, mean and variance both $\lambda$.`,
    R`$\chi^2 = \sum\dfrac{(O - E)^2}{E}$; combine classes so every $E \ge 5$; degrees of freedom $=$ classes $-$ 1 $-$ parameters estimated.`
  ], R`Subtract a degree of freedom for every parameter you estimated from the data.`);
  t('fm', 'opt', 'fm-fm1', 'Further Mechanics 1', 'Option 3C', 'FM1', 'Momentum and impulse, work, energy and power, elastic strings and springs, and elastic collisions.', [
    R`Impulse $= $ change in momentum: $I = mv - mu$.`,
    R`Newton's law of restitution: separation speed $= e \times$ approach speed, $0 \le e \le 1$.`,
    R`Elastic energy: $\dfrac{\lambda x^2}{2l}$; power $= Fv$.`
  ], R`Momentum is a vector; take a positive direction for every velocity.`);
  t('fm', 'opt', 'fm-d1', 'Decision Mathematics 1', 'Option 3D', 'D1', 'Algorithms, graphs and networks, shortest paths, route inspection, critical path analysis and linear programming.', [
    R`Kruskal and Prim find minimum spanning trees; Dijkstra finds shortest paths from one vertex.`,
    R`Route inspection: pair the odd vertices so that the added repeated routes are as short as possible.`
  ], R`Show the order in which arcs or vertices are chosen; the order earns the method marks.`);

  const PLAN = {
    ma: { y1p: ['ma-algebra', 'ma-ineq', 'ma-graphs', 'ma-coord', 'ma-poly', 'ma-proof', 'ma-binomial', 'ma-trigratio', 'ma-trig1', 'ma-vectors', 'ma-diff1', 'ma-int1', 'ma-explog'],
      y1s: ['ma-sampling', 'ma-prob', 'ma-binom', 'ma-hyp'], y1m: ['ma-kinematics', 'ma-forces'],
      y2p: ['ma-partial', 'ma-functions', 'ma-series', 'ma-radians', 'ma-trig2', 'ma-param', 'ma-diff2', 'ma-numeric', 'ma-int2'],
      y2s: ['ma-corr', 'ma-normal'], y2m: ['ma-moments', 'ma-friction', 'ma-projectiles'] },
    fm: { cp1: ['fm-complex1', 'fm-series', 'fm-roots', 'fm-volumes', 'fm-matrices', 'fm-proof', 'fm-vectors'],
      cp2: ['fm-complex2', 'fm-maclaurin', 'fm-calc', 'fm-polar', 'fm-hyper', 'fm-de'],
      opt: ['fm-fp1', 'fm-fs1', 'fm-fm1', 'fm-d1', 'fm-fp2'] }
  };
  const byId0 = Object.fromEntries(T.map((x) => [x.id, x]));
  Object.entries(PLAN).forEach(([b, units]) => Object.entries(units).forEach(([ch, ids]) => ids.forEach((id) => { if (!byId0[id]) throw new Error('No lesson ' + id); byId0[id].ch = ch; })));
  /* IGCSE keeps the order it is written in; the A Level courses follow PLAN. (The original positions are taken
     before sorting, because some browsers sort in place.) */
  const at = new Map(T.map((x, i) => [x, i]));
  const key = (x) => { const bi = EL.books.findIndex((b) => b.id === x.b), ci = EL.chapters[x.b].findIndex((c) => c[0] === x.ch), li = PLAN[x.b] ? PLAN[x.b][x.ch].indexOf(x.id) : at.get(x); return bi * 1e6 + ci * 1e3 + li; };
  T.sort((a, c) => key(a) - key(c));
  EL.topics = T;
  EL.byId = Object.fromEntries(T.map((x) => [x.id, x]));
  EL.ofBook = (b) => T.filter((x) => x.b === b);
  /* lesson numbers: unit.lesson within the course, e.g. 2.5 */
  EL.unitOf = (id) => { const x = EL.byId[id]; return EL.chapters[x.b].findIndex((c) => c[0] === x.ch); };
  EL.num = (id) => { const x = EL.byId[id], u = EL.unitOf(id), list = EL.ofBook(x.b).filter((y) => y.ch === x.ch); return (u + 1) + '.' + (list.indexOf(x) + 1); };
})();
