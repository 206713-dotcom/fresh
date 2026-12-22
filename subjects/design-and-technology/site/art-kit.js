/* Fresh Design & Technology: the drawing kit. A small solid modeller that turns boxes, extrusions, turned shapes and tubes
   into a technical illustration as SVG: true isometric (or any other angle, or perspective), flat-shaded planes under one light,
   fine lines on real edges, a heavier line round the outside, and one shadow on the ground. Hidden lines are removed properly:
   the faces are put in order with a BSP tree. The drawings themselves are in art.js; both D&T sites use them.
   Units are anything you like: every drawing is scaled to fit its frame. x runs to the right, y towards you on the left, z up. */
(function () {
  const R = Math.PI / 180, INK = [22, 38, 61];
  const C = { oak: '#dba764', oak2: '#c98f4a', pine: '#f0d29c', pine2: '#e2bb7c', beech: '#e6bd8e', walnut: '#8b5a37', ply: '#ecd3a4', ply2: '#cfa166', mdf: '#c7a172', chip: '#d8b888',
    steel: '#bcc7d2', steel2: '#93a1b0', iron: '#66747f', dark: '#46535f', alu: '#d5dde4', brass: '#e0b64c', copper: '#d6875a', gold: '#e8b93a', solder: '#dfe5ea',
    blue: '#3a78dd', blue2: '#2456ab', cyan: '#48b8d6', acry: '#7fd0e4', red: '#dc4a37', red2: '#b93526', orange: '#ef8630', yellow: '#f6c743', green: '#3f9d6c', green2: '#2c7a52', mint: '#a8dcc2', violet: '#7b6bd0', pink: '#ec9ab0',
    white: '#f8f9f7', paper: '#fdfcf7', grey: '#d3d9df', grey2: '#a9b4bf', card: '#d9b887', card2: '#c79f69', cream: '#f5ecd6', skin: '#f0c9a4', rubber: '#3b4450', ink: '#16263d', pcb: '#2f8a63', board: '#e9eef3' };
  const rgb = c => { c = C[c] || c; return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); };
  const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  // the normal of a polygon that may be concave (Newell)
  const normal = p => { let n = [0, 0, 0]; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } return unit(n); };
  const LIGHT = unit([-.35, .45, .85]);

  function Scene(o) {
    o = o || {};
    const polys = []; let M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
    const tr = p => [M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3], M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7], M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]];
    const mul = (A, B) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = A[i * 4] * B[j] + A[i * 4 + 1] * B[4 + j] + A[i * 4 + 2] * B[8 + j] + (j === 3 ? A[i * 4 + 3] : 0); return r; };
    const S = {
      // draw fn in a moved and turned frame: turned about x, then y, then z (degrees), then moved
      at(x, y, z, fn, rx, ry, rz) {
        const keep = M, [cx, sx, cy, sy, cz, sz] = [rx || 0, ry || 0, rz || 0].flatMap(a => [Math.cos(a * R), Math.sin(a * R)]);
        M = mul(M, [cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx, x, sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx, y, -sy, cy * sx, cy * cx, z]); fn(S); M = keep; return S;
      },
      // one flat face; e = false for no lines, or a list saying which sides are lines
      face(pts, col, q) { q = q || {}; polys.push({ p: pts.map(tr), c: col, e: pts.map((_, i) => q.e === false ? 0 : Array.isArray(q.e) ? q.e[i] : 1), two: q.two, ns: q.ns, flat: q.flat }); return S; },
      // a line on or between the solids: c colour, w width, d dashes
      line(pts, q) { q = q || {}; for (let i = 0; i < pts.length - 1; i++) polys.push({ p: [tr(pts[i]), tr(pts[i + 1])], l: 1, c: q.c || 'ink', w: q.w || .8, d: q.d, ns: 1 }); return S; },
      box(x, y, z, w, d, h, col, q) { return S.ext([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], 'z', z, h, col, q); },
      // a flat outline pushed along an axis. z: points are (x, y); y: (x, z); x: (y, z). holes: more outlines
      ext(pts, ax, from, len, col, q) {
        q = q || {}; const f = ax === 'z' ? (p, t) => [p[0], p[1], t] : ax === 'y' ? (p, t) => [p[0], t, p[1]] : (p, t) => [t, p[0], p[1]];
        const area = P => P.reduce((a, p, i) => { const b = P[(i + 1) % P.length]; return a + p[0] * b[1] - b[0] * p[1]; }, 0);
        const ccw = P => (area(P) > 0) === (ax !== 'y') ? P : P.slice().reverse(), out = ccw(pts), holes = (q.holes || []).map(h => ccw(h).slice().reverse());
        const N = Math.cos((q.crease || 24) * R), side = P => {
          const n = P.length, sh = P.map((p, i) => { const a = P[(i - 1 + n) % n], b = P[(i + 1) % n], u = unit([p[0] - a[0], p[1] - a[1], 0]), v = unit([b[0] - p[0], b[1] - p[1], 0]); return dot(u, v) < N; });
          for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], j = (i + 1) % n; polys.push({ p: [f(a, from), f(b, from), f(b, from + len), f(a, from + len)].map(tr), c: (q.side || col), e: [1, sh[j] ? 1 : 2, 1, sh[i] ? 1 : 2], ns: q.ns }); }
        };
        side(out); holes.forEach(side);
        // the ends: holes are joined to the outline by a slit that is not drawn
        let cap = out.map(p => [p, 1]);
        holes.forEach(h => { let b = [Infinity]; cap.forEach((c, i) => h.forEach((g, j) => { const d = Math.hypot(c[0][0] - g[0], c[0][1] - g[1]); if (d < b[0]) b = [d, i, j]; })); const [, i, j] = b, ring = h.slice(j).concat(h.slice(0, j)); cap = cap.slice(0, i).concat([[cap[i][0], 0]], ring.map(p => [p, 1]), [[ring[0], 0]], [[cap[i][0], cap[i][1]]], cap.slice(i + 1)); });
        polys.push({ p: cap.map(c => tr(f(c[0], from + len))), c: q.top || col, e: cap.map(c => c[1]), ns: q.ns });
        const lo = cap.slice().reverse(); polys.push({ p: lo.map(c => tr(f(c[0], from))), c: q.top || col, e: lo.map((c, i) => lo[(i + 1) % lo.length][1]), ns: q.ns });
        return S;
      },
      // a turned shape: profile of [radius, height] from the bottom outside to the top; come back down inside for a hollow one
      turn(ax, o3, prof, col, q) {
        q = q || {}; const n = q.n || 28, a0 = (q.a0 || 0) * R, a1 = (q.a1 == null ? 360 : q.a1) * R, full = a1 - a0 > 6.28;
        const f = (r, t, h) => { const c = r * Math.cos(t), s = r * Math.sin(t); return ax === 'z' ? [o3[0] + c, o3[1] + s, o3[2] + h] : ax === 'x' ? [o3[0] + h, o3[1] + c, o3[2] + s] : [o3[0] + s, o3[1] + h, o3[2] + c]; };
        const sharp = prof.map((p, i) => { if (!i || i === prof.length - 1) return 1; const a = prof[i - 1], b = prof[i + 1], u = unit([p[0] - a[0], p[1] - a[1], 0]), v = unit([b[0] - p[0], b[1] - p[1], 0]); return dot(u, v) < .93 ? 1 : 0; });
        const cl = i => q.cols && q.cols[i] || col;
        for (let k = 0; k < prof.length - 1; k++) {
          const [r0, h0] = prof[k], [r1, h1] = prof[k + 1];
          if (Math.abs(h0 - h1) < 1e-6 && full && Math.min(r0, r1) < 1e-6) { const r = Math.max(r0, r1), P = []; for (let i = 0; i < n; i++) P.push(f(r, 2 * Math.PI * i / n, h0)); if (r0 < r1) P.reverse(); polys.push({ p: P.map(tr), c: cl(k), e: P.map(() => 1), ns: q.ns }); continue; }
          for (let i = 0; i < n; i++) {
            const t0 = a0 + (a1 - a0) * i / n, t1 = a0 + (a1 - a0) * (i + 1) / n, P = [], e = [];
            if (r0 > 1e-6) { P.push(f(r0, t0, h0), f(r0, t1, h0)); e.push(sharp[k] || 2, 2); } else { P.push(f(0, 0, h0)); e.push(2); }
            if (r1 > 1e-6) { P.push(f(r1, t1, h1), f(r1, t0, h1)); e.push(sharp[k + 1] || 2, 2); } else { P.push(f(0, 0, h1)); e.push(2); }
            polys.push({ p: P.map(tr), c: cl(k), e, ns: q.ns, two: q.two });
          }
        }
        return S;
      },
      cyl(ax, o3, r, h, col, q) { return S.turn(ax, o3, [[0, 0], [r, 0], [r, h], [0, h]], col, q); },
      pipe(ax, o3, r, ri, h, col, q) { return S.turn(ax, o3, [[ri, 0], [r, 0], [r, h], [ri, h], [ri, 0]], col, q); },
      ball(o3, r, col, q) { const P = [], m = (q && q.m) || 12; for (let i = 0; i <= m; i++) { const a = -90 + 180 * i / m; P.push([r * Math.cos(a * R), r * Math.sin(a * R)]); } P[0][0] = P[m][0] = 0; return S.turn('z', o3, P, col, { n: 24, ...q }); },
      // a round bar bent along a path
      tube(path, r, col, q) {
        q = q || {}; const n = q.n || 10, P = path, rings = []; let u = null;
        P.forEach((p, i) => { const d = unit(sub(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)])); if (!u) u = unit(cross(d, Math.abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1])); u = unit(sub(u, d.map(v => v * dot(u, d)))); const w = cross(d, u), rr = Array.isArray(r) ? r[i] : r; rings.push(Array.from({ length: n }, (_, k) => { const a = 2 * Math.PI * k / n; return p.map((v, j) => v + rr * (Math.cos(a) * u[j] + Math.sin(a) * w[j])); })); });
        for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) { const j = (k + 1) % n; polys.push({ p: [rings[i][k], rings[i][j], rings[i + 1][j], rings[i + 1][k]].map(tr), c: col, e: [0, 2, 0, 2], ns: q.ns }); }
        polys.push({ p: rings[0].slice().reverse().map(tr), c: q.end || col, e: rings[0].map(() => 1), ns: q.ns }, { p: rings[rings.length - 1].map(tr), c: q.end || col, e: rings[0].map(() => 1), ns: q.ns });
        return S;
      },
      note(p, fn) { notes.push([tr(p), fn]); return S; },
      svg
    }, notes = [];

    function svg(W, H, pad) {
      const yaw = (o.yaw == null ? 45 : o.yaw) * R, pit = (o.pitch == null ? 35.264 : o.pitch) * R;
      // towards the viewer, and the screen's right and up
      const v = [Math.cos(pit) * Math.sin(yaw), Math.cos(pit) * Math.cos(yaw), Math.sin(pit)], rt = [Math.cos(yaw), -Math.sin(yaw), 0], up = cross(v, rt).map(x => -x), u2 = dot(up, [0, 0, 1]) > 0 ? up : up.map(x => -x);
      const eye = o.persp ? v.map(x => x * o.persp).map((x, i) => x + (o.look || [0, 0, 0])[i]) : null;
      const pj = p => { if (!eye) return [dot(p, rt), -dot(p, u2)]; const d = sub(p, eye), w = -dot(d, v), k = o.persp / w; return [dot(d, rt) * k, -dot(d, u2) * k]; };
      const F = [];
      for (const q of polys) {
        if (q.l) { F.push(q); continue; }
        const n = normal(q.p); let s = eye ? dot(n, sub(eye, q.p[0])) : dot(n, v); q.n = n;
        if (s <= 1e-6) { q.back = 1; if (!q.two || Math.abs(s) < 1e-6) continue; q.n = n.map(x => -x); q.rev = 1; }
        F.push({ ...q, k: dot(q.n, q.p[0]) });
      }
      // smooth sides: a line only where the next side turns away from the viewer
      const key = (a, b) => { const f = p => p.map(x => Math.round(x * 100)).join(); const x = f(a), y = f(b); return x < y ? x + '|' + y : y + '|' + x; }, seen = new Map();
      F.forEach(q => { if (!q.l) q.p.forEach((p, i) => { if (q.e[i] === 2) { const k = key(p, q.p[(i + 1) % q.p.length]); seen.set(k, (seen.get(k) || 0) + 1); } }); });
      F.forEach(q => { if (!q.l && q.e.includes(2)) q.e = q.e.map((x, i) => x === 2 ? (seen.get(key(q.p[i], q.p[(i + 1) % q.p.length])) > 1 ? 0 : 1) : x); });
      const E = 1e-4 * (o.eps || 1) * Math.max(1, ...F.flatMap(q => q.p[0].map(Math.abs)));
      function cut(q, n, k) { // [front, back]
        const d = q.p.map(p => dot(n, p) - k); let f = 0, b = 0; d.forEach(x => { if (x > E) f++; else if (x < -E) b++; });
        if (!f && !b) return [null, null, q]; if (!b) return [q, null]; if (!f) return [null, q];
        const A = [], B = [], ea = [], eb = [], N = q.p.length;
        if (q.l) { const t = d[0] / (d[0] - d[1]), m = q.p[0].map((x, i) => x + (q.p[1][i] - x) * t), P = { ...q, p: [q.p[0], m] }, Q = { ...q, p: [m, q.p[1]] }; return d[0] > 0 ? [P, Q] : [Q, P]; }
        for (let i = 0; i < N; i++) {
          const j = (i + 1) % N, a = d[i], c = d[j], e = q.e[i];
          if (a >= -E) { A.push(q.p[i]); ea.push(a <= E && c < -E ? 0 : e); } if (a <= E) { B.push(q.p[i]); eb.push(a >= -E && c > E ? 0 : e); }
          if ((a > E && c < -E) || (a < -E && c > E)) { const t = a / (a - c), m = q.p[i].map((x, z) => x + (q.p[j][z] - x) * t); A.push(m); B.push(m); if (a > 0) { ea.push(0); eb.push(e); } else { eb.push(0); ea.push(e); } }
        }
        return [{ ...q, p: A, e: ea }, { ...q, p: B, e: eb }];
      }
      const out = [];
      (function walk(list) {
        if (!list.length) return; const cand = list.filter(q => !q.l); if (!cand.length) { out.push(...list); return; }
        let best = null, bs = Infinity; const step = Math.max(1, Math.floor(cand.length / 9));
        for (let i = 0; i < cand.length; i += step) { const q = cand[i]; let f = 0, b = 0, s = 0; for (const z of list) { let a = 0, c = 0; for (const p of z.p) { const d = dot(q.n, p) - q.k; if (d > E) a = 1; else if (d < -E) c = 1; } if (a && c) s++; else if (a) f++; else if (c) b++; } const sc = s * 6 + Math.abs(f - b) * .5; if (sc < bs) { bs = sc; best = q; } }
        const f = [], b = [], c = []; for (const q of list) { if (q === best) { c.push(q); continue; } const r = cut(q, best.n, best.k); if (r[2]) c.push(q); else { if (r[0]) f.push(r[0]); if (r[1]) b.push(r[1]); } }
        walk(b); out.push(...c.filter(q => !q.l), ...c.filter(q => q.l)); walk(f);
      })(F);
      // the shadow on the ground
      const g = o.ground || 0, sh = [], sk = o.shadow == null ? .75 : o.shadow;
      if (sk) for (const q of polys) if (!q.l && !q.ns) { const P = q.p.map(p => { const t = Math.max(0, p[2] - g) / LIGHT[2] * sk; return pj([p[0] - LIGHT[0] * t, p[1] - LIGHT[1] * t, g]); }); let a = 0; P.forEach((p, i) => { const c = P[(i + 1) % P.length]; a += p[0] * c[1] - c[0] * p[1]; }); if (Math.abs(a) > 1e-3) sh.push(a > 0 ? P : P.reverse()); }
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const grow = p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); };
      out.forEach(q => { q.s = q.p.map(pj); q.s.forEach(grow); }); sh.forEach(P => P.forEach(p => { grow([p[0] * .22 + (x0 + x1) * .39, p[1]]); })); notes.forEach(q => { q[2] = pj(q[0]); });
      pad = pad == null ? 14 : pad; const k = Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0)), ox = W / 2 - k * (x0 + x1) / 2, oy = H / 2 - k * (y0 + y1) / 2;
      const P = p => (p[0] * k + ox).toFixed(1) + ' ' + (p[1] * k + oy).toFixed(1), path = s => 'M' + s.map(P).join('L') + 'Z';
      let r = ''; if (sh.length) r += `<path d="${sh.map(path).join('')}" fill="#16263d" fill-opacity=".15"/>`;
      const sil = out.filter(q => !q.l).map(q => path(q.s)).join(''); r += `<path d="${sil}" fill="#16263d" stroke="#16263d" stroke-width="2.6"/>`;
      let G = null; const put = () => { if (G) r += `<path d="${G.d}" fill="${G.c}" stroke="${G.c}"/>` + (G.e ? `<path d="${G.e}" class="e"/>` : ''); G = null; };
      for (const q of out) {
        if (q.l) { put(); r += `<path d="M${P(q.s[0])}L${P(q.s[1])}" stroke="${C[q.c] || q.c}" stroke-width="${q.w}"${q.d ? ` stroke-dasharray="${q.d}"` : ''}/>`; continue; }
        const f = dot(q.n, LIGHT), b = rgb(q.c), c = hex(q.flat ? b : f > .8 ? mix(b, [255, 255, 255], (f - .8) * 1.3 + .06) : mix(b, INK, Math.min(.5, (.8 - f) * .3))), d = path(q.s);
        if (G && (G.c !== c || G.e)) put(); if (!G) G = { c, d: '', e: '' }; G.d += d;
        let pen = -1; q.e.forEach((x, i) => { if (x) { G.e += (pen === i ? '' : 'M' + P(q.s[i])) + 'L' + P(q.s[(i + 1) % q.s.length]); pen = i + 1; } });
      }
      put(); notes.forEach(q => { r += q[1](q[2][0] * k + ox, q[2][1] * k + oy); });
      return `<g stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="1">${r.replace(/ class="e"/g, ' stroke="#16263d" stroke-width=".95" stroke-opacity=".82"')}</g>`;
    }
    return S;
  }
  // shapes used by many drawings
  const circ = (x, y, r, n, a0, a1) => Array.from({ length: n || 24 }, (_, i) => { const t = ((a0 || 0) + ((a1 == null ? 360 : a1) - (a0 || 0)) * i / ((n || 24) - (a1 == null || a1 - (a0 || 0) >= 360 ? 0 : 1))) * R; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
  const rrect = (x, y, w, h, r, n) => [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]].flatMap(([a, b, t]) => circ(a, b, r, n || 5, t, t + 90));
  // a spur gear's outline with z teeth: pitch radius r
  const gear = (z, r, h) => { const P = [], m = h || 2 * r / z; for (let i = 0; i < z; i++) for (const [f, d] of [[-.29, -1.2], [-.2, .0], [-.1, 1], [.1, 1], [.2, 0], [.29, -1.2]]) { const t = 2 * Math.PI * (i + f) / z; P.push([(r + d * m) * Math.cos(t), (r + d * m) * Math.sin(t)]); } return P; };
  window.DTKit = { Scene, C, circ, rrect, gear };
})();
