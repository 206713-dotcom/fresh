// The maths behind the Riemann page: complex zeta, the Riemann–Siegel Z function, its zeros,
// prime counting and Riemann's explicit formula. Everything is computed in the browser; nothing is stored.
(function (root) {
  'use strict';
  const PI = Math.PI, LN2 = Math.LN2, LNPI = Math.log(PI);

  // ---- Borwein's algorithm for the alternating zeta function eta(s) = sum (-1)^(k-1) k^-s ----
  const DK = {};
  function borwein(n) {
    if (DK[n]) return DK[n];
    const d = new Float64Array(n + 1);
    let term = 1 / n, sum = term;            // i = 0 term of n * sum (n+i-1)! 4^i / ((n-i)! (2i)!)
    d[0] = n * sum;
    for (let i = 1; i <= n; i++) {
      term *= (n + i - 1) * 4 * (n - i + 1) / ((2 * i - 1) * (2 * i));
      sum += term;
      d[i] = n * sum;
    }
    const c = new Float64Array(n), lk = new Float64Array(n);
    for (let k = 0; k < n; k++) { c[k] = (k % 2 ? 1 : -1) * (d[k] - d[n]) / d[n]; lk[k] = Math.log(k + 1); }
    return (DK[n] = { c, lk, n });
  }
  // eta(s) for Re s > 0 (accurate to about 1e-8 for |Im s| < 70 with the default terms)
  function eta(sr, si, out) {
    const t = Math.abs(si), n = t < 20 ? 40 : t < 45 ? 64 : 90;
    const B = borwein(n);
    let re = 0, im = 0;
    for (let k = 0; k < n; k++) {
      const m = Math.exp(-sr * B.lk[k]) * B.c[k], a = -si * B.lk[k];
      re += m * Math.cos(a); im += m * Math.sin(a);
    }
    out[0] = re; out[1] = im; return out;
  }
  // complex helpers on [re, im] pairs
  function cmul(a, b, c, d) { return [a * c - b * d, a * d + b * c]; }
  function cdiv(a, b, c, d) { const q = c * c + d * d; return [(a * c + b * d) / q, (b * c - a * d) / q]; }
  // log Gamma(z) (Lanczos, g = 7), for Re z >= 0.5
  const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgamma(zr, zi) {
    zr -= 1;
    let xr = LG[0], xi = 0;
    for (let i = 1; i < 9; i++) { const q = (zr + i) * (zr + i) + zi * zi; xr += LG[i] * (zr + i) / q; xi -= LG[i] * zi / q; }
    const tr = zr + 7.5, ti = zi;
    const lt = [0.5 * Math.log(tr * tr + ti * ti), Math.atan2(ti, tr)];
    const lx = [0.5 * Math.log(xr * xr + xi * xi), Math.atan2(xi, xr)];
    // 0.5 ln 2pi + (z+0.5) ln t - t + ln x
    const a = zr + 0.5, b = zi;
    return [0.5 * Math.log(2 * PI) + a * lt[0] - b * lt[1] - tr + lx[0], a * lt[1] + b * lt[0] - ti + lx[1]];
  }
  // zeta(s) for any s != 1
  function zeta(sr, si) {
    const out = [0, 0];
    if (Math.abs(si) < 1e-12 && Math.abs(sr) < 1e-12) return [-0.5, 0];
    if (Math.abs(si) < 1e-12 && Math.abs(sr - 1) < 1e-12) return [Infinity, 0];
    if (sr >= 0.5) {
      eta(sr, si, out);
      // 1 - 2^(1-s)
      const m = Math.exp((1 - sr) * LN2), a = -si * LN2;
      const dr = 1 - m * Math.cos(a), di = -m * Math.sin(a);
      return cdiv(out[0], out[1], dr, di);
    }
    // reflection: zeta(s) = 2^s pi^(s-1) sin(pi s / 2) Gamma(1 - s) zeta(1 - s)
    const z = zeta(1 - sr, -si);
    const lg = lgamma(1 - sr, -si);
    // ln of 2^s pi^(s-1) Gamma(1-s)
    const lr = sr * LN2 + (sr - 1) * LNPI + lg[0], li = si * LN2 + si * LNPI + lg[1];
    // sin(pi s / 2) = sin(a) cosh(b) + i cos(a) sinh(b)
    const A = PI * sr / 2, Bv = PI * si / 2;
    const sn = [Math.sin(A) * Math.cosh(Bv), Math.cos(A) * Math.sinh(Bv)];
    const e = Math.exp(lr), f = [e * Math.cos(li), e * Math.sin(li)];
    const g = cmul(f[0], f[1], sn[0], sn[1]);
    return cmul(g[0], g[1], z[0], z[1]);
  }

  // ---- Riemann–Siegel ----
  function theta(t) {
    if (t < 6) { // exact from log Gamma for small t
      const lg = lgamma(0.25, t / 2);
      return lg[1] - t / 2 * LNPI;
    }
    return t / 2 * Math.log(t / (2 * PI)) - t / 2 - PI / 8 + 1 / (48 * t) + 7 / (5760 * t * t * t);
  }
  // Z(t) is real and |Z(t)| = |zeta(1/2 + it)|; its sign changes are the zeros on the critical line
  function Z(t) {
    if (t < 70) { const z = zeta(0.5, t), th = theta(t); return z[0] * Math.cos(th) - z[1] * Math.sin(th); }
    const a = Math.sqrt(t / (2 * PI)), N = Math.floor(a), p = a - N, th = theta(t);
    let s = 0;
    for (let n = 1; n <= N; n++) s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n);
    const C0 = Math.cos(2 * PI * (p * p - p - 1 / 16)) / Math.cos(2 * PI * p);
    return 2 * s + (N % 2 ? 1 : -1) * Math.pow(a, -0.5) * C0;
  }
  // imaginary parts of the zeros on the critical line up to height T
  function zeros(T, step) {
    step = step || 0.04;
    const out = [];
    let t0 = 10, z0 = Z(t0);
    for (let t1 = t0 + step; t1 <= T; t1 += step) {
      const z1 = Z(t1);
      if (z0 === 0 || (z0 < 0) !== (z1 < 0)) {
        let a = t0, b = t1, fa = z0;
        for (let i = 0; i < 40; i++) { const m = (a + b) / 2, fm = Z(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; }
        out.push((a + b) / 2);
      }
      t0 = t1; z0 = z1;
    }
    return out;
  }
  // Riemann–von Mangoldt: the expected number of zeros with 0 < Im < T
  function Nzeros(T) { return T / (2 * PI) * Math.log(T / (2 * PI * Math.E)) + 7 / 8; }

  // ---- primes ----
  function sieve(n) {
    const c = new Uint8Array(n + 1), p = [];
    for (let i = 2; i <= n; i++) { if (!c[i]) { p.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; } }
    return p;
  }
  const EG = 0.5772156649015329;
  function li(x) { // logarithmic integral, x > 1
    const L = Math.log(x); let s = 0, term = 1;
    for (let k = 1; k < 200; k++) { term *= L / k; const d = term / k; s += d; if (d < 1e-17 * s) break; }
    return EG + Math.log(L) + s;
  }
  function Li(x) { return li(x) - 1.045163780117493; } // offset Li(x) = li(x) - li(2)

  // Chebyshev psi(x) = sum of ln p over prime powers p^k <= x
  function psi(x, primes) {
    let s = 0;
    for (const p of primes) { if (p > x) break; let q = p; while (q <= x) { s += Math.log(p); q *= p; } }
    return s;
  }
  // Riemann's explicit formula for psi(x) using the first K zeros (each with its conjugate)
  function psiExplicit(x, gammas, K) {
    let s = x - Math.log(2 * PI) - 0.5 * Math.log(1 - 1 / (x * x));
    const L = Math.log(x), r = Math.sqrt(x);
    for (let k = 0; k < K && k < gammas.length; k++) {
      const g = gammas[k], c = Math.cos(g * L), sn = Math.sin(g * L);
      // 2 Re( x^(1/2 + i g) / (1/2 + i g) )
      s -= 2 * r * (0.5 * c + g * sn) / (0.25 + g * g);
    }
    return s;
  }
  // GUE prediction for the normalised gaps between neighbouring zeros (Wigner surmise)
  function wigner(s) { return 32 / (PI * PI) * s * s * Math.exp(-4 * s * s / PI); }

  const RH = { zeta, eta: (a, b) => eta(a, b, [0, 0]), lgamma, theta, Z, zeros, Nzeros, sieve, li, Li, psi, psiExplicit, wigner };
  if (typeof module !== 'undefined' && module.exports) module.exports = RH;
  else root.RH = RH;
})(typeof self !== 'undefined' ? self : this);
