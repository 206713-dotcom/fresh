// PE Training Ground: the drawings. Everything is SVG made in code.
//   figure()  an athlete in any pose, from one set of body proportions (also as a skeleton or as muscles)
//   scene(id) the picture of a topic, 400 x 240; its ground and sky run on past the edges, so it also fills a wide header
//   stadium() the home page's stadium, whose lanes are the topics
const rad = Math.PI / 180, f1 = (v) => +v.toFixed(1);
const at = (a, len, deg) => [a[0] + len * Math.sin(deg * rad), a[1] + len * Math.cos(deg * rad)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// a smooth closed line through points
function smooth(p) {
  const n = p.length; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return d + 'Z';
}
const wAt = (w, t) => { const x = Math.max(0, Math.min(1, t)) * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
// outline of a limb from a to b; A and B are its half widths on the two sides; t0 to t1 takes a part of it (a sleeve, a sock)
function limb(a, b, A, B, { t0 = 0, t1 = 1, grow = 0, half = 0, blunt = 0 } = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L], u = [dx / L, dy / L], S = 6, l = [], r = [];
  for (let i = 0; i <= S; i++) {
    const t = t0 + (t1 - t0) * i / S, c = mix(a, b, t), wa = wAt(A, t) + grow, wb = wAt(B, t) + grow;
    l.push(half < 0 ? [c[0] - n[0] * wb * .15, c[1] - n[1] * wb * .15] : [c[0] + n[0] * wa, c[1] + n[1] * wa]);
    r.push(half > 0 ? [c[0] + n[0] * wa * .15, c[1] + n[1] * wa * .15] : [c[0] - n[0] * wb, c[1] - n[1] * wb]);
  }
  if (blunt) return 'M' + [...l, ...r.reverse()].map((p) => p.map(f1).join(' ')).join('L') + 'Z';
  const e0 = mix(l[0], r[0], .5), e1 = mix(l[S], r[S], .5), k0 = Math.hypot(l[0][0] - r[0][0], l[0][1] - r[0][1]) * .36, k1 = Math.hypot(l[S][0] - r[S][0], l[S][1] - r[S][1]) * .36;
  return smooth([...l, [e1[0] + u[0] * k1, e1[1] + u[1] * k1], ...r.reverse(), [e0[0] - u[0] * k0, e0[1] - u[1] * k0]]);
}
const W = {
  thigh: [[6.6, 6.2, 5.2, 4.1, 3.5], [6, 6.5, 5.9, 4.8, 3.7]], shank: [[3.4, 5, 4.4, 2.6, 1.9], [3.5, 3.1, 2.8, 2.2, 1.8]],
  upper: [[3.9, 3.7, 3.3, 2.7, 2.3], [3.7, 3.5, 3.6, 2.9, 2.3]], fore: [[2.4, 3, 2.6, 1.9, 1.6], [2.4, 2.9, 2.3, 1.8, 1.5]],
  torso: [[6.4, 5.7, 6.3, 7.9, 7.4, 4], [6.6, 5.5, 6, 7.1, 6.6, 3.6]], hand: [[1.6, 2.2, 2, 1.1], [1.6, 2.3, 1.9, .9]],
};
export const SKIN = { a: ['#7b4a2f', '#5b3221'], b: ['#a8683f', '#81482a'], c: ['#cf9566', '#a96f47'], d: ['#eebf98', '#cb9068'] };
const HAIR = '#231a1e';
const LIGHT = [-.55, -.83];

const FACE = 'M-2.6 -5.4C-6.2 -7.6 -6.6 -14 -3 -16.5C0 -18.2 4.5 -17 5.2 -13.6C5.4 -12.5 5.2 -11.7 5.6 -10.9L6.9 -9C7.1 -8.5 6.7 -8.3 6.1 -8.2C6.3 -7.5 6.1 -7.1 5.8 -6.7C6 -5.5 5.4 -4.5 4 -4.3C2.4 -4.1 .8 -4.7 -.3 -5.4Z';
const HAIRS = {
  short: `<path d="M-3.2 -6.8C-7.2 -9 -7.2 -15.2 -3.2 -17.4C.8 -19.3 5.5 -17.7 5.5 -13.4C3.6 -14.7 1.4 -14.4 .8 -12.4C.3 -11.2 -.6 -12 -1.3 -10.8C-1.9 -9.4 -2.2 -7.8 -3.2 -6.8Z"/>`,
  afro: `<path d="M-3 -6.4C-8.6 -7.4 -10.4 -14.8 -6.2 -18.8C-2 -22.4 5.6 -21 6.8 -15.6C7 -14.4 6.6 -13.6 5.4 -13C3.6 -14.4 1.4 -14 .8 -12.2C.3 -11 -.6 -11.8 -1.3 -10.6C-1.9 -9.2 -2 -7.6 -3 -6.4Z"/>`,
  bun: `<circle cx="-6.8" cy="-14.6" r="3.2"/>`, pony: `<path d="M-5 -14.6C-9 -17 -13.6 -14 -16.4 -9.6C-13.6 -11 -12.6 -10.8 -11.6 -9.4C-10.4 -11.6 -8 -12 -5.2 -11.4Z"/>`,
};
function head(o, c) {
  const hc = o.hairCol || HAIR, k = o.hair || 'short';
  if (o.front) {
    const hair = k === 'scarf' ? `<path d="M0 -18C-7.4 -18 -7.6 -10 -6.4 -4.4L-5.4 1.5H5.4L6.4 -4.4C7.6 -10 7.4 -18 0 -18Z" fill="${hc}"/><ellipse cx="0" cy="-9.6" rx="4.5" ry="5.6" fill="${c[0]}"/>`
      : `<path d="M-5.3 -9.6C-7.4 -18.6 7.4 -18.6 5.3 -9.6C4.6 -13.4 2.4 -14.2 0 -14.2C-2.4 -14.2 -4.6 -13.4 -5.3 -9.6Z" fill="${hc}"/>${k === 'bun' ? `<circle cx="0" cy="-18.4" r="3.2" fill="${hc}"/>` : ''}`;
    return `<ellipse cx="0" cy="-10" rx="5.2" ry="6.7" fill="${c[0]}"/><path d="M0 -16.6A5.2 6.7 0 0 1 0 -3.4Q2.6 -10 0 -16.6Z" fill="${c[1]}" opacity=".45"/>${hair}
      <path d="M-2.9 -10h1.7M1.2 -10h1.7" stroke="#201418" stroke-width=".9" stroke-linecap="round"/><path d="M-1.6 -6.2Q0 -5.4 1.6 -6.2" fill="none" stroke="${c[1]}" stroke-width=".8" stroke-linecap="round"/>`;
  }
  let hair;
  if (k === 'scarf') hair = `<path d="M-3 1.6C-8.6 -4 -8.6 -15.4 -3.4 -18C1 -19.8 6 -17.6 5.8 -13.6C3 -14 1.4 -10.4 1.8 -7C2 -5 3.4 -4 4.2 -3.6C4 -1.2 4.6 .4 5 2Z" fill="${hc}"/>`;
  else if (k === 'swim') hair = `<path d="M-3.4 -7.6C-7.2 -9.4 -7 -15.4 -3.2 -17.4C1 -19 5.8 -17.4 5.5 -12.9C2 -13.6 -1 -11 -3.4 -7.6Z" fill="${hc}"/><path d="M-3.6 -10.4L3 -11.6" stroke="#152a3a" stroke-width=".8"/><ellipse cx="4.2" cy="-11.6" rx="1.6" ry="1.2" fill="#152a3a"/>`;
  else if (k === 'helmet') hair = `<path d="M5.8 -13C5.6 -18.6 0 -20.4 -5 -18.2C-9.4 -16.4 -13.6 -11.8 -15 -8.2C-11 -8.6 -8 -9.4 -5 -10.4C-1 -11.8 3 -12.4 5.8 -13Z" fill="${hc}"/><path d="M4.4 -16.4C0 -18 -6 -16 -11 -10.6" fill="none" stroke="#fff" stroke-width=".9" opacity=".6"/>`;
  else hair = `<g fill="${hc}">${k !== 'short' && k !== 'afro' ? HAIRS[k] : ''}${HAIRS[k === 'afro' ? 'afro' : 'short']}</g>`;
  return `<path d="${FACE}" fill="${c[0]}"/><path d="M-2.6 -5.4C-6.2 -7.6 -6.6 -14 -3 -16.5C-3.6 -11 0 -7 4 -4.3C2.4 -4.1 .8 -4.7 -.3 -5.4Z" fill="${c[1]}" opacity=".5"/>${hair}
    ${k === 'swim' ? '' : `<path d="M3.3 -11.3L4.5 -11.2" stroke="#201418" stroke-width=".95" stroke-linecap="round"/><path d="M2.7 -12.9L4.8 -13" stroke="${hc}" stroke-width=".55" stroke-linecap="round"/>`}${k === 'scarf' ? '' : `<ellipse cx="-.9" cy="-10.3" rx="1" ry="1.5" fill="${c[0]}" stroke="${c[1]}" stroke-width=".4"/>`}
    <path d="${o.open ? 'M4.2 -6.9a1.1 .9 0 1 0 1.8 .1Z' : 'M4.3 -6.6L5.8 -6.7'}" fill="#5c2320" stroke="#7a3a30" stroke-width=".5" stroke-linecap="round"/>`;
}
const SHOE = 'M-3.3 -2.4C-4.4 .6 -4.2 3.2 -3 3.9H9.4C10.9 3.7 10.8 1.7 9 1.1C6.2 .4 4.2 -.8 2.5 -2.8Z';
const BARE = 'M-2.2 -2.2C-3.6 .4 -3.4 2.8 -2 3H8.6C9.6 2.8 9.4 1.5 8.4 1.3C5.6 .9 3.4 -.4 2 -2.6Z';

// o: x, y (hips), h (height in units of the scene), d (1 faces right, -1 left), pose, skin, hair, top, legs, shoe, mode ('bone' or 'muscle')
export function figure(o) {
  const p = o.pose, s = o.h / 100, c = SKIN[o.skin || 'b'], top = o.top, legs = o.legs || '#1d2a3a', shoe = o.shoe || '#ffd24a', fr = p.w || 0;
  const mode = o.mode, hip = [0, 0], up = 180 - p.t, off = (v, sg) => { const a = p.sq ?? up + 90; return [Math.sin(a * rad) * v * sg, Math.cos(a * rad) * v * sg]; };
  const neck = at(hip, 29, up), sh = at(hip, 26.5, up);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const J = (side) => {
    const A = side > 0 ? p.aN : p.aF, L = side > 0 ? p.lN : p.lF, S = add(sh, off((9.4 * fr) || (side > 0 ? 0 : 1.6), side)), H = add(hip, off((5 * fr) || (side > 0 ? 0 : 1.2), side));
    const k = A[3] || 1, m = L[3] || 1, E = at(S, 17 * k, A[0]), R = at(E, 14.5 * k, A[1]), K = at(H, 25 * m, L[0]), N = at(K, 24 * (L[4] || m), L[1]);
    return { S, E, R, HA: A[2] ?? A[1], H, K, N, FA: L[2] ?? L[1] + 90, side };
  };
  const near = J(1), far = J(-1);
  const shade = (a, b, w, col, op = .5) => { const dx = b[0] - a[0], dy = b[1] - a[1], lit = -dy * LIGHT[0] + dx * LIGHT[1]; return `<path d="${limb(a, b, w[0], w[1], { half: lit > 0 ? -1 : 1 })}" fill="${col}" opacity="${op}"/>`; };
    if (mode === 'bone') return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${f1((o.d || 1) * s * 100) / 100} ${s.toFixed(3)})">${skeleton(p, near, far, hip, neck, up)}</g>`;
  const flesh = (a, b, w, side) => {
    if (mode === 'muscle') return fibres(a, b, w, side);
    return `<path d="${limb(a, b, ...w)}" fill="${side < 0 ? c[1] : c[0]}"/>${shade(a, b, w, side < 0 ? '#2a1418' : c[1], side < 0 ? .22 : .55)}`;
  };
  const cloth = (a, b, w, col, opt) => `<path d="${limb(a, b, w[0], w[1], { blunt: 1, ...opt })}" fill="${col}"/>`;
  const arm = (j) => {
    const hand = at(j.R, 5.6, j.HA);
    let g = flesh(j.S, j.E, W.upper, j.side) + flesh(j.E, j.R, W.fore, j.side) + `<path d="${limb(at(j.R, -1, j.HA), hand, ...W.hand)}" fill="${o.glove || (mode === 'muscle' ? '#e8b7a0' : j.side < 0 ? c[1] : c[0])}"/>`;
    if (top && o.sleeve !== 'none') g += cloth(j.S, j.E, W.upper, top, { t0: -.12, t1: o.sleeve === 'long' ? 1.02 : .52, grow: .7 }) + (o.sleeve === 'long' ? cloth(j.E, j.R, W.fore, top, { t0: -.05, t1: .95, grow: .6 }) : '')
      + (j.side < 0 ? cloth(j.S, j.E, W.upper, '#10202a', { t0: -.12, t1: o.sleeve === 'long' ? 1.02 : .52, grow: .7 }).replace('<path', '<path opacity=".28"') : '');
    return g + (j.side > 0 && o.hold ? o.hold(hand, j) : j.side < 0 && o.holdF ? o.holdF(hand, j) : '');
  };
  const leg = (j) => {
    let g = flesh(j.H, j.K, W.thigh, j.side) + flesh(j.K, j.N, W.shank, j.side);
    if (o.sock) g += cloth(j.K, j.N, W.shank, o.sock, { t0: .62, t1: 1.04, grow: .35 });
    const long = o.leg === 'long' ? 1 : o.leg === 'tight' ? .78 : o.leg === 'brief' ? .12 : .56;
    const lc = (t0, t1, a, b, w, gr) => cloth(a, b, w, legs, { t0, t1, grow: gr }) + (j.side < 0 ? `<path d="${limb(a, b, w[0], w[1], { blunt: 1, t0, t1, grow: gr })}" fill="#10202a" opacity=".3"/>` : '');
    if (mode !== 'muscle' || o.leg) g += `<circle cx="${f1(j.H[0])}" cy="${f1(j.H[1])}" r="${o.leg ? 6.7 : 7.3}" fill="${legs}"/>${j.side < 0 ? `<circle cx="${f1(j.H[0])}" cy="${f1(j.H[1])}" r="7.3" fill="#10202a" opacity=".3"/>` : ''}` + lc(-.05, long, j.H, j.K, W.thigh, o.leg ? .35 : 1.1) + (o.leg === 'long' ? lc(-.03, .9, j.K, j.N, W.shank, .5) : '');
    const foot = o.bare ? `<path d="${BARE}" fill="${j.side < 0 ? c[1] : c[0]}"/>` : `<path d="${SHOE}" fill="${shoe}"/><path d="M-3.4 3.4H10" stroke="${o.sole || '#fff'}" stroke-width="1.2" stroke-linecap="round"/><path d="M1.6 -1.4L4.4 1.4M3.6 -.6L6 1.6" stroke="#10202a" stroke-width=".6" opacity=".45"/>`;
    return g + `<g transform="translate(${f1(j.N[0])} ${f1(j.N[1])}) ${j.FA < -80 ? 'scale(-1 1)' : `rotate(${f1(90 - j.FA)})`}">${foot}${j.side < 0 && !o.bare ? `<path d="${SHOE}" fill="#10202a" opacity=".25"/>` : ''}</g>`;
  };
  const Tw = fr ? W.torso.map((w) => w.map((v, i) => v * (1 + fr * [.36, .3, .42, .5, .72, .3][i]))) : o.slim ? W.torso.map((w) => w.map((v, i) => v * [1, .84, .9, .93, .9, .95][i])) : W.torso;
  const te = at(hip, 30, up);
  const body = mode === 'muscle' ? torsoMuscle(hip, te, Tw) : `<path d="${limb(hip, te, ...Tw)}" fill="${top || c[0]}"/>${shade(hip, te, Tw, top ? '#10202a' : c[1], top ? .2 : .5)}`
    + (o.legs !== 'none' ? `<path d="${limb(hip, te, ...Tw, { t0: -.12, t1: .13, grow: .35, blunt: 1 })}" fill="${legs}"/>${fr ? `<path d="M-9.5 -2H9.5L10.5 6L2 9L0 7L-2 9L-10.5 6Z" fill="${legs}"/>` : `<circle r="7.1" fill="${legs}"/>`}` : '')
    + (o.bib ? `<g transform="translate(${mix(hip, te, .62).map(f1).join(' ')}) rotate(${f1(p.t)})"><rect x="-4.6" y="-4" width="9.4" height="7.6" rx=".6" fill="#fff"/><text x="0" y="2.6" text-anchor="middle" style="font:600 6.4px Jost,sans-serif" fill="#16301f">${o.bib}</text></g>` : '');
  const nk = at(neck, 5, 180 - (p.t * .5 + (p.n || 0) * .5)), neckP = `<path d="${limb(at(neck, -3, up), nk, [3.6, 2.9, 2.8], [3.4, 2.8, 2.8])}" fill="${mode === 'muscle' ? '#b5473c' : c[1]}"/>`;
  const hd = `<g transform="translate(${neck.map(f1).join(' ')}) rotate(${f1(p.n || 0)})">${head(o, mode === 'muscle' ? ['#d9a184', '#b5473c'] : c)}</g>`;
  const order = p.order || 'aF lF body lN neck head aN';
  const part = { aF: () => arm(far), lF: () => leg(far), body: () => body, lN: () => leg(near), neck: () => neckP, head: () => hd, aN: () => arm(near) };
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${((o.d || 1) * s).toFixed(3)} ${s.toFixed(3)})">${order.split(' ').map((k) => part[k]()).join('')}</g>`;
}
// muscle bellies with pale tendons at both ends and light fibres
function fibres(a, b, w, side) {
  const base = side < 0 ? '#8d3230' : '#c04a3c', lines = [-.55, -.2, .2, .55].map((k) => {
    const pts = [.14, .32, .5, .68, .86].map((t) => { const c = mix(a, b, t), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), wd = (k < 0 ? wAt(w[0], t) : wAt(w[1], t)) * Math.sin(Math.PI * (t * .8 + .1)); return [c[0] + dy / L * wd * k, c[1] - dx / L * wd * k]; });
    return 'M' + pts.map((q) => q.map(f1).join(' ')).join('L');
  }).join('');
  return `<path d="${limb(a, b, ...w)}" fill="#f1ddcb"/><path d="${limb(a, b, ...w, { t0: .1, t1: .84, grow: -.1 })}" fill="${base}"/><path d="${lines}" fill="none" stroke="#f4a48e" stroke-width=".55" stroke-linecap="round" opacity=".85"/>`;
}
function torsoMuscle(a, b, w) {
  const q = (t, k) => { const c = mix(a, b, t), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), wd = k > 0 ? wAt(w[0], t) : wAt(w[1], t); return [c[0] - dy / L * wd * k, c[1] + dx / L * wd * k].map(f1).join(' '); };
  return `<path d="${limb(a, b, ...w)}" fill="#c04a3c"/><path d="M${q(.1, .1)}L${q(.55, .25)}M${q(.2, .95)}L${q(.24, .25)}M${q(.34, .95)}L${q(.37, .3)}M${q(.47, .95)}L${q(.49, .3)}" stroke="#f1ddcb" stroke-width=".9" fill="none"/>
    <path d="M${q(.58, .95)}Q${q(.52, .3)} ${q(.8, -.2)}M${q(.3, -.9)}Q${q(.6, -.2)} ${q(.88, -.3)}M${q(.45, -.95)}Q${q(.65, -.4)} ${q(.88, -.4)}M${q(.7, .9)}L${q(.84, 0)}M${q(.8, .85)}L${q(.88, .1)}" stroke="#f4a48e" stroke-width=".7" fill="none"/>`;
}
function skeleton(p, n, f, hip, neck, up) {
  const B = '#f6efdc', S = '#d3c6a4', bone = (a, b, k, far) => `<path d="${limb(a, b, [2.5 * k, 1.3 * k, 1.1 * k, 1.3 * k, 2.4 * k], [2.4 * k, 1.2 * k, 1.1 * k, 1.3 * k, 2.4 * k])}" fill="${far ? S : B}"/>`;
  const limbs = (j, far) => {
    const o1 = (a, d) => { const dx = j.N[0] - j.K[0], dy = j.N[1] - j.K[1], L = Math.hypot(dx, dy); return [a[0] - dy / L * d, a[1] + dx / L * d]; };
    const o2 = (a, d) => { const dx = j.R[0] - j.E[0], dy = j.R[1] - j.E[1], L = Math.hypot(dx, dy); return [a[0] - dy / L * d, a[1] + dx / L * d]; };
    const hand = [-24, -8, 8, 24].map((k) => { const e = at(j.R, 7.4, j.HA + k); return `M${at(j.R, 1.6, j.HA + k).map(f1).join(' ')}L${e.map(f1).join(' ')}`; }).join('');
    return { leg: bone(j.H, j.K, 1.15, far) + bone(o1(j.K, 1.8), o1(j.N, 1.3), .5, far) + bone(o1(j.K, -.6), o1(j.N, -.6), .95, far) + `<ellipse cx="${f1(j.K[0] + 2.4)}" cy="${f1(j.K[1] - .4)}" rx="1.5" ry="2" fill="${far ? S : '#fff9ea'}"/>
        <g transform="translate(${j.N.map(f1).join(' ')}) rotate(${f1(90 - j.FA)})" fill="${far ? S : B}"><path d="M-3.6 1.2C-4 3.4 -2.6 3.8 -1 3.2L3.4 2.2L2.6 .2L-1 -.6Z"/><path d="M3.2 1.4L7 2.8M3 .8L7.4 2" stroke="${far ? S : B}" stroke-width="1.1"/><path d="M7.4 2.9L10 3.4" stroke="${far ? S : B}" stroke-width="1" stroke-linecap="round"/></g>`,
      arm: bone(j.S, j.E, .9, far) + bone(o2(j.E, 1.1), o2(j.R, .9), .5, far) + bone(o2(j.E, -1), o2(j.R, -.9), .5, far) + `<path d="${hand}" stroke="${far ? S : B}" stroke-width="1.1" stroke-linecap="round"/>` };
  };
  const N = limbs(n, 0), F = limbs(f, 1), spine = [];
  for (let i = 0; i < 13; i++) { const t = i / 12, c = mix(at(hip, 3, up), at(neck, 4, up), t), bow = Math.sin(t * Math.PI * 1.6) * -1.4 - 2.6; const v = [c[0] + Math.sin((up + 90) * rad) * -bow * -1, c[1] + Math.cos((up + 90) * rad) * -bow * -1]; spine.push(`<rect x="-1.5" y="-1" width="3" height="1.9" rx=".7" transform="translate(${v.map(f1).join(' ')}) rotate(${f1(p.t)})"/>`); }
  const ribs = `<g transform="translate(${at(hip, 19, up).map(f1).join(' ')}) rotate(${f1(p.t)})" fill="none" stroke-linecap="round">${[-7.2, -4.7, -2.2, .3, 2.8, 5].map((y, i) => { const w = [4, 5.4, 6.2, 6.4, 6, 4.8][i]; return `<path d="M-3.4 ${y}C-4 ${y + 3.4} ${w - 1} ${y + 5.4} ${w} ${y + 2.4}" stroke="${i % 2 ? '#eee4c9' : B}" stroke-width="1.35"/>`; }).join('')}<path d="M4.2 -4.6L6.4 4.4" stroke="${B}" stroke-width="1.7"/><path d="M-3 -8.4L4.4 -6.4" stroke="${B}" stroke-width="1.4"/><path d="M-4.4 -7L-1.4 -7.4L-2.6 .4Z" fill="#eee4c9" stroke="none"/></g>`;
  const pelvis = `<g transform="rotate(${f1(p.t)})"><path d="M-6 -5.6C-3 -8.4 2.6 -7.6 4.8 -4.4C4.4 -1.4 3.4 1 2 3.4C.6 4 -1 3.4 -1.6 1.4C-3.8 .6 -6.4 -2.4 -6 -5.6Z" fill="${B}"/><ellipse cx="1" cy="1.4" rx="1.3" ry="1" fill="${S}"/></g>`;
  const skull = `<g transform="translate(${neck.map(f1).join(' ')}) rotate(${f1(p.n || 0)})"><path d="M-2.4 -6.6C-6.6 -8 -7 -14.6 -3 -17C.6 -18.8 5.2 -17.2 5.5 -13.4L5.9 -10.4L5 -8.6L5.2 -6.8L3 -6.6L2 -7.6L0 -7.2Z" fill="${B}"/><path d="M-1 -7.6L.4 -4.6L4.2 -4L5 -6L3 -6L1.6 -6.4L.6 -8Z" fill="#eee4c9"/><circle cx="3.2" cy="-11.4" r="1.6" fill="#3d3527"/><path d="M5.2 -9.8L5.7 -8.8L4.7 -8.8Z" fill="#3d3527"/></g>`;
  return F.arm + F.leg + `<g fill="${B}">${spine.join('')}</g>` + pelvis + ribs + N.leg + skull + N.arm;
}

