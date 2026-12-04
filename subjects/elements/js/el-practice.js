/* Elements — endless practice. Each generator takes a seeded random source and returns one question:
   { q: question (HTML with $TeX$), how: what to type, nums: [answers] | expr: 'answer in x', vars, tol,
     a: the answer as TeX, sol: [worked steps as TeX] }.
   Answers are checked by value: numbers as a set (order does not matter), expressions at random points. */
(function () {
  const EL = (window.EL = window.EL || {});
  const F = EL.frac, P = EL.poly, rd = EL.round;
  const G = (EL.gens = {});
  const nums = 'Type the number(s), separated by commas. Fractions like 3/4 and roots like sqrt(2) are fine.';
  const one = 'Type a number. Fractions like 3/4 are fine.';
  const ex = (v = 'x') => `Type an expression in ${v}, e.g. 3${v}^2 - 4${v} + 1.`;
  const dp = (k) => `Type a number, correct to ${k} decimal place${k > 1 ? 's' : ''} (or better).`;
  const sf3 = 'Type a number to 3 significant figures (or better).';
  const deg = Math.PI / 180;

  /* ---------- Book I ---------- */
  G['ig-types'] = (r) => {
    const a = r.pick([2, 2, 3]) ** r.int(1, 3) * r.pick([3, 5, 7]), b = r.pick([2, 3]) ** r.int(1, 3) * r.pick([5, 7, 11]);
    const g = EL.gcd(a, b), l = (a * b) / g, hcf = r() < 0.5;
    return { q: `Find the ${hcf ? 'highest common factor' : 'lowest common multiple'} of $${a}$ and $${b}$.`, how: one, nums: [hcf ? g : l], a: String(hcf ? g : l),
      sol: [`\\text{Write each as a product of primes, then take the ${hcf ? 'lowest' : 'highest'} power of each prime.}`, `\\text{${hcf ? 'HCF' : 'LCM'}} = ${hcf ? g : l}`] };
  };
  G['ig-powers'] = (r) => {
    const [b, n, m] = r.pick([[8, 3, 2], [27, 3, 2], [16, 4, 3], [32, 5, 2], [125, 3, 2], [81, 4, 3], [64, 3, 2], [64, 2, 3]]);
    const root = Math.round(Math.pow(b, 1 / n)), neg = r() < 0.4, val = root ** m;
    return { q: `Evaluate $${b}^{${neg ? '-' : ''}\\frac{${m}}{${n}}}$.`, how: one, nums: [neg ? 1 / val : val], a: neg ? `\\tfrac{1}{${val}}` : String(val),
      sol: [`\\sqrt[${n}]{${b}} = ${root}`, `${root}^{${m}} = ${val}`].concat(neg ? [`\\text{The negative power gives the reciprocal: } \\tfrac{1}{${val}}`] : []) };
  };
  G['ig-fdp'] = (r) => {
    const a = r.int(1, 5), b = r.int(a + 1, 9), c = r.int(1, 7), d = r.int(c + 1, 9), op = r.pick(['+', '\\times', '\\div']);
    const val = op === '+' ? a / b + c / d : op === '\\times' ? (a * c) / (b * d) : (a * d) / (b * c);
    const [p, q] = op === '+' ? [a * d + c * b, b * d] : op === '\\times' ? [a * c, b * d] : [a * d, b * c];
    return { q: `Work out $\\dfrac{${a}}{${b}} ${op} \\dfrac{${c}}{${d}}$, giving your answer as a fraction in its simplest form.`, how: one, nums: [val], a: F(p, q),
      sol: op === '+' ? [`= \\dfrac{${a * d}}{${b * d}} + \\dfrac{${c * b}}{${b * d}} = \\dfrac{${p}}{${q}}`, `= ${F(p, q)}`] : op === '\\times' ? [`= \\dfrac{${a}\\times${c}}{${b}\\times${d}} = ${F(p, q)}`] : [`= \\dfrac{${a}}{${b}} \\times \\dfrac{${d}}{${c}} = ${F(p, q)}`] };
  };
  G['ig-stdform'] = (r) => {
    const A = r.int(12, 95) / 10, n = r.int(3, 8), B = r.int(12, 95) / 10, m = r.int(-6, 4), v = A * 10 ** n * B * 10 ** m;
    const e = Math.floor(Math.log10(v)), man = rd(v / 10 ** e, 4);
    return { q: `Work out $(${A} \\times 10^{${n}}) \\times (${B} \\times 10^{${m}})$. Give your answer in standard form.`, how: 'Type the answer as a number, e.g. 3.6e7 or 3.6*10^7.', nums: [v], tol: 1e-6,
      a: `${man} \\times 10^{${e}}`, sol: [`${A} \\times ${B} = ${rd(A * B, 4)}`, `10^{${n}} \\times 10^{${m}} = 10^{${n + m}}`, `${rd(A * B, 4)} \\times 10^{${n + m}} = ${man} \\times 10^{${e}}`] };
  };
  G['ig-accuracy'] = (r) => {
    const d = r.int(120, 480), t = r.int(25, 60) / 10;
    return { q: `A car travels $${d}$ km, correct to the nearest 10 km, in $${t}$ hours, correct to 1 decimal place. Find the upper bound of its average speed in km/h.`, how: dp(2), nums: [(d + 5) / (t - 0.05)], tol: 0.01,
      a: rd((d + 5) / (t - 0.05), 2) + '', sol: [`\\text{Upper bound of distance} = ${d + 5}`, `\\text{Lower bound of time} = ${rd(t - 0.05, 2)}`, `\\text{speed}_{\\max} = \\dfrac{${d + 5}}{${rd(t - 0.05, 2)}} = ${rd((d + 5) / (t - 0.05), 2)}`] };
  };
  G['ig-ratio'] = (r) => {
    const a = r.int(2, 7), b = r.int(2, 9), k = r.int(4, 25), tot = (a + b) * k;
    if (EL.gcd(a, b) !== 1) return G['ig-ratio'](r);
    return { q: `Share &#36;${tot} in the ratio $${a} : ${b}$. Give both shares.`, how: nums, nums: [a * k, b * k], a: `${a * k},\\ ${b * k}`,
      sol: [`${a} + ${b} = ${a + b}\\text{ parts}`, `\\text{one part} = ${tot} \\div ${a + b} = ${k}`, `${a} \\times ${k} = ${a * k},\\quad ${b} \\times ${k} = ${b * k}`] };
  };
  G['ig-percent'] = (r) => {
    if (r() < 0.5) { const p = r.pick([5, 8, 12, 15, 20, 25, 30]), up = r() < 0.5, orig = r.int(4, 60) * 10, now = orig * (1 + (up ? p : -p) / 100);
      return { q: `After a ${p}% ${up ? 'increase' : 'decrease'}, a price is &#36;${rd(now, 2)}. Find the original price.`, how: one, nums: [orig], a: '\\$' + orig,
        sol: [`\\text{multiplier} = ${rd(1 + (up ? p : -p) / 100, 2)}`, `${rd(now, 2)} \\div ${rd(1 + (up ? p : -p) / 100, 2)} = ${orig}`] }; }
    const P0 = r.int(5, 40) * 100, rr = r.pick([2, 2.5, 3, 4, 5]), n = r.int(2, 8), A = P0 * (1 + rr / 100) ** n;
    return { q: `&#36;${P0} is invested at ${rr}% per year compound interest. Find the value after ${n} years.`, how: dp(2), nums: [A], tol: 0.01, a: '\\$' + rd(A, 2).toFixed(2),
      sol: [`A = ${P0} \\times ${rd(1 + rr / 100, 3)}^{${n}}`, `= ${rd(A, 2).toFixed(2)}`] };
  };
  G['ig-growth'] = (r) => {
    const V = r.int(8, 40) * 1000, p = r.pick([8, 10, 12, 15, 20]), n = r.int(2, 6), v = V * (1 - p / 100) ** n;
    return { q: `A car worth &#36;${V} loses ${p}% of its value each year. Find its value after ${n} years.`, how: dp(2), nums: [v], tol: 0.01, a: '\\$' + rd(v, 2).toFixed(2),
      sol: [`\\text{multiplier} = 1 - ${p / 100} = ${rd(1 - p / 100, 2)}`, `${V} \\times ${rd(1 - p / 100, 2)}^{${n}} = ${rd(v, 2).toFixed(2)}`] };
  };
  G['ig-surds'] = (r) => {
    if (r() < 0.5) { const k = r.pick([2, 3, 5, 6, 7]), s = r.int(2, 6), n = s * s * k;
      return { q: `Write $\\sqrt{${n}}$ in the form $a\\sqrt{b}$, where $b$ is as small as possible. Type the value of $a$ then $b$.`, how: 'Type a, b separated by a comma.', nums: [s, k], a: `${s}\\sqrt{${k}}`, ordered: true,
        sol: [`${n} = ${s * s} \\times ${k}`, `\\sqrt{${n}} = \\sqrt{${s * s}}\\sqrt{${k}} = ${s}\\sqrt{${k}}`] }; }
    const k = r.pick([2, 3, 5, 7]), a = r.int(2, 6) * k;
    return { q: `Rationalise the denominator: $\\dfrac{${a}}{\\sqrt{${k}}}$. Write it as $c\\sqrt{${k}}$ and type $c$.`, how: one, nums: [a / k], a: `${a / k}\\sqrt{${k}}`,
      sol: [`\\dfrac{${a}}{\\sqrt{${k}}} \\times \\dfrac{\\sqrt{${k}}}{\\sqrt{${k}}} = \\dfrac{${a}\\sqrt{${k}}}{${k}} = ${a / k}\\sqrt{${k}}`] };
  };
  G['ig-manip'] = (r) => {
    const a = r.nz(-3, 3), b = r.nz(-7, 7), c = r.nz(-3, 3), d = r.nz(-7, 7);
    const lin = (p, q) => `${p === 1 ? '' : p === -1 ? '-' : p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
    const co = [a * c, a * d + b * c, b * d];
    return { q: `Expand and simplify $(${lin(a, b)})(${lin(c, d)})$.`, how: ex(), expr: `(${a}x+(${b}))*(${c}x+(${d}))`, a: P(co),
      sol: [`= ${a * c}x^2 ${a * d < 0 ? '-' : '+'} ${Math.abs(a * d)}x ${b * c < 0 ? '-' : '+'} ${Math.abs(b * c)}x ${b * d < 0 ? '-' : '+'} ${Math.abs(b * d)}`, `= ${P(co)}`] };
  };
  G['ig-algfrac'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6); if (a === b) return G['ig-algfrac'](r);
    return { q: `Simplify $\\dfrac{${P([1, -a - b, a * b])}}{${P([1, -a])}}$.`, how: ex(), expr: `x-(${b})`, a: P([1, -b]),
      sol: [`${P([1, -a - b, a * b])} = (${P([1, -a])})(${P([1, -b])})`, `\\text{Cancel the common factor } (${P([1, -a])}) \\Rightarrow ${P([1, -b])}`] };
  };
  G['ig-indices2'] = (r) => {
    const b = r.pick([2, 3, 5]), k = r.int(2, b === 2 ? 6 : 4), c = r.int(-3, 3);
    return { q: `Solve $${b}^{x ${c < 0 ? '-' : '+'} ${Math.abs(c)}} = ${b ** k}$.`, how: one, nums: [k - c], a: `x = ${k - c}`,
      sol: [`${b ** k} = ${b}^{${k}}`, `x ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${k} \\Rightarrow x = ${k - c}`] };
  };
  G['ig-linear'] = (r) => {
    const x = r.nz(-6, 6), y = r.nz(-6, 6), a = r.nz(1, 5), b = r.nz(-5, 5), c = r.nz(1, 5), d = r.nz(-5, 5);
    if (a * d - b * c === 0) return G['ig-linear'](r);
    const e1 = `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y = ${a * x + b * y}`, e2 = `${c}x ${d < 0 ? '-' : '+'} ${Math.abs(d)}y = ${c * x + d * y}`;
    return { q: `Solve the simultaneous equations $${e1}$ and $${e2}$. Type $x$ then $y$.`, how: 'Type x, y separated by a comma.', nums: [x, y], ordered: true, a: `x = ${x},\\ y = ${y}`,
      sol: [`\\text{Multiply to match the } y \\text{ coefficients and eliminate } y.`, `(${a * d - b * c})x = ${(a * x + b * y) * d - (c * x + d * y) * b} \\Rightarrow x = ${x}`, `\\text{Substitute back: } y = ${y}`] };
  };
  G['ig-quadratic'] = (r) => {
    const mode = r.int(0, 2);
    if (mode === 0) { const p = r.nz(-9, 9), q = r.nz(-9, 9), a = r() < 0.3 ? 2 : 1;
      /* a(x - p/a ...) keep simple: (ax - p)(x - q) */
      const co = [a, -(p + a * q), p * q];
      return { q: `Solve $${P(co)} = 0$ by factorising.`, how: nums, nums: [p / a, q], a: `x = ${F(p, a)} \\text{ or } x = ${q}`,
        sol: [`${P(co)} = (${P([a, -p])})(${P([1, -q])})`, `${P([a, -p])} = 0 \\Rightarrow x = ${F(p, a)}`, `${P([1, -q])} = 0 \\Rightarrow x = ${q}`] }; }
    if (mode === 1) { const b = r.nz(-6, 6) * 2, c = r.int(-9, 9);
      return { q: `Write $${P([1, b, c])}$ in the form $(x + p)^2 + q$. Type $p$ then $q$.`, how: 'Type p, q separated by a comma.', nums: [b / 2, c - b * b / 4], ordered: true, a: `(x ${b < 0 ? '-' : '+'} ${Math.abs(b / 2)})^2 ${c - b * b / 4 < 0 ? '-' : '+'} ${Math.abs(c - b * b / 4)}`,
        sol: [`\\text{Halve the coefficient of } x: p = ${b / 2}`, `q = ${c} - ${b / 2}^2 = ${c - b * b / 4}`] }; }
    const a = r.int(1, 3), b = r.int(-9, 9), c = r.int(-9, -1), D = b * b - 4 * a * c;
    const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
    return { q: `Solve $${P([a, b, c])} = 0$. Give your answers correct to 2 decimal places.`, how: 'Type both values, separated by a comma, to 2 d.p.', nums: [x1, x2], tol: 0.006, a: `x = ${rd(x1, 2)} \\text{ or } x = ${rd(x2, 2)}`,
      sol: [`x = \\dfrac{${-b} \\pm \\sqrt{${b}^2 - 4(${a})(${c})}}{2(${a})} = \\dfrac{${-b} \\pm \\sqrt{${D}}}{${2 * a}}`, `x = ${rd(x1, 2)} \\text{ or } ${rd(x2, 2)}`] };
  };
  G['ig-ineq'] = (r) => {
    const a = r.nz(-5, 5), b = r.int(-9, 9), x0 = r.int(-6, 6), c = a * x0 + b;
    return { q: `Solve $${P([a, b])} < ${c}$. Type the boundary value of $x$ (the answer is $x < k$ or $x > k$; type $k$).`, how: one, nums: [x0], a: `x ${a > 0 ? '<' : '>'} ${x0}`,
      sol: [`${a}x < ${c - b}`, a < 0 ? `\\text{Divide by } ${a}\\text{, a negative number, so the sign reverses: } x > ${x0}` : `x < ${x0}`] };
  };
  G['ig-seq'] = (r) => {
    if (r() < 0.5) { const d = r.nz(-7, 9), c = r.int(-10, 10), s = [1, 2, 3, 4, 5].map((n) => d * n + c);
      return { q: `Find the $n$th term of the sequence $${s.join(',\\ ')},\\ \\ldots$`, how: ex('n'), expr: `${d}n+(${c})`, vars: ['n'], a: P([d, c], 'n'),
        sol: [`\\text{Common difference } ${d}`, `u_n = ${d}n ${c < 0 ? '-' : '+'} ${Math.abs(c)}`] }; }
    const a = r.pick([1, 2, 3, -1]), b = r.int(-4, 4), c = r.int(-5, 5), s = [1, 2, 3, 4, 5].map((n) => a * n * n + b * n + c);
    return { q: `Find the $n$th term of the quadratic sequence $${s.join(',\\ ')},\\ \\ldots$`, how: ex('n'), expr: `${a}n^2+(${b})n+(${c})`, vars: ['n'], a: P([a, b, c], 'n'),
      sol: [`\\text{Second difference } ${2 * a} \\Rightarrow ${a}n^2`, `\\text{Subtract } ${a}n^2 \\text{ and the rest is } ${P([b, c], 'n')}`, `u_n = ${P([a, b, c], 'n')}`] };
  };
  G['ig-prop'] = (r) => {
    const k = r.int(2, 9), x1 = r.int(2, 5), x2 = r.int(6, 10), inv = r() < 0.5;
    const y1 = inv ? k / (x1 * x1) : k * x1 * x1, y2 = inv ? k / (x2 * x2) : k * x2 * x2;
    return { q: `$y$ is ${inv ? 'inversely proportional to the square of' : 'directly proportional to the square of'} $x$. When $x = ${x1}$, $y = ${rd(y1, 4)}$. Find $y$ when $x = ${x2}$.`, how: one, nums: [y2], tol: 1e-4, a: rd(y2, 4) + '',
      sol: [inv ? `y = \\dfrac{k}{x^2}` : `y = kx^2`, `k = ${k}`, `y = ${rd(y2, 4)}`] };
  };
  G['ig-graphs'] = (r) => {
    const a = r.nz(-3, 3), b = r.int(-5, 5), c = r.int(-9, 9), x = r.int(-3, 3);
    return { q: `Find the value of $y = ${P([a, b, c])}$ when $x = ${x}$.`, how: one, nums: [a * x * x + b * x + c], a: String(a * x * x + b * x + c), sol: [`y = ${a}(${x})^2 + ${b}(${x}) + ${c} = ${a * x * x + b * x + c}`] };
  };
  G['ig-diff'] = (r) => {
    if (r() < 0.5) { const a = r.nz(-4, 4), b = r.nz(-6, 6), c = r.int(-9, 9), d = r.int(-9, 9);
      return { q: `Find $\\dfrac{dy}{dx}$ when $y = ${P([a, b, c, d])}$.`, how: ex(), expr: `${3 * a}x^2+(${2 * b})x+(${c})`, a: P([3 * a, 2 * b, c]), sol: [`\\dfrac{d}{dx}(ax^n) = nax^{n-1}`, `\\dfrac{dy}{dx} = ${P([3 * a, 2 * b, c])}`] }; }
    const p = r.nz(-5, 5), q = r.int(-9, 9);
    return { q: `Find the $x$-coordinate of the turning point of $y = ${P([1, -2 * p, q])}$.`, how: one, nums: [p], a: `x = ${p}`, sol: [`\\dfrac{dy}{dx} = 2x ${-2 * p < 0 ? '-' : '+'} ${Math.abs(2 * p)} = 0`, `x = ${p}`] };
  };
  G['ig-func'] = (r) => {
    const a = r.nz(2, 5), b = r.int(-6, 6), c = r.nz(-4, 4), x = r.int(-3, 3);
    if (r() < 0.5) { const gx = c * x + 1, v = a * gx + b;
      return { q: `$f(x) = ${P([a, b])}$ and $g(x) = ${P([c, 1])}$. Find $fg(${x})$.`, how: one, nums: [v], a: String(v), sol: [`g(${x}) = ${gx}`, `f(${gx}) = ${v}`] }; }
    return { q: `$f(x) = ${P([a, b])}$. Find $f^{-1}(x)$.`, how: ex(), expr: `(x-(${b}))/${a}`, a: `\\dfrac{x ${b < 0 ? '+' : '-'} ${Math.abs(b)}}{${a}}`, sol: [`y = ${P([a, b])} \\Rightarrow x = ${P([a, b], 'y')}`, `y = \\dfrac{x ${b < 0 ? '+' : '-'} ${Math.abs(b)}}{${a}}`] };
  };
  G['ig-lines'] = (r) => {
    const x1 = r.int(-6, 6), y1 = r.int(-6, 6), x2 = x1 + r.nz(-6, 6), y2 = y1 + r.nz(-6, 6), m = (y2 - y1) / (x2 - x1), mode = r.int(0, 2);
    if (mode === 0) return { q: `Find the gradient of the line through $(${x1}, ${y1})$ and $(${x2}, ${y2})$.`, how: one, nums: [m], a: F(y2 - y1, x2 - x1), sol: [`m = \\dfrac{${y2} - ${y1}}{${x2} - ${x1}} = ${F(y2 - y1, x2 - x1)}`] };
    if (mode === 1) return { q: `Find the length of the line segment from $(${x1}, ${y1})$ to $(${x2}, ${y2})$, to 3 significant figures.`, how: sf3, nums: [Math.hypot(x2 - x1, y2 - y1)], tol: 0.005, a: EL.sig(Math.hypot(x2 - x1, y2 - y1), 3) + '', sol: [`\\sqrt{(${x2 - x1})^2 + (${y2 - y1})^2} = \\sqrt{${(x2 - x1) ** 2 + (y2 - y1) ** 2}}`] };
    return { q: `A line has gradient $${F(y2 - y1, x2 - x1)}$. Find the gradient of a line perpendicular to it.`, how: one, nums: [-1 / m], a: F(-(x2 - x1), y2 - y1), sol: [`m_2 = -\\dfrac{1}{m_1} = ${F(-(x2 - x1), y2 - y1)}`] };
  };
  G['ig-similar'] = (r) => {
    const a = r.int(2, 5), b = r.int(a + 1, 9), V = r.int(2, 30) * a ** 3;
    return { q: `Two similar solids have surface areas $${a * a}\\ \\text{cm}^2$ and $${b * b}\\ \\text{cm}^2$. The smaller has volume $${V}\\ \\text{cm}^3$. Find the volume of the larger.`, how: one, nums: [V * (b / a) ** 3], tol: 1e-4, a: rd(V * (b / a) ** 3, 3) + '',
      sol: [`\\text{area ratio } ${a * a} : ${b * b} \\Rightarrow \\text{length ratio } ${a} : ${b}`, `\\text{volume ratio } ${a ** 3} : ${b ** 3}`, `V = ${V} \\times \\dfrac{${b ** 3}}{${a ** 3}} = ${rd(V * (b / a) ** 3, 3)}`] };
  };
  G['ig-angles'] = (r) => {
    const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
    return r() < 0.5 ? { q: `Find the size of one interior angle of a regular polygon with $${n}$ sides.`, how: one, nums: [180 - 360 / n], a: `${180 - 360 / n}^\\circ`, sol: [`\\text{exterior} = 360 \\div ${n} = ${360 / n}^\\circ`, `\\text{interior} = 180 - ${360 / n} = ${180 - 360 / n}^\\circ`] }
      : { q: `Each exterior angle of a regular polygon is $${360 / n}^\\circ$. How many sides does it have?`, how: one, nums: [n], a: String(n), sol: [`n = 360 \\div ${360 / n} = ${n}`] };
  };
  G['ig-circles'] = (r) => {
    const x = r.int(20, 80), mode = r.int(0, 1);
    return mode ? { q: `$ABCD$ is a cyclic quadrilateral with angle $A = ${x + 40}^\\circ$. Find angle $C$.`, how: one, nums: [140 - x], a: `${140 - x}^\\circ`, sol: [`\\text{Opposite angles of a cyclic quadrilateral add to } 180^\\circ`, `C = 180 - ${x + 40} = ${140 - x}^\\circ`] }
      : { q: `The angle at the circumference subtended by an arc is $${x}^\\circ$. Find the angle at the centre subtended by the same arc.`, how: one, nums: [2 * x], a: `${2 * x}^\\circ`, sol: [`\\text{The angle at the centre is twice the angle at the circumference: } ${2 * x}^\\circ`] };
  };
  G['ig-area'] = (r) => {
    const rr = r.int(3, 15), th = r.pick([30, 40, 45, 60, 72, 80, 100, 120, 135, 150]), area = r() < 0.5;
    const v = area ? (th / 360) * Math.PI * rr * rr : (th / 360) * 2 * Math.PI * rr + 2 * rr;
    return { q: `A sector has radius $${rr}$ cm and angle $${th}^\\circ$. Find its ${area ? 'area' : 'perimeter'}, to 3 significant figures.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + (area ? '\\ \\text{cm}^2' : '\\ \\text{cm}'),
      sol: area ? [`\\dfrac{${th}}{360} \\times \\pi \\times ${rr}^2 = ${EL.sig(v, 4)}`] : [`\\text{arc} = \\dfrac{${th}}{360} \\times 2\\pi \\times ${rr} = ${EL.sig(v - 2 * rr, 4)}`, `\\text{perimeter} = \\text{arc} + 2 \\times ${rr} = ${EL.sig(v, 4)}`] };
  };
  G['ig-volume'] = (r) => {
    const rr = r.int(2, 9), h = r.int(4, 15), k = r.int(0, 2);
    const v = [Math.PI * rr * rr * h, (Math.PI * rr * rr * h) / 3, (4 / 3) * Math.PI * rr ** 3][k];
    return { q: ['A cylinder', 'A cone', 'A sphere'][k] + ` has radius $${rr}$ cm${k < 2 ? ` and height $${h}$ cm` : ''}. Find its volume to 3 significant figures.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '\\ \\text{cm}^3',
      sol: [[`V = \\pi r^2 h`, `V = \\tfrac13\\pi r^2 h`, `V = \\tfrac43\\pi r^3`][k], `= ${EL.sig(v, 4)}`] };
  };
  G['ig-pyth'] = (r) => {
    const a = r.int(3, 12), b = r.int(3, 12);
    return r() < 0.5 ? { q: `A right-angled triangle has shorter sides $${a}$ cm and $${b}$ cm. Find the hypotenuse to 3 significant figures.`, how: sf3, nums: [Math.hypot(a, b)], tol: 0.005, a: EL.sig(Math.hypot(a, b), 3) + '', sol: [`c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}`] }
      : { q: `In a right-angled triangle the side opposite angle $\\theta$ is $${a}$ cm and the adjacent side is $${b}$ cm. Find $\\theta$ in degrees, to 1 decimal place.`, how: dp(1), nums: [Math.atan(a / b) / deg], tol: 0.06, a: rd(Math.atan(a / b) / deg, 1) + '^\\circ', sol: [`\\tan\\theta = \\dfrac{${a}}{${b}}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${a}}{${b}}\\right) = ${rd(Math.atan(a / b) / deg, 1)}^\\circ`] };
  };
  G['ig-trigfun'] = (r) => {
    const [fn, k, a] = r.pick([['\\sin', '\\tfrac12', 30], ['\\sin', '\\tfrac{\\sqrt3}{2}', 60], ['\\cos', '\\tfrac12', 60], ['\\cos', '\\tfrac{\\sqrt2}{2}', 45], ['\\sin', '-\\tfrac12', -30], ['\\cos', '-\\tfrac12', 120]]);
    const s = fn === '\\sin' ? [a < 0 ? 180 - a : a, a < 0 ? 360 + a : 180 - a] : [a, 360 - a];
    return { q: `Solve $${fn} x = ${k}$ for $0^\\circ \\le x \\le 360^\\circ$.`, how: 'Type both angles in degrees, separated by a comma.', nums: s, a: s.map((v) => v + '^\\circ').join(',\\ '),
      sol: [`\\text{Principal value } ${a}^\\circ`, fn === '\\sin' ? `\\text{Use symmetry: } x \\text{ and } 180^\\circ - x` : `\\text{Use symmetry: } x \\text{ and } 360^\\circ - x`, `x = ${s.join('^\\circ,\\ ')}^\\circ`] };
  };
  G['ig-sincos'] = (r) => {
    const b = r.int(4, 12), c = r.int(4, 12), A = r.int(25, 130), mode = r.int(0, 1);
    if (mode) return { q: `In triangle $ABC$, $b = ${b}$ cm, $c = ${c}$ cm and $A = ${A}^\\circ$. Find its area to 3 significant figures.`, how: sf3, nums: [0.5 * b * c * Math.sin(A * deg)], tol: 0.005, a: EL.sig(0.5 * b * c * Math.sin(A * deg), 3) + '', sol: [`\\text{Area} = \\tfrac12 \\times ${b} \\times ${c} \\times \\sin ${A}^\\circ`] };
    const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * deg));
    return { q: `In triangle $ABC$, $b = ${b}$ cm, $c = ${c}$ cm and $A = ${A}^\\circ$. Find $a$ to 3 significant figures.`, how: sf3, nums: [a], tol: 0.005, a: EL.sig(a, 3) + '', sol: [`a^2 = ${b}^2 + ${c}^2 - 2(${b})(${c})\\cos ${A}^\\circ = ${EL.sig(a * a, 5)}`, `a = ${EL.sig(a, 4)}`] };
  };
  G['ig-3d'] = (r) => {
    const a = r.int(3, 10), b = r.int(3, 10), c = r.int(3, 10);
    return { q: `A cuboid measures $${a} \\times ${b} \\times ${c}$ cm. Find the length of its space diagonal, to 3 significant figures.`, how: sf3, nums: [Math.sqrt(a * a + b * b + c * c)], tol: 0.005, a: EL.sig(Math.sqrt(a * a + b * b + c * c), 3) + '', sol: [`d = \\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a + b * b + c * c}}`] };
  };
  G['ig-vectors'] = (r) => {
    const x = r.nz(-9, 9), y = r.nz(-9, 9), p = r.nz(-5, 5), q = r.nz(-5, 5), k = r.nz(-3, 3);
    return r() < 0.5 ? { q: `Find $\\left|\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}\\right|$ to 3 significant figures.`, how: sf3, nums: [Math.hypot(x, y)], tol: 0.005, a: EL.sig(Math.hypot(x, y), 3) + '', sol: [`\\sqrt{${x}^2 + ${y}^2} = \\sqrt{${x * x + y * y}}`] }
      : { q: `$\\mathbf a = \\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} ${p} \\\\ ${q} \\end{pmatrix}$. Find $\\mathbf a ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\mathbf b$. Type the two components.`, how: 'Type the top then the bottom component, separated by a comma.', ordered: true, nums: [x + k * p, y + k * q], a: `\\begin{pmatrix} ${x + k * p} \\\\ ${y + k * q} \\end{pmatrix}`, sol: [`\\begin{pmatrix} ${x} ${k * p < 0 ? '-' : '+'} ${Math.abs(k * p)} \\\\ ${y} ${k * q < 0 ? '-' : '+'} ${Math.abs(k * q)} \\end{pmatrix}`] };
  };
  G['ig-transform'] = (r) => {
    const x = r.int(-6, 6), y = r.int(-6, 6), k = r.pick([2, 3, -1, -2, 0.5]);
    return { q: `The point $(${x}, ${y})$ is enlarged with centre $(0, 0)$ and scale factor $${k}$. Find the image. Type its coordinates.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [k * x, k * y], a: `(${k * x}, ${k * y})`, sol: [`\\text{Multiply each coordinate by } ${k}`] };
  };
  G['ig-prob'] = (r) => {
    const p = r.int(5, 45) / 100, n = r.pick([50, 80, 120, 200, 300, 400]);
    return r() < 0.5 ? { q: `The probability that a spinner lands on red is $${p}$. Find the probability that it does not land on red.`, how: one, nums: [1 - p], a: rd(1 - p, 2) + '', sol: [`1 - ${p} = ${rd(1 - p, 2)}`] }
      : { q: `The probability of an event is $${p}$. How many times would you expect it in $${n}$ trials?`, how: one, nums: [p * n], a: rd(p * n, 2) + '', sol: [`np = ${n} \\times ${p} = ${rd(p * n, 2)}`] };
  };
  G['ig-combined'] = (r) => {
    const R0 = r.int(3, 8), B = r.int(2, 7), N = R0 + B, rep = r() < 0.5;
    const v = rep ? (R0 / N) ** 2 : (R0 * (R0 - 1)) / (N * (N - 1));
    return { q: `A bag has $${R0}$ red and $${B}$ blue beads. Two are taken at random ${rep ? 'with' : 'without'} replacement. Find the probability that both are red.`, how: one, nums: [v], tol: 1e-4, a: rep ? F(R0 * R0, N * N) : F(R0 * (R0 - 1), N * (N - 1)),
      sol: [rep ? `\\dfrac{${R0}}{${N}} \\times \\dfrac{${R0}}{${N}} = ${F(R0 * R0, N * N)}` : `\\dfrac{${R0}}{${N}} \\times \\dfrac{${R0 - 1}}{${N - 1}} = ${F(R0 * (R0 - 1), N * (N - 1))}`] };
  };
  G['ig-averages'] = (r) => {
    const xs = [0, 1, 2, 3, 4], fs = xs.map(() => r.int(1, 12)), sf = fs.reduce((a, b) => a + b), sfx = xs.reduce((a, x, i) => a + x * fs[i], 0);
    return { q: `The number of pets owned by some students: ${xs.map((x, i) => `$${x}$ pets: $${fs[i]}$`).join(', ')}. Find the mean number of pets, to 3 significant figures.`, how: sf3, nums: [sfx / sf], tol: 0.005, a: EL.sig(sfx / sf, 3) + '',
      sol: [`\\sum fx = ${sfx},\\quad \\sum f = ${sf}`, `\\bar x = \\dfrac{${sfx}}{${sf}} = ${EL.sig(sfx / sf, 4)}`] };
  };
  G['ig-charts'] = (r) => {
    const f = r.int(5, 40), tot = r.pick([60, 72, 90, 120, 180]);
    return { q: `In a pie chart of $${tot}$ people, a category has $${Math.min(f, tot - 1)}$ people. Find the angle of its sector.`, how: one, nums: [(Math.min(f, tot - 1) / tot) * 360], tol: 1e-3, a: rd((Math.min(f, tot - 1) / tot) * 360, 2) + '^\\circ', sol: [`\\dfrac{${Math.min(f, tot - 1)}}{${tot}} \\times 360^\\circ`] };
  };
  G['ig-cumfreq'] = (r) => {
    const n = r.pick([40, 60, 80, 100, 120, 200]);
    return { q: `A cumulative frequency curve shows $${n}$ values. At what cumulative frequency do you read the upper quartile?`, how: one, nums: [(3 * n) / 4], a: String((3 * n) / 4), sol: [`\\tfrac34 \\times ${n} = ${(3 * n) / 4}`] };
  };
  G['ig-histo'] = (r) => {
    const w = r.pick([5, 10, 20, 25, 40]), f = r.int(3, 60);
    return { q: `A class $${w * 2} < x \\le ${w * 3}$ has frequency $${f}$. Find its frequency density.`, how: one, nums: [f / w], tol: 1e-4, a: rd(f / w, 3) + '', sol: [`\\text{width} = ${w}`, `\\dfrac{${f}}{${w}} = ${rd(f / w, 3)}`] };
  };

  /* ---------- Book II ---------- */
  G['ma-proof'] = null;
  G['ma-algebra'] = (r) => {
    const a = r.int(1, 4), c = r.int(1, 9);
    return { q: `$${a}x^2 + kx + ${c} = 0$ has equal roots. Find the possible values of $k$ (to 3 s.f. if not exact).`, how: nums, nums: [Math.sqrt(4 * a * c), -Math.sqrt(4 * a * c)], tol: 0.005, a: `k = \\pm ${Number.isInteger(Math.sqrt(4 * a * c)) ? Math.sqrt(4 * a * c) : `\\sqrt{${4 * a * c}}`}`,
      sol: [`b^2 - 4ac = 0`, `k^2 - 4(${a})(${c}) = 0 \\Rightarrow k^2 = ${4 * a * c}`, `k = \\pm\\sqrt{${4 * a * c}}`] };
  };
  G['ma-ineq'] = (r) => {
    const p = r.int(-6, 2), q = r.int(p + 1, 8);
    return { q: `Solve $${P([1, -(p + q), p * q])} < 0$. The answer is $a < x < b$; type $a$ and $b$.`, how: 'Type a, b separated by a comma.', nums: [p, q], ordered: true, a: `${p} < x < ${q}`,
      sol: [`(x ${p < 0 ? '+' : '-'} ${Math.abs(p)})(x ${q < 0 ? '+' : '-'} ${Math.abs(q)}) < 0`, `\\text{The parabola is below the axis between its roots: } ${p} < x < ${q}`] };
  };
  G['ma-poly'] = (r) => {
    const s = r.nz(-3, 3), b = r.int(-5, 5), c = r.int(-9, 9), d = r.int(-9, 9), a = -(s ** 3 + b * s * s + d) / s;
    if (!Number.isInteger(a)) return G['ma-poly'](r);
    return { q: `$(x ${s < 0 ? '+' : '-'} ${Math.abs(s)})$ is a factor of $f(x) = x^3 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x^2 + ax ${d < 0 ? '-' : '+'} ${Math.abs(d)}$. Find $a$.`, how: one, nums: [a], a: `a = ${a}`, sol: [`f(${s}) = 0`, `${s ** 3} + ${b * s * s} + ${s}a + ${d} = 0`, `a = ${a}`] };
  };
  G['ma-graphs'] = (r) => {
    const a = r.int(-5, 5), b = r.int(-5, 5), x0 = r.int(-4, 4), y0 = r.int(-6, 6);
    return { q: `The curve $y = f(x)$ has a maximum at $(${x0}, ${y0})$. Find the maximum of $y = f(x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Type its coordinates.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [x0 - a, y0 + b], a: `(${x0 - a}, ${y0 + b})`,
      sol: [`f(x + a) \\text{ moves left by } a;\\ +b \\text{ moves up by } b`, `(${x0} - (${a}),\\ ${y0} + (${b})) = (${x0 - a}, ${y0 + b})`] };
  };
  G['ma-functions'] = (r) => {
    const a = r.int(2, 5), b = r.int(1, 7);
    return { q: `$f(x) = \\dfrac{${a}}{x - ${b}}$, $x \\ne ${b}$. Find $f^{-1}(x)$.`, how: ex(), expr: `${a}/x+${b}`, a: `\\dfrac{${a}}{x} + ${b}`, sol: [`y = \\dfrac{${a}}{x - ${b}} \\Rightarrow x - ${b} = \\dfrac{${a}}{y}`, `f^{-1}(x) = \\dfrac{${a}}{x} + ${b}`] };
  };
  G['ma-partial'] = (r) => {
    const p = r.nz(-4, 4), q = r.nz(-4, 4), A = r.nz(-5, 5), B = r.nz(-5, 5); if (p === q) return G['ma-partial'](r);
    /* A/(x-p) + B/(x-q) = ((A+B)x - (Aq + Bp)) / ((x-p)(x-q)) */
    return { q: `Write $\\dfrac{${P([A + B, -(A * q + B * p)])}}{(x ${p < 0 ? '+' : '-'} ${Math.abs(p)})(x ${q < 0 ? '+' : '-'} ${Math.abs(q)})}$ as $\\dfrac{A}{x ${p < 0 ? '+' : '-'} ${Math.abs(p)}} + \\dfrac{B}{x ${q < 0 ? '+' : '-'} ${Math.abs(q)}}$. Type $A$ then $B$.`, how: 'Type A, B separated by a comma.', ordered: true, nums: [A, B], a: `A = ${A},\\ B = ${B}`,
      sol: [`\\text{Cover-up at } x = ${p}: A = ${A}`, `\\text{at } x = ${q}: B = ${B}`] };
  };
  G['ma-coord'] = (r) => {
    const a = r.int(-6, 6), b = r.int(-6, 6), rr = r.int(1, 9), D = -2 * a, E = -2 * b, Fc = a * a + b * b - rr * rr;
    return { q: `Find the centre and radius of the circle $x^2 + y^2 ${D < 0 ? '-' : '+'} ${Math.abs(D)}x ${E < 0 ? '-' : '+'} ${Math.abs(E)}y ${Fc < 0 ? '-' : '+'} ${Math.abs(Fc)} = 0$. Type the centre's coordinates, then the radius.`, how: 'Type a, b, r separated by commas.', ordered: true, nums: [a, b, rr], a: `(${a}, ${b}),\\ r = ${rr}`,
      sol: [`(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 + (y ${b < 0 ? '+' : '-'} ${Math.abs(b)})^2 = ${rr * rr}`, `\\text{centre } (${a}, ${b}),\\ r = ${rr}`] };
  };
  G['ma-param'] = (r) => {
    const a = r.int(2, 5), b = r.int(1, 4);
    return { q: `A curve has $x = ${a}t$, $y = t^2 + ${b}$. Find the Cartesian equation in the form $y = f(x)$.`, how: ex(), expr: `x^2/${a * a}+${b}`, a: `y = \\dfrac{x^2}{${a * a}} + ${b}`, sol: [`t = \\dfrac{x}{${a}}`, `y = \\left(\\dfrac{x}{${a}}\\right)^2 + ${b}`] };
  };
  G['ma-binomial'] = (r) => {
    const n = r.int(4, 8), b = r.nz(-3, 3), k = r.int(2, 3), C = [1, n, (n * (n - 1)) / 2, (n * (n - 1) * (n - 2)) / 6][k], v = C * b ** k;
    return { q: `Find the coefficient of $x^${k}$ in the expansion of $(1 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x)^{${n}}$.`, how: one, nums: [v], a: String(v), sol: [`\\binom{${n}}{${k}}(${b}x)^{${k}} = ${C} \\times ${b ** k}x^{${k}}`, `= ${v}x^{${k}}`] };
  };
  G['ma-series'] = (r) => {
    if (r() < 0.5) { const a = r.int(-10, 20), d = r.nz(-4, 6), n = r.int(10, 40), S = (n / 2) * (2 * a + (n - 1) * d);
      return { q: `An arithmetic series has first term $${a}$ and common difference $${d}$. Find the sum of the first $${n}$ terms.`, how: one, nums: [S], a: String(S), sol: [`S_n = \\tfrac{n}{2}(2a + (n-1)d)`, `= \\tfrac{${n}}{2}(${2 * a} + ${(n - 1) * d}) = ${S}`] }; }
    const a = r.int(2, 30), rr = r.pick([0.5, 0.25, 0.2, -0.5, 0.75, 0.4]);
    return { q: `A geometric series has first term $${a}$ and common ratio $${rr}$. Find its sum to infinity.`, how: one, nums: [a / (1 - rr)], tol: 1e-4, a: rd(a / (1 - rr), 4) + '', sol: [`S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{${a}}{1 - (${rr})} = ${rd(a / (1 - rr), 4)}`] };
  };
  G['ma-trigratio'] = (r) => G['ig-sincos'](r);
  G['ma-trig1'] = (r) => {
    /* solve sin(kx) = c or cos(kx) = c on 0 ≤ x < 360 */
    const k = r.pick([1, 1, 2]), sin = r() < 0.5, [c, tex] = r.pick([[0.5, '\\tfrac12'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [Math.SQRT1_2, '\\tfrac{\\sqrt2}{2}'], [-0.5, '-\\tfrac12']]);
    const p = (sin ? Math.asin(c) : Math.acos(c)) / deg, base = sin ? [p, 180 - p] : [p, 360 - p], xs = [];
    for (let j = 0; j < k; j++) base.forEach((b) => { const v = ((b % 360) + 360) % 360 + 360 * j; xs.push(rd(v / k, 6)); });
    const sol = [...new Set(xs.map((v) => rd(v, 4)))].sort((a, b) => a - b);
    const kx = k === 1 ? 'x' : '2x';
    return { q: `Solve $\\${sin ? 'sin' : 'cos'} ${kx} = ${tex}$ for $0^\\circ \\le x < 360^\\circ$.`, how: 'Type every solution in degrees, separated by commas.', nums: sol, tol: 0.01, a: sol.map((v) => v + '^\\circ').join(',\\ '),
      sol: [`\\text{Principal value: } ${kx} = ${rd(p, 2)}^\\circ`, sin ? `\\text{Second value: } 180^\\circ - ${rd(p, 2)}^\\circ` : `\\text{Second value: } 360^\\circ - ${rd(p, 2)}^\\circ`].concat(k === 2 ? ['\\text{Add } 360^\\circ \\text{ to each (since } 0^\\circ \\le 2x < 720^\\circ\\text{), then halve}'] : []).concat([`x = ${sol.join('^\\circ,\\ ')}^\\circ`]) };
  };
  G['ma-radians'] = (r) => {
    const rr = r.int(3, 12), th = r.int(3, 25) / 10, area = r() < 0.5;
    return { q: `A sector has radius $${rr}$ cm and angle $${th}$ radians. Find its ${area ? 'area' : 'arc length'}.`, how: one, nums: [area ? 0.5 * rr * rr * th : rr * th], tol: 1e-4, a: rd(area ? 0.5 * rr * rr * th : rr * th, 3) + '', sol: [area ? `A = \\tfrac12 r^2\\theta = \\tfrac12(${rr})^2(${th})` : `s = r\\theta = ${rr} \\times ${th}`] };
  };
  G['ma-trig2'] = (r) => {
    const a = r.int(1, 9), b = r.int(1, 9), R0 = Math.hypot(a, b), al = Math.atan2(b, a) / deg;
    return { q: `Write $${a}\\cos\\theta + ${b}\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, $R > 0$, $0^\\circ < \\alpha < 90^\\circ$. Type $R$ then $\\alpha$ in degrees (3 s.f.).`, how: 'Type R, α separated by a comma, to 3 s.f.', ordered: true, nums: [R0, al], tol: 0.01, a: `R = ${EL.sig(R0, 3)},\\ \\alpha = ${EL.sig(al, 3)}^\\circ`,
      sol: [`R = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}`, `\\tan\\alpha = \\dfrac{${b}}{${a}} \\Rightarrow \\alpha = ${EL.sig(al, 4)}^\\circ`] };
  };
  G['ma-explog'] = (r) => {
    const a = r.int(2, 9), b = r.int(2, 30), k = r.int(2, 5);
    return r() < 0.5 ? { q: `Solve $${a}^x = ${b}$, giving $x$ to 3 significant figures.`, how: sf3, nums: [Math.log(b) / Math.log(a)], tol: 0.005, a: EL.sig(Math.log(b) / Math.log(a), 3) + '', sol: [`x = \\dfrac{\\ln ${b}}{\\ln ${a}}`, `= ${EL.sig(Math.log(b) / Math.log(a), 4)}`] }
      : { q: `Solve $e^{${k}x} = ${b}$, giving the exact answer as a decimal to 3 s.f.`, how: sf3, nums: [Math.log(b) / k], tol: 0.005, a: `\\tfrac{1}{${k}}\\ln ${b}`, sol: [`${k}x = \\ln ${b}`, `x = \\tfrac{1}{${k}}\\ln ${b} = ${EL.sig(Math.log(b) / k, 4)}`] };
  };
  G['ma-diff1'] = (r) => {
    const mode = r.int(0, 1);
    if (mode === 0) { const a = r.nz(-4, 4), n = r.pick([-2, -1, 0.5, 1.5, 3, 4]), b = r.nz(-6, 6);
      const tn = (v) => (Number.isInteger(v) ? v : F(v * 2, 2)), A = rd(a * n, 4);
      return { q: `Differentiate $y = ${a}x^{${tn(n)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}x$.`, how: ex(), expr: `${A}x^(${n - 1})+(${b})`, a: `${F(Math.round(a * n * 2), 2)}x^{${tn(n - 1)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`,
        sol: [`\\dfrac{d}{dx}x^n = nx^{n-1}`, `\\dfrac{dy}{dx} = ${F(Math.round(a * n * 2), 2)}x^{${tn(n - 1)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`] }; }
    const p = r.nz(-3, 3), q = r.int(-5, 5), x0 = r.int(-3, 3), m = 2 * x0 + p, y0 = x0 * x0 + p * x0 + q;
    return { q: `Find the equation of the tangent to $y = ${P([1, p, q])}$ at $x = ${x0}$, in the form $y = mx + c$.`, how: ex(), expr: `${m}x+(${y0 - m * x0})`, a: `y = ${P([m, y0 - m * x0])}`,
      sol: [`\\dfrac{dy}{dx} = 2x ${p < 0 ? '-' : '+'} ${Math.abs(p)} = ${m} \\text{ at } x = ${x0}`, `y_0 = ${y0}`, `y - ${y0} = ${m}(x - ${x0}) \\Rightarrow y = ${P([m, y0 - m * x0])}`] };
  };
  G['ma-diff2'] = (r) => {
    const a = r.nz(-4, 4), b = r.nz(-5, 5), n = r.int(2, 6), k = r.int(0, 2);
    if (k === 0) return { q: `Differentiate $y = (${P([a, b])})^{${n}}$.`, how: ex(), expr: `${n * a}*(${a}x+(${b}))^${n - 1}`, a: `${n * a}(${P([a, b])})^{${n - 1}}`, sol: [`\\text{Chain rule: } ${n}(${P([a, b])})^{${n - 1}} \\times ${a}`] };
    if (k === 1) return { q: `Differentiate $y = x^{${n}}e^{${a}x}$.`, how: ex(), expr: `${n}x^${n - 1}*e^(${a}x)+${a}x^${n}*e^(${a}x)`, a: `x^{${n - 1}}e^{${a}x}(${n} ${a < 0 ? '-' : '+'} ${Math.abs(a)}x)`, sol: [`\\text{Product rule: } u'v + uv'`, `${n}x^{${n - 1}}e^{${a}x} + ${a}x^{${n}}e^{${a}x}`] };
    return { q: `Differentiate $y = \\sin(${P([a, b])})$.`, how: ex(), expr: `${a}cos(${a}x+(${b}))`, a: `${a}\\cos(${P([a, b])})`, sol: [`\\text{Chain rule: } \\cos(${P([a, b])}) \\times ${a}`] };
  };
  G['ma-int1'] = (r) => {
    const a = r.nz(-3, 4), b = r.int(-5, 5), lo = r.int(-2, 1), hi = r.int(lo + 1, 4);
    const Fn = (x) => (a * x ** 3) / 3 + (b * x * x) / 2, v = Fn(hi) - Fn(lo);
    return { q: `Evaluate $\\displaystyle\\int_{${lo}}^{${hi}} (${P([a, b, 0])})\\,dx$.`, how: one, nums: [v], tol: 1e-4, a: rd(v, 4) + '', sol: [`\\left[\\tfrac{${a}}{3}x^3 + \\tfrac{${b}}{2}x^2\\right]_{${lo}}^{${hi}}`, `= ${rd(Fn(hi), 4)} - (${rd(Fn(lo), 4)}) = ${rd(v, 4)}`] };
  };
  G['ma-int2'] = (r) => {
    const k = r.int(1, 4);
    return { q: `Find $\\displaystyle\\int x e^{${k}x}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `x*e^(${k}x)/${k}-e^(${k}x)/${k * k}`, diffConst: true, a: `\\dfrac{x}{${k}}e^{${k}x} - \\dfrac{1}{${k * k}}e^{${k}x} + c`,
      sol: [`u = x,\\ \\dfrac{dv}{dx} = e^{${k}x} \\Rightarrow v = \\tfrac{1}{${k}}e^{${k}x}`, `\\int = \\tfrac{x}{${k}}e^{${k}x} - \\int \\tfrac{1}{${k}}e^{${k}x}dx`, `= \\tfrac{x}{${k}}e^{${k}x} - \\tfrac{1}{${k * k}}e^{${k}x} + c`] };
  };
  G['ma-numeric'] = (r) => {
    const c = r.int(2, 12), x0 = Math.round(Math.cbrt(c) * 10) / 10 || 1, x1 = x0 - (x0 ** 3 - c) / (3 * x0 * x0);
    return { q: `Apply one step of the Newton–Raphson method to $f(x) = x^3 - ${c}$, starting from $x_0 = ${x0}$. Give $x_1$ to 4 decimal places.`, how: dp(4), nums: [x1], tol: 6e-5, a: rd(x1, 4) + '', sol: [`f'(x) = 3x^2`, `x_1 = ${x0} - \\dfrac{${x0}^3 - ${c}}{3(${x0})^2} = ${rd(x1, 5)}`] };
  };
  G['ma-vectors'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.nz(-6, 6);
    return { q: `Find $|${a}\\mathbf i ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\mathbf j ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\mathbf k|$ to 3 significant figures.`, how: sf3, nums: [Math.sqrt(a * a + b * b + c * c)], tol: 0.005, a: EL.sig(Math.sqrt(a * a + b * b + c * c), 3) + '', sol: [`\\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a + b * b + c * c}}`] };
  };
  G['ma-sampling'] = (r) => {
    const xs = Array.from({ length: 6 }, () => r.int(2, 20)), n = xs.length, m = xs.reduce((a, b) => a + b) / n, v = xs.reduce((a, x) => a + x * x, 0) / n - m * m;
    return { q: `Find the standard deviation of $${xs.join(',\\ ')}$ (treat as a population, $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar x^2$), to 3 s.f.`, how: sf3, nums: [Math.sqrt(v)], tol: 0.005, a: EL.sig(Math.sqrt(v), 3) + '', sol: [`\\bar x = ${rd(m, 4)}`, `\\sigma^2 = ${rd(v, 4)}`, `\\sigma = ${EL.sig(Math.sqrt(v), 4)}`] };
  };
  G['ma-prob'] = (r) => {
    const a = r.int(2, 6) / 10, b = r.int(2, 6) / 10, ab = rd(r.int(1, Math.round(Math.min(a, b) * 10) - 1 || 1) / 10, 2);
    return { q: `$P(A) = ${a}$, $P(B) = ${b}$, $P(A \\cap B) = ${ab}$. Find $P(A \\cup B)$.`, how: one, nums: [a + b - ab], a: rd(a + b - ab, 2) + '', sol: [`P(A \\cup B) = ${a} + ${b} - ${ab} = ${rd(a + b - ab, 2)}`] };
  };
  const C = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };
  G['ma-binom'] = (r) => {
    const n = r.int(6, 20), p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), k = r.int(1, Math.min(6, n - 1)), v = C(n, k) * p ** k * (1 - p) ** (n - k);
    return { q: `$X \\sim B(${n}, ${p})$. Find $P(X = ${k})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`\\binom{${n}}{${k}}(${p})^{${k}}(${rd(1 - p, 2)})^{${n - k}} = ${rd(v, 5)}`] };
  };
  const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp((-z * z) / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  G['ma-normal'] = (r) => {
    const mu = r.int(20, 80), s = r.int(2, 12), x = mu + r.int(-2 * s, 2 * s), v = Phi((x - mu) / s);
    return { q: `$X \\sim N(${mu}, ${s * s})$. Find $P(X < ${x})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 2e-4, a: rd(v, 4) + '', sol: [`z = \\dfrac{${x} - ${mu}}{${s}} = ${rd((x - mu) / s, 4)}`, `P(Z < ${rd((x - mu) / s, 3)}) = ${rd(v, 4)}`] };
  };
  G['ma-corr'] = (r) => {
    const mu = r.int(40, 120), s0 = r.int(4, 15), n = r.pick([9, 16, 25, 36, 49, 64]), up = r() < 0.5, d = (r.int(5, 22) / 10) * (s0 / Math.sqrt(n)), xb = rd(mu + (up ? d : -d), 1);
    const z = (xb - mu) / (s0 / Math.sqrt(n)), pv = up ? 1 - Phi(z) : Phi(z);
    return { q: `$X \\sim N(\\mu, ${s0 * s0})$. A sample of $${n}$ has mean $${xb}$. Test $H_0: \\mu = ${mu}$ against $H_1: \\mu ${up ? '>' : '<'} ${mu}$: find the $p$-value $P(\\bar X ${up ? '\\ge' : '\\le'} ${xb})$ under $H_0$, to 4 decimal places.`, how: dp(4), nums: [pv], tol: 2e-4, a: rd(pv, 4) + '',
      sol: [`\\bar X \\sim N\\left(${mu}, \\tfrac{${s0 * s0}}{${n}}\\right)`, `z = \\dfrac{${xb} - ${mu}}{${s0}/\\sqrt{${n}}} = ${rd(z, 3)}`, `p = ${rd(pv, 4)}`] };
  };
  G['ma-hyp'] = (r) => {
    const n = r.int(8, 15), p = r.pick([0.2, 0.25, 0.3]), k = Math.round(n * p) + r.int(2, 4); let tail = 0; for (let i = k; i <= n; i++) tail += C(n, i) * p ** i * (1 - p) ** (n - i);
    return { q: `$H_0: p = ${p}$, $H_1: p > ${p}$. In $${n}$ trials there are $${k}$ successes. Find the $p$-value $P(X \\ge ${k})$ under $H_0$, to 4 decimal places.`, how: dp(4), nums: [tail], tol: 6e-5, a: rd(tail, 4) + '', sol: [`X \\sim B(${n}, ${p})`, `P(X \\ge ${k}) = 1 - P(X \\le ${k - 1}) = ${rd(tail, 4)}`] };
  };
  G['ma-kinematics'] = (r) => {
    const u = r.int(0, 15), a = r.nz(-3, 4), t = r.int(2, 10), mode = r.int(0, 1);
    return mode ? { q: `A particle starts with speed $${u}$ m/s and accelerates uniformly at $${a}$ m/s². Find its displacement after $${t}$ s.`, how: one, nums: [u * t + 0.5 * a * t * t], a: u * t + 0.5 * a * t * t + '\\ \\text{m}', sol: [`s = ut + \\tfrac12at^2 = ${u}(${t}) + \\tfrac12(${a})(${t})^2`] }
      : { q: `A particle has $u = ${u}$ m/s and $a = ${a}$ m/s². Find its velocity after $${t}$ s.`, how: one, nums: [u + a * t], a: u + a * t + '\\ \\text{m/s}', sol: [`v = u + at = ${u} + (${a})(${t}) = ${u + a * t}`] };
  };
  G['ma-forces'] = (r) => {
    const m1 = r.int(3, 9), m2 = r.int(1, m1 - 1), g = 9.8, a = ((m1 - m2) * g) / (m1 + m2), T = m2 * (g + a), tension = r() < 0.5;
    return { q: `Particles of mass $${m1}$ kg and $${m2}$ kg hang from the ends of a light inextensible string over a smooth pulley and are released from rest. Find ${tension ? 'the tension in the string' : 'their acceleration'} ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [tension ? T : a], tol: 0.005, a: tension ? EL.sig(T, 3) + '\\ \\text{N}' : EL.sig(a, 3) + '\\ \\text{m/s}^2',
      sol: [`${m1}g - T = ${m1}a,\\quad T - ${m2}g = ${m2}a`, `\\text{Add: } ${m1 - m2}g = ${m1 + m2}a \\Rightarrow a = ${EL.sig(a, 4)}`].concat(tension ? [`T = ${m2}(g + a) = ${EL.sig(T, 4)}`] : []) };
  };
  G['ma-friction'] = (r) => {
    const m = r.int(2, 10), Fp = r.int(20, 80), mu = r.pick([0.1, 0.2, 0.25, 0.3]), g = 9.8, a = (Fp - mu * m * g) / m;
    return { q: `A box of mass $${m}$ kg is pulled along rough horizontal ground by a horizontal force of $${Fp}$ N. The coefficient of friction is $${mu}$. Find its acceleration ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [a], tol: 0.005, a: EL.sig(a, 3) + '\\ \\text{m/s}^2', sol: [`R = ${m}g = ${rd(m * g, 2)}`, `F_r = ${mu} \\times ${rd(m * g, 2)} = ${rd(mu * m * g, 3)}`, `${Fp} - ${rd(mu * m * g, 3)} = ${m}a \\Rightarrow a = ${EL.sig(a, 4)}`] };
  };
  G['ma-projectiles'] = (r) => {
    const g = 9.8;
    if (r() < 0.5) { const u = r.int(4, 25), h = r.int(5, 60), t = Math.sqrt((2 * h) / g), x = u * t;
      return { q: `A ball is projected horizontally at $${u}$ m/s from the top of a cliff $${h}$ m high. Find how far from the foot of the cliff it lands ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [x], tol: 0.005, a: EL.sig(x, 3) + '\\ \\text{m}',
        sol: [`\\text{Vertically: } ${h} = \\tfrac12(9.8)t^2 \\Rightarrow t = ${EL.sig(t, 4)}`, `\\text{Horizontally: } x = ${u} \\times ${EL.sig(t, 4)} = ${EL.sig(x, 4)}`] }; }
    const u = r.int(10, 40), al = r.pick([20, 30, 35, 40, 45, 50, 60]), H = (u * Math.sin(al * deg)) ** 2 / (2 * g), R0 = (u * u * Math.sin(2 * al * deg)) / g, range = r() < 0.5;
    return { q: `A particle is projected from level ground at $${u}$ m/s, at $${al}^\\circ$ above the horizontal. Find ${range ? 'its range' : 'its greatest height'} ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [range ? R0 : H], tol: 0.005, a: EL.sig(range ? R0 : H, 3) + '\\ \\text{m}',
      sol: range ? [`T = \\dfrac{2u\\sin\\alpha}{g} = ${EL.sig((2 * u * Math.sin(al * deg)) / g, 4)}`, `R = (u\\cos\\alpha)T = ${EL.sig(R0, 4)}`] : [`\\text{At the top the vertical velocity is } 0`, `H = \\dfrac{(u\\sin\\alpha)^2}{2g} = ${EL.sig(H, 4)}`] };
  };
  G['ma-moments'] = (r) => {
    const L = r.int(4, 10), w = r.int(10, 60), x = r.int(1, L - 1), W = r.int(5, 40);
    /* uniform rod of weight w on supports at ends; load W at distance x from A. Reaction at B */
    const RB = (w * (L / 2) + W * x) / L;
    return { q: `A uniform rod $AB$ of length $${L}$ m and weight $${w}$ N rests horizontally on supports at $A$ and $B$. A load of $${W}$ N is $${x}$ m from $A$. Find the reaction at $B$, to 3 s.f.`, how: sf3, nums: [RB], tol: 0.005, a: EL.sig(RB, 3) + '\\ \\text{N}', sol: [`\\text{Moments about } A: R_B \\times ${L} = ${w} \\times ${L / 2} + ${W} \\times ${x}`, `R_B = ${EL.sig(RB, 4)}`] };
  };

  /* ---------- Book III ---------- */
  G['fm-proof'] = null;
  G['fm-complex1'] = (r) => {
    const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.nz(-5, 5), d = r.nz(-5, 5), k = r.int(0, 1);
    if (k) return { q: `Find $(${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}i)(${c} ${d < 0 ? '-' : '+'} ${Math.abs(d)}i)$. Type the real part, then the imaginary part.`, how: 'Type the real part, imaginary part separated by a comma.', ordered: true, nums: [a * c - b * d, a * d + b * c], a: `${a * c - b * d} ${a * d + b * c < 0 ? '-' : '+'} ${Math.abs(a * d + b * c)}i`, sol: [`= ${a * c} ${a * d < 0 ? '-' : '+'} ${Math.abs(a * d)}i ${b * c < 0 ? '-' : '+'} ${Math.abs(b * c)}i ${b * d < 0 ? '-' : '+'} ${Math.abs(b * d)}i^2`, `i^2 = -1 \\Rightarrow ${a * c - b * d} ${a * d + b * c < 0 ? '-' : '+'} ${Math.abs(a * d + b * c)}i`] };
    return { q: `Find the modulus and the argument (in radians, in $(-\\pi, \\pi]$) of $z = ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}i$, both to 3 s.f.`, how: 'Type |z|, arg z separated by a comma.', ordered: true, nums: [Math.hypot(a, b), Math.atan2(b, a)], tol: 0.005, a: `|z| = ${EL.sig(Math.hypot(a, b), 3)},\\ \\arg z = ${EL.sig(Math.atan2(b, a), 3)}`,
      sol: [`|z| = \\sqrt{${a}^2 + ${b}^2}`, `\\text{Sketch: } z \\text{ is in quadrant } ${a > 0 ? (b > 0 ? 1 : 4) : b > 0 ? 2 : 3}`, `\\arg z = ${EL.sig(Math.atan2(b, a), 4)}`] };
  };
  G['fm-complex2'] = (r) => {
    const rr = r.int(1, 3), n = r.int(2, 6), th = r.pick([1, 2, 3, 4, 6]);
    const R0 = rr ** n, ang = (n * Math.PI) / th;
    return { q: `$z = ${rr}\\left(\\cos\\frac{\\pi}{${th}} + i\\sin\\frac{\\pi}{${th}}\\right)$. Use de Moivre to find $z^{${n}}$; type its real and imaginary parts (3 s.f.).`, how: 'Type the real part, imaginary part separated by a comma.', ordered: true, tol: 0.01, nums: [R0 * Math.cos(ang), R0 * Math.sin(ang)], a: `${R0}\\left(\\cos\\frac{${n}\\pi}{${th}} + i\\sin\\frac{${n}\\pi}{${th}}\\right)`,
      sol: [`z^{${n}} = ${rr}^{${n}}\\left(\\cos\\tfrac{${n}\\pi}{${th}} + i\\sin\\tfrac{${n}\\pi}{${th}}\\right)`, `= ${rd(R0 * Math.cos(ang), 3)} + ${rd(R0 * Math.sin(ang), 3)}i`] };
  };
  G['fm-matrices'] = (r) => {
    const a = r.int(-5, 5), b = r.int(-5, 5), c = r.int(-5, 5), d = r.int(-5, 5), D = a * d - b * c; if (!D) return G['fm-matrices'](r);
    return r() < 0.5 ? { q: `Find the determinant of $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$.`, how: one, nums: [D], a: String(D), sol: [`ad - bc = (${a})(${d}) - (${b})(${c}) = ${D}`] }
      : { q: `A shape of area $5$ is transformed by $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$. Find the area of the image.`, how: one, nums: [5 * Math.abs(D)], a: String(5 * Math.abs(D)), sol: [`\\det = ${D}`, `\\text{area} = 5 \\times |${D}| = ${5 * Math.abs(D)}`] };
  };
  G['fm-roots'] = (r) => {
    const b = r.int(-6, 6), c = r.int(-6, 6), d = r.int(-9, 9);
    return { q: `$\\alpha, \\beta, \\gamma$ are the roots of $z^3 ${b < 0 ? '-' : '+'} ${Math.abs(b)}z^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}z ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 0$. Find $\\alpha^2 + \\beta^2 + \\gamma^2$.`, how: one, nums: [b * b - 2 * c], a: String(b * b - 2 * c), sol: [`\\sum\\alpha = ${-b},\\quad \\sum\\alpha\\beta = ${c}`, `\\sum\\alpha^2 = (${-b})^2 - 2(${c}) = ${b * b - 2 * c}`] };
  };
  G['fm-series'] = (r) => {
    const n = r.int(8, 30), k = r.int(0, 1);
    return k ? { q: `Evaluate $\\displaystyle\\sum_{r=1}^{${n}} r^2$.`, how: one, nums: [(n * (n + 1) * (2 * n + 1)) / 6], a: String((n * (n + 1) * (2 * n + 1)) / 6), sol: [`\\tfrac16 n(n+1)(2n+1) = \\tfrac16(${n})(${n + 1})(${2 * n + 1})`] }
      : { q: `Evaluate $\\displaystyle\\sum_{r=1}^{${n}} r^3$.`, how: one, nums: [(n * n * (n + 1) ** 2) / 4], a: String((n * n * (n + 1) ** 2) / 4), sol: [`\\tfrac14 n^2(n+1)^2 = \\tfrac14(${n})^2(${n + 1})^2`] };
  };
  G['fm-maclaurin'] = (r) => {
    const a = r.nz(-3, 3), k = r.int(2, 4), kind = r.int(0, 2), fact = [1, 1, 2, 6, 24][k], ax = a === 1 ? 'x' : a === -1 ? '-x' : a + 'x';
    let v, f, tex;
    if (kind === 0) { v = a ** k / fact; f = `e^{${ax}}`; tex = `\\dfrac{(${a})^{${k}}}{${k}!}`; }
    else if (kind === 1) { v = ((k % 2 ? 1 : -1) * a ** k) / k; f = `\\ln(1 ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x)`; tex = `\\dfrac{(-1)^{${k + 1}}(${a})^{${k}}}{${k}}`; }
    else { const kk = 3; v = -(a ** kk) / 6; f = a < 0 ? `\\sin(${ax})` : `\\sin ${ax}`; return { q: `Find the coefficient of $x^3$ in the Maclaurin series of $${f}$.`, how: one, nums: [v], tol: 1e-6, a: F(-(a ** 3), 6), sol: [`\\sin u = u - \\tfrac{u^3}{3!} + \\cdots,\\ u = ${ax}`, `-\\tfrac{(${a})^3}{6} = ${F(-(a ** 3), 6)}`] }; }
    return { q: `Find the coefficient of $x^{${k}}$ in the Maclaurin series of $${f}$.`, how: one, nums: [v], tol: 1e-6, a: kind === 0 ? F(a ** k, fact) : F((k % 2 ? 1 : -1) * a ** k, k), sol: [kind === 0 ? `e^{u} = \\sum \\tfrac{u^r}{r!},\\ u = ${ax}` : `\\ln(1 + u) = u - \\tfrac{u^2}{2} + \\tfrac{u^3}{3} - \\cdots,\\ u = ${ax}`, `${tex} = ${kind === 0 ? F(a ** k, fact) : F((k % 2 ? 1 : -1) * a ** k, k)}`] };
  };
  G['fm-calc'] = (r) => {
    const mode = r.int(0, 2);
    if (mode === 0) { const k = r.int(2, 6); return { q: `Evaluate the improper integral $\\displaystyle\\int_0^{\\infty} e^{-${k}x}\\,dx$.`, how: one, nums: [1 / k], a: F(1, k), sol: [`\\int_0^t e^{-${k}x}dx = \\tfrac{1}{${k}}\\left(1 - e^{-${k}t}\\right)`, `\\text{As } t \\to \\infty:\\ \\tfrac{1}{${k}}`] }; }
    if (mode === 1) { const a = r.int(2, 6); return { q: `Find the mean value of $f(x) = x^2$ on the interval $[0, ${a}]$.`, how: one, nums: [(a * a) / 3], a: F(a * a, 3), sol: [`\\tfrac{1}{${a}}\\int_0^{${a}} x^2\\,dx = \\tfrac{1}{${a}} \\cdot \\tfrac{${a}^3}{3} = ${F(a * a, 3)}`] }; }
    const a = r.int(1, 5); return { q: `Evaluate $\\displaystyle\\int_0^{${a}} \\frac{1}{${a * a} + x^2}\\,dx$, to 4 decimal places.`, how: dp(4), nums: [Math.PI / (4 * a)], tol: 6e-5, a: `\\tfrac{\\pi}{${4 * a}}`, sol: [`\\left[\\tfrac{1}{${a}}\\arctan\\tfrac{x}{${a}}\\right]_0^{${a}} = \\tfrac{1}{${a}} \\cdot \\tfrac{\\pi}{4}`] };
  };
  G['fm-volumes'] = (r) => {
    const a = r.int(1, 4), h = r.int(1, 3);
    /* y = a sqrt(x) from 0 to h, rotated: V = pi ∫ a² x dx = pi a² h²/2 */
    return { q: `The region under $y = ${a}\\sqrt{x}$ from $x = 0$ to $x = ${h}$ is rotated $2\\pi$ about the $x$-axis. Find the volume (3 s.f.).`, how: sf3, nums: [(Math.PI * a * a * h * h) / 2], tol: 0.005, a: `${F(a * a * h * h, 2)}\\pi`, sol: [`V = \\pi\\int_0^{${h}} ${a * a}x\\,dx = \\pi\\left[\\tfrac{${a * a}}{2}x^2\\right]_0^{${h}} = ${F(a * a * h * h, 2)}\\pi`] };
  };
  G['fm-vectors'] = (r) => {
    const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-4, 4), d = r.int(-9, 9), x = r.int(-4, 4), y = r.int(-4, 4), z = r.int(-4, 4);
    const v = Math.abs(a * x + b * y + c * z - d) / Math.sqrt(a * a + b * b + c * c);
    return { q: `Find the distance from $(${x}, ${y}, ${z})$ to the plane $${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y ${c < 0 ? '-' : '+'} ${Math.abs(c)}z = ${d}$, to 3 s.f.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '', sol: [`\\dfrac{|${a}(${x}) + ${b}(${y}) + ${c}(${z}) - ${d}|}{\\sqrt{${a * a + b * b + c * c}}}`] };
  };
  G['fm-polar'] = (r) => {
    const a = r.int(1, 5);
    return { q: `Find the area enclosed by the curve $r = ${a}(1 + \\cos\\theta)$, $0 \\le \\theta < 2\\pi$, to 3 s.f.`, how: sf3, nums: [1.5 * Math.PI * a * a], tol: 0.005, a: `${F(3 * a * a, 2)}\\pi`, sol: [`\\tfrac12\\int_0^{2\\pi} ${a * a}(1 + \\cos\\theta)^2 d\\theta`, `= \\tfrac{${a * a}}{2}\\left(2\\pi + 0 + \\pi\\right) = ${F(3 * a * a, 2)}\\pi`] };
  };
  G['fm-hyper'] = (r) => {
    const k = r.int(2, 9), x = Math.log(k + Math.sqrt(k * k - 1));
    return { q: `Solve $\\cosh x = ${k}$, giving both answers to 3 s.f.`, how: 'Type both values, separated by a comma.', nums: [x, -x], tol: 0.005, a: `x = \\pm\\ln(${k} + \\sqrt{${k * k - 1}})`, sol: [`x = \\pm\\operatorname{arcosh} ${k} = \\pm\\ln\\left(${k} + \\sqrt{${k * k - 1}}\\right) = \\pm ${EL.sig(x, 4)}`] };
  };
  G['fm-de'] = (r) => {
    const p = r.nz(-5, 4), q = r.nz(-5, 4); if (p === q) return G['fm-de'](r);
    return { q: `Find the roots of the auxiliary equation for $y'' ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}y' ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)}y = 0$.`, how: nums, nums: [p, q], a: `m = ${p},\\ ${q}`, sol: [`m^2 ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}m ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)} = 0`, `(m - ${p})(m - ${q}) = 0`, `y = Ae^{${p}x} + Be^{${q}x}`] };
  };
  G['fm-fp1'] = (r) => {
    const t = r.int(1, 4) / r.pick([2, 3, 1]);
    return { q: `If $t = \\tan\\frac{\\theta}{2} = ${rd(t, 4)}$, find $\\sin\\theta$ (3 s.f.).`, how: sf3, nums: [(2 * t) / (1 + t * t)], tol: 0.005, a: EL.sig((2 * t) / (1 + t * t), 3) + '', sol: [`\\sin\\theta = \\dfrac{2t}{1 + t^2}`] };
  };
  G['fm-fp2'] = (r) => {
    const a = r.int(30, 400), b = r.int(20, 300);
    return { q: `Use Euclid’s algorithm to find $\\gcd(${a}, ${b})$.`, how: one, nums: [EL.gcd(a, b)], a: String(EL.gcd(a, b)), sol: [`\\text{Repeat } a = qb + r \\text{ with } (a, b) \\to (b, r) \\text{ until } r = 0`] };
  };
  G['fm-fs1'] = (r) => {
    const l = r.pick([1.5, 2, 2.5, 3, 4]), k = r.int(0, 5), v = (Math.exp(-l) * l ** k) / [1, 1, 2, 6, 24, 120][k];
    return { q: `$X \\sim \\text{Po}(${l})$. Find $P(X = ${k})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`\\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!} = ${rd(v, 5)}`] };
  };
  G['fm-fm1'] = (r) => {
    const m1 = r.int(1, 5), m2 = r.int(1, 5), u1 = r.int(2, 8), u2 = -r.int(0, 6), e = r.pick([0.2, 0.4, 0.5, 0.6]);
    /* v1 = (m1 u1 + m2 u2 - m2 e (u1-u2)) / (m1+m2), v2 = v1 + e(u1-u2) */
    const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2), v2 = v1 + e * (u1 - u2);
    return { q: `Spheres of mass $${m1}$ kg and $${m2}$ kg move towards each other at $${u1}$ m/s and $${-u2}$ m/s and collide directly, $e = ${e}$. Find their velocities after impact (3 s.f., taking the first sphere's original direction as positive).`, how: 'Type v₁, v₂ separated by a comma.', ordered: true, nums: [v1, v2], tol: 0.005, a: `v_1 = ${EL.sig(v1, 3)},\\ v_2 = ${EL.sig(v2, 3)}`,
      sol: [`\\text{Momentum: } ${m1}(${u1}) + ${m2}(${u2}) = ${m1}v_1 + ${m2}v_2`, `\\text{Restitution: } v_2 - v_1 = ${e}(${u1} - (${u2}))`] };
  };
  G['fm-d1'] = null;
})();
