// Fresh Squeeze: draws a QR code (byte mode, level M, up to 106 characters) as one SVG path. No library, no network.
(function (root) {
  const EC = [0, 10, 16, 26, 18, 24, 16], BLOCKS = [0, 1, 1, 1, 2, 2, 4], DATA = [0, 16, 28, 44, 32, 43, 27], ALIGN = [0, 0, 18, 22, 26, 30, 34];
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = EXP[i + 255] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  const mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
  function ecc(data, n) {
    let g = [1]; for (let i = 0; i < n; i++) { const h = Array(g.length + 1).fill(0); g.forEach((c, j) => { h[j] ^= c; h[j + 1] ^= mul(c, EXP[i]); }); g = h; }
    const r = [...data, ...Array(n).fill(0)]; for (let i = 0; i < data.length; i++) { const c = r[i]; if (c) g.forEach((k, j) => { r[i + j] ^= mul(k, c); }); }
    return r.slice(data.length);
  }
  const MASK = [(r, c) => (r + c) % 2 === 0, r => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => ((r >> 1) + ((c / 3) | 0)) % 2 === 0, (r, c) => (r * c) % 2 + (r * c) % 3 === 0, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2 === 0, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2 === 0];
  function matrix(text) {
    const bytes = [...new TextEncoder().encode(text)]; let v = 1; while (v <= 6 && BLOCKS[v] * DATA[v] < bytes.length + 2) v++; if (v > 6) throw new Error('too long for a QR code');
    const total = BLOCKS[v] * DATA[v], bits = []; const put = (n, k) => { for (let i = k - 1; i >= 0; i--) bits.push(n >> i & 1); };
    put(4, 4); put(bytes.length, 8); bytes.forEach(b => put(b, 8)); put(0, Math.min(4, total * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 236; cw.length < total; p ^= 236 ^ 17) cw.push(p);
    const D = Array.from({ length: BLOCKS[v] }, (_, i) => cw.slice(i * DATA[v], (i + 1) * DATA[v])), E = D.map(d => ecc(d, EC[v])), out = [];
    for (let i = 0; i < DATA[v]; i++) D.forEach(d => out.push(d[i])); for (let i = 0; i < EC[v]; i++) E.forEach(e => out.push(e[i]));
    const N = 17 + 4 * v, M = Array.from({ length: N }, () => Array(N).fill(null)), set = (r, c, x) => { if (r >= 0 && c >= 0 && r < N && c < N) M[r][c] = x; };
    for (const [R, C] of [[0, 0], [0, N - 7], [N - 7, 0]]) for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) set(R + r, C + c, r >= 0 && r < 7 && c >= 0 && c < 7 && (r % 6 === 0 || c % 6 === 0 || (r > 1 && r < 5 && c > 1 && c < 5)) ? 1 : 0);
    if (v > 1) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) M[ALIGN[v] + r][ALIGN[v] + c] = Math.max(Math.abs(r), Math.abs(c)) !== 1 ? 1 : 0;
    for (let i = 8; i < N - 8; i++) M[6][i] = M[i][6] = i % 2 ? 0 : 1;
    const fmt = []; for (let i = 0; i < 9; i++) if (i !== 6) fmt.push([8, i], [i, 8]); for (let i = 0; i < 8; i++) fmt.push([8, N - 1 - i], [N - 1 - i, 8]); for (const [r, c] of fmt) if (M[r][c] === null) M[r][c] = 0; M[N - 8][8] = 1;
    const free = M.map(row => row.map(x => x === null)); let k = 0;
    for (let c = N - 1, up = true; c > 0; c -= 2, up = !up) { if (c === 6) c--; for (let i = 0; i < N; i++) { const r = up ? N - 1 - i : i; for (const x of [c, c - 1]) if (free[r][x]) { M[r][x] = k < out.length * 8 ? out[k >> 3] >> (7 - (k & 7)) & 1 : 0; k++; } } }
    let best = null, low = Infinity;
    for (let m = 0; m < 8; m++) {
      const Q = M.map((row, r) => row.map((x, c) => free[r][c] && MASK[m](r, c) ? x ^ 1 : x)); let f = m << 10; for (let i = 14; i >= 10; i--) if (f >> i & 1) f ^= 1335 << (i - 10); f = (m << 10 | f) ^ 21522;   // level M is 00
      for (let i = 0; i < 15; i++) { const b = f >> i & 1; if (i < 6) Q[i][8] = b; else if (i < 8) Q[i + 1][8] = b; else Q[N - 15 + i][8] = b; if (i < 8) Q[8][N - 1 - i] = b; else if (i < 9) Q[8][7] = b; else Q[8][14 - i] = b; }
      Q[N - 8][8] = 1; let s = 0, dark = 0;
      for (const L of [Q, Q[0].map((_, c) => Q.map(r => r[c]))]) for (const row of L) { let run = 1; for (let i = 1; i <= N; i++) { if (i < N && row[i] === row[i - 1]) run++; else { if (run >= 5) s += run - 2; run = 1; } } const t = row.join(''); for (const p of ['10111010000', '00001011101']) for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + 1)) s += 40; }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { dark += Q[r][c]; if (r && c && Q[r][c] === Q[r - 1][c] && Q[r][c] === Q[r][c - 1] && Q[r][c] === Q[r - 1][c - 1]) s += 3; }
      s += 10 * Math.floor(Math.abs(dark * 20 / (N * N) - 10)); if (s < low) { low = s; best = Q; }
    }
    return best;
  }
  const svg = text => { const Q = matrix(text), N = Q.length; let d = ''; Q.forEach((row, r) => { for (let c = 0; c < N; c++) if (row[c]) { let w = 1; while (row[c + w]) w++; d += `M${c + 4} ${r + 4}h${w}v1h-${w}z`; c += w; } }); return `<svg viewBox="0 0 ${N + 8} ${N + 8}" shape-rendering="crispEdges" role="img" aria-label="QR code to join the game"><path fill="#fff" d="M0 0h${N + 8}v${N + 8}H0z"/><path fill="#14251f" d="${d}"/></svg>`; };
  const api = { matrix, svg }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SqueezeQR = api;
})(this);
