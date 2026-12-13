(function () {
  const G = PB.gen, f = PB.fnum;
  // constants (SI); olympiad questions use these values unless they say otherwise
  const g = 9.81, c = 3.00e8, e = 1.60e-19, h = 6.63e-34, me = 9.11e-31, mp = 1.67e-27, amu = 1.66e-27, e0 = 8.85e-12, mu0 = 4 * Math.PI * 1e-7,
    Gc = 6.67e-11, NA = 6.02e23, kB = 1.38e-23, Rm = 8.31, sig = 5.67e-8, ke = 8.99e9;
  const PI = Math.PI, deg = PI / 180, sin = x => Math.sin(x * deg), cos = x => Math.cos(x * deg), tan = x => Math.tan(x * deg);
  // x rounded properly to n s.f. (3 by default) as a string
  const s3 = (x, n) => { n = n || 3; return PB.sf(+(+x).toPrecision(n), n); };
  // an answer with its unit
  const ans = (x, u, n) => s3(x, n) + (u ? (u === '°' ? '' : ' ') + u : '');
  // a given value rounded to 3 s.f. (so the answer is worked from what is printed)
  const p3 = x => +(+x).toPrecision(3);
  const N = (q, n, u, steps, w) => ({ q, n, u, steps, w });
  // 'a 5' but 'an 8', 'an 11', 'an 18'
  const aN = x => (/^(8|1[18](\.\d+)?$|1[18]\d{3}(\.\d+)?$)/.test(f(x)) ? 'an ' : 'a ') + f(x), AN = x => { const s = aN(x); return s[0].toUpperCase() + s.slice(1); };
  const C = (R, q, right, wrong, w) => { const m = R.mc(right, wrong); return { q, o: m.o, k: m.k, w }; };
  // a choice template from a list of facts { q, a, x: [wrong, ...], w? }; w is the shared key idea
  const facts = (d, list, w) => ({ d, make: R => { const it = R.pick(list); return C(R, it.q, it.a, R.shuffle(it.x).slice(0, 3), it.w || w); } });
  void [g, c, e, h, me, mp, amu, e0, mu0, Gc, NA, kB, Rm, sig, ke, sin, cos, tan, p3, aN, AN, facts];