// t lean of the trunk, n tilt of the head, aN/aF near and far arm [upper, fore, hand], lN/lF near and far leg [thigh, shin, foot]
export const POSE = {
  sprint: { t: 13, n: 4, aN: [-62, 26, 40], aF: [48, 140, 150], lN: [84, -4, 78], lF: [-30, -48, 40] },
  sprint2: { t: 12, n: 3, aN: [46, 138, 150], aF: [-58, 30, 40], lN: [-32, -56, 34], lF: [82, -2, 80] },
  jog: { t: 6, n: 0, aN: [-42, 50, 60], aF: [22, 118, 125], lN: [44, -22, 66], lF: [-26, -74, 20] },
  jog2: { t: 5, n: 0, aN: [24, 116, 124], aF: [-40, 52, 60], lN: [-24, -70, 22], lF: [42, -18, 70] },
  javelin: { t: -16, n: 8, aN: [-98, -128, -120], aF: [82, 98, 96], lN: [-14, -58, 36], lF: [40, 18, 96] },
  serve: { t: -14, n: -34, aN: [-122, -215, -205], aF: [160, 170, 172], lN: [-4, -36, 60], lF: [20, -14, 72] },
  shot: { t: -4, n: -14, aN: [150, 196, 160], aF: [132, 178, 150], lN: [6, -34, 26], lF: [-10, -46, 22] },
  lift: { t: 0, n: 0, w: 1, aN: [-150, 180, 180], aF: [150, 180, 180], lN: [-20, -1, -90], lF: [20, 1, 90], order: 'aF lF lN body neck head aN' },
  stretch: { t: 14, n: 6, aN: [28, 62, 60], aF: [30, 66, 60], lN: [76, -8, 88], lF: [-52, -58, 62] },
  kick: { t: -14, n: 10, aN: [-66, -40, -36], aF: [74, 96, 96], lN: [58, 40, 100], lF: [-8, 2, 90] },
  dive: { t: 0, n: 0, aN: [165, 172, 172], aF: [172, 178, 178], lN: [4, -2, 20], lF: [-3, -4, 16] },
  stand: { t: 0, n: 0, aN: [-4, 6, 4], aF: [6, 14, 10], lN: [2, -1, 90], lF: [-3, -4, 90] },
  tuck: { t: 62, n: 48, aN: [30, 78, 80], aF: [34, 82, 84], lN: [128, -22, 40], lF: [124, -26, 38] },
  swim: { t: 84, n: 62, aN: [196, 128, 118], aF: [84, 70, 66], lN: [-84, -92, -88], lF: [-100, -84, -80] },
  archer: { t: -3, n: 0, aN: [-88, 98, 96], aF: [90, 90, 90], lN: [-10, -8, 90], lF: [14, 12, 90] },
  keeper: { t: 66, n: 52, aN: [112, 122, 120], aF: [128, 138, 134], lN: [-44, -74, -30], lF: [-6, -60, -10] },
  referee: { t: 0, n: 0, aN: [168, 180, 180], aF: [-6, 60, 60], lN: [3, 1, 90], lF: [-5, -6, 90] },
  cheer: { t: -4, n: -8, aN: [150, 170, 172], aF: [-150, -172, -170], lN: [6, -30, 40], lF: [-14, -60, 20], w: .5 },
  racer: { t: 56, n: 20, aN: [28, 58, 40], aF: [36, 66, 50], lN: [70, -30, 60], lF: [68, -30, 60] },
  cyclist: { t: 54, n: 16, aN: [48, 58, 80], aF: [52, 60, 80], lN: [72, -2, 80], lF: [24, -40, 62] },
  jump: { t: 26, n: 6, aN: [118, 104, 100], aF: [100, 92, 92], lN: [78, 60, 110], lF: [62, 42, 104] },
  fosbury: { t: -98, n: -128, aN: [-62, -20, -10], aF: [-120, -150, -150], lN: [66, -8, 40], lF: [58, -14, 36] },
  lunge: { t: 4, n: 2, aN: [-30, 60, 70], aF: [10, 95, 95], lN: [70, 4, 92], lF: [-40, -70, 60] },
};

