/* Fresh Mathematics: Level Test. 40 questions from IGCSE Core to A Level, in rising difficulty, scored with a 3-parameter
   IRT model so the placement depends on which questions you get right, not just how many. Route: #level-test.
   The frame is the Level Test of Quilio (Fresh Chemistry). On a first visit a small window invites the student to take it. */
(function () {
  const GC = () => window.GC || {};
  const esc = s => (GC().esc ? GC().esc(s) : String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));
  const il = s => (GC().inline ? GC().inline(s) : esc(s));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';


  /* lv: 0 IGCSE Core, 1 IGCSE Extended, 2 AS Level, 3 A Level. b: difficulty on the ability scale. k: 'c' calculation or 'k' concept.
     MC items have o (options) and a (index of the right one); numeric items have a (value) with abs (allowed error).
     40 questions, 10 at each level, spread over number, algebra, graphs, geometry, trigonometry, probability, statistics, calculus and mechanics. */
  const Q = [
    { lv: 0, b: -2.7, k: 'c', t: 'Order of operations', lec: 'mi-1-6', q: 'Work out $3 + 4 \\times 5$.', a: 23, abs: 0, u: '', w: 'Multiply before you add: 4 × 5 = 20, then 3 + 20 = 23.' },
    { lv: 0, b: -2.5, k: 'k', t: 'Types of number', lec: 'mi-1-1', q: 'Which of these numbers is prime?', o: ['21', '27', '29', '33'], a: 2, w: '29 has no factors except 1 and 29. The others are 3 × 7, 3 × 9 and 3 × 11.' },
    { lv: 0, b: -2.3, k: 'c', t: 'Fractions', lec: 'mi-1-6', q: 'Work out $\\frac{2}{3} + \\frac{1}{4}$.', o: ['$\\frac{3}{7}$', '$\\frac{11}{12}$', '$\\frac{3}{12}$', '$\\frac{5}{6}$'], a: 1, w: 'Use the common denominator 12: 8/12 + 3/12 = 11/12. Never add the bottoms.' },
    { lv: 0, b: -2.1, k: 'c', t: 'Percentages', lec: 'mi-1-13', q: 'A coat costs 80 pounds. It is reduced by 15%. Find the sale price in pounds.', a: 68, abs: 0.005, u: 'pounds', w: 'A 15% decrease leaves 85%: 80 × 0.85 = 68.' },
    { lv: 0, b: -2.0, k: 'c', t: 'Linear equations', lec: 'mi-2-5', q: 'Solve $5x - 3 = 2x + 12$.', a: 5, abs: 0, u: '', w: 'Subtract 2x: 3x − 3 = 12. Add 3: 3x = 15. So x = 5.' },
    { lv: 0, b: -1.9, k: 'c', t: 'Ratio', lec: 'mi-1-11', q: 'Share 120 in the ratio $3 : 5$. What is the larger share?', o: ['45', '72', '75', '40'], a: 2, w: '8 parts, so one part is 15. The larger share is 5 × 15 = 75.' },
    { lv: 0, b: -1.8, k: 'k', t: 'Equation of a line', lec: 'mi-3-5', q: 'What is the gradient of the line $y = 7 - 2x$?', o: ['7', '2', '−2', '−7'], a: 2, w: 'The gradient is the number multiplying x, with its sign: −2.' },
    { lv: 0, b: -1.7, k: 'c', t: 'Angles', lec: 'mi-4-6', q: 'Two angles of a triangle are 65° and 48°. Find the third angle in degrees.', a: 67, abs: 0, u: '°', w: 'The angles of a triangle add up to 180°: 180 − 65 − 48 = 67.' },
    { lv: 0, b: -1.6, k: 'c', t: "Pythagoras' theorem", lec: 'mi-6-1', q: 'A right-angled triangle has shorter sides 5 cm and 12 cm. Find the length of the hypotenuse in cm.', a: 13, abs: 0.05, u: 'cm', w: '5² + 12² = 25 + 144 = 169, and √169 = 13.' },
    { lv: 0, b: -1.5, k: 'c', t: 'Averages', lec: 'mi-9-3', q: 'Find the median of 3, 9, 4, 7, 12, 5.', o: ['5', '6', '6.5', '7'], a: 1, w: 'In order: 3, 4, 5, 7, 9, 12. The middle two are 5 and 7, and halfway between them is 6.' },

    { lv: 1, b: -1.3, k: 'c', t: 'Factorising quadratics', lec: 'mi-2-2', q: 'Factorise $x^2 - 5x - 14$.', o: ['$(x - 7)(x + 2)$', '$(x + 7)(x - 2)$', '$(x - 7)(x - 2)$', '$(x - 14)(x + 1)$'], a: 0, w: 'Two numbers that multiply to −14 and add to −5 are −7 and 2.' },
    { lv: 1, b: -1.2, k: 'c', t: 'Indices', lec: 'mi-1-7', q: 'Work out $27^{\\frac{2}{3}}$.', a: 9, abs: 0, u: '', w: 'The 3 means cube root: 3. The 2 means square: 3² = 9.' },
    { lv: 1, b: -1.1, k: 'c', t: 'Reverse percentages', lec: 'mi-1-13', q: 'After a 20% increase, a price is 96 pounds. What was the price before the increase, in pounds?', a: 80, abs: 0.005, u: 'pounds', w: 'original × 1.2 = 96, so original = 96 ÷ 1.2 = 80. Taking 20% off 96 is wrong.' },
    { lv: 1, b: -1.0, k: 'c', t: 'Simultaneous equations', lec: 'mi-2-5', q: 'Solve $2x + 3y = 13$ and $3x - y = 3$. What is the value of $x$?', a: 2, abs: 0, u: '', w: 'Multiply the second equation by 3 and add: 11x = 22, so x = 2 (and y = 3).' },
    { lv: 1, b: -0.9, k: 'k', t: 'Perpendicular lines', lec: 'mi-3-7', q: 'A line has gradient $\\frac{2}{3}$. What is the gradient of a line perpendicular to it?', o: ['$\\frac{3}{2}$', '$-\\frac{2}{3}$', '$-\\frac{3}{2}$', '$\\frac{2}{3}$'], a: 2, w: 'Perpendicular gradients multiply to −1: flip the fraction and change the sign.' },
    { lv: 1, b: -0.8, k: 'c', t: 'The cosine rule', lec: 'mi-6-5', q: 'In triangle ABC, $AB = 7$ cm, $AC = 8$ cm and angle $A = 60°$. Find $BC$ in cm, correct to 3 significant figures.', a: 7.55, abs: 0.006, u: 'cm', w: 'BC² = 7² + 8² − 2(7)(8)cos 60° = 49 + 64 − 56 = 57, so BC = √57 = 7.55.' },
    { lv: 1, b: -0.7, k: 'c', t: 'Probability without replacement', lec: 'mi-8-3', q: 'A bag has 5 red and 3 blue counters. Two are taken without replacement. What is the probability that both are red?', o: ['$\\frac{25}{64}$', '$\\frac{5}{14}$', '$\\frac{5}{16}$', '$\\frac{9}{28}$'], a: 1, w: '5/8 × 4/7 = 20/56 = 5/14. The second fraction changes because one red has gone.' },
    { lv: 1, b: -0.6, k: 'c', t: 'Differentiation', lec: 'mi-2-12', q: 'Find the gradient of the curve $y = x^3 - 4x$ at the point where $x = 2$.', a: 8, abs: 0, u: '', w: 'dy/dx = 3x² − 4. At x = 2 this is 12 − 4 = 8.' },
    { lv: 1, b: -0.5, k: 'c', t: 'Functions', lec: 'mi-2-13', q: '$f(x) = \\dfrac{x + 3}{2}$. Which of these is $f^{-1}(x)$?', o: ['$2x - 3$', '$\\dfrac{2}{x + 3}$', '$2x + 3$', '$\\dfrac{x - 3}{2}$'], a: 0, w: 'Swap x and y: x = (y + 3)/2, so y = 2x − 3.' },
    { lv: 1, b: -0.3, k: 'c', t: 'Surds', lec: 'mi-1-18', q: 'Which of these is equal to $\\dfrac{6}{3 - \\sqrt{3}}$?', o: ['$3 - \\sqrt{3}$', '$3 + \\sqrt{3}$', '$2 + \\sqrt{3}$', '$\\dfrac{3 + \\sqrt{3}}{6}$'], a: 1, w: 'Multiply top and bottom by 3 + √3: 6(3 + √3) ÷ (9 − 3) = 3 + √3.' },

    { lv: 2, b: -0.1, k: 'c', t: 'Completing the square', lec: 'ms-1-1', q: 'What is the minimum value of $x^2 - 6x + 13$?', a: 4, abs: 0, u: '', w: 'x² − 6x + 13 = (x − 3)² + 4. A square is never negative, so the least value is 4.' },
    { lv: 2, b: 0.05, k: 'k', t: 'The discriminant', lec: 'ms-1-2', q: 'The equation $x^2 + kx + 9 = 0$ has two equal roots and $k > 0$. Find $k$.', a: 6, abs: 0, u: '', w: 'Equal roots need b² − 4ac = 0: k² − 36 = 0, so k = 6.' },
    { lv: 2, b: 0.2, k: 'c', t: 'Arithmetic progressions', lec: 'ms-6-2', q: 'An arithmetic progression has first term 5 and common difference 3. Find the sum of its first 20 terms.', a: 670, abs: 0, u: '', w: 'S = n/2 × (2a + (n − 1)d) = 10 × (10 + 57) = 670.' },
    { lv: 2, b: 0.3, k: 'c', t: 'Radians and sectors', lec: 'ms-4-1', q: 'A sector of a circle has radius 6 cm and angle 1.5 radians. Find its area in cm².', a: 27, abs: 0.05, u: 'cm²', w: 'Area = ½r²θ = ½ × 36 × 1.5 = 27.' },
    { lv: 2, b: 0.4, k: 'c', t: 'The chain rule', lec: 'ms-7-1', q: 'Differentiate $y = (2x + 1)^5$.', o: ['$5(2x + 1)^4$', '$10(2x + 1)^4$', '$2(2x + 1)^5$', '$10x(2x + 1)^4$'], a: 1, w: 'Bring down the 5, reduce the power, then multiply by the derivative of the bracket, 2.' },
    { lv: 2, b: 0.5, k: 'c', t: 'Definite integrals', lec: 'ms-8-2', q: 'Find the value of $\\displaystyle\\int_1^3 (3x^2 - 2)\\,dx$.', a: 22, abs: 0, u: '', w: 'The integral is x³ − 2x. At 3: 27 − 6 = 21. At 1: 1 − 2 = −1. And 21 − (−1) = 22.' },
    { lv: 2, b: 0.6, k: 'c', t: 'Trigonometric equations', lec: 'ms-5-3', q: 'How many solutions does $2\\sin^2 x = 1$ have for $0° \\le x \\le 360°$?', o: ['1', '2', '3', '4'], a: 3, w: 'sin x = ±1/√2, giving x = 45°, 135°, 225° and 315°.' },
    { lv: 2, b: 0.7, k: 'c', t: 'Geometric progressions', lec: 'ms-6-3', q: 'A geometric progression has first term 12 and common ratio $\\frac{1}{4}$. Find its sum to infinity.', a: 16, abs: 0, u: '', w: 'S∞ = a ÷ (1 − r) = 12 ÷ 0.75 = 16.' },
    { lv: 2, b: 0.85, k: 'c', t: 'The binomial distribution', lec: 'ms-12-2', q: '$X \\sim B(4, 0.5)$. Find $P(X = 2)$.', o: ['0.25', '0.375', '0.5', '0.0625'], a: 1, w: '⁴C₂ × 0.5² × 0.5² = 6 × 0.0625 = 0.375.' },
    { lv: 2, b: 1.0, k: 'c', t: "Newton's second law", lec: 'ms-17-1', q: 'A particle of mass 3 kg is pulled along a rough horizontal surface by a horizontal force of 20 N. The friction is 8 N. Find its acceleration in m/s².', a: 4, abs: 0.005, u: 'm/s²', w: 'Resultant force = 20 − 8 = 12 N, and a = F ÷ m = 12 ÷ 3 = 4.' },

    { lv: 3, b: 1.15, k: 'c', t: 'Logarithms', lec: 'ma-2-1', q: 'Solve $3^x = 20$, correct to 3 significant figures.', a: 2.73, abs: 0.006, u: '', w: 'x = ln 20 ÷ ln 3 = 2.7268..., which is 2.73.' },
    { lv: 3, b: 1.25, k: 'c', t: 'The modulus function', lec: 'ma-1-1', q: 'Which set of values of $x$ satisfies $|2x - 1| < 5$?', o: ['$x < 3$', '$-2 < x < 3$', '$-3 < x < 2$', '$x < -2$ or $x > 3$'], a: 1, w: '−5 < 2x − 1 < 5, so −4 < 2x < 6 and −2 < x < 3.' },
    { lv: 3, b: 1.35, k: 'c', t: 'The product rule', lec: 'ma-4-1', q: 'Differentiate $y = x e^{2x}$.', o: ['$2xe^{2x}$', '$e^{2x}(1 + 2x)$', '$e^{2x}(1 + x)$', '$2e^{2x}$'], a: 1, w: 'Product rule: 1 × e^(2x) + x × 2e^(2x) = e^(2x)(1 + 2x).' },
    { lv: 3, b: 1.45, k: 'k', t: 'Double angle formulae', lec: 'ma-3-2', q: 'Which of these is equal to $\\cos 2\\theta$ for every $\\theta$?', o: ['$2\\cos\\theta$', '$1 - 2\\sin^2\\theta$', '$2\\sin\\theta\\cos\\theta$', '$\\cos^2\\theta + \\sin^2\\theta$'], a: 1, w: 'cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ. The third option is sin 2θ and the fourth is 1.' },
    { lv: 3, b: 1.55, k: 'c', t: 'Integration by parts', lec: 'ma-5-3', q: 'Find the value of $\\displaystyle\\int_0^1 x e^{x}\\,dx$.', a: 1, abs: 0.005, u: '', w: 'By parts: [xe^x − e^x] from 0 to 1 = (e − e) − (0 − 1) = 1.' },
    { lv: 3, b: 1.65, k: 'c', t: 'Partial fractions', lec: 'ma-1-3', q: '$\\dfrac{5x + 1}{(x - 1)(x + 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 2}$. Find $A$.', a: 2, abs: 0, u: '', w: '5x + 1 = A(x + 2) + B(x − 1). Put x = 1: 6 = 3A, so A = 2 (and B = 3).' },
    { lv: 3, b: 1.75, k: 'c', t: 'Complex numbers', lec: 'ma-9-1', q: 'Find the modulus of $\\dfrac{10}{3 + 4i}$.', a: 2, abs: 0.005, u: '', w: 'The modulus of a quotient is the quotient of the moduli: 10 ÷ 5 = 2.' },
    { lv: 3, b: 1.9, k: 'c', t: 'Differential equations', lec: 'ma-8-1', q: '$\\dfrac{dy}{dx} = 2y$ and $y = 3$ when $x = 0$. Find $y$ when $x = 1$, correct to 3 significant figures.', a: 22.2, abs: 0.06, u: '', w: 'Separate: ln y = 2x + c, so y = 3e^(2x). At x = 1, y = 3e² = 22.2.' },
    { lv: 3, b: 2.05, k: 'c', t: 'Vectors: the scalar product', lec: 'ma-7-1', q: 'Find the angle, in degrees, between the vectors $\\mathbf{i} + 2\\mathbf{j} + 2\\mathbf{k}$ and $2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k}$.', a: 90, abs: 0.05, u: '°', w: 'The scalar product is 2 + 2 − 4 = 0, so the vectors are perpendicular.' },
    { lv: 3, b: 2.2, k: 'c', t: 'The Poisson distribution', lec: 'ma-10-1', q: '$X \\sim \\text{Po}(2)$. Find $P(X = 0)$, correct to 3 significant figures.', a: 0.135, abs: 0.0006, u: '', w: 'P(X = 0) = e^(−2) = 0.1353..., which is 0.135.' },
  ];
  const LV = ['IGCSE Core', 'IGCSE Extended', 'AS Level', 'A Level'];
  const MCC = 0.25, A = 1.35; // guessing floor for multiple choice, common discrimination

  /* placement: expected-a-posteriori ability over a grid, normal prior. The cut for each band is set from the abilities of
     students who get exactly everything below a level right: you move up when you have most of the level below. */
  const BANDS = [
    { cut: -Infinity, lv: 0, name: 'IGCSE Core', hash: 'igcse', go: 'Start with IGCSE', say: 'Start at the beginning of IGCSE and take the Core lectures in order: number first, then algebra. Every lecture starts from zero and has practice that never runs out.' },
    { cut: 0, lv: 1, name: 'IGCSE Extended', hash: 'igcse', go: 'Go to IGCSE Extended', say: 'Your Core maths is solid. Switch the IGCSE page to Extended and work on the lectures marked E: quadratics, surds, trigonometry in any triangle, vectors and differentiation.' },
    { cut: 0, lv: 2, name: 'AS Level', hash: 'as', go: 'Go to AS Level', say: 'You have the IGCSE toolkit. AS Level deepens it: quadratics and functions, radians, series, and calculus done properly.' },
    { cut: 0, lv: 3, name: 'A Level', hash: 'a-level', go: 'Go to A Level', say: 'You are comfortable at AS Level. A Level adds logarithms, further trigonometry and calculus, vectors, differential equations and complex numbers.' },
  ];
  const grid = []; for (let t = -4; t <= 4.0001; t += 0.05) grid.push(t);
  const pCorrect = (q, th) => { const c = q.o ? MCC : 0; return c + (1 - c) / (1 + Math.exp(-1.7 * A * (th - q.b))); };
  function ability(right) {
    let num = 0, den = 0;
    for (const th of grid) { let L = Math.exp(-th * th / (2 * 1.3 * 1.3)); Q.forEach((q, i) => { const p = pCorrect(q, th); L *= right[i] ? p : 1 - p; }); num += th * L; den += L; }
    return num / den;
  }
  // T[k]: the ability of a student who gets every question below level k right and the rest wrong
  const T = [0, 1, 2, 3, 4].map(k => ability(Q.map(q => q.lv < k)));
  BANDS.forEach((B, k) => { if (k) B.cut = T[k - 1] + 0.7 * (T[k] - T[k - 1]); });
  const band = th => { let b = BANDS[0]; for (const x of BANDS) if (th >= x.cut) b = x; return b; };

  /* answers */
  const num = s => (window.MX ? MX.num(s) : parseFloat(String(s).replace(/[−–]/g, '-')));
  function isRight(q, v) {
    if (v == null || v === '') return false;
    if (q.o) return v === q.a;
    const x = num(v); if (isNaN(x)) return false;
    if (q.abs != null) return Math.abs(x - q.a) <= q.abs + 1e-9;
    return Math.abs(x - q.a) <= Math.abs(q.a) * (q.tol || 0.01) + 1e-12;
  }

  /* state */
  const KEY = 'mq.lt';
  const fresh = () => ({ v: 1, i: -1, ans: Q.map(() => null), done: false });
  let S = store.get(KEY, null); if (!S || S.v !== 1 || !Array.isArray(S.ans) || S.ans.length !== Q.length) S = fresh();
  const save = () => store.set(KEY, S);

  /* views */
  const head = (title, lede) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#maths">Mathematics</a><span>Level Test</span></nav><header class="page-head lt-head"><p class="kicker">Level Test</p><h1>${title}</h1>${lede ? `<p>${lede}</p>` : ''}</header>`;
  function intro() {
    const started = S.i >= 0 && !S.done, answered = S.ans.filter(a => a != null).length;
    return `<div class="page lt">${head('Where should you start?', '40 questions that get harder as you go, from IGCSE Core to A Level, spread over every part of the syllabus. Your result tells you which level to study next and which topics to fix first.')}
      <section class="lt-start panel">
        <ul class="lt-facts"><li><b>40</b><span>questions</span></li><li><b>35–50</b><span>minutes</span></li><li><b>4</b><span>levels, IGCSE Core to A Level</span></li></ul>
        <ol class="lt-rules"><li>Have a calculator, a pen and paper ready.</li><li>It starts easy and ends at A Level: 10 questions at each of the 4 levels. Nobody is expected to get everything.</li><li>If you don’t know, press <b>I don’t know</b> rather than guessing: a guess makes the result less accurate.</li><li>Numerical answers: type the number only; the unit is shown next to the box. Fractions such as 3/4 are fine.</li></ol>
        <div class="lt-cta">${started ? `<button class="btn" type="button" data-lt="resume">Continue (${answered} of ${Q.length} answered) ${ARROW}</button><button class="btn ghost" type="button" data-lt="restart">Start again</button>` : S.done ? `<a class="btn" href="#level-test" data-lt="result">See your result ${ARROW}</a><button class="btn ghost" type="button" data-lt="restart">Take it again</button>` : `<button class="btn" type="button" data-lt="begin">Start the Level Test ${ARROW}</button>`}</div>
      </section></div>`;
  }
  function question() {
    const i = S.i, q = Q[i], a = S.ans[i];
    return `<div class="page lt lt-run">
      <div class="lt-top"><span>Question ${i + 1} of ${Q.length}</span><span class="lt-tag">${q.k === 'c' ? 'Calculation' : 'Concept'} · ${esc(q.t)}</span></div>
      <div class="lt-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${i}"><i style="--v:${Math.round(i / Q.length * 100)}%"></i></div>
      <article class="lt-q panel"><p class="lt-stem">${il(q.q)}</p>
        ${q.o ? `<div class="lt-opts" role="radiogroup" aria-label="Choose one answer">${q.o.map((o, k) => `<button type="button" role="radio" aria-checked="${a === k}" class="lt-opt${a === k ? ' is-on' : ''}" data-opt="${k}"><b>${'ABCD'[k]}</b><span>${il(o)}</span></button>`).join('')}</div>`
        : `<div class="lt-num"><input id="ltIn" type="text" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="your answer" value="${a != null && a !== 'skip' ? esc(a) : ''}">${q.u ? `<span class="ol-unit">${esc(q.u)}</span>` : ''}</div><p class="lt-fmt">Type a number. A fraction such as 3/4 or a negative number such as -2.5 is fine.</p>`}
        <div class="lt-nav"><button type="button" class="btn ghost small" data-lt="back"${i === 0 ? ' disabled' : ''}>Back</button><button type="button" class="chip" data-lt="skip">I don’t know</button><button type="button" class="btn small" data-lt="next">${i === Q.length - 1 ? 'Finish' : 'Next'} ${ARROW}</button></div>
      </article>
      <p class="lt-quit"><button type="button" class="linkish" data-lt="pause">Save and leave</button> Your answers are kept in this browser.</p></div>`;
  }
  function result() {
    const right = Q.map((q, i) => isRight(q, S.ans[i])), th = ability(right), B = band(th), n = right.filter(Boolean).length;
    const per = LV.map((l, v) => { const idx = Q.map((q, i) => i).filter(i => Q[i].lv === v); return { l, n: idx.length, r: idx.filter(i => right[i]).length }; });
    const kinds = ['c', 'k'].map(k => { const idx = Q.map((q, i) => i).filter(i => Q[i].k === k); return { k, n: idx.length, r: idx.filter(i => right[i]).length }; });
    const pos = Math.max(2, Math.min(98, (th - T[0]) / (T[4] - T[0]) * 100));
    const misses = Q.map((q, i) => ({ q, i })).filter(x => !right[x.i] && x.q.lv <= B.lv);
    const lecLink = id => { const L = (GC().BY || {})[id]; return L ? `<a class="ol-lec" href="#${id}">${esc(L.stage.label)} ${esc(L.code)} ${esc(L.title)}</a>` : ''; };
    return `<div class="page lt">${head('Your result', '')}
      <section class="lt-res panel">
        <div class="lt-res-main"><p class="kicker">Where to start</p><h2>${esc(B.name)}</h2><p>${esc(B.say)}</p><a class="btn" href="#${B.hash}">${esc(B.go)} ${ARROW}</a></div>
        <div class="lt-res-score"><b>${n}</b><span>of ${Q.length} correct</span></div>
        <div class="lt-scale" aria-label="Your position on the scale from IGCSE Core to A Level"><div class="lt-scale-row">${BANDS.map(x => `<span class="${x === B ? 'is-on' : ''}">${esc(x.name)}</span>`).join('')}</div><div class="lt-scale-track"><i style="left:${pos.toFixed(1)}%"></i></div></div>
      </section>
      <section class="lt-break"><h2>By level</h2><div class="lt-levels">${per.map(p => `<div><span>${p.l}</span><div class="meter"><i style="--v:${Math.round(p.r / p.n * 100)}%"></i></div><b>${p.r}/${p.n}</b></div>`).join('')}</div>
        <p class="lt-kinds">Calculation questions: <b>${kinds[0].r}/${kinds[0].n}</b> · Concept questions: <b>${kinds[1].r}/${kinds[1].n}</b>${Math.abs(kinds[0].r / kinds[0].n - kinds[1].r / kinds[1].n) >= 0.25 ? (kinds[0].r / kinds[0].n < kinds[1].r / kinds[1].n ? ' · Your calculations are the weaker side: use Practice to drill the skills of each lecture.' : ' · Your concepts are the weaker side: read the explanations, not just the formulas.') : ''}</p></section>
      ${misses.length ? `<section class="lt-break"><h2>Fix these first</h2><p class="lt-sub">Questions you missed up to the level you should study now, with the lecture that teaches each one.</p><ul class="lt-fix">${misses.map(x => `<li><b>${esc(x.q.t)}</b><span>${LV[x.q.lv]}</span>${lecLink(x.q.lec)}</li>`).join('')}</ul></section>` : ''}
      <section class="lt-break"><h2>Every question, with the answer</h2><ol class="lt-review">${Q.map((q, i) => { const a = S.ans[i], ok = right[i]; const yours = a == null || a === 'skip' ? 'I don’t know' : q.o ? `${'ABCD'[a]}. ${q.o[a]}` : `${a}${q.u ? ' ' + q.u : ''}`; const corr = q.o ? `${'ABCD'[q.a]}. ${q.o[q.a]}` : `${q.a}${q.u ? ' ' + q.u : ''}`;
        return `<li class="${ok ? 'is-ok' : 'is-no'}"><details><summary><b>${i + 1}</b><span>${esc(q.t)}</span><em>${LV[q.lv]}</em><i>${ok ? 'Correct' : 'Not correct'}</i></summary><p class="lt-stem">${il(q.q)}</p><p><b>Your answer:</b> ${il(yours)}</p>${ok ? '' : `<p><b>Answer:</b> ${il(corr)}</p>`}<p class="lt-why">${il(q.w)}</p>${lecLink(q.lec)}</details></li>`; }).join('')}</ol></section>
      <p class="lt-cta"><button class="btn ghost" type="button" data-lt="restart">Take the test again</button></p></div>`;
  }

  /* events */
  let VIEW = null;
  function draw() { if (!VIEW) return; VIEW.innerHTML = S.done && S.i === -2 ? result() : S.i >= 0 && !S.done ? question() : intro(); bind(); const f = VIEW.querySelector('#ltIn'); if (f && matchMedia('(pointer: fine)').matches) f.focus(); window.scrollTo(0, 0); }
  function record() { const q = Q[S.i]; if (!q || q.o) return; const f = VIEW.querySelector('#ltIn'); const v = f ? f.value.trim() : ''; if (v) S.ans[S.i] = v; }
  function go(d) { record(); if (S.i + d >= Q.length) { S.done = true; S.i = -2; } else S.i = Math.max(0, S.i + d); save(); draw(); }
  function bind() {
    VIEW.onclick = e => {
      const o = e.target.closest('[data-opt]'); if (o) { S.ans[S.i] = +o.dataset.opt; save(); VIEW.querySelectorAll('.lt-opt').forEach(b => { const on = b === o; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); }); return; }
      const b = e.target.closest('[data-lt]'); if (!b) return; const act = b.dataset.lt;
      if (act === 'begin') { S = fresh(); S.i = 0; save(); draw(); }
      else if (act === 'resume') { S.i = Math.max(0, S.ans.findIndex(a => a == null)); if (S.i < 0) S.i = 0; draw(); }
      else if (act === 'restart') { S = fresh(); S.i = 0; save(); draw(); }
      else if (act === 'result') { e.preventDefault(); S.i = -2; draw(); }
      else if (act === 'next') go(1);
      else if (act === 'back') go(-1);
      else if (act === 'skip') { S.ans[S.i] = 'skip'; save(); go(1); }
      else if (act === 'pause') { record(); save(); location.hash = 'start'; }
    };
    VIEW.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'ltIn') { e.preventDefault(); go(1); } };
  }
  function render(view) {
    VIEW = view; document.title = 'Level Test · Fresh Mathematics';
    if (S.done) S.i = -2; else if (S.i >= 0) S.i = Math.max(0, Math.min(S.i, Q.length - 1));
    draw();
  }
  function leave() { if (VIEW && VIEW.querySelector('#ltIn')) record(); save(); VIEW = null; }

  /* first visit: a small window that points to the test */
  const PROMPT = 'mq.lt.prompted';
  let shown = false;
  function prompt() {
    if (shown || store.get(PROMPT, false) || S.done) return; const h = location.hash.slice(1);
    const loading = document.getElementById('science-loading');
    if (!['', 'start', 'enter', 'home', 'maths'].includes(h) || document.documentElement.classList.contains('intro') || (window.GCIntro && window.GCIntro.playing) || (loading && !loading.hidden) || document.querySelector('.chat.open, .chat[open], .rv') || /\brv-/.test(document.documentElement.className)) return;
    shown = true; store.set(PROMPT, true);
    const d = document.createElement('div'); d.className = 'lt-pop'; d.innerHTML = `<div class="lt-pop-card panel" role="dialog" aria-modal="true" aria-labelledby="ltPopH"><button type="button" class="lt-pop-x" aria-label="Close" data-x>×</button><p class="kicker">New here?</p><h2 id="ltPopH">Find your level in 40 questions.</h2><p>A test from IGCSE Core to A Level. It tells you where to start on this site and which topics to fix first.</p><div class="lt-pop-cta"><a class="btn" href="#level-test" data-go>Take the Level Test ${ARROW}</a><button type="button" class="btn ghost" data-x>Maybe later</button></div><p class="lt-pop-note">You can find it any time in the menu and on the home screen.</p></div>`;
    const prev = document.activeElement, close = () => { d.classList.remove('is-in'); setTimeout(() => d.remove(), 220); document.removeEventListener('keydown', key); if (prev && prev.focus) try { prev.focus(); } catch (e) { } };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = [...d.querySelectorAll('a,button')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) close(); else if (e.target.closest('[data-go]')) close(); });
    document.addEventListener('keydown', key); document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('is-in')); setTimeout(() => { const b = d.querySelector('.btn'); if (b) b.focus(); }, 60);
  }
  const later = ms => setTimeout(prompt, ms);
  window.addEventListener('hashchange', () => { if (!shown) later(900); });
  // The entrance film can start after this script has run (on Fresh it waits for the loading screen),
  // so offer the test whenever the film ends or the page finishes opening, not only once at load.
  window.addEventListener('gc-intro-done', () => later(1400), { once: true });
  window.addEventListener('fresh-science-ready', () => later(1600), { once: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => later(1600)); else later(1600);

  const summary = () => { if (!S.done) return null; const right = Q.map((q, i) => isRight(q, S.ans[i])); return { name: band(ability(right)).name, right: right.filter(Boolean).length, total: Q.length }; };
  window.LevelTest = { render, leave, Q, ability, band, BANDS, isRight, summary, T };
})();
