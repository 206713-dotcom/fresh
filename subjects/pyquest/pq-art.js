/* PyQuest's objects: one crafted thing for each idea of the course (a labelled box for a variable, railway points for
   if, a wheel for loops, a cabinet for lists, a machine for a function). Each is built from a few solids in a small
   3D space, seen by one camera and lit by one lamp (upper left), and written out as plain SVG: no library, no canvas,
   nothing moves. `art(name)` gives the SVG text. Solids are drawn in the order they are written, back to front.

   Space: x right, y up, z towards the student; an object stands on y = 0 and is about 200 units wide. */

const SVG_FONT = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const MAT = { // in shade, as it is, in the light
  white: ['#7d8697', '#dde2ea', '#ffffff'], alu: ['#59616e', '#aab2be', '#f2f5f9'], dark: ['#0a0b0e', '#2b2f37', '#6b7280'],
  blue: ['#0a3a94', '#1c6fe6', '#7db8ff'], navy: ['#06183d', '#12387f', '#4a7bd0'], yellow: ['#a86a00', '#ffbf1a', '#ffe58c'],
  red: ['#7d0f1c', '#dd2c3b', '#ff9c97'], green: ['#0a5a30', '#1fa458', '#8ce5b0'], paper: ['#a9a69c', '#efede6', '#ffffff'],
  ink: ['#050608', '#14161b', '#3b404a']
};
const LIGHT = norm([-.5, .76, .5]), FILL = norm([.85, .15, .5]);
const N = v => String(Math.round(v * 10) / 10);
function norm(v) { const l = Math.hypot(...v) || 1; return v.map(n => n / l); }
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function mix(a, b, t) { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function tone(mat, i) { const m = MAT[mat] ?? MAT.white, t = Math.min(1, Math.max(0, i)); return t < .68 ? mix(m[0], m[1], t / .68) : mix(m[1], m[2], (t - .68) / .32); }

export const roundRect = (w, h, r, n = 5) => {
  const out = []; r = Math.min(r, w / 2, h / 2);
  for (const [cx, cy, a] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]])
    for (let i = 0; i <= n; i++) { const t = (a + 90 * i / n) * Math.PI / 180; out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); if (r === 0) break; }
  return out;
};
const circle = (r, n = 56) => Array.from({length: n}, (_, i) => [r * Math.cos(2 * Math.PI * i / n), r * Math.sin(2 * Math.PI * i / n)]);
const gear = (r, teeth, h) => Array.from({length: teeth * 4}, (_, i) => {
  const step = 2 * Math.PI / teeth, k = i % 4, a = (Math.floor(i / 4) + [0, .16, .5, .66][k]) * step, d = k === 1 || k === 2 ? r + h : r;
  return [d * Math.cos(a), d * Math.sin(a)];
});