// ------------------------------------------------------------ the pictures
const box = (x, y, w, h, fill, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${x2}/>`;
const line = (d, col, w = 2, x2 = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const shadow = (x, y, rx, op = .28) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(3, rx * .1)}" fill="#0a1a12" opacity="${op}"/>`;
let WIDE = false;   // drawing for a wide header: keep the crowd and the lanes clear of the words on the left
const crowd = (x0, x1, y, rows, cols = ['#f6e3c0', '#ffd24a', '#e87b4e', '#8fc7b0', '#fff']) => { let o = ''; if (WIDE) x0 = 132; for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 4, i = r * 3; x < x1; x += 8.4, i++) o += (i * 7 + r * 5) % 11 ? `<circle cx="${f1(x)}" cy="${y + r * 8}" r="2.3" fill="${cols[(i * 13 + r * 7) % cols.length]}" opacity="${.45 + ((i * 5) % 5) / 10}"/>` : ''; return o; };
const track = (y, h, n, col = '#c8522d', x0 = -2400) => { if (WIDE) { h -= Math.max(0, 196 - y); y = Math.max(y, 196); } return box(x0, y, 5200, h, col) + Array.from({ length: n + 1 }, (_, i) => line(`M${x0} ${f1(y + h * (i / n) ** 1.35)}H2800`, '#fff', .9 + i * .28, 'opacity=".78"')).join(''); };
const HEART = 'M0 -18C-9 -30 -34 -26 -34 -4C-34 18 -10 32 2 42C16 30 32 16 32 -4C32 -26 9 -30 0 -18Z';
const heartArt = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
  <path d="M-6 -20C-8 -44 -30 -44 -34 -56" fill="none" stroke="#3f79b5" stroke-width="11"/><path d="M-22 -14V-58" stroke="#5b95cf" stroke-width="11"/>
  <path d="M4 -18C2 -44 16 -52 26 -44C34 -38 33 -30 32 -24" fill="none" stroke="#d8432f" stroke-width="12" stroke-linecap="round"/><path d="M8 -46V-58M18 -50V-61" stroke="#d8432f" stroke-width="5" stroke-linecap="round"/><path d="M4 -18C2 -44 16 -52 26 -44" fill="none" stroke="#f47c62" stroke-width="3" stroke-linecap="round"/>
  <path d="M-10 -20C-26 -32 -44 -18 -40 6C-36 32 -8 46 16 58C36 40 44 14 34 -10C28 -26 8 -30 -2 -16C-4 -18 -6 -19 -10 -20Z" fill="#c23a30"/>
  <path d="M34 -10C28 -26 8 -30 -2 -16C10 -4 16 30 16 58C36 40 44 14 34 -10Z" fill="#9c2a28"/>
  <path d="M-10 -20C-26 -32 -44 -18 -40 6C-39 11 -37 15 -35 19C-34 -2 -26 -12 -10 -20Z" fill="#e2604c"/>
  <path d="M0 -10C2 8 0 20 12 42M4 12C12 12 20 6 26 -2M3 22C-6 20 -12 14 -20 14" fill="none" stroke="#f1b36a" stroke-width="2.6" stroke-linecap="round"/><path d="M-6 -8C-4 8 -8 18 -2 30" fill="none" stroke="#5b95cf" stroke-width="2" stroke-linecap="round"/></g>`;
const lungsArt = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -62V-26M0 -28L-15 -10M0 -28L15 -10" stroke="#f2e6d0" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-4 -56h8M-4 -49h8M-4 -42h8M-4 -35h8" stroke="#b99f7c" stroke-width="1.6"/>
  <path d="M-8 -30C-26 -46 -46 -8 -47 26C-47 44 -34 46 -22 36C-14 30 -8 30 -7 18C-6 2 -4 -22 -8 -30Z" fill="#e88f86"/><path d="M8 -30C26 -46 46 -8 47 26C47 44 34 46 22 36C16 31 12 28 14 20C16 10 7 8 7 0C6 -14 5 -24 8 -30Z" fill="#d6736e"/>
  <path d="M-8 -30C-26 -46 -46 -8 -47 26C-44 6 -34 -18 -8 -30Z" fill="#f6b5aa"/>
  ${line('M-15 -10L-28 8M-20 -3L-18 16M-28 8L-38 24M-28 8L-26 28M15 -10L28 8M20 -3L22 16M28 8L38 24M28 8L30 28', '#fbe9dc', 2.4)}</g>`;
