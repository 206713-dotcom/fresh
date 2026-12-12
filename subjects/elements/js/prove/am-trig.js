/* Elements — Prove it simulations: Additional Mathematics 0606 · Trigonometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const rad = Math.PI / 180;
  /* a point rolled round the unit circle from (1, 0) through x degrees in 400 small steps: [cos x, sin x] from scratch */
  const roll = (S, x) => S.ode((t, p) => [-p[1], p[0]], 0, [1, 0], x * rad, 400);
  EL.prove.add({
    'am-trigfn': [
      { v: { a: [-4, 4, 0.5, 2], b: [1, 4, 0.5, 2], c: [-3, 3, 0.5, 1] },
        sim: R`Sample $y = a\sin(bx) + c$ every $0.01^\circ$ and record the highest value, the lowest value and how far it goes before repeating. The rules say: greatest $c + |a|$, least $c - |a|$, period $\frac{360^\circ}{b}$.`,
        a: 'Greatest value found by sampling', b: R`$c + |a|$`,
        run: (v, S) => {
          const f = (x) => v.a * Math.sin(v.b * x * rad) + v.c;
          let hi = -Infinity, lo = Infinity; const up = [];
          for (let i = 0; i <= 72000; i++) { const x = i * 0.01, y = f(x); if (y > hi) hi = y; if (y < lo) lo = y; }
          const g = (x) => Math.sin(v.b * x * rad);
          for (let x = 1; x < 800 && up.length < 2; x += 0.5) if (g(x) < 0 && g(x + 0.5) >= 0) up.push(S.root(g, x, x + 0.5));
          const per = up[1] - up[0], hiF = v.c + Math.abs(v.a), loF = v.c - Math.abs(v.a);
          return { a: hi, b: hiF, ok: Math.abs(hi - hiF) < 1e-5 && Math.abs(lo - loF) < 1e-5 && (!v.a || Math.abs(per - 360 / v.b) < 1e-6),
            note: v.a ? R`Least value found: ${lo.toFixed(4)} ($c - |a| = ${loF}$). It repeats every ${per.toFixed(3)}°; $\frac{360^\circ}{b} = ${+(360 / v.b).toFixed(3)}^\circ$.` : R`With $a = 0$ the graph is the flat line $y = c$.`,
            fig: { x: [0, 360], y: [-8, 8], fns: [{ f }, { f: () => hiF, c: 1, d: true }, { f: () => loF, c: 1, d: true }], pts: up.filter((x) => x <= 360).map((x) => ({ x, y: v.c, c: 2, r: 3.5 })) } };
        } },
      { v: { x: [5, 85, 1, 35] },
        sim: R`Draw the tangent to the unit circle at the point $P$ at angle $x$. Search along the axes for where it crosses them: it meets the $x$-axis at $\sec x = \frac{1}{\cos x}$ from $O$, and the $y$-axis at $\operatorname{cosec} x = \frac{1}{\sin x}$.`,
        a: R`$OX$, measured`, b: R`$\frac{1}{\cos x}$`,
        run: (v, S) => {
          const [px, py] = roll(S, v.x), along = (X, Y) => (X - px) * px + (Y - py) * py;
          const X = S.root((t) => along(t, 0), 0, 100), Y = S.root((t) => along(0, t), 0, 100);
          const c = Math.cos(v.x * rad), s = Math.sin(v.x * rad), PY = Math.hypot(px, py - Y);
          return { a: X, b: 1 / c, ok: Math.abs(X - 1 / c) < 1e-8 * (1 / c) && Math.abs(Y - 1 / s) < 1e-8 * (1 / s) && Math.abs(PY - c / s) < 1e-8 * Math.max(1, c / s),
            note: R`$OY = ${Y.toFixed(4)}$ and $\frac{1}{\sin x} = ${(1 / s).toFixed(4)}$; the tangent from $P$ to the $y$-axis is ${PY.toFixed(4)} long, and $\cot x = \frac{1}{\tan x} = ${(c / s).toFixed(4)}$.`,
            fig: { x: [-0.3, 2.6], y: [-0.3, 2.6], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: px, y2: py, c: 4 }, { x1: Math.min(X, 4), y1: X > 4 ? Y * (1 - 4 / X) : 0, x2: Y > 4 ? X * (1 - 4 / Y) : 0, y2: Math.min(Y, 4), c: 1 }],
              pts: [{ x: px, y: py, c: 4, l: 'P' }, { x: X, y: 0, c: 2, l: 'X' }, { x: 0, y: Y, c: 3, l: 'Y' }] } };
        }, tol: 1e-8 }
    ],
    'am-trigeq': [
      { v: { x: [-360, 360, 5, 50] },
        sim: R`Roll a point round the unit circle from $(1, 0)$ through the angle $x$ in 400 small steps. Its coordinates are $\cos x$ and $\sin x$; square them and add. The identity says you always get $1$.`,
        a: R`$\sin^2 x + \cos^2 x$, measured`, b: R`$1$`,
        run: (v, S) => {
          const [c, s] = roll(S, v.x);
          return { a: s * s + c * c, b: 1,
            note: R`$\cos x = ${c.toFixed(4)}$ and $\sin x = ${s.toFixed(4)}$: the sides of a right-angled triangle with hypotenuse $1$.`,
            fig: { x: [-1.4, 1.4], y: [-1.3, 1.3], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 0, y1: 0, x2: c, y2: 0, c: 0, w: 3 }, { x1: c, y1: 0, x2: c, y2: s, c: 2, w: 3 }, { x1: 0, y1: 0, x2: c, y2: s, c: 4 }], pts: [{ x: c, y: s, c: 1 }] } };
        }, tol: 1e-9 },
      { v: { x: [-85, 85, 1, 35] },
        sim: R`Roll a point round the unit circle through the angle $x$, draw the line from $O$ through it, and search up the line $x = 1$ (the tangent at $(1, 0)$) for where they cross. That height is $\tan x$, and it matches $\frac{\sin x}{\cos x}$.`,
        a: R`Height where the line crosses`, b: R`$\frac{\sin x}{\cos x}$`,
        run: (v, S) => {
          const [px, py] = roll(S, v.x), h = S.root((t) => px * t - py * 1, -30, 30);
          return { a: h, b: Math.sin(v.x * rad) / Math.cos(v.x * rad),
            fig: { x: [-1.5, 2], y: [-2.5, 2.5], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5 }], segs: [{ x1: 1, y1: -12, x2: 1, y2: 12, c: 5, d: true }, { x1: 0, y1: 0, x2: 1, y2: h, c: 4 }, { x1: 1, y1: 0, x2: 1, y2: h, c: 1, w: 3 }],
              pts: [{ x: px, y: py, c: 4, l: 'P' }, { x: 1, y: h, c: 2, l: 'tan x' }] } };
        }, tol: 1e-8 }
    ]
  });
})();