export function pen({yaw = 32, pitch = 20, dist = 1500, soft = true} = {}) {
  const a = yaw * Math.PI / 180, p = pitch * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(p), sp = Math.sin(p);
  let M = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], T = [0, 0, 0], ids = 0;
  const body = [], defs = [], shade = [], box = [1e9, 1e9, -1e9, -1e9];
  const rot = v => M.map(r => dot(r, v));
  const world = v => { const q = rot(v).map((n, i) => n + T[i]); return [q[0] * ca - q[2] * sa, q[1], q[0] * sa + q[2] * ca]; };
  const wnorm = v => { const q = rot(v); return norm([q[0] * ca - q[2] * sa, q[1], q[0] * sa + q[2] * ca]); };
  const cam = w => [w[0], w[1] * cp - w[2] * sp, w[1] * sp + w[2] * cp];
  const screen = w => { const c = cam(w), f = dist / (dist - c[2]); return [c[0] * f, -c[1] * f]; };
  const grow = q => { box[0] = Math.min(box[0], q[0]); box[1] = Math.min(box[1], q[1]); box[2] = Math.max(box[2], q[0]); box[3] = Math.max(box[3], q[1]); return q; };
  const S = v => grow(screen(world(v)));
  const faces = (n, at) => { const c = cam(world(at)); const m = [n[0], n[1] * cp - n[2] * sp, n[1] * sp + n[2] * cp]; return dot(m, [-c[0], -c[1], dist - c[2]]) > 1e-3; };
  const lit = n => .16 + .72 * Math.max(0, dot(n, LIGHT)) + .26 * Math.max(0, dot(n, FILL));
  const d = pts => 'M' + pts.map(q => N(q[0]) + ' ' + N(q[1])).join('L') + 'Z';
  const id = () => '§' + ids++;
  const put = (path, fill, extra = '') => body.push(`<path d="${path}" fill="${fill}" stroke="${fill}" stroke-width=".5" stroke-linejoin="round"${extra}/>`);
  const linear = (from, to, stops) => { const i = id(); defs.push(`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${N(from[0])}" y1="${N(from[1])}" x2="${N(to[0])}" y2="${N(to[1])}">${stops.map(([o, c]) => `<stop offset="${Math.round(o * 1000) / 1000}" stop-color="${c}"/>`).join('')}</linearGradient>`); return `url(#${i})`; };
  // a flat face, a touch lighter towards the lamp
  const flat = (pts, mat, i, extra) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
    const fill = (x1 - x0) * (y1 - y0) < 260 ? tone(mat, i) : linear([x0, y0], [x0 + (x1 - x0) * .7, y1], [[0, tone(mat, i + .07)], [1, tone(mat, i - .06)]]);
    put(d(pts), fill, extra);
  };
  const cast = pts => {
    const q = pts.map(v => { const w = world(v), k = Math.max(0, w[1]) / LIGHT[1]; return screen([w[0] - LIGHT[0] * k, 0, w[2] - LIGHT[2] * k]); }).sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    const half = list => { const h = []; for (const v of list) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (v[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (v[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(v); } return h.slice(0, -1); };
    const hull = [...half(q), ...half([...q].reverse())]; hull.forEach(grow); shade.push(d(hull));
  };

  const P = {
    /* a solid: the outline `pts` pushed along an axis from c0 to c1, its edges bevelled */
    prism(pts, axis, c0, c1, mat, {bevel = 2.4, hole = null, rough = false, shadow = true, capMat = mat} = {}) {
      const put3 = axis === 'z' ? (u, v, c) => [u, v, c] : axis === 'y' ? (u, v, c) => [u, c, v] : (u, v, c) => [c, v, u];
      const n = pts.length, ax = put3(0, 0, 1), edge = i => { const s = pts[i], t = pts[(i + 1) % n], l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return {s, t, l, n: [(t[1] - s[1]) / l, -(t[0] - s[0]) / l]}; };
      const edges = pts.map((_, i) => edge(i)), b = Math.min(bevel, (c1 - c0) / 2.2);
      if (shadow) cast([...pts.map(q => put3(...q, c0)), ...pts.map(q => put3(...q, c1))]);
      const front = faces(wnorm(ax), put3(...pts[0], c1)), back = faces(wnorm(ax.map(v => -v)), put3(...pts[0], c0));
      const lo = back ? c0 + b : c0, hi = front ? c1 - b : c1;
      const wall = (list, sign, inner) => {
        const seen = list.map((e, i) => ({...e, i, w: wnorm(put3(e.n[0] * sign, e.n[1] * sign, 0))})).filter(e => e.l > .01 && faces(e.w, put3(...e.s, (lo + hi) / 2)));
        if (!seen.length) return;
        if (rough) { for (const e of seen.sort((u, v) => cam(world(put3(...u.s, lo)))[2] - cam(world(put3(...v.s, lo)))[2])) put(d([S(put3(...e.s, lo)), S(put3(...e.t, lo)), S(put3(...e.t, hi)), S(put3(...e.s, hi))]), tone(mat, lit(e.w))); return; }
        let start = seen.findIndex((e, k) => (seen[(k + seen.length - 1) % seen.length].i + 1) % list.length !== e.i); if (start < 0) start = 0;
        const run = [...seen.slice(start), ...seen.slice(0, start)];
        const m = run[run.length >> 1], base = S(put3(...m.s, lo)), top = S(put3(...m.s, hi)), dx = top[0] - base[0], dy = top[1] - base[1], L = Math.hypot(dx, dy) || 1, across = [-dy / L, dx / L];
        const pos = q => (q[0] - base[0]) * across[0] + (q[1] - base[1]) * across[1], stops = [];
        for (const e of run) { const c = tone(mat, lit(e.w) * (inner ? .62 : 1)), u = pos(S(put3(...e.s, lo))), v = pos(S(put3(...e.t, lo))); if (e.l > 9) stops.push([u, c], [v, c]); else stops.push([(u + v) / 2, c]); }
        const lowp = [...run.map(e => S(put3(...e.s, lo))), S(put3(...run.at(-1).t, lo))], high = [...run.map(e => S(put3(...e.s, hi))), S(put3(...run.at(-1).t, hi))].reverse();
        const s0 = Math.min(...stops.map(s => s[0])), s1 = Math.max(...stops.map(s => s[0])), at = s => [base[0] + across[0] * s, base[1] + across[1] * s];
        const list2 = stops.map(([s, c]) => [(s - s0) / (s1 - s0 || 1), c]).sort((u, v) => u[0] - v[0]);
        put(d([...lowp, ...high]), s1 - s0 < 1.5 ? list2[0][1] : linear(at(s0), at(s1), list2));
      };
      const holeEdges = hole ? hole.map((_, i) => { const s = hole[i], t = hole[(i + 1) % hole.length], l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return {s, t, l, n: [(t[1] - s[1]) / l, -(t[0] - s[0]) / l]}; }) : null;
      if (hole) wall(holeEdges, -1, true);
      wall(edges, 1, false);
      const cap = (c, dir) => {
        const w = wnorm(ax.map(v => v * dir)), inset = pts.map((q, i) => { const u = edges[(i + n - 1) % n].n, v = edges[i].n; const m = [u[0] + v[0], u[1] + v[1]], k = 1 + u[0] * v[0] + u[1] * v[1]; return [q[0] - m[0] / k * b, q[1] - m[1] / k * b]; });
        const outer = pts.map(q => S(put3(...q, c - dir * b))), inner = inset.map(q => S(put3(...q, c)));
        if (b > .3) {
          if (n > 30 && !rough) { // round: one ring, shaded across the lamp's direction
            const xs = outer.map(q => q[0]), ys = outer.map(q => q[1]), g = linear([Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)], [[.1, tone(mat, lit(w) + .3)], [.55, tone(mat, lit(w))], [.95, tone(mat, lit(w) - .3)]]);
            put(d(outer) + d(inner), g, ' fill-rule="evenodd"');
          } else edges.forEach((e, i) => { if (e.l < .01) return; const m = wnorm(put3(...e.n, 0).map((v, k) => v + ax[k] * dir * .8)); if (faces(m, put3(...e.s, c))) put(d([outer[i], outer[(i + 1) % n], inner[(i + 1) % n], inner[i]]), tone(mat, lit(m) + .12)); });
        }
        const face = hole ? d(hole.map(q => S(put3(...q, c)))) : '';
        const xs = inner.map(q => q[0]), ys = inner.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys), i = lit(w);
        put(d(inner) + face, (x1 - x0) * (y1 - y0) < 260 ? tone(capMat, i) : linear([x0, y0], [x0 + (x1 - x0) * .7, y1], [[0, tone(capMat, i + .07)], [1, tone(capMat, i - .06)]]), hole ? ' fill-rule="evenodd"' : '');
      };
      if (front) cap(c1, 1);
      if (back) cap(c0, -1);
      return P;
    },
    box(x, y, z, w, h, dp, mat, {r = 6, axis = 'y', ...rest} = {}) {
      return P.at([x, y + h / 2, z], {}, () => axis === 'y' ? P.prism(roundRect(w, dp, r), 'y', -h / 2, h / 2, mat, rest) : axis === 'z' ? P.prism(roundRect(w, h, r), 'z', -dp / 2, dp / 2, mat, rest) : P.prism(roundRect(dp, h, r), 'x', -w / 2, w / 2, mat, rest));
    },
    cyl(x, y, z, r, h, mat, axis = 'y', rest = {}) { return P.at([x, y, z], {}, () => P.prism(circle(r), axis, 0, h, mat, rest)); },
    /* an open box in two halves, so that what is in it can be drawn between them */
    openBox(w, h, dp, t, mat, inside) {
      P.box(0, 0, 0, w - t, t, dp - t, 'ink', {r: 0, bevel: 0});
      P.box(0, 0, -dp / 2 + t / 2, w, h, t, mat, {r: 1.5, bevel: 1.4}); P.box(-w / 2 + t / 2, 0, 0, t, h, dp - 2 * t, mat, {r: .5, bevel: 1.2});
      inside?.();
      P.box(w / 2 - t / 2, 0, 0, t, h, dp - 2 * t, mat, {r: .5, bevel: 1.2}); P.box(0, 0, dp / 2 - t / 2, w, h, t, mat, {r: 1.5, bevel: 1.4});
      return P;
    },
    ball(x, y, z, r, mat, shadow = true) {
      const q = S([x, y, z]), i = id(); if (shadow) cast(circle(r * .9, 14).map(([u, v]) => [x + u, y, z + v]));
      grow([q[0] - r, q[1] - r]); grow([q[0] + r, q[1] + r]);
      defs.push(`<radialGradient id="${i}" cx=".34" cy=".28" r=".78"><stop offset="0" stop-color="${tone(mat, 1)}"/><stop offset=".28" stop-color="${tone(mat, .78)}"/><stop offset=".72" stop-color="${tone(mat, .5)}"/><stop offset="1" stop-color="${tone(mat, .16)}"/></radialGradient>`);
      body.push(`<circle cx="${N(q[0])}" cy="${N(q[1])}" r="${N(r)}" fill="url(#${i})"/>`); return P;
    },
    /* a bent rod, handle or cable */
    rod(points, r, mat) {
      const q = points.map(S), path = 'M' + q.map(v => N(v[0]) + ' ' + N(v[1])).join('L'); cast(points);
      q.forEach(v => { grow([v[0] - r, v[1] - r]); grow([v[0] + r, v[1] + r]); });
      for (const [w, i, off] of [[2, .22, 0], [1.5, .6, -.18], [.5, 1, -.46]]) body.push(`<path d="${path}" transform="translate(${N(off * r)} ${N(off * r)})" fill="none" stroke="${tone(mat, i)}" stroke-width="${N(w * r)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      return P;
    },
    /* flat artwork lying on a face: `o` its top left corner, `u` and `v` one unit right and one unit down */
    decal(o, u, v, svg) {
      const n = norm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map(k => -k));
      if (!faces(wnorm(n), o)) return P;
      const q = S(o), k = 60, e = S(o.map((c, i) => c + u[i] * k)), f = S(o.map((c, i) => c + v[i] * k));
      body.push(`<g transform="matrix(${[(e[0] - q[0]) / k, (e[1] - q[1]) / k, (f[0] - q[0]) / k, (f[1] - q[1]) / k].map(c => c.toFixed(4)).join(' ')} ${N(q[0])} ${N(q[1])})">${svg}</g>`); return P;
    },
    front(x, y, z, svg) { return P.decal([x, y, z], [1, 0, 0], [0, -1, 0], svg); },
    top(x, y, z, svg) { return P.decal([x, y, z], [1, 0, 0], [0, 0, 1], svg); },
    raw(svg) { body.push(svg); return P; },
    screenOf: S, defs, id,
    at(t, {rx = 0, ry = 0, rz = 0, s = 1}, draw) {
      const oldM = M, oldT = T, r = Math.PI / 180, [cx, sx, cy, sy, cz, sz] = [Math.cos(rx * r), Math.sin(rx * r), Math.cos(ry * r), Math.sin(ry * r), Math.cos(rz * r), Math.sin(rz * r)];
      const R = [[cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx], [cx * sz, cx * cz, -sx], [-sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx]].map(row => row.map(v => v * s));
      const tt = rot(t); T = T.map((v, i) => v + tt[i]); M = M.map(row => [0, 1, 2].map(c => row[0] * R[0][c] + row[1] * R[1][c] + row[2] * R[2][c]));
      draw(); M = oldM; T = oldT; return P;
    },
    svg(title = '') {
      const pad = 6, [x0, y0, x1, y1] = [box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad], blur = soft ? `<filter id="§b" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>` : '';
      return `<svg class="pq-art" viewBox="${N(x0)} ${N(y0)} ${N(x1 - x0)} ${N(y1 - y0)}" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true" focusable="false"'}><defs>${blur}${defs.join('')}</defs><g class="pq-art-shadow" opacity=".34"${soft ? ' filter="url(#§b)"' : ''}><path d="${shade.join('')}" fill="#05070c"/></g>${body.join('')}</svg>`;
    }
  };
  return P;
}

/* words on the objects */
const T = (x, y, size, text, fill = '#1d1d1f', {w = 600, anchor = 'middle', font = SVG_FONT, extra = ''} = {}) => `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}" fill="${fill}"${extra}>${text}</text>`;
const BIG = {w: 700, font: "-apple-system,BlinkMacSystemFont,'SF Pro Display',InterVariable,'Segoe UI',Arial,sans-serif"};
const plate = (w, h, fill, r = 5) => `<rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const tile = (P, x, y, z, s, letter, mat = 'white', ink = '#1d1d1f') => { P.box(x, y, z, s, s, s, mat, {r: s * .16, axis: 'z', bevel: 2.6}); P.front(x - s / 2, y + s, z + s / 2, T(s / 2, s * .73, s * .66, letter, ink, BIG)); };

const OBJECTS = {
  // a value in a named box
  box: P => P.openBox(164, 96, 118, 8, 'blue', () => {
    P.at([4, 62, 0], {rz: -7, ry: -6}, () => { P.box(0, 0, 0, 92, 92, 76, 'yellow', {r: 13, axis: 'z', bevel: 4}); P.front(-46, 92, 38, T(46, 69, 66, '8', '#5a3500', BIG)); });
  }) && P.front(-58, 72, 60, plate(116, 42, '#fff', 7) + T(58, 30, 27, 'score')),

  // if: the points send the train one way or the other
  points: P => {
    P.box(0, 0, 0, 236, 14, 190, 'white', {r: 16, bevel: 3});
    const rail = (f, t0 = 0, t1 = 1) => Array.from({length: 17}, (_, i) => f(t0 + (t1 - t0) * i / 16));
    const main = o => t => [-34 + o, 20, 88 - 176 * t], turn = o => t => [-34 + o * (1 - .1 * t) + 104 * t * t, 20, 88 - 164 * t + o * .55 * t];
    for (let i = 0; i < 9; i++) P.box(-34, 14, -78 + i * 20, 54, 4, 8, 'dark', {r: 1, bevel: .8, shadow: false});
    for (const t of [.5, .62, .74, .86, .97]) P.at([-34 + 104 * t * t, 14, 88 - 164 * t], {ry: -44 * t}, () => P.box(0, 0, 0, 50, 4, 8, 'dark', {r: 1, bevel: .8, shadow: false}));
    for (const o of [-16, 16]) { P.rod(rail(main(o)), 2.6, 'alu'); P.rod(rail(turn(o), .06), 2.6, 'alu'); }
    for (const [x, z, word, mat] of [[-64, -84, 'False', 'red'], [98, -66, 'True', 'green']]) { P.box(x, 14, z, 5, 46, 5, 'alu', {r: 2, bevel: .8}); P.box(x, 52, z, 66, 28, 7, mat, {r: 6, axis: 'z', bevel: 2}); P.front(x - 33, 80, z + 3.6, T(33, 20, 18, word, '#fff', {w: 700})); }
    P.at([-34, 20, 52], {}, () => { P.box(0, 6, 0, 36, 24, 50, 'blue', {r: 7, bevel: 3}); P.box(0, 30, -10, 28, 18, 26, 'yellow', {r: 5, bevel: 2.4}); P.cyl(0, 30, 16, 5.5, 14, 'dark', 'y', {bevel: 1}); });
    P.box(64, 14, 52, 44, 10, 30, 'dark', {r: 5}); P.rod([[64, 24, 52], [82, 74, 52]], 4, 'alu'); P.ball(82, 78, 52, 11, 'yellow');
  },

  // a loop: the same wheel, turn after turn
  wheel: P => {
    P.box(0, 0, 0, 150, 13, 88, 'dark', {r: 14, bevel: 3});
    P.at([0, 0, -20], {}, () => P.prism([[-34, 12], [34, 12], [9, 122], [-9, 122]], 'z', -5, 5, 'alu', {}));
    P.at([0, 116, 2], {}, () => {
      P.prism(circle(98), 'z', -13, 13, 'blue', {hole: circle(62).reverse().reverse(), bevel: 4});
      for (let i = 0; i < 4; i++) P.at([0, 0, 0], {rz: i * 45 + 22}, () => P.box(0, -5, 0, 128, 10, 10, 'white', {r: 2, axis: 'z', bevel: 1.6, shadow: false}));
      P.prism(circle(24), 'z', -14, 20, 'white', {bevel: 4}); P.prism(circle(9), 'z', 20, 25, 'yellow', {bevel: 2, shadow: false});
      for (let i = 0; i < 8; i++) { const a = (90 - i * 45) * Math.PI / 180; P.front(80 * Math.cos(a), 80 * Math.sin(a), 13, T(0, 9, 25, i, i ? '#fff' : '#ffd24a', BIG)); }
      P.prism([[-11, 122], [11, 122], [0, 101]].reverse(), 'z', 2, 14, 'yellow', {bevel: 1.6});
    });
  },

  // a list: numbered drawers, counted from 0
  cabinet: P => {
    P.box(0, 0, 0, 132, 222, 104, 'white', {r: 9, bevel: 3.5});
    [3, 2, 1, 0].forEach(i => {
      const y = 168 - i * 52, open = i === 1;
      const face = z => { P.box(0, y, z, 112, 44, 8, open ? 'yellow' : 'blue', {r: 6, axis: 'z', bevel: 2, shadow: open}); P.front(-46, y + 34, z + 4.2, plate(38, 24, '#fff', 4) + T(19, 17.5, 16, `[${i}]`)); P.cyl(24, y + 22, z + 4, 7, 7, 'alu', 'z', {bevel: 2, shadow: false}); };
      if (!open) return face(54);
      P.box(0, y + 2, 82, 102, 4, 60, 'ink', {r: 0, bevel: 0}); P.box(-49, y + 2, 82, 4, 32, 60, 'alu', {r: 0, bevel: .8});
      P.ball(-20, y + 34, 84, 19, 'red', false); P.ball(20, y + 34, 80, 19, 'white', false);
      P.box(49, y + 2, 82, 4, 32, 60, 'alu', {r: 0, bevel: .8}); face(114);
    });
  },

  // a function: something goes in, something comes out
  machine: P => {
    P.box(0, 0, 0, 176, 18, 112, 'dark', {r: 10, bevel: 3});
    P.box(0, 18, 0, 164, 108, 102, 'blue', {r: 14, bevel: 4});
    P.at([-44, 126, -4], {}, () => { P.prism(circle(17), 'y', 0, 12, 'alu', {bevel: 1.5}); for (let i = 0; i < 9; i++) P.prism(circle(17 + i * 3.4), 'y', 12 + i * 4, 16.4 + i * 4, 'alu', {bevel: 0, shadow: i === 8}); P.prism(circle(47), 'y', 48, 54, 'alu', {bevel: 2, hole: circle(41)}); P.top(0, 53, 0, `<circle r="41" fill="#1a1d23"/>`); });
    P.ball(-44, 196, -4, 21, 'white'); P.raw(''); const q = P.screenOf([-44, 196, -4]); P.raw(T(N(q[0]), N(q[1] + 9), 26, '3', '#1d1d1f', BIG));
    P.front(-70, 106, 51.4, plate(104, 60, '#0d1117', 8) + T(12, 26, 16, 'def', '#ff7ab8', {anchor: 'start'}) + T(48, 26, 16, 'sq', '#7cc4ff', {anchor: 'start'}) + T(67, 26, 16, '(n):', '#f5f5f7', {anchor: 'start'}) + T(12, 47, 14, 'return n*n', '#f5f5f7', {anchor: 'start'}));
    P.cyl(60, 92, 51, 12, 8, 'yellow', 'z', {bevel: 2.5, shadow: false}); P.cyl(60, 60, 51, 8, 6, 'white', 'z', {bevel: 2, shadow: false});
    P.box(104, 22, 10, 64, 8, 58, 'alu', {r: 4, bevel: 1.6}); P.box(80, 30, 10, 6, 44, 52, 'ink', {r: 2, bevel: 0, shadow: false});
    P.ball(108, 51, 12, 21, 'yellow'); const e = P.screenOf([108, 51, 12]); P.raw(T(N(e[0]), N(e[1] + 9), 26, '9', '#5a3500', BIG));
  },

  // files, standing in their box
  files: P => P.openBox(176, 82, 150, 7, 'navy', () => {
    [['paper', 'a.txt', -44, 0], ['yellow', 'b.csv', 0, 30], ['white', 'c.json', 44, 4], ['blue', 'd.py', -30, -14]].forEach(([mat, name, tab, lift], i) => {
      const z = -48 + i * 30, h = 116 - i * 6 + lift;
      P.box(tab, 6 + h - 12, z, 66, 34, 3.4, mat, {r: 6, axis: 'z', bevel: 1}); P.box(0, 6, z, 154, h, 3.4, mat, {r: 5, axis: 'z', bevel: 1});
      P.front(tab - 33, 6 + h + 22, z + 1.8, T(33, 18, 15, name, mat === 'blue' ? '#fff' : '#1d1d1f'));
      if (i === 1) P.front(-64, 6 + h - 14, z + 1.8, [0, 1, 2].map(k => `<rect y="${k * 12}" width="${[120, 96, 108][k]}" height="4" rx="2" fill="#7a4c00" opacity=".45"/>`).join(''));
    });
  }) && P.front(-44, 56, 76, plate(88, 32, '#fff', 5) + T(44, 22, 18, 'files')),

  // True or False
  toggle: P => {
    P.box(0, 0, 0, 176, 26, 130, 'white', {r: 20, bevel: 5});
    P.top(-88, 26, -65, T(44, 112, 21, 'False', '#5c6470') + T(132, 112, 21, 'True', '#0a7a3d') + `<circle cx="36" cy="26" r="9" fill="#b9bfc9"/><circle cx="140" cy="26" r="9" fill="#1fa458"/><circle cx="137" cy="23" r="3" fill="#c9f5da"/>`);
    P.cyl(0, 26, -6, 36, 9, 'alu', 'y', {bevel: 3}); P.cyl(0, 35, -6, 23, 8, 'dark', 'y', {bevel: 3});
    P.rod([[0, 42, -6], [42, 122, -6]], 9.5, 'alu'); P.ball(47, 131, -6, 22, 'yellow', false);
  },

  // slicing: letters 1 to 3 lifted out of the row
  slice: P => {
    P.box(0, 0, 0, 268, 12, 66, 'dark', {r: 8, bevel: 2.6});
    [...'PYTHON'].forEach((c, i) => { const x = -109 + i * 43.6, up = i > 0 && i < 4; if (up) P.box(x, 12, 0, 37, 5, 34, 'ink', {r: 5, bevel: 0, shadow: false}); tile(P, x, up ? 58 : 13, 0, 40, c, up ? 'yellow' : 'white', up ? '#5a3500' : '#1d1d1f'); P.front(x - 20, 10.6, 33.4, T(20, 8, 9, i, '#c9d3e4')); });
  },

  // a loop inside a loop
  cogs: P => {
    P.box(0, 0, 0, 214, 13, 84, 'dark', {r: 14, bevel: 3});
    P.at([-34, 98, -10], {}, () => { P.box(0, -92, -14, 26, 92, 10, 'alu', {r: 3, axis: 'z'}); P.prism(gear(68, 16, 13), 'z', -11, 11, 'blue', {rough: true, bevel: 0}); P.prism(circle(54), 'z', 11, 14, 'blue', {bevel: 2, shadow: false}); P.prism(circle(22), 'z', 14, 24, 'white', {bevel: 3, shadow: false}); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; P.prism(circle(8).map(([x, y]) => [x + 39 * Math.cos(a), y + 39 * Math.sin(a)]), 'z', 14, 14.6, 'navy', {bevel: 0, shadow: false}); } P.front(0, 0, 24, T(0, 8, 22, 'i', '#1d1d1f', {w: 700})); });
    P.at([67, 54, -6], {rz: 11}, () => { P.at([0, 0, 0], {rz: -11}, () => P.box(0, -50, -14, 18, 50, 10, 'alu', {r: 3, axis: 'z'})); P.prism(gear(33, 8, 13), 'z', -11, 11, 'yellow', {rough: true, bevel: 0}); P.prism(circle(24), 'z', 11, 14, 'yellow', {bevel: 2, shadow: false}); P.prism(circle(13), 'z', 14, 24, 'white', {bevel: 2.5, shadow: false}); P.at([0, 0, 0], {rz: -11}, () => P.front(0, 0, 24, T(0, 6, 18, 'j', '#1d1d1f', {w: 700}))); });
  },

  // import: a module plugged in
  module: P => {
    P.box(0, 0, 0, 216, 40, 116, 'dark', {r: 16, bevel: 4});
    P.at([-46, 26, -8], {}, () => { P.box(0, 0, 0, 96, 122, 22, 'blue', {r: 9, axis: 'z', bevel: 3.4}); P.front(-38, 112, 11.2, plate(76, 58, '#fff', 6) + T(38, 25, 17, 'import') + T(38, 45, 17, 'math', '#0a5bd8') ); for (let i = 0; i < 5; i++) P.box(-30 + i * 15, 118, 0, 7, 5, 14, 'navy', {r: 1, bevel: .5, shadow: false}); });
    P.top(20, 40.2, -26, plate(84, 32, '#0a0b0e', 6)); P.at([62, 78, -8], {rz: 9}, () => { P.box(0, 0, 0, 80, 100, 22, 'yellow', {r: 9, axis: 'z', bevel: 3.4}); P.front(-32, 90, 11.2, plate(64, 60, '#fff', 6) + [[16, 14], [48, 14], [32, 30], [16, 46], [48, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#1d1d1f"/>`).join('')); P.front(-32, 24, 11.2, T(32, 12, 16, 'random', '#5a3500')); for (let i = 0; i < 4; i++) P.box(-21 + i * 14, -9, 0, 8, 10, 8, 'alu', {r: 1, bevel: .5, shadow: false}); });
    P.front(-94, 26, 58.4, `<circle cx="6" cy="6" r="4" fill="#58d68d"/>` + T(20, 11, 13, 'Python', '#c9d3e4', {anchor: 'start'}));
  },

  // recursion: a box in a box in a box
  nest: P => {
    const ring = (w, h, d, y, mat, next) => P.at([0, y, 0], {}, () => P.openBox(w, h, d, 6, mat, next));
    ring(196, 66, 150, 0, 'blue', () => ring(150, 86, 108, 6, 'white', () => ring(106, 106, 70, 6, 'yellow', () => ring(64, 126, 36, 6, 'dark', () => P.at([0, 104, 0], {ry: -8}, () => tile(P, 0, 0, 0, 34, '1', 'white'))))));
    P.front(-88, 52, 75.4, T(20, 20, 22, 'n', '#fff')); 
  },

  // a generator hands out one value at a time
  tickets: P => {
    P.box(0, 0, 0, 142, 16, 112, 'dark', {r: 12, bevel: 3}); P.box(0, 16, -8, 126, 112, 84, 'blue', {r: 14, bevel: 4});
    P.at([-52, 156, -8], {}, () => { P.prism(circle(38), 'x', 8, 96, 'paper', {bevel: 2.5}); P.prism(circle(12), 'x', 96, 108, 'dark', {bevel: 2}); });
    P.front(-46, 110, 34.4, plate(92, 12, '#06183d', 5));
    [[96, 4], [62, 3], [28, 2]].forEach(([y, n], i) => P.at([0, y, 36 + i * 5], {rx: -8}, () => { P.box(0, -26, 0, 78, 33, 2, 'white', {r: 2, axis: 'z', bevel: .6}); P.front(-39, 7, 1.1, `<path d="M4 0H74" stroke="#aeb6c4" stroke-width="1.6" stroke-dasharray="4 4"/>` + T(39, 25, 23, n, n === 2 ? '#0a5bd8' : '#1d1d1f', BIG)); }));
    P.at([-4, 8, 74], {rx: -82, ry: 4}, () => { P.box(0, -26, 0, 78, 33, 2, 'yellow', {r: 2, axis: 'z', bevel: .6}); P.front(-39, 7, 1.1, T(39, 25, 23, '1', '#5a3500', BIG)); });
  },

  // 01001010 in switches and lamps
  bits: P => {
    P.at([0, 6, 0], {rx: -32}, () => {
      P.box(0, 0, 0, 262, 118, 26, 'white', {r: 16, axis: 'z', bevel: 4});
      P.front(-117, 106, 13.2, plate(234, 34, '#0d1117', 7) + T(14, 24, 20, '01001010', '#ffd24a', {anchor: 'start'}) + T(158, 24, 20, '74', '#f5f5f7') + T(206, 24, 20, '4A', '#7cc4ff'));
      [...'01001010'].forEach((b, i) => { const x = -102 + i * 29.2; P.front(x - 11, 62, 13.2, plate(22, 46, '#a9b2c0', 7)); P.box(x, b === '1' ? 38 : 18, 17, 20, 23, 9, b === '1' ? 'yellow' : 'dark', {r: 5, axis: 'z', bevel: 2.2, shadow: false}); });
    });
  },

  // sorted: shortest to tallest
  bars: P => {
    P.box(0, 0, 0, 244, 13, 84, 'dark', {r: 12, bevel: 3});
    [30, 54, 78, 108, 138, 176].forEach((h, i) => { const x = -95 + i * 38; P.box(x, 13, 0, 30, h, 34, i === 5 ? 'yellow' : i % 2 ? 'blue' : 'white', {r: 8, bevel: 3}); P.front(x - 15, 36, 17.2, T(15, 12, 15, [3, 7, 9, 14, 18, 23][i], i === 5 ? '#5a3500' : i % 2 ? '#fff' : '#1d1d1f', BIG)); });
  },

  // searching a row of cards
  search: P => {
    P.box(0, 0, 0, 262, 13, 70, 'dark', {r: 12, bevel: 3});
    [4, 9, 15, 23, 31, 42].forEach((n, i) => { const x = -100 + i * 40; P.at([x, 13, -4], {rx: -10}, () => { P.box(0, 0, 0, 34, 54, 5, n === 23 ? 'yellow' : 'white', {r: 5, axis: 'z', bevel: 1.4}); P.front(-17, 54, 2.6, T(17, 36, 21, n, n === 23 ? '#5a3500' : '#1d1d1f', BIG)); }); });
    P.at([22, 62, 48], {rz: -40}, () => {
      P.rod([[0, -62, 0], [0, -122, 0]], 10, 'blue'); P.rod([[0, -48, 0], [0, -60, 0]], 6, 'alu');
      P.at([0, 0, 0], {rz: 40}, () => { P.front(0, 0, 0, `<circle r="44" fill="#eaf4ff" opacity=".93"/>` + T(0, 21, 60, '23', '#0a5bd8', BIG) + `<path d="M-34 -14A37 37 0 0 1 -8 -36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`); });
      P.prism(circle(51), 'z', -6, 6, 'alu', {hole: circle(43), bevel: 2.5});
    });
  },

  // zip: two rows become pairs
  zip: P => {
    P.at([0, 4, 0], {rx: -14}, () => {
      const edge = (side, y) => side * (y < 86 ? 5 : 5 + (y - 86) ** 2 / 190);
      for (const [side, mat] of [[-1, 'blue'], [1, 'yellow']]) {
        const curve = Array.from({length: 13}, (_, i) => { const y = i * 17; return [edge(side, y), y]; });
        const far = side * 92, poly = side < 0 ? [[far, 0], [curve[0][0], 0], ...curve.slice(1), [far - 14, 204]] : [[far + 14, 204], ...[...curve].reverse(), [far, 0]];
        P.prism(side < 0 ? poly : poly.reverse().map(q => q).reverse(), 'z', -5, 3, mat, {rough: true, bevel: 0});
        P.front(0, 204, 3.2, `<path d="M${side * 76} 6V198" stroke="${side < 0 ? '#7db8ff' : '#a86a00'}" stroke-width="1.6" stroke-dasharray="5 5" opacity=".7"/>`);
      }
      for (let i = 0; i < 17; i++) for (const side of [-1, 1]) { const y = 5 + i * 11.6 + (side > 0 ? 5.8 : 0), x = edge(side, y); P.at([x - side * 1.5, y, 3], {rz: -side * Math.min(34, Math.max(0, (y - 86) * .42))}, () => P.box(0, -3.4, 0, 17, 6.8, 9, 'alu', {r: 2, axis: 'z', bevel: 1.4, shadow: false})); }
      P.prism([[-17, 72], [17, 72], [23, 112], [-23, 112]], 'z', 4, 19, 'white', {bevel: 3}); P.at([0, 76, 19], {rx: 6}, () => P.prism(roundRect(25, 66, 11).map(([x, y]) => [x, y - 24]), 'z', 0, 5, 'dark', {hole: circle(6).map(([x, y]) => [x, y - 44]), bevel: 1.6}));
    });
  },

  // a tally counter
  tally: P => {
    P.at([0, 96, 0], {}, () => {
      P.box(-84, -16, 0, 28, 32, 16, 'alu', {r: 14, axis: 'z', bevel: 2}); P.prism(circle(40).map(([x, y]) => [x, y + 0]), 'z', -40, -30, 'dark', {bevel: 2});
      P.at([0, 78, 0], {}, () => P.box(0, 0, 0, 30, 34, 22, 'dark', {r: 7, bevel: 3.5}));
      P.prism(circle(84), 'z', -26, 22, 'alu', {bevel: 9}); P.prism(circle(70), 'z', 22, 26, 'white', {bevel: 2.5, shadow: false});
      P.cyl(82, -8, -2, 12, 24, 'dark', 'x', {bevel: 2.5});
      P.front(-56, 26, 26.2, plate(112, 46, '#0d1117', 8) + [...'0042'].map((c, i) => `<rect x="${7 + i * 25}" y="6" width="23" height="34" rx="4" fill="${i === 3 ? '#ffbf1a' : '#f5f5f7'}"/>` + T(18.5 + i * 25, 32, 26, c, '#1d1d1f', BIG)).join('') + T(56, 74, 15, 'count', '#5c6470'));
    });
  },

  // dates
  calendar: P => {
    P.at([0, 0, -44], {rx: 16}, () => P.box(0, 0, 0, 168, 168, 5, 'navy', {r: 7, axis: 'z', bevel: 1.6})); P.box(0, 0, -4, 172, 7, 96, 'navy', {r: 4, bevel: 1.6});
    P.at([0, 6, 42], {rx: -16}, () => { P.box(4, -2, -4, 156, 150, 3, 'paper', {r: 4, axis: 'z', bevel: .8}); P.box(0, 0, 0, 160, 154, 4, 'white', {r: 5, axis: 'z', bevel: 1.2});
      P.front(-80, 154, 2.2, `<path d="M0 5a5 5 0 0 1 5-5H155a5 5 0 0 1 5 5V42H0Z" fill="#1c6fe6"/>` + T(80, 31, 24, 'FEB', '#fff', BIG) + T(80, 125, 90, '29', '#1d1d1f', {...BIG, extra: ' letter-spacing="-4"'}) + `<path d="M12 146H148" stroke="#d9dee7" stroke-width="2"/>`);
      for (let i = 0; i < 7; i++) P.rod([[-60 + i * 20, 148, 5], [-60 + i * 20, 164, 4], [-60 + i * 20, 166, -8]], 2.3, 'alu'); });
  },

  // raise: the emergency stop
  stop: P => {
    P.box(0, 0, 0, 164, 74, 130, 'yellow', {r: 16, bevel: 5});
    P.front(-60, 54, 65.4, plate(120, 34, '#1d1d1f', 7) + T(60, 24, 20, 'raise', '#ffd24a'));
    P.cyl(0, 74, 0, 52, 9, 'alu', 'y', {bevel: 3}); P.cyl(0, 83, 0, 25, 20, 'dark', 'y', {bevel: 0}); P.cyl(0, 101, 0, 46, 24, 'red', 'y', {bevel: 10});
    P.top(0, 125.2, 0, [0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-7 -27A28 28 0 0 1 17 -22L22 -28L25 -9L7 -13L12 -18A21 21 0 0 0 -6 -20Z" fill="#fff" opacity=".9"/>`).join(''));
  },

  // a tuple: a row that is locked
  locked: P => {
    P.box(0, 0, 0, 214, 13, 92, 'dark', {r: 12, bevel: 3});
    ['3', '7', '5'].forEach((c, i) => tile(P, -64 + i * 64, 24, -14, 58, c, i % 2 ? 'white' : 'blue', i % 2 ? '#1d1d1f' : '#fff'));
    P.box(0, 13, -14, 200, 11, 50, 'ink', {r: 4, bevel: 0, shadow: false}); P.box(0, 13, 22, 206, 15, 7, 'alu', {r: 3, axis: 'z', bevel: 1.8});
    P.rod([[-10, 34, 34], [-10, 42, 34], [-7, 49, 34], [0, 52, 34], [7, 49, 34], [10, 42, 34], [10, 34, 34]], 3.8, 'alu');
    P.box(0, 2, 34, 40, 33, 15, 'yellow', {r: 7, axis: 'z', bevel: 3}); P.front(0, 21, 41.8, '<circle r="4" fill="#5a3500"/><path d="M-2.4 2H2.4L3.6 13H-3.6Z" fill="#5a3500"/>');
  },

  // sets: two rings and what they share
  venn: P => {
    P.box(0, 0, 0, 262, 11, 158, 'dark', {r: 22, bevel: 3});
    const ring = (x, y, mat) => P.at([x, y, 0], {}, () => P.prism(circle(66), 'y', 0, 11, mat, {hole: circle(56), bevel: 2.4}));
    ring(-44, 11, 'blue'); ring(44, 17, 'yellow');
    for (const [x, z, m] of [[-82, -14, 'blue'], [-66, 26, 'blue'], [82, -18, 'yellow'], [70, 24, 'yellow'], [0, -18, 'white'], [2, 24, 'white']]) P.ball(x, 28, z, 16, m);
  },

  // an f-string: a sign with a slot for the value
  stencil: P => {
    P.box(0, 0, 0, 226, 13, 74, 'dark', {r: 12, bevel: 3});
    P.box(0, 13, -8, 206, 96, 9, 'blue', {r: 10, axis: 'z', bevel: 3}); P.front(-86, 78, -3.3, T(0, 0, 38, 'Hi', '#fff', {...BIG, anchor: 'start'})); P.front(-18, 88, -3.3, plate(104, 58, '#0a2f78', 7));
    P.at([34, 52, 6], {rz: -5}, () => { P.box(0, 0, 0, 96, 50, 9, 'yellow', {r: 7, axis: 'z', bevel: 2.6}); P.front(0, 16, 4.8, T(0, 0, 30, 'Sam', '#5a3500', BIG)); });
    P.front(-86, 40, -3.3, T(0, 0, 17, '{name}', '#bcd8ff', {anchor: 'start'}));
  },

  // JSON: keys and values between braces
  braces: P => {
    P.box(0, 0, 0, 236, 13, 84, 'dark', {r: 12, bevel: 3});
    const curl = s => [[22, 128], [10, 126], [2, 116], [2, 90], [-2, 80], [-14, 73], [-2, 66], [2, 56], [2, 30], [10, 20], [22, 18]].map(([x, y]) => [s * (-88 + x), y, 0]);
    P.rod(curl(1), 7.5, 'blue');
    for (const [y, k, v, m, ink] of [[76, 'id', '7', 'yellow', '#5a3500'], [24, 'ok', 'true', 'blue', '#fff']]) { P.box(-28, y, 0, 52, 40, 24, 'white', {r: 7, axis: 'z', bevel: 2.6}); P.front(-28, y + 14, 12.2, T(0, 0, 20, k)); P.box(32, y, 0, 60, 40, 24, m, {r: 7, axis: 'z', bevel: 2.6}); P.front(32, y + 14, 12.2, T(0, 0, 20, v, ink)); }
    P.rod(curl(-1), 7.5, 'blue');
  },

  // assert: both sides must balance
  scale: P => {
    P.box(0, 0, 0, 120, 14, 78, 'dark', {r: 14, bevel: 3.4}); P.box(0, 14, 0, 15, 132, 15, 'alu', {r: 4});
    P.rod([[-94, 140, 6], [94, 140, 6]], 6, 'blue'); P.prism(circle(15).map(([x, y]) => [x, y + 140]), 'z', 2, 18, 'yellow', {bevel: 3});
    for (const [x, t, m, ink] of [[-94, '2+2', 'white', '#1d1d1f'], [94, '4', 'yellow', '#5a3500']]) {
      P.rod([[x, 138, 6], [x - 34, 62, 6]], 1.6, 'alu'); P.rod([[x, 138, 6], [x + 34, 62, 6]], 1.6, 'alu'); P.cyl(x, 54, 6, 42, 9, 'blue', 'y', {bevel: 3});
      P.box(x, 63, 6, 52, 42, 34, m, {r: 8, axis: 'z', bevel: 3}); P.front(x, 77, 23.3, T(0, 0, t.length > 1 ? 21 : 30, t, ink, BIG));
    }
  },

  // a filter: only some of them get through
  sieve: P => {
    P.box(0, 0, 0, 176, 12, 132, 'dark', {r: 18, bevel: 3}); for (const [x, z] of [[-34, 6], [4, 26], [40, 2]]) P.ball(x, 27, z, 15, 'yellow');
    for (const [x, z] of [[-70, -44], [70, -44]]) P.box(x, 12, z, 9, 78, 9, 'alu', {r: 3});
    P.cyl(0, 88, 0, 84, 16, 'blue', 'y', {bevel: 4}); P.top(0, 104.2, 0, '<circle r="72" fill="#0a2f78"/>' + Array.from({length: 9}, (_, i) => `<path d="M${-60 + i * 15} ${-N(Math.sqrt(4900 - (60 - i * 15) ** 2))}V${N(Math.sqrt(4900 - (60 - i * 15) ** 2))}M${-N(Math.sqrt(4900 - (60 - i * 15) ** 2))} ${-60 + i * 15}H${N(Math.sqrt(4900 - (60 - i * 15) ** 2))}" stroke="#7db8ff" stroke-width="2"/>`).join(''));
    for (const [x, z] of [[-34, -26], [26, -32], [-6, 6], [42, 14], [-40, 26]]) P.ball(x, 124, z, 19, 'white', false);
    for (const [x, z] of [[-60, 56], [60, 56]]) P.box(x, 12, z, 9, 76, 9, 'alu', {r: 3});
  },

  // passed
  trophy: P => {
    P.box(0, 0, 0, 112, 30, 92, 'dark', {r: 12, bevel: 3.4}); P.front(-34, 23, 46.4, plate(68, 16, '#ffbf1a', 3)); P.cyl(0, 30, 0, 34, 9, 'yellow', 'y', {bevel: 3}); P.cyl(0, 39, 0, 12, 32, 'yellow', 'y', {bevel: 0, shadow: false});
    for (const s of [-1, 1]) P.rod([[s * 48, 158, 0], [s * 74, 154, 0], [s * 80, 134, 0], [s * 68, 112, 0], [s * 40, 98, 0]], 6, 'yellow');
    const r = t => 14 + 44 * Math.pow(t, .48); for (let i = 0; i < 24; i++) P.prism(circle(r(i / 23)), 'y', 70 + i * 4, 74.6 + i * 4, 'yellow', {bevel: 0, shadow: i % 6 === 5});
    P.cyl(0, 166, 0, 62, 8, 'yellow', 'y', {bevel: 3}); P.top(0, 174.2, 0, '<circle r="52" fill="#8a5600"/>');
  },

  primes: P => OBJECTS.grid(P, [1, 2, 4, 6]),

  laptop: P => {
    P.at([0, 9, -56], {rx: -12}, () => { P.box(0, 0, 0, 232, 152, 7, 'alu', {r: 10, axis: 'z', bevel: 2.4}); P.front(-109, 144, 3.7, plate(218, 134, '#0b0e14', 6) + ['<tspan fill="#ff7ab8">for</tspan> n <tspan fill="#ff7ab8">in</tspan> range(3):', '    print(n, "hi")', '', '0 hi', '1 hi', '2 hi'].map((l, i) => T(16, 27 + i * 18, 14, l, i < 2 ? '#f5f5f7' : '#ffd24a', {anchor: 'start', w: 500, extra: ` xml:space="preserve" class="pq-type" style="--l:${i}"`})).join('')); });
    P.box(0, 0, 14, 236, 9, 146, 'alu', {r: 12, bevel: 2.6}); P.top(-104, 9.1, -46, plate(208, 68, '#23262d', 6) + Array.from({length: 4}, (_, r) => Array.from({length: 12}, (_, c) => `<rect x="${5 + c * 16.6}" y="${5 + r * 15}" width="14.4" height="12.6" rx="2.6" fill="${r === 3 && c > 2 && c < 9 ? '#3b404a' : '#3b404a'}"/>`).join('')).join('') + `<rect x="64" y="78" width="80" height="44" rx="6" fill="#8d96a4" opacity=".55"/>`);
  },

  clipboard: P => P.at([0, 4, 0], {rx: -15}, () => {
    P.box(0, 0, 0, 168, 214, 8, 'blue', {r: 14, axis: 'z', bevel: 2.8}); P.box(3, 12, 6, 142, 178, 3, 'paper', {r: 3, axis: 'z', bevel: .8}); P.box(0, 14, 8, 142, 178, 2, 'white', {r: 3, axis: 'z', bevel: .6});
    P.front(-71, 192, 9.2, [['x ← 0', 40], ['REPEAT', 66], ['  x ← x + 2', 92], ['UNTIL x > 9', 118], ['OUTPUT x', 144]].map(([l, y], i) => T(12, y, 17.5, l, i === 1 || i === 3 ? '#0a5bd8' : '#1d1d1f', {anchor: 'start', extra: ' xml:space="preserve"'})).join(''));
    P.box(0, 188, 10, 74, 24, 14, 'alu', {r: 8, axis: 'z', bevel: 3}); P.box(0, 208, 8, 32, 16, 12, 'alu', {r: 8, axis: 'z', bevel: 2.4});
  }),

  gauge: P => {
    P.box(0, 0, -4, 128, 16, 86, 'dark', {r: 16, bevel: 4}); P.box(0, 14, -14, 40, 34, 26, 'alu', {r: 6});
    P.at([0, 122, 0], {}, () => { P.prism(circle(96), 'z', -22, 14, 'blue', {bevel: 7}); P.prism(circle(82), 'z', 14, 16, 'white', {bevel: 1, shadow: false});
      const tick = (a, r0, r1, w, c) => { const t = a * Math.PI / 180; return `<path d="M${N(r0 * Math.cos(t))} ${N(-r0 * Math.sin(t))}L${N(r1 * Math.cos(t))} ${N(-r1 * Math.sin(t))}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
      const arc = (a, b, c) => { const p = t => `${N(64 * Math.cos(t * Math.PI / 180))} ${N(-64 * Math.sin(t * Math.PI / 180))}`; return `<path d="M${p(a)}A64 64 0 0 1 ${p(b)}" fill="none" stroke="${c}" stroke-width="13"/>`; };
      P.front(0, 0, 16.2, arc(215, 140, '#c4ccd8') + arc(137, 58, '#7db8ff') + arc(55, -35, '#ffbf1a') + Array.from({length: 11}, (_, i) => tick(215 - i * 25, 47, i % 5 ? 52 : 55, i % 5 ? 2.4 : 4, '#4a515d')).join('') + tick(48, -14, 60, 6, '#dd2c3b') + T(0, 50, 19, 'level', '#5c6470'));
      P.prism(circle(11), 'z', 16, 24, 'dark', {bevel: 3, shadow: false}); });
  },

  safe: P => {
    for (const x of [-66, 66]) P.box(x, 0, 30, 26, 12, 26, 'dark', {r: 5});
    P.box(0, 10, 0, 188, 178, 124, 'navy', {r: 14, bevel: 5}); P.box(0, 28, 63, 152, 142, 8, 'blue', {r: 10, axis: 'z', bevel: 3.4});
    P.at([-20, 108, 67], {}, () => { P.prism(circle(43), 'z', 0, 6, 'white', {bevel: 2, shadow: false}); P.front(0, 0, 6.2, Array.from({length: 40}, (_, i) => `<path transform="rotate(${i * 9})" d="M0 -38V${i % 5 ? -34 : -30}" stroke="#4a515d" stroke-width="1.8"/>`).join('')); P.prism(circle(24), 'z', 6, 20, 'alu', {bevel: 4, shadow: false}); P.front(0, 0, 20.2, '<path d="M0 -20V-8" stroke="#dd2c3b" stroke-width="4" stroke-linecap="round"/>'); });
    P.at([50, 108, 67], {}, () => { P.prism(circle(9), 'z', 0, 12, 'alu', {bevel: 2}); P.at([0, 0, 12], {rz: -28}, () => P.box(0, -26, 4, 11, 52, 9, 'yellow', {r: 5, axis: 'z', bevel: 2.5})); });
    P.front(-60, 44, 67.2, T(0, 6, 15, 'def solve():', '#cfe2ff', {anchor: 'start'}));
  },

  quiz: P => {
    P.at([0, 6, 10], {rx: -58}, () => { P.box(0, -10, 0, 236, 160, 26, 'white', {r: 24, axis: 'z', bevel: 6});
      [['A', -54, 104, 'blue', '#fff'], ['B', 54, 104, 'yellow', '#5a3500'], ['C', -54, 36, 'blue', '#fff'], ['D', 54, 36, 'blue', '#fff']].forEach(([l, x, y, mat, ink]) => { const z = l === 'B' ? 5 : 12; P.box(x, y - 27, 13, 96, 56, 4, 'dark', {r: 17, axis: 'z', bevel: 1.4, shadow: false}); P.box(x, y - 23, 13 + z / 2, 86, 47, z + 2, mat, {r: 14, axis: 'z', bevel: 4, shadow: false}); P.front(x, y, 14.6 + z, T(0, 13, 36, l, ink, BIG)); }); });
  },

  joystick: P => {
    P.box(0, 0, 0, 206, 44, 138, 'blue', {r: 26, bevel: 6}); P.box(0, 44, 0, 180, 5, 114, 'navy', {r: 18, bevel: 2});
    P.cyl(-42, 49, -6, 32, 8, 'dark', 'y', {bevel: 4}); P.rod([[-42, 56, -6], [-34, 128, -6]], 7, 'alu'); P.ball(-33, 142, -6, 27, 'yellow');
    P.cyl(38, 49, 24, 17, 9, 'white', 'y', {bevel: 4}); P.cyl(66, 49, -20, 17, 9, 'red', 'y', {bevel: 4});
  },

  chip: P => {
    for (let i = 0; i < 6; i++) { P.box(-58 + i * 23, 0, -84, 10, 6, 26, 'yellow', {r: 1.5, bevel: 1}); P.box(-84, 0, -58 + i * 23, 26, 6, 10, 'yellow', {r: 1.5, bevel: 1}); }
    for (let i = 5; i >= 0; i--) { P.box(84, 0, 57 - i * 23, 26, 6, 10, 'yellow', {r: 1.5, bevel: 1}); } P.box(0, 3, 0, 160, 24, 160, 'dark', {r: 9, bevel: 4}); for (let i = 0; i < 6; i++) P.box(-58 + i * 23, 0, 84, 10, 6, 26, 'yellow', {r: 1.5, bevel: 1});
    P.box(0, 27, 0, 104, 6, 104, 'alu', {r: 8, bevel: 2.4}); P.top(0, 33.2, 0, T(0, 2, 28, '0478', '#1d1d1f', BIG) + T(0, 26, 15, 'CS', '#4a515d'));
  },

  // input(): a key to press
  key: P => {
    P.box(0, 0, 0, 176, 24, 150, 'dark', {r: 20, bevel: 5}); P.at([0, 24, 0], {}, () => { for (let i = 0; i < 4; i++) P.prism(roundRect(144 - i * 5, 118 - i * 5, 18), 'y', i * 11, i * 11 + 11.5, 'white', {bevel: i === 3 ? 5 : 0}); });
    P.top(0, 68.2, 0, T(0, -8, 24, 'input()') + `<path d="M34 12V30H-26M-26 30l13 -11M-26 30l13 11" fill="none" stroke="#0a5bd8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);
  },

  // a dictionary: every value has its key
  tag: P => {
    P.box(0, 0, 0, 214, 13, 78, 'dark', {r: 12, bevel: 3});
    for (const [x, k, v, mat, ink] of [[-54, 'name', 'Sam', 'blue', '#fff'], [54, 'age', '15', 'yellow', '#5a3500']]) { P.box(x, 13, 0, 86, 74, 40, mat, {r: 10, axis: 'z', bevel: 4}); P.front(x - 43, 87, 20.2, T(43, 48, 32, v, ink, BIG)); P.rod([[x, 86, 0], [x, 108, 0]], 3, 'alu'); P.box(x, 106, 0, 78, 36, 6, 'white', {r: 8, axis: 'z', bevel: 1.8}); P.front(x - 39, 142, 3.2, T(39, 25, 20, k)); }
  },

  // an object made from its class
  mould: P => {
    P.box(-6, 0, -34, 200, 128, 26, 'navy', {r: 12, axis: 'z', bevel: 4});
    P.front(-106, 128, -20.8, `<path d="M24 100V44L52 24L80 44V100Z" fill="none" stroke="#9cc6ff" stroke-width="3" stroke-dasharray="7 5"/><path d="M24 44H80M52 24V100" stroke="#9cc6ff" stroke-width="1.4" opacity=".7"/>` + T(100, 50, 20, 'class', '#ff9ccb', {anchor: 'start'}) + T(100, 76, 20, 'House', '#fff', {anchor: 'start'}));
    for (const [x, z, mat] of [[52, 34, 'yellow'], [-30, 52, 'white']]) P.at([x, 0, z], {}, () => { P.box(0, 0, 0, 54, 44, 44, mat, {r: 4, bevel: 2}); P.prism([[-32, 42], [32, 42], [0, 70]], 'z', -26, 26, 'blue', {bevel: 2}); P.front(-9, 26, 22.2, plate(18, 26, '#12387f', 3)); });
  },

  // a cipher wheel
  cipher: P => {
    const A = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], ring = (r, size, fill, turn) => A.map((c, i) => `<g transform="rotate(${N(i * 360 / 26 + turn)})">${T(0, -r, size, c, fill, BIG)}</g>`).join('');
    P.at([0, 6, 0], {rx: -30}, () => P.at([0, 104, 0], {}, () => { P.prism(circle(104), 'z', -9, 4, 'white', {bevel: 4}); P.front(0, 0, 4.2, ring(84, 17, '#1d1d1f', 0)); P.prism(circle(76), 'z', 4, 14, 'blue', {bevel: 3.4}); P.front(0, 0, 14.2, ring(56, 15, '#fff', -3 * 360 / 26)); P.prism(circle(24), 'z', 14, 24, 'yellow', {bevel: 4, shadow: false}); P.front(0, 0, 24.2, T(0, 8, 22, '+3', '#5a3500', BIG)); }));
  },

  // brackets that match
  brackets: P => {
    P.box(0, 0, 0, 236, 13, 84, 'dark', {r: 12, bevel: 3});
    const sq = s => [[s * 0, 0], [s * 34, 0], [s * 34, 15], [s * 16, 15], [s * 16, 105], [s * 34, 105], [s * 34, 120], [0, 120]], order = (s, q) => s > 0 ? q : [...q].reverse();
    P.at([-96, 14, 0], {}, () => P.prism(order(1, sq(1)), 'z', -14, 14, 'blue', {rough: true, bevel: 0}));
    P.at([-40, 14, 0], {s: .74}, () => P.prism(order(1, sq(1)), 'z', -18, 18, 'yellow', {rough: true, bevel: 0})); P.ball(0, 40, 0, 17, 'white');
    P.at([40, 14, 0], {s: .74}, () => P.prism(order(-1, sq(-1)), 'z', -18, 18, 'yellow', {rough: true, bevel: 0}));
    P.at([96, 14, 0], {}, () => P.prism(order(-1, sq(-1)), 'z', -14, 14, 'blue', {rough: true, bevel: 0}));
  },

  // a table of cubes; one of them different
  grid: (P, odd = [2]) => { P.box(0, 0, 0, 176, 12, 176, 'dark', {r: 14, bevel: 3}); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const i = r * 3 + c, up = odd.includes(i); P.box(-51 + c * 51, 12, -51 + r * 51, 43, up ? 72 : 40, 43, up ? 'yellow' : r % 2 === c % 2 ? 'blue' : 'white', {r: 7, bevel: 3}); } },
  matrix: P => { P.box(0, 0, 0, 236, 12, 90, 'dark', {r: 12, bevel: 3}); [[1, 2, 3], [4, 5, 6]].reverse().forEach((row, r) => row.forEach((n, c) => tile(P, -58 + c * 58, 12 + r * 52, -8, 50, n, r ? 'blue' : 'yellow', r ? '#fff' : '#5a3500'))); },
  // letter blocks
  palindrome: P => { P.box(0, 0, 0, 256, 12, 74, 'dark', {r: 12, bevel: 3}); [...'LEVEL'].forEach((c, i) => tile(P, -96 + i * 48, 12, 0, 43, c, i === 2 ? 'yellow' : i % 4 ? 'white' : 'blue', i === 2 ? '#5a3500' : i % 4 ? '#1d1d1f' : '#fff')); },
  anagram: P => { [['T', -62, 0, -30, 14, 'white'], ['E', 26, 0, -36, -12, 'blue'], ['A', -74, 0, 44, -10, 'yellow'], ['S', 58, 0, 34, 16, 'white']].forEach(([c, x, y, z, a, m]) => P.at([x, y, z], {ry: a}, () => tile(P, 0, 0, 0, 58, c, m, m === 'blue' ? '#fff' : m === 'yellow' ? '#5a3500' : '#1d1d1f'))); P.at([-16, 58, -34], {ry: 8, rz: 0}, () => tile(P, 0, 0, 0, 58, 'R', 'white')); },
  growth: P => { P.box(0, 0, 0, 250, 13, 84, 'dark', {r: 12, bevel: 3}); [1, 1, 2, 3, 5, 8].forEach((n, i) => { const x = -98 + i * 39.5; for (let k = 0; k < n; k++) P.box(x, 13 + k * 23, 0, 33, 22, 33, i % 2 ? 'yellow' : 'blue', {r: 6, bevel: 2.4}); }); },
  dice: P => { const pips = l => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#1d1d1f"/>`).join(''); const die = (m, f, t) => { P.box(0, 0, 0, 84, 84, 84, m, {r: 15, axis: 'z', bevel: 6}); P.front(-42, 84, 42.2, pips(f)); P.top(-42, 84.2, -42, pips(t)); }; const five = [[22, 22], [62, 22], [42, 42], [22, 62], [62, 62]], two = [[24, 60], [60, 24]], one = [[42, 42]]; P.at([54, 0, -34], {ry: 14}, () => die('yellow', two, five)); P.at([-52, 0, 28], {ry: -12}, () => die('white', five, one)); },
  maths: P => { P.at([0, 6, 10], {rx: -48}, () => { P.box(0, -6, 0, 158, 206, 22, 'white', {r: 20, axis: 'z', bevel: 5}); P.front(-64, 188, 11.2, plate(128, 44, '#0d1117', 8) + T(116, 31, 26, '7 % 3', '#ffd24a', {anchor: 'end'})); [['7', '8', '9', '/'], ['4', '5', '6', '*'], ['1', '2', '3', '-'], ['0', '.', '=', '+']].forEach((row, r) => row.forEach((c, k) => { const x = -48 + k * 32, y = 110 - r * 32, m = k === 3 ? 'blue' : c === '=' ? 'yellow' : 'dark'; P.box(x, y, 13, 26, 26, 9, m, {r: 8, axis: 'z', bevel: 2.6, shadow: false}); P.front(x, y + 13, 17.7, T(0, 6, 17, c, c === '=' ? '#5a3500' : '#fff', BIG)); })); }); },
  hello: P => { P.at([0, 0, 0], {}, () => { P.box(0, 0, -6, 90, 10, 66, 'alu', {r: 12, bevel: 3}); P.box(0, 8, -14, 26, 40, 10, 'alu', {r: 4}); P.box(0, 40, 0, 226, 146, 16, 'dark', {r: 12, axis: 'z', bevel: 3}); P.front(-105, 178, 8.2, plate(210, 130, '#0b0e14', 5) + T(16, 38, 17, '<tspan fill="#7cc4ff">print</tspan>(<tspan fill="#ffd24a">"Hello"</tspan>)', '#f5f5f7', {anchor: 'start'}) + '<path d="M0 62H210" stroke="#2b2f37" stroke-width="1.5"/>' + T(16, 98, 28, 'Hello', '#fff', {...BIG, anchor: 'start'}) + '<rect x="94" y="77" width="3.4" height="26" fill="#ffbf1a"/>'); }); }
};

export const names = Object.keys(OBJECTS);
const VIEW = {locked: {yaw: 26, pitch: 24}, venn: {yaw: 24, pitch: 42}, stencil: {yaw: 24, pitch: 16}, braces: {yaw: 22, pitch: 14}, scale: {yaw: 24, pitch: 16}, sieve: {yaw: 28, pitch: 26}, trophy: {yaw: 26, pitch: 16}, primes: {yaw: 34, pitch: 38},
  cabinet: {yaw: 34, pitch: 16}, points: {yaw: 28, pitch: 34}, nest: {yaw: 34, pitch: 34}, wheel: {yaw: 26, pitch: 12}, slice: {yaw: 22, pitch: 20}, bits: {yaw: 16, pitch: 16}, grid: {yaw: 34, pitch: 38}, chip: {yaw: 34, pitch: 42},
  zip: {yaw: 20, pitch: 12}, search: {yaw: 14, pitch: 16}, laptop: {yaw: 24, pitch: 22}, hello: {yaw: 22, pitch: 12}, calendar: {yaw: 28, pitch: 14}, clipboard: {yaw: 24, pitch: 12}, gauge: {yaw: 24, pitch: 12}, tally: {yaw: 24, pitch: 12}, cogs: {yaw: 24, pitch: 14},
  cipher: {yaw: 18, pitch: 16}, key: {yaw: 30, pitch: 36}, quiz: {yaw: 26, pitch: 22}, toggle: {yaw: 26, pitch: 28}, maths: {yaw: 24, pitch: 18}, joystick: {yaw: 30, pitch: 24}, stop: {yaw: 32, pitch: 26}, palindrome: {yaw: 20, pitch: 18}, matrix: {yaw: 24, pitch: 16}, bars: {yaw: 24, pitch: 16}, growth: {yaw: 24, pitch: 16}};
const kept = new Map();
let copies = 0;
export function art(name, {soft = true} = {}) {
  const key = name + soft;
  if (!kept.has(key)) { const P = pen({...VIEW[name], soft}); (OBJECTS[name] ?? OBJECTS.box)(P); kept.set(key, P.svg()); }
  return kept.get(key).replaceAll('§', `pqa${++copies}-`);
}


/* ---------- which object stands for what ---------- */
export const UNIT_ART = ['hello', 'wheel', 'toggle', 'slice', 'cogs', 'module', 'nest', 'tickets', 'scale', 'bits', 'bars', 'files', 'zip', 'tally', 'calendar', 'stop'];
const LESSON_ART = {
  hello: 'hello', variables: 'box', maths: 'maths', conditions: 'points', loops: 'wheel', lists: 'cabinet', functions: 'machine', dictionary: 'tag',
  strings: 'anagram', project: 'key', while: 'wheel', booleans: 'toggle', tuples: 'locked', sets: 'venn', slicing: 'slice', fstrings: 'stencil',
  'nested-loops': 'cogs', sorting: 'bars', comprehensions: 'grid', exceptions: 'stop', modules: 'module', randomness: 'dice', enumerate: 'tally', zip: 'zip',
  'sets-advanced': 'venn', recursion: 'nest', classes: 'mould', inheritance: 'mould', lambda: 'machine', generators: 'tickets', regex: 'search', json: 'braces',
  testing: 'scale', csv: 'matrix', 'binary-search': 'search', 'type-hints': 'box', bitwise: 'bits', 'binary-convert': 'bits', 'hex-convert': 'bits', 'format-round': 'gauge',
  'sorting-key': 'bars', 'any-all': 'toggle', 'lambda-func': 'machine', 'dict-comprehension': 'tag', 'regex-intro': 'search', 'classes-init': 'mould', 'file-like': 'files', 'binary-search-idea': 'search',
  'enumerate-plus': 'tally', 'zip-plus': 'zip', 'unpack-plus': 'locked', 'round-plus': 'gauge', 'min-max-plus': 'bars', 'string-count-plus': 'tally', 'counter-plus': 'tally', 'json-load-plus': 'braces',
  'json-write-plus': 'braces', 'date-plus': 'calendar', 'combinations-plus': 'anagram', 'binary-convert-plus': 'bits', 'hex-convert-plus': 'bits', 'filter-comprehension-plus': 'sieve', 'pathlib-plus': 'files', 'exceptions-plus': 'stop'
};
const QUEST_ART = {'q-factorial': 'nest', 'q-palindrome': 'palindrome', 'q-prime': 'primes', 'q-anagrams': 'anagram', 'q-frequency': 'tally', 'q-fibonacci': 'growth',
  'q-merge': 'zip', 'q-caesar': 'cipher', 'q-matrix': 'matrix', 'q-binary': 'search', 'q-balance': 'brackets', 'q-unique': 'grid'};
export const TOPIC_ART = {basics: 'hello', control: 'points', collections: 'cabinet', functions: 'machine', algorithms: 'bars', igcse: 'chip'};
export const lessonArt = id => LESSON_ART[id] ?? 'laptop';
export const questArt = id => QUEST_ART[id] ?? 'safe';

/* A drawing as a picture. The page is written with an empty one, and each is drawn only when it comes near the screen
   (about 3 ms each), once: later copies share the same picture. */
const pictures = new Map();
const blank = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 4 3%22/%3E';
export const pic = (name, cls = '') => `<img class="pq-pic ${cls}" src="${pictures.get(name) ?? blank}" ${pictures.has(name) ? '' : `data-art="${name}" `}alt="" decoding="async" draggable="false">`;
// The top of a page: its own object in front, with the one before it and the one after it (or two that go with it) standing by.
export const stage = names => `<div class="pq-stage" aria-hidden="true">${names.map((n, i) => n ? pic(n, i === 1 ? 'is-own' : 'is-by') : '<span></span>').join('')}</div>`;
function picture(name) {
  if (!pictures.has(name)) pictures.set(name, URL.createObjectURL(new Blob([art(name).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')], {type: 'image/svg+xml'})));
  return pictures.get(name);
}
export function watchPictures(root) {
  const draw = img => { img.src = picture(img.dataset.art); img.removeAttribute('data-art'); };
  const near = 'IntersectionObserver' in window ? new IntersectionObserver(seen => { for (const {isIntersecting, target} of seen) if (isIntersecting) { near.unobserve(target); if (target.dataset.art) draw(target); } }, {rootMargin: '500px'}) : null;
  const look = () => { for (const img of root.querySelectorAll('img[data-art]:not([data-seen])')) { img.dataset.seen = ''; if (near) near.observe(img); else draw(img); } };
  new MutationObserver(look).observe(root, {childList: true, subtree: true});
  look();
}