const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x} ${y - r * .38}l${r * .36} ${r * .27}l${-r * .14} ${r * .43}h${-r * .44}l${-r * .14} ${-r * .43}Z" fill="#1d2a3a"/>${line(`M${x} ${y - r * .38}V${y - r}M${x + r * .36} ${y - r * .1}L${x + r * .92} ${y - r * .36}M${x + r * .22} ${y + r * .32}L${x + r * .6} ${y + r * .78}M${x - r * .22} ${y + r * .32}L${x - r * .6} ${y + r * .78}M${x - r * .36} ${y - r * .1}L${x - r * .92} ${y - r * .36}`, '#1d2a3a', r * .1)}<path d="M${x + r * .5} ${y - r * .86}A${r} ${r} 0 0 1 ${x - r * .2} ${y + r * .98}A${r * 1.1} ${r * 1.1} 0 0 0 ${x + r * .5} ${y - r * .86}Z" fill="#10202a" opacity=".16"/>`;
const wheel = (x, y, r, spokes = 12, col = '#10202a') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${f1(r * .09)}"/><circle cx="${x}" cy="${y}" r="${f1(r * .9)}" fill="none" stroke="#dfe7e2" stroke-width="${f1(r * .04)}"/><path d="${Array.from({ length: spokes }, (_, i) => { const a = i * Math.PI / spokes * 2; return `M${x} ${y}L${f1(x + r * .9 * Math.cos(a))} ${f1(y + r * .9 * Math.sin(a))}`; }).join('')}" stroke="#eef4ef" stroke-width="${f1(Math.max(.5, r * .02))}" opacity=".7"/><circle cx="${x}" cy="${y}" r="${f1(r * .09)}" fill="#ffd24a"/>`;
const stopwatch = (x, y, r) => `<g transform="translate(${x} ${y})"><rect x="${-r * .16}" y="${-r * 1.34}" width="${r * .32}" height="${r * .3}" rx="${r * .06}" fill="#dfe7e2"/><circle r="${r * 1.1}" fill="#dfe7e2"/><path d="M0 ${-r * 1.1}A${r * 1.1} ${r * 1.1} 0 0 1 0 ${r * 1.1}A${r * 1.25} ${r * 1.25} 0 0 0 0 ${-r * 1.1}Z" fill="#a9b8b0"/><circle r="${r * .9}" fill="#fff"/><path d="M0 0V${-r * .9}A${r * .9} ${r * .9} 0 0 1 ${r * .82} ${r * .37}Z" fill="#ffd24a"/>${line(Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `M${f1(r * .74 * Math.cos(a))} ${f1(r * .74 * Math.sin(a))}L${f1(r * .84 * Math.cos(a))} ${f1(r * .84 * Math.sin(a))}`; }).join(''), '#10202a', r * .05)}${line(`M0 0L${r * .6} ${r * .27}`, '#c8522d', r * .08)}<circle r="${r * .08}" fill="#10202a"/></g>`;
const dumbbell = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-20" y="-3" width="40" height="6" fill="#cfd8d3"/>${[-1, 1].map((d) => `<rect x="${d < 0 ? -26 : 16}" y="-15" width="10" height="30" rx="2.5" fill="#1b2a35"/><rect x="${d < 0 ? -34 : 26}" y="-11" width="8" height="22" rx="2.5" fill="#33475b"/><rect x="${d < 0 ? -26 : 16}" y="-15" width="3" height="30" rx="1.5" fill="#54697d"/>`).join('')}</g>`;
export function wheelchair(o) {
  const { x, y, k = 1, skin = 'c', top = '#2f7d4f', hair = 'helmet', hairCol = '#ffd24a' } = o;   // x, y: where the big wheel touches the ground
  const g = `<path d="M-20 -26L72 -12" stroke="#ffd24a" stroke-width="4.5" stroke-linecap="round"/>${wheel(82, -12, 12, 5)}${wheel(-5, -28, 25, 8, '#0c1820')}
    ${figure({ x: -14, y: -48, h: 104, skin, hair, hairCol, top, legs: '#1d2a3a', shoe: '#fff', leg: 'tight', glove: '#1d2a3a', pose: { t: 52, n: 16, aN: [-46, 30, 30], aF: [-34, 40, 30], lN: [84, -46, 60], lF: [82, -48, 60] } })}
    <path d="M-34 -50C-26 -40 -4 -38 10 -46L4 -32H-26Z" fill="${top}"/>${wheel(0, -27, 27, 8)}<circle cx="0" cy="-27" r="19" fill="none" stroke="#dfe7e2" stroke-width="1.8"/>`;
  return `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
}
const pitch = (y, a = '#2a7a4b', b = '#2f8653') => box(-2400, y, 5200, 400, a) + Array.from({ length: 22 }, (_, i) => `<path d="M${-900 + i * 100} ${y}h50l${(i - 11) * 14 + 30} 400h-90Z" fill="${b}" opacity=".6"/>`).join('');
const cone = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0L-1.6 -17H1.6L7 0Z" fill="#ffd24a"/><path d="M1.6 -17L7 0H1L.4 -17Z" fill="#d99f1c"/><path d="M-4.8 -7H4.8L5.8 -3.6H-5.8Z" fill="#fff"/><rect x="-9" y="-1.4" width="18" height="2.6" rx="1" fill="#d99f1c"/></g>`;

const ART = {
  skeleton: ['#173f2c', () => track(196, 60, 3, '#9d3f22') + shadow(214, 214, 74) + line('M96 60h40M70 92h52M88 126h34', '#5f8f74', 3, 'opacity=".7"') + figure({ x: 206, y: 116, h: 196, pose: POSE.sprint, mode: 'bone' })],
  joints: ['#b04a29', () => pitch(196) + shadow(196, 212, 62) + figure({ x: 188, y: 116, h: 190, pose: POSE.kick, skin: 'b', hair: 'bun', top: '#fff', legs: '#173f2c', sock: '#ffd24a', shoe: '#10202a' })
    + (() => { const K = [188 + 25 * 1.9 * Math.sin(58 * rad) + 2, 116 + 25 * 1.9 * Math.cos(58 * rad)]; return `<circle cx="${f1(K[0])}" cy="${f1(K[1])}" r="17" fill="#fff" opacity=".22"/><circle cx="${f1(K[0])}" cy="${f1(K[1])}" r="17" fill="none" stroke="#ffd24a" stroke-width="3"/>${line(`M${f1(K[0] - 5)} ${f1(K[1] - 26)}A28 28 0 0 1 ${f1(K[0] + 27)} ${f1(K[1] + 1)}`, '#fff', 2.6, 'stroke-dasharray="1 6"')}`; })() + ball(306, 186, 15)],
  muscles: ['#143a2b', () => box(-2400, 198, 5200, 200, '#0e2c20') + shadow(204, 214, 74, .4) + figure({ x: 198, y: 118, h: 200, pose: POSE.sprint2, mode: 'muscle', hair: 'short', hairCol: '#2a1a1a', shoe: '#ffd24a' })],
  heart: ['#173a52', () => line('M76 150H92L104 150L114 128L126 182L140 84L154 168L164 150H188', '#ffd24a', 4) + line('M300 150H330L340 132L350 172L360 110L370 160L378 150H2800', '#ffd24a', 4) + heartArt(244, 128, 1.42)],
  breathing: ['#1580a0', () => { let o = box(-2400, 128, 5200, 400, '#0c5a78') + `<path d="M-2400 128${Array.from({ length: 130 }, () => 'q10 -7 20 0t20 0').join('')}V150H-2400Z" fill="#2fa0bf"/>`; for (let i = -14; i < 40; i++) o += `<rect x="${i * 44}" y="196" width="30" height="8" rx="4" fill="${i % 2 ? '#fff' : '#e0603a'}"/>`;
    return o + figure({ x: 158, y: 142, h: 232, pose: POSE.swim, skin: 'c', hair: 'swim', hairCol: '#ffd24a', top: '#10405a', legs: '#10405a', leg: 'brief', sleeve: 'none', bare: 1, open: 1 }) + `<g transform="translate(212 137) rotate(76) scale(.36)">${lungsArt(0, 0, 1).replace(/<g[^>]*>|<\/g>$/g, '')}</g>` + `<path d="M-2400 150${Array.from({ length: 130 }, () => 'q10 6 20 0t20 0').join('')}V262H-2400Z" fill="#0c5a78" opacity=".55"/>` + [[326, 158, 4], [336, 148, 2.6], [318, 170, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>`).join(''); }],
  energy: ['#a9421f', () => track(176, 70, 3, '#8a3315') + `<g transform="translate(92 206)"><path d="M-10 0H34L30 -5H-6Z" fill="#dfe7e2"/><path d="M-4 -4L10 -22L16 -18L6 -4Z" fill="#ffd24a"/><path d="M14 -4L24 -16L30 -12L24 -4Z" fill="#ffd24a"/></g>` + shadow(214, 212, 88) + figure({ x: 196, y: 128, h: 196, skin: 'a', hair: 'short', top: '#ffd24a', legs: '#173f2c', leg: 'tight', shoe: '#fff', sole: '#ffd24a', sleeve: 'none', bib: '16', pose: { t: 48, n: 28, aN: [58, 140, 150], aF: [-70, -10, 10], lN: [-52, -58, 30], lF: [76, -34, 60] } })],
  effects: ['#1f5a3c', () => `<path d="M-2400 210C-1200 190 -300 214 0 208C160 204 260 178 420 170C900 150 1600 170 2800 160V500H-2400Z" fill="#2f8653"/><path d="M-2400 226C-300 226 100 226 420 194C900 176 1600 190 2800 184V500H-2400Z" fill="#2a7a4b"/>`
    + `<g transform="translate(196 168) rotate(-5)">${wheel(-54, 0, 33, 10)}${wheel(58, 0, 33, 10)}${line('M-54 0L-18 -46L36 -46L4 2ZM4 2L-18 -46L-23 -58M-54 0L4 2M36 -46L58 0M36 -46L33 -56', '#e0603a', 5)}${line('M-32 -59H-12', '#10202a', 5)}${line('M33 -56H46C54 -56 54 -46 47 -44', '#10202a', 4)}<circle cx="4" cy="2" r="9" fill="none" stroke="#dfe7e2" stroke-width="3"/></g>`
    + figure({ x: 173, y: 103, h: 158, pose: { t: 50, n: 20, aN: [34, 54, 76], aF: [38, 58, 80], lN: [58, -16, 78], lF: [22, -34, 66] }, skin: 'd', hair: 'helmet', hairCol: '#ffd24a', top: '#fff', legs: '#10202a', leg: 'tight', sock: '#fff', shoe: '#e0603a' })],
  levers: ['#7c5410', () => { const x = 176, y = 214, h = 410, k = h / 100, E = [x + (17 * Math.sin(14 * rad)) * k - 26.5 * Math.sin(-2 * rad) * -k, y - 26.5 * k + 17 * k * Math.cos(14 * rad)];
    return box(-2400, 206, 5200, 200, '#5d3d08') + figure({ x, y, h, pose: { t: 2, n: 4, aN: [14, 106, 112], aF: [-8, 6, 4], lN: [0, 0], lF: [0, 0] }, skin: 'b', hair: 'short', top: '#ffd24a', legs: '#173f2c', sleeve: 'none' })
      + `<g transform="rotate(16 ${f1(E[0] + 78)} ${f1(E[1] - 24)})">${dumbbell(f1(E[0] + 84), f1(E[1] - 22), 1.25)}<rect x="${f1(E[0] + 73)}" y="${f1(E[1] - 34)}" width="22" height="25" rx="8" fill="${SKIN.b[0]}"/>${line(`M${f1(E[0] + 74)} ${f1(E[1] - 27)}h19m-19 6h19m-19 6h19`, SKIN.b[1], 1.4)}</g>`
      + `<path d="M${f1(E[0])} ${f1(E[1] + 12)}l-20 34h40Z" fill="#fff"/>` + line(`M${f1(E[0] + 92)} ${f1(E[1] + 18)}v32m0 0l-7 -9m7 9l7 -9`, '#fff', 4) + line(`M${f1(E[0] + 26)} ${f1(E[1] - 24)}v-44m0 0l-7 9m7 -9l7 9`, '#e0603a', 5); }],
  planes: ['#174a6b', () => box(-2400, 206, 5200, 200, '#0f3750') + `<path d="M150 34L286 14V196L150 216Z" fill="#ffd24a" opacity=".3"/><path d="M150 34L286 14V196L150 216Z" fill="none" stroke="#ffd24a" stroke-width="2.4"/>` + line('M96 156L340 72', '#fff', 2.6, 'stroke-dasharray="8 7"') + `<path d="M340 72l-10 -2l5 10Z" fill="#fff"/>` + figure({ x: 196, y: 122, h: 178, pose: POSE.tuck, skin: 'd', hair: 'bun', top: '#e0603a', legs: '#e0603a', leg: 'brief', bare: 1, sleeve: 'long' }) + line('M258 70A66 66 0 0 1 270 146', '#fff', 3.4) + `<path d="M263 152l14 -2l-8 -11Z" fill="#fff"/>` + box(88, 206, 230, 12, '#ffd24a', 'rx="3"')],
  fitness: ['#96401f', () => box(-2400, 200, 5200, 200, '#d8a15c') + line('M-2400 212H2800', '#fff', 2.4, 'opacity=".8"') + `<g transform="translate(296 28)"><rect x="6" y="-30" width="14" height="210" fill="#33475b"/><path d="M-14 -34L4 -40V44L-14 34Z" fill="#fff"/><path d="M-10 -8L-1 -11V20L-10 15Z" fill="none" stroke="#e0603a" stroke-width="2.6"/><ellipse cx="-28" cy="26" rx="17" ry="4.6" fill="none" stroke="#e0603a" stroke-width="3.6"/>${line('M-44 28L-38 58M-34 30L-32 60M-24 31L-26 60M-14 29L-20 58M-41 42L-17 52M-17 40L-40 52', '#fff', 1.4)}</g>` + shadow(166, 214, 40)
    + figure({ x: 172, y: 122, h: 186, pose: { t: 4, n: -8, aN: [142, 168, 160], aF: [120, 176, 160], lN: [30, -52, 14], lF: [-14, -46, 18] }, skin: 'a', hair: 'afro', top: '#ffd24a', legs: '#173f2c', sock: '#fff', shoe: '#fff', sleeve: 'none', bib: '7' }) + `<g transform="translate(222 26)"><circle r="14" fill="#e87b3a"/><path d="M-14 0H14M0 -14V14M-10 -10Q0 0 -10 10M10 -10Q0 0 10 10" stroke="#5c2a10" stroke-width="1.4" fill="none"/></g>`],
  testing: ['#1c5c49', () => box(-2400, 188, 5200, 220, '#b04a29') + line('M-2400 200H2800', '#fff', 2, 'opacity=".6"') + cone(56, 200, 1.5) + cone(110, 210, 1.7) + cone(330, 214, 1.8) + cone(286, 198, 1.4) + line('M40 218C90 228 120 190 170 218S260 232 312 204', '#ffd24a', 3, 'stroke-dasharray="2 9"') + shadow(180, 214, 66) + figure({ x: 182, y: 122, h: 184, pose: { ...POSE.jog, t: 16, n: 6 }, skin: 'c', hair: 'pony', top: '#fff', legs: '#10202a', leg: 'tight', shoe: '#ffd24a', slim: 1 }) + stopwatch(312, 78, 44)],
  training: ['#23384b', () => box(-2400, 200, 5200, 200, '#182937') + box(70, 200, 260, 9, '#c8522d', 'rx="2"') + figure({ x: 200, y: 128, h: 158, pose: POSE.lift, skin: 'b', hair: 'short', front: 1, top: '#e0603a', legs: '#10202a', leg: 'tight', shoe: '#ffd24a', sleeve: 'none' })
    + `<rect x="62" y="37" width="276" height="5" rx="2.5" fill="#dfe7e2"/>${[-1, 1].map((d) => `<g transform="translate(${200 + d * 112} 39.5) scale(${d} 1)"><rect x="-6" y="-34" width="9" height="68" rx="4" fill="#e0603a"/><rect x="5" y="-34" width="9" height="68" rx="4" fill="#ffd24a"/><rect x="16" y="-22" width="7" height="44" rx="3" fill="#fff"/><rect x="-6" y="-34" width="3" height="68" rx="1.5" fill="#fff" opacity=".3"/></g>`).join('')}<circle cx="171" cy="39" r="5" fill="${SKIN.b[0]}"/><circle cx="229" cy="39" r="5" fill="${SKIN.b[0]}"/>`],
  injury: ['#24664a', () => box(-2400, 196, 5200, 220, '#1a4f39') + `<circle cx="300" cy="74" r="34" fill="#ffd24a"/>` + `<path d="M66 208H350L334 216H50Z" fill="#e0603a"/><path d="M50 216H334V222H50Z" fill="#a83e1f"/>` + figure({ x: 190, y: 146, h: 190, pose: POSE.stretch, skin: 'd', hair: 'pony', hairCol: '#6b3a1c', top: '#fff', legs: '#143d2b', leg: 'tight', shoe: '#ffd24a', slim: 1 })],
  skills: ['#2b6a86', () => pitch(190) + crowd(-900, 1400, 146, 5) + box(-2400, 184, 5200, 8, '#143d2b') + shadow(196, 214, 70) + figure({ x: 194, y: 122, h: 190, pose: POSE.javelin, skin: 'a', hair: 'bun', top: '#ffd24a', legs: '#143d2b', leg: 'tight', shoe: '#e0603a', sleeve: 'none', slim: 1, hold: (q) => `<g transform="translate(${q.map(f1).join(' ')}) rotate(-17)"><path d="M-44 .9L66 .2L72 0L66 -.2L-44 -.9Z" fill="#fff" stroke="#fff" stroke-width=".8"/><rect x="-6" y="-1.6" width="13" height="3.2" rx="1.2" fill="#e0603a"/><path d="M64 -.9L74 0L64 .9Z" fill="#10202a"/></g>` })],
  goals: ['#8a4b12', () => pitch(196, '#2a6b42', '#307749') + `<g transform="translate(318 108)"><path d="M-6 40L-24 104M10 40L26 104" stroke="#5d3d08" stroke-width="6"/><ellipse rx="34" ry="50" fill="#d8c79c" cx="5"/><ellipse rx="34" ry="50" fill="#fff"/><ellipse rx="27" ry="40" fill="#10202a"/><ellipse rx="20" ry="30" fill="#3f8fc0"/><ellipse rx="13" ry="20" fill="#e0603a"/><ellipse rx="6" ry="9.4" fill="#ffd24a"/>${line('M-50 -7L-1 -2M-46 3L2 2', '#fff', 2.4)}<path d="M-50 -7l-9 -4l3 4l-4 3ZM-46 3l-9 -4l3 4l-4 3Z" fill="#ffd24a"/></g>` + shadow(150, 212, 40)
    + figure({ x: 146, y: 122, h: 178, pose: POSE.archer, skin: 'c', hair: 'scarf', hairCol: '#143d2b', top: '#fff', legs: '#143d2b', leg: 'long', shoe: '#ffd24a', sleeve: 'long', order: 0 }) + (() => { const g = [217, 75], s = [130, 76]; return line(`M${g[0] - 10} ${g[1] - 58}Q${g[0] + 14} ${g[1] - 30} ${g[0] + 2} ${g[1]}Q${g[0] + 14} ${g[1] + 30} ${g[0] - 10} ${g[1] + 58}`, '#5d2c10', 5) + line(`M${g[0] - 10} ${g[1] - 58}L${s[0] + 16} ${s[1] + 1}L${g[0] - 10} ${g[1] + 58}`, '#fff', 1.4) + line(`M${s[0] + 16} ${s[1] + 1}L${g[0] + 16} ${g[1]}`, '#10202a', 2.4); })()],
  info: ['#1d5f3f', () => pitch(200) + `<g>${Array.from({ length: 60 }, (_, i) => line(`M${-600 + i * 24} 34V200`, '#cfe3d6', .8, 'opacity=".4"')).join('')}${Array.from({ length: 8 }, (_, i) => line(`M-2400 ${40 + i * 22}H2800`, '#cfe3d6', .8, 'opacity=".4"')).join('')}</g>` + box(-2400, 28, 5200, 9, '#fff') + shadow(190, 212, 80) + figure({ x: 158, y: 146, h: 194, pose: POSE.keeper, skin: 'b', hair: 'short', top: '#ffd24a', legs: '#10202a', sock: '#ffd24a', shoe: '#fff', sleeve: 'long', glove: '#e0603a' }) + ball(322, 66, 17)],
  mental: ['#1f7391', () => `<path d="M-2400 176${Array.from({ length: 130 }, () => 'q10 -5 20 0t20 0').join('')}V500H-2400Z" fill="#0f5b78"/>` + `<circle cx="318" cy="62" r="26" fill="#ffd24a"/>` + `<path d="M-2400 150H2800V178H-2400Z" fill="#d9efe9" opacity=".25"/>` + box(-40, 146, 236, 10, '#fff') + box(-40, 156, 190, 7, '#c8d8d4') + box(20, 163, 26, 200, '#dfe9e6') + box(38, 163, 8, 200, '#a9bdb8') + line('M8 146V96M8 98H66M62 98V146', '#c8d8d4', 3) + figure({ x: 172, y: 78, h: 142, pose: { t: -2, n: -6, aN: [78, 84, 84], aF: [84, 90, 90], lN: [0, -2, 92], lF: [-2, -3, 92] }, skin: 'a', hair: 'swim', hairCol: '#e0603a', top: '#10202a', legs: '#10202a', leg: 'brief', sleeve: 'none', bare: 1, slim: 1 }) + line('M236 214q18 -6 36 0M262 226q18 -6 36 0', '#fff', 2.4, 'opacity=".7"')],
  engagement: ['#c0532c', () => track(172, 80, 4, '#a63f1d') + crowd(-900, 1400, 128, 4, ['#ffd9a8', '#ffd24a', '#fff', '#f09a72']) + box(-2400, 164, 5200, 8, '#7c2f14') + shadow(210, 214, 100) + wheelchair({ x: 178, y: 215, k: 1.62, skin: 'c', top: '#ffd24a', hairCol: '#fff' })],
  commercial: ['#1c3142', () => pitch(184) + crowd(-900, 1400, 104, 6) + box(-2400, 156, 5200, 30, '#fff') + Array.from({ length: 24 }, (_, i) => box(-900 + i * 96, 156, 48, 30, ['#e0603a', '#ffd24a', '#2a7a4b'][i % 3])).join('') + `<g transform="translate(232 36)"><rect x="-6" y="-6" width="136" height="64" rx="5" fill="#0c1820"/><rect x="0" y="0" width="124" height="52" rx="3" fill="#143d2b"/><text x="62" y="37" text-anchor="middle" style="font:600 32px Jost,sans-serif" fill="#ffd24a">2 : 1</text><path d="M16 58V80M106 58V80" stroke="#0c1820" stroke-width="6"/></g>`
    + `<g transform="translate(120 150)"><path d="M0 0L-26 74M0 0L28 74M0 0V74" stroke="#dfe7e2" stroke-width="5" stroke-linecap="round"/><rect x="-42" y="-36" width="70" height="38" rx="5" fill="#dfe7e2"/><rect x="-42" y="-14" width="70" height="16" rx="5" fill="#a9b8b0"/><rect x="28" y="-30" width="20" height="26" fill="#54697d"/><path d="M48 -34L62 -40V6L48 0Z" fill="#33475b"/><path d="M62 -40V6" stroke="#8fc7e0" stroke-width="3"/><rect x="-30" y="-52" width="30" height="14" rx="4" fill="#ffd24a"/><circle cx="-34" cy="-20" r="4" fill="#e0603a"/></g>`],
  ethics: ['#7d2a1e', () => pitch(196) + shadow(196, 212, 44) + figure({ x: 178, y: 134, h: 162, pose: { ...POSE.referee, aN: [-20, 34, 40], aF: [160, 172, 174] }, skin: 'c', hair: 'short', top: '#1d2a35', legs: '#10202a', sock: '#1d2a35', shoe: '#fff', holdF: (q) => `<g transform="translate(${q.map(f1).join(' ')}) rotate(6)"><rect x="-6" y="-15" width="12" height="17" rx="1.4" fill="#ff4b33"/><rect x="-6" y="-15" width="4" height="17" rx="1.4" fill="#ff8d75"/></g>` }) + figure({ x: 296, y: 134, h: 160, d: -1, pose: { ...POSE.stand, aN: [52, 128, 128], aF: [48, 124, 124], n: -8 }, skin: 'd', hair: 'pony', hairCol: '#8a5a2a', top: '#3f8fc0', legs: '#fff', sock: '#3f8fc0', shoe: '#ffd24a', slim: 1 })],
  health: ['#2f7f6d', () => `<path d="M-2400 178C-900 120 -300 170 40 150S420 110 900 150S2000 130 2800 150V500H-2400Z" fill="#256a55"/>` + `<circle cx="70" cy="62" r="26" fill="#ffd24a"/>` + [[24, 150, 1], [352, 142, 1.2], [386, 150, .9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-10" width="6" height="32" fill="#5d3d1c"/><circle cx="0" cy="-30" r="24" fill="#1d5540"/><circle cx="-7" cy="-36" r="15" fill="#2f8060"/></g>`).join('') + box(-2400, 192, 5200, 200, '#d8b277') + line('M-2400 192H2800', '#b98d4f', 3)
    + shadow(200, 214, 130, .2) + figure({ x: 116, y: 128, h: 172, pose: POSE.jog2, skin: 'a', hair: 'short', top: '#ffd24a', legs: '#10202a', shoe: '#fff' }) + figure({ x: 206, y: 124, h: 178, pose: POSE.jog, skin: 'd', hair: 'pony', hairCol: '#a5571f', top: '#e0603a', legs: '#10202a', leg: 'tight', shoe: '#ffd24a', slim: 1 }) + figure({ x: 296, y: 130, h: 168, pose: POSE.jog2, skin: 'c', hair: 'scarf', hairCol: '#143d2b', top: '#fff', legs: '#143d2b', leg: 'long', sleeve: 'long', shoe: '#e0603a' })],
  diet: ['#b8741a', () => box(-2400, 176, 5200, 240, '#8a5210') + `<path d="M-2400 176H2800" stroke="#6d3f08" stroke-width="3"/>` + `<ellipse cx="190" cy="196" rx="104" ry="24" fill="#4f2f06" opacity=".4"/><ellipse cx="190" cy="184" rx="100" ry="26" fill="#fff"/><ellipse cx="190" cy="181" rx="76" ry="18" fill="#e9eee8"/>`
    + `<g><path d="M130 178C130 156 150 150 172 154C188 156 192 170 188 182C170 192 142 190 130 178Z" fill="#f3cf6b"/>${line('M134 176C142 160 160 158 180 164M138 182C150 168 168 168 184 174M144 172C156 162 170 162 184 170M150 186C160 176 172 176 184 180', '#c9973a', 2)}<path d="M188 180C186 160 204 146 226 152C244 156 252 170 244 182C228 192 204 192 188 180Z" fill="#e58a5a"/><path d="M194 174C204 158 224 156 240 168" fill="none" stroke="#f8b48c" stroke-width="4" stroke-linecap="round"/>`
    + [[176, 160, 11], [194, 150, 13], [212, 160, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8653"/><circle cx="${x - 3}" cy="${y - 4}" r="${r * .6}" fill="#4fae72"/>`).join('') + `<path d="M191 160h7v18h-7Z" fill="#8fc77a"/></g>`
    + `<g transform="translate(318 92)"><rect x="-15" y="-40" width="30" height="18" rx="4" fill="#e0603a"/><path d="M-20 -22H20C28 -10 28 6 23 18V96C23 104 18 108 10 108H-10C-18 108 -23 104 -23 96V18C-28 6 -28 -10 -20 -22Z" fill="#cfeaf2"/><path d="M-23 40H23V96C23 104 18 108 10 108H-10C-18 108 -23 104 -23 96Z" fill="#4aa3c7"/><path d="M8 -22H20C28 -10 28 6 23 18V96C23 104 18 108 10 108H4C12 60 12 20 8 -22Z" fill="#0f4a62" opacity=".2"/>${line('M-23 60h10M-23 76h14M-23 48h14', '#fff', 2)}</g>`
    + `<g transform="translate(64 168)"><path d="M-36 -34C-30 4 12 24 50 12C54 10 53 5 49 5C18 6 -10 -12 -24 -40C-27 -46 -37 -44 -36 -34Z" fill="#ffd24a"/><path d="M-36 -34C-30 4 12 24 50 12C20 14 -14 -6 -30 -40Z" fill="#e2a91f"/><path d="M-34 -44l6 -8l5 4l-3 9Z" fill="#5d3d08"/></g>`],
  data: ['#1b4b3a', () => box(-2400, 200, 5200, 200, '#123528') + [0, 1, 2, 3].map((i) => line(`M-2400 ${50 + i * 38}H2800`, '#fff', 1, 'opacity=".16"')).join('') + [[56, 62, '#e0603a', '#a83e1f'], [118, 92, '#ffd24a', '#c98f12'], [180, 126, '#e0603a', '#a83e1f'], [242, 104, '#ffd24a', '#c98f12'], [304, 160, '#fff', '#c3d2ca']].map(([x, h, a, b]) => `<rect x="${x}" y="${200 - h}" width="44" height="${h}" fill="${a}"/><path d="M${x + 44} ${200 - h}l12 -8v${h}l-12 8Z" fill="${b}"/><path d="M${x} ${200 - h}l12 -8h44l-12 8Z" fill="#fff" opacity=".5"/>`).join('') + figure({ x: 214, y: 26, h: 88, pose: { ...POSE.sprint, t: 22 }, skin: 'b', hair: 'afro', top: '#3f8fc0', legs: '#10202a', shoe: '#fff', sleeve: 'none' }).replace('translate(214 26)', 'translate(196 38)')],
  // pages that are not topics
  terms: ['#1f5a3c', () => pitch(200, '#184a32', '#1b5237') + [[-14, 118, '#e0603a'], [-2, 128, '#ffd24a'], [10, 140, '#fff']].map(([r, x, c], i) => `<g transform="translate(${x + 60} ${118 + i * 4}) rotate(${r})"><rect x="-74" y="-52" width="148" height="104" rx="12" fill="#0c2418" opacity=".3" transform="translate(5 7)"/><rect x="-74" y="-52" width="148" height="104" rx="12" fill="${c}"/></g>`).join('') + `<g transform="translate(200 126) rotate(10)">${line('M-46 -26H18', '#1f5a3c', 7)}${line('M-46 -4H46M-46 12H40M-46 28H12', '#b9c8be', 4)}</g>` + `<g transform="translate(330 176)"><path d="M-30 -14C-30 -32 -10 -38 6 -30L34 -40L38 -26L20 -16C18 6 0 14 -14 8C-24 4 -30 -4 -30 -14Z" fill="#ffd24a"/><path d="M20 -16C18 6 0 14 -14 8C-4 4 8 -6 6 -30L20 -16Z" fill="#c98f12"/><circle cx="-10" cy="-12" r="8" fill="#1f5a3c"/></g>`],
  notes: ['#0f5a78', () => box(-2400, 200, 5200, 200, '#0b455d') + `<g transform="translate(196 116)"><path d="M-112 -62Q-56 -78 0 -58Q56 -78 112 -62V72Q56 56 0 76Q-56 56 -112 72Z" fill="#0a2f42" opacity=".45" transform="translate(6 10)"/><path d="M-112 -62Q-56 -78 0 -58V76Q-56 56 -112 72Z" fill="#fff"/><path d="M112 -62Q56 -78 0 -58V76Q56 56 112 72Z" fill="#dfe9e6"/>${line('M-94 -44Q-56 -54 -20 -44M-94 -22Q-56 -32 -20 -22M-94 0Q-56 -10 -20 0M-94 44Q-60 36 -36 42', '#b3c6c0', 4)}<path d="M-96 14Q-56 4 -18 14V28Q-56 18 -96 28Z" fill="#ffd24a"/>${line('M94 -44Q56 -54 20 -44M94 34Q56 24 20 34', '#a3b8b1', 4)}<g transform="translate(58 -6) scale(.5)"><path d="${HEART}" fill="#e0603a"/></g></g><g transform="rotate(32 330 90)"><rect x="318" y="36" width="24" height="96" rx="4" fill="#ffd24a"/><rect x="318" y="36" width="8" height="96" rx="4" fill="#ffe48f"/><rect x="318" y="60" width="24" height="10" fill="#10202a"/><path d="M322 132H338L334 150H326Z" fill="#dfe7e2"/><path d="M326 150H334L332 160H328Z" fill="#e2a91f"/></g>`],
  formulas: ['#173a52', () => line('M96 176H150L160 160L172 196L186 118L200 190L210 176H2800', '#ffd24a', 4) + stopwatch(296, 100, 58) + heartArt(108, 92, .82) + box(-2400, 214, 5200, 200, '#0f2a3c')],
  mock: ['#a9421f', () => track(180, 66, 3, '#8a3315') + `<g transform="translate(150 116) rotate(-6)"><rect x="-58" y="-78" width="116" height="156" rx="6" fill="#4a1c0a" opacity=".35" transform="translate(6 8)"/><rect x="-58" y="-78" width="116" height="156" rx="6" fill="#fff"/><rect x="-58" y="-78" width="116" height="30" rx="6" fill="#173f2c"/><rect x="-58" y="-56" width="116" height="8" fill="#173f2c"/>${line('M-44 -64H10', '#ffd24a', 5)}${line('M-44 -30H42M-44 -16H30M-44 14H42M-44 28H36M-44 42H10', '#c3cfc8', 4)}<circle cx="38" cy="58" r="13" fill="none" stroke="#e0603a" stroke-width="3"/>${line('M32 58l5 6l9 -12', '#e0603a', 3.4)}</g>` + stopwatch(290, 104, 54)],
  guide: ['#23384b', () => box(-2400, 196, 5200, 200, '#182937') + `<g transform="translate(196 112)"><rect x="-96" y="-74" width="192" height="148" rx="10" fill="#0c1820" opacity=".4" transform="translate(6 9)"/><rect x="-96" y="-74" width="192" height="148" rx="10" fill="#2a7a4b"/><rect x="-96" y="-74" width="192" height="148" rx="10" fill="none" stroke="#dfe7e2" stroke-width="6"/>${line('M0 -70V70M-92 -28H-62V28H-92M92 -28H62V28H92', '#fff', 2, 'opacity=".8"')}<circle r="22" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>${line('M-52 44C-30 10 -6 40 14 6S44 -30 58 -40', '#ffd24a', 4, 'stroke-dasharray="9 8"')}<path d="M64 -46l-16 2l9 12Z" fill="#ffd24a"/>${[[-52, 44], [-30, -42], [30, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e0603a"/>`).join('')}${[[34, -14], [-8, -50]].map(([x, y]) => line(`M${x - 6} ${y - 6}l12 12m0 -12l-12 12`, '#fff', 3.6)).join('')}</g>`],
  review: ['#c0532c', () => track(182, 66, 3, '#a63f1d') + `<g><path d="M96 214V120M190 214V120" stroke="#dfe7e2" stroke-width="6"/><rect x="86" y="104" width="114" height="20" fill="#fff"/><path d="M108 104h22v20h-22ZM152 104h22v20h-22Z" fill="#10202a"/><path d="M84 216h28M178 216h28" stroke="#dfe7e2" stroke-width="7" stroke-linecap="round"/></g>` + figure({ x: 220, y: 84, h: 178, pose: { t: 34, n: 10, aN: [-58, 24, 30], aF: [76, 118, 118], lN: [-42, 22, 60], lF: [82, 60, 116] }, skin: 'b', hair: 'bun', top: '#ffd24a', legs: '#173f2c', leg: 'tight', shoe: '#fff', sleeve: 'none', slim: 1 })],
};
export const field = (id) => ART[id][0];
// wide: for a header, the ground runs on past the picture; strip: the same, centred in a wide low frame; otherwise it is cut to its frame
export function scene(id, cls = '') {
  const [bg, draw] = ART[id]; WIDE = cls.includes('wide');
  const open = WIDE || cls.includes('strip');
  return `<svg class="scene ${cls}" viewBox="0 0 400 240" preserveAspectRatio="${WIDE ? 'xMaxYMax meet' : open ? 'xMidYMax meet' : 'xMidYMid slice'}" aria-hidden="true" focusable="false">${open ? '' : `<rect width="400" height="240" fill="${bg}"/>`}${draw()}</svg>`;
}

// ------------------------------------------------------------ the home page's stadium
// The running track is the course: outer lane Paper 1, inner lane Paper 2 and Use of data, one stretch of lane for each topic.
export function stadium({ phone, outer, inner, done, next, label, count, total }) {
  const G = phone ? { W: 780, H: 640, cx: 390, L: 100, R: 262, lane: 50, yH: -420, yN: 612, k: .00062 } : { W: 1440, H: 652, cx: 720, L: 455, R: 250, lane: 45, yH: -58, yN: 640, k: .00142 };
  const Z0 = G.R, map = (X, Z) => { const s = 1 / (1 + Z * G.k); return [G.cx + X * s, G.yH + (G.yN - G.yH) * s, s]; };
  // a point at distance q (0 to 1) round a lane of radius r, anticlockwise from the start of the near straight
  const pt = (q, r) => {
    const per = 4 * G.L + 2 * Math.PI * r; let d = (((q % 1) + 1) % 1) * per;
    if (d < 2 * G.L) return map(-G.L + d, Z0 - r); d -= 2 * G.L;
    if (d < Math.PI * r) { const a = -Math.PI / 2 + d / r; return map(G.L + r * Math.cos(a), Z0 + r * Math.sin(a)); } d -= Math.PI * r;
    if (d < 2 * G.L) return map(G.L - d, Z0 + r); d -= 2 * G.L;
    const a = Math.PI / 2 + d / r; return map(-G.L + r * Math.cos(a), Z0 + r * Math.sin(a));
  };
  const ring = (r, n = 96) => 'M' + Array.from({ length: n }, (_, i) => pt(i / n, r).slice(0, 2).map(f1).join(' ')).join('L') + 'Z';
  const rOut = G.R - 8, r1 = rOut - G.lane, r2 = r1 - G.lane, gap = .0016;
  const lane = (list, ro, ri, cls) => list.map((t, i) => {
    const a = i / list.length + gap, b = (i + 1) / list.length - gap, o = [], n = [];
    for (let k = 0; k <= 12; k++) { const q = a + (b - a) * k / 12; o.push(pt(q, ro - 1.5).slice(0, 2).map(f1).join(' ')); n.push(pt(q, ri + 1.5).slice(0, 2).map(f1).join(' ')); }
    const [x, y, s] = pt((a + b) / 2, (ro + ri) / 2);
    return `<a href="#/t/${t.id}" data-topic="${t.id}" aria-label="${label(t)}"><path class="seg ${cls}${done.has(t.id) ? ' done' : ''}${t.id === next ? ' next' : ''}" d="M${o.join('L')}L${n.reverse().join('L')}Z"/>${s > (phone ? .78 : .68) ? `<text class="seg-n" x="${f1(x)}" y="${f1(y + (phone ? 8 : 6) * s)}" text-anchor="middle" style="font-size:${f1((phone ? 25 : 23) * (.35 + .65 * s))}px">${t.n}</text>` : ''}</a>`;
  }).join('');
  // the runner stands on the next topic
  const where = (list, ro, ri) => { const i = list.findIndex((t) => t.id === next); return i < 0 ? null : [pt((i + .26) / list.length, (ro + ri) / 2 - 4), pt((i + .34) / list.length, (ro + ri) / 2 - 4)]; };
  const w = where(outer, rOut, r1) || where(inner, r1, r2);
  const runner = w ? (() => { const [[x, y, s], q] = w, h = (phone ? 170 : 172) * s ** 1.25; return `<g class="you">${shadow(f1(x), f1(y + 1), f1(h * .3), .34)}${figure({ x, y: y - h * .465, h, d: q[0] >= x ? 1 : -1, pose: POSE.sprint, skin: 'a', hair: 'short', top: '#ffd24a', legs: '#143d2b', leg: 'tight', shoe: '#fff', sole: '#ffd24a', sleeve: 'none', bib: '1' })}</g>`; })() : '';
  const tier = (y, h, col) => `<path d="M-60 ${y + h}V${y}H${G.W + 60}V${y + h}Z" fill="${col}"/>`;
  const farY = pt(.5 + .25 * 0, rOut)[1], base = f1(map(0, Z0 + G.R)[1]);
  const sx = phone ? -20 : 676, sw = G.W - sx + 40, top = phone ? 92 : 126, wall = +base - 26;
  const rows = Math.floor((wall - top - 66) / 11), dots = [];
  const cols = ['#fbe9cb', '#ffd24a', '#e87b4e', '#bfe0d2', '#ffffff', '#3f8fc0'];
  for (let r0 = 0; r0 < rows; r0++) for (let x = sx + 12 + (r0 % 2) * 6, i = r0 * 5; x < G.W + 20; x += 11.6, i++) if ((i * 7 + r0 * 3) % 13 && Math.abs((x - sx) % 236 - 118) > 9) dots.push(`<circle cx="${f1(x)}" cy="${top + 62 + r0 * 11}" r="3.3" fill="${cols[(i * 17 + r0 * 29 + (i >> 2)) % cols.length]}"/>`);
  const stand = `<g><path d="M${sx} ${wall}V${top + 40}H${G.W + 40}V${wall}Z" fill="#1d5a40"/><path d="M${sx} ${top + 40}H${G.W + 40}V${top + 58}H${sx}Z" fill="#0f3625"/>${dots.join('')}
    ${Array.from({ length: Math.ceil(sw / 236) }, (_, i) => `<path d="M${sx + 236 * i + 110} ${top + 56}h16V${wall}h-16Z" fill="#2f7d58"/>`).join('')}
    <path d="M${sx - (phone ? 0 : 46)} ${top}L${G.W + 40} ${top - 34}V${top + 26}L${sx - (phone ? 0 : 20)} ${top + 42}Z" fill="#12402c"/><path d="M${sx - (phone ? 0 : 46)} ${top}L${G.W + 40} ${top - 34}V${top - 22}L${sx - (phone ? 0 : 41)} ${top + 10}Z" fill="#fff"/><path d="M${sx - 20} ${top + 42}L${G.W + 40} ${top + 26}V${top + 40}L${sx} ${top + 54}Z" fill="#0a2417" opacity=".5"/>
    ${Array.from({ length: phone ? 3 : 4 }, (_, i) => { const x = sx + sw * (i + .5) / (phone ? 3 : 4), y = top - 34 * (x - sx) / sw; return `<path d="M${f1(x)} ${f1(y)}V${f1(y - 44)}" stroke="#dfe7e2" stroke-width="3"/><path d="M${f1(x + 1)} ${f1(y - 44)}q14 -6 26 0t26 -1V${f1(y - 25)}q-14 6 -26 1t-26 1Z" fill="${['#e0603a', '#ffd24a', '#3f8fc0', '#fff'][i % 4]}"/>`; }).join('')}
    <rect x="${sx}" y="${wall}" width="${sw}" height="26" fill="#fff"/><rect x="${sx}" y="${wall + 20}" width="${sw}" height="6" fill="#b9cabf"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${sx + i * 130}" y="${wall}" width="62" height="20" fill="${['#e0603a', '#ffd24a', '#2f8653'][i % 3]}"/>`).join('')}</g>`;
  const land = phone ? '' : `<g transform="translate(0 52)"><path d="M0 262C60 232 130 226 210 240C300 212 420 206 520 234C590 218 650 222 720 240V${base - 52}H0Z" fill="#9cc6a4"/><path d="M0 ${base - 52}V276C80 254 150 262 240 270C360 248 470 258 560 270C620 262 660 262 720 268V${base - 52}Z" fill="#4f9468"/>${Array.from({ length: 19 }, (_, i) => `<circle cx="${20 + i * 38}" cy="${278 - (i * 7 % 5) * 2}" r="${15 + (i * 5) % 9}" fill="${i % 3 ? '#2f7d52' : '#3c8c5f'}"/>`).join('')}</g>`;
  const board = (() => { const [bx, by, bw, bh] = phone ? [444, 150, 270, 118] : [1130, 164, 218, 96]; return `<g class="board" transform="translate(${bx} ${by})"><path d="M${bw * .2} ${bh}V${bh + 40}M${bw * .8} ${bh}V${bh + 40}" stroke="#0a2417" stroke-width="9"/><rect x="-7" y="-7" width="${bw + 14}" height="${bh + 14}" rx="7" fill="#dfe7e2"/><rect width="${bw}" height="${bh}" rx="3" fill="#0a2417"/><text x="${bw / 2}" y="${bh * .56}" text-anchor="middle" style="font:600 ${phone ? 56 : 46}px var(--display)" fill="#ffd24a">${count} / ${total}</text><text x="${bw / 2}" y="${bh * .86}" text-anchor="middle" style="font:500 ${phone ? 26 : 20}px var(--display)" fill="#fff">topics done</text></g>`; })();
  const inR = r2 - 4, stripes = `<clipPath id="infield${phone ? 2 : 1}"><path d="${ring(inR)}"/></clipPath><g clip-path="url(#infield${phone ? 2 : 1})"><path d="${ring(inR)}" fill="#2f8a55"/>${Array.from({ length: 16 }, (_, i) => { const X = -640 + i * 160, a = map(X, 0), b = map(X + 80, 0), c = map(X + 80, 600), d = map(X, 600); return `<path d="M${[a, b, c, d].map((q) => q.slice(0, 2).map(f1).join(' ')).join('L')}Z" fill="#38985f"/>`; }).join('')}</g>`;
  const ath = phone
    ? (() => { const a = map(-120, 210), b = map(130, 300); return shadow(f1(a[0]), f1(a[1]), 54) + figure({ x: a[0], y: a[1] - 75, h: 158, ...JAV }) + highJump(b[0], b[1], .82); })()
    : (() => { const a = map(-30, 170), b = map(350, 215), c = map(-440, 230); return shadow(f1(a[0]), f1(a[1]), 66) + figure({ x: a[0], y: a[1] - 92, h: 196, ...JAV }) + highJump(b[0], b[1], 1.02) + shadow(f1(c[0]), f1(c[1]), 40) + figure({ x: c[0], y: c[1] - 60, h: 128, pose: POSE.stretch, skin: 'd', hair: 'pony', hairCol: '#8a4a1e', top: '#fff', legs: '#1d2a3a', leg: 'tight', shoe: '#ffd24a', slim: 1 }); })();
  return `<svg class="stadium" viewBox="0 0 ${G.W} ${G.H}" role="group" aria-label="Your lap: one stretch of lane for each topic">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0e6"/><stop offset="1" stop-color="#fbf0cf"/></linearGradient></defs>
    <g pointer-events="none"><rect width="${G.W}" height="${base}" fill="url(#sky)"/>${land}${stand}${board}<rect y="${base}" width="${G.W}" height="${G.H}" fill="#256f46"/><path d="${ring(G.R + 6)}" fill="#1d5a3a"/><path d="${ring(G.R)}" fill="#fff"/></g>
    ${lane(outer, rOut, r1, 'p1')}${lane(inner, r1, r2, 'p2')}
    <g pointer-events="none"><path d="${ring(inR + 3)}" fill="#fff"/>${stripes}${ath}${runner}</g></svg>`;
}
const JAV = { pose: POSE.javelin, skin: 'b', hair: 'bun', top: '#e0603a', legs: '#1d2a3a', leg: 'tight', shoe: '#ffd24a', sleeve: 'none', slim: 1, hold: (q) => `<g transform="translate(${q.map(f1).join(' ')}) rotate(-17)"><path d="M-44 .9L66 .2L72 0L66 -.2L-44 -.9Z" fill="#fff" stroke="#fff" stroke-width=".8"/><rect x="-6" y="-1.6" width="13" height="3.2" rx="1.2" fill="#143d2b"/></g>` };
function highJump(x, y, k) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${shadow(20, 4, 84, .22)}<path d="M-26 -34L92 -40L116 -8V6L-6 14L-26 -4Z" fill="#1f5f8c"/><path d="M-26 -34L92 -40L116 -8L-6 -2Z" fill="#4f9fcb"/>
    <path d="M-46 8V-120M70 -4V-126" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-46 -92L70 -98" stroke="#ffd24a" stroke-width="4"/>
    ${figure({ x: 6, y: -116, h: 132, pose: POSE.fosbury, skin: 'a', hair: 'short', top: '#fff', legs: '#e0603a', leg: 'tight', shoe: '#ffd24a', sleeve: 'none' })}</g>`;
}

// a small lap of n stretches, k of them lit: a quiz or mock score
export function lap(k, n, text) {
  const L = 70, R = 52, per = 4 * L + 2 * Math.PI * R, seg = per / n, g = n > 40 ? 0 : 3;
  const pt = (d) => { if (d < 2 * L) return [-L + d, R]; d -= 2 * L; if (d < Math.PI * R) { const a = Math.PI / 2 - d / R; return [L + R * Math.cos(a), R * Math.sin(a)]; } d -= Math.PI * R; if (d < 2 * L) return [L - d, -R]; const a = -Math.PI / 2 - (d - 2 * L) / R; return [-L + R * Math.cos(a), R * Math.sin(a)]; };
  const arc = (a, b) => 'M' + Array.from({ length: 9 }, (_, i) => pt(Math.min(per - .01, a + (b - a) * i / 8)).map(f1).join(' ')).join('L');
  return `<svg class="score-lap" viewBox="-136 -68 272 136" role="img" aria-label="${text}"><path d="M${-L} ${R}H${L}A${R} ${R} 0 0 0 ${L} ${-R}H${-L}A${R} ${R} 0 0 0 ${-L} ${R}Z" fill="#2f8a55" stroke="#fff" stroke-width="25"/><g fill="none" stroke-width="19">${Array.from({ length: n }, (_, i) => `<path d="${arc(i * seg + g / 2, (i + 1) * seg - g / 2)}" stroke="${i < k ? '#ffd24a' : '#c8522d'}"/>`).join('')}</g><text y="15" text-anchor="middle" fill="#fff">${text}</text></svg>`;
}
