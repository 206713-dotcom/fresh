/* Twistor — the start screen: a quantum field, and the electron's antimatter twin.
   What it shows (the same words are under "What you are looking at" on the start screen):
   - A faint lattice, seen in perspective, stands for a quantum field. It is never quite still, and it lights up where
     a particle passes, because in quantum field theory a particle is a ripple in its field.
   - A photon, a ripple in the electromagnetic field that leaves no track, turns into an electron (blue) and a positron
     (pink). A magnetic field across the chamber bends them opposite ways and they spiral inward as they lose energy:
     the "ram's horns" of bubble-chamber photographs. Strings of dots stand for the bubbles.
   - When a positron has slowed down it annihilates with an electron, usually into two photons going opposite ways.
   - Beam particles cross now and then, almost straight because they are fast; some knock an electron out of an atom,
     which curls up tightly (a delta ray).
   - Above it all, Dirac's equation for the electron (set in the page as text, not drawn here).
   Physics in the drawing: a track's radius is r = p/(qB). The particle loses momentum at a steady rate along its path,
   so r shrinks in step with the distance travelled and the track winds into a tightening spiral. Electron and positron
   have the same mass and opposite charge, so their spirals are mirror images. Speeds, sizes, colours, the lattice and
   the labels are drawing aids.
   Canvas 2D, so it runs everywhere. Like the twistor before it: one frame is timed first and the detail chosen from
   that; the clock advances by at most 1/24 s a frame; nothing is drawn while hidden. Reduced motion: one still frame.
   Tap the field to make a pair.
   API: WL.qft.start(canvas, opts) → { stop(), outro(done), supported, detail }   (the same as WL.twistor.start) */
(function () {
  'use strict';
  const WL = (window.WL = window.WL || {});
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const TAU = Math.PI * 2;
  const COL = { e: [92, 214, 255], p: [255, 122, 200], g: [206, 182, 255], b: [214, 218, 255], base: [150, 162, 255] };
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), sm = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a, 0, 1).toFixed(3)})`;

  function start(cv, opts) {
    const o = Object.assign({ intro: true }, opts || {});
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return { supported: false, detail: null, stop() {}, outro(d) { d(); } };
    const rnd = Math.random;
    let W = 0, H = 0, dpr = 1, budget = 2.4e6, density = 1, alive = true, raf = 0, last = -1, clock = 0, visible = true, inView = true;
    let outroAt = 0, outroDone = null, cost = null, labelsLeft = 3;
    const font = (getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif');

    /* ---------- the camera: above the field's plane (z = 0), looking down into it ---------- */
    const cam = { x: 0, y: 0, z: 0, f: [0, 1, 0], r: [1, 0, 0], u: [0, 0, 1], k: 1 };
    let shape = null;                                     // where the camera sits, and where the action goes, for this screen
    function chooseShape() {
      const a = W / Math.max(1, H);
      // the camera looks down at about 40 degrees, so spirals stay round enough to read and the lattice still recedes
      if (a < 0.85) shape = { e: [0, -2.6, 10.5], t: [0, 3.4, 0], fov: 1.0, box: [0.1, 0.18, 0.9, 0.5] };       // tall: the top of the screen, under the equation
      else if (a < 1.3) shape = { e: [0, -5.6, 9.2], t: [0, 4.0, 0], fov: 0.95, box: [0.44, 0.32, 0.94, 0.86] };
      else shape = { e: [0, -6.2, 8.8], t: [0, 4.2, 0], fov: 0.92, box: [0.5, 0.32, 0.95, 0.88] };            // wide: right of the words, under the equation
    }
    function place(t, q) {
      const S = shape, dr = Math.sin(t * 0.07) * 0.7, bob = Math.sin(t * 0.05 + 1) * 0.3;
      let ex = S.e[0] + dr, ey = S.e[1] + bob * 0.4, ez = S.e[2] + bob * 0.25, tx = S.t[0] + dr * 0.55, ty = S.t[1], tz = 0;
      if (q > 0) {                                        // Enter: dive down into the field
        const e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, aim = actionCentre();
        ex += (aim[0] - ex) * e * 0.92; ey += (aim[1] - 1.2 - ey) * e * 0.92; ez += (0.55 - ez) * e;
        tx += (aim[0] - tx) * e; ty += (aim[1] + 2.5 - ty) * e;
      }
      cam.x = ex; cam.y = ey; cam.z = ez;
      let fx = tx - ex, fy = ty - ey, fz = tz - ez; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
      let rx = fy, ry = -fx; const rl = Math.hypot(rx, ry) || 1; rx /= rl; ry /= rl;
      cam.f = [fx, fy, fz]; cam.r = [rx, ry, 0]; cam.u = [ry * fz, -rx * fz, rx * fy - ry * fx];
      cam.k = (H * 0.5) / Math.tan(shape.fov / 2);
    }
    const P = new Float64Array(4);
    function proj(x, y, z) {                              // into P: screen x, screen y, depth, pixels per unit
      const dx = x - cam.x, dy = y - cam.y, dz = z - cam.z, d = dx * cam.f[0] + dy * cam.f[1] + dz * cam.f[2];
      if (d < 0.3) return false;
      const s = cam.k / d;
      P[0] = W * 0.5 + (dx * cam.r[0] + dy * cam.r[1]) * s; P[1] = H * 0.5 - (dx * cam.u[0] + dy * cam.u[1] + dz * cam.u[2]) * s; P[2] = d; P[3] = s;
      return true;
    }
    function unproj(sx, sy) {                             // a point on the screen back onto the field's plane
      const a = (sx - W * 0.5) / cam.k, b = -(sy - H * 0.5) / cam.k;
      const dx = cam.f[0] + a * cam.r[0] + b * cam.u[0], dy = cam.f[1] + a * cam.r[1] + b * cam.u[1], dz = cam.f[2] + b * cam.u[2];
      if (dz > -1e-3) return null;
      const k = -cam.z / dz; return [cam.x + dx * k, cam.y + dy * k];
    }
    const actionCentre = () => { const b = shape.box; return unproj(W * (b[0] + b[2]) / 2, H * (b[1] + b[3]) / 2) || [0, 4]; };
    const scaleAt = (x, y) => (proj(x, y, 0) ? P[3] : 1);
    const px = (n) => n * dpr * clamp(Math.min(W, H) / dpr / 860, 0.62, 1.25);   // a length in CSS pixels, for this screen

    /* ---------- the field: a lattice of points in rows and columns ---------- */
    let LX, LY, LP, LS, rows, cols, NP = 0, sp = 0.3;
    function lattice() {
      place(0, 0);
      const foot = unproj(W * 0.5, H * 0.995) || [cam.x, cam.y + 2];
      proj(foot[0], foot[1], 0); sp = px(21) * density / P[3];
      const far = unproj(W * 0.5, H * 0.015), yFar = Math.min(far ? far[1] : 60, cam.y + 60), xs = [], ys = [], ps = [], ss = [];
      rows = []; const colMap = new Map(), most = (W * H > 1.4e6 ? 9000 : 6500) / density;
      let lastY = 1e9;
      for (let j = 0, y = foot[1] - sp; y < yFar && xs.length < most; j++, y += sp) {
        if (!proj(cam.x, y, 0)) continue;
        const s = P[3]; if (lastY - P[1] < 2.6 * dpr || s * sp < 4 * dpr) break;   // rows closer than a few pixels: stop
        lastY = P[1];
        const half = (W * 0.58) / s + sp, k0 = Math.floor((cam.x - half) / sp), k1 = Math.ceil((cam.x + half) / sp), r = [];
        for (let k = k0; k <= k1; k++) { const i = xs.length; xs.push(k * sp); ys.push(y); ps.push(rnd() * TAU); ss.push(s); r.push(i); if (!colMap.has(k)) colMap.set(k, []); colMap.get(k).push(i); }
        rows.push(r);
      }
      cols = [...colMap.values()].filter(c => c.length > 2);
      NP = xs.length; LX = Float32Array.from(xs); LY = Float32Array.from(ys); LP = Float32Array.from(ps); LS = Float32Array.from(ss);
    }

    /* ---------- what happens on the field ---------- */
    const tracks = [], ripples = [], packets = [], flashes = [], labels = [];
    // a charged track: q = +1 or -1; r0 the starting radius; it winds inward until the radius is tiny
    function track(kind, x, y, th, q, r0, v, L, born) {
      const t = { kind, x, y, th, q, r0, r: r0, v, L, s: 0, pts: [x, y], born, ended: 0, step: r0 * 0.05 };
      tracks.push(t); return t;
    }
    function pair(at, t, label) {
      const box = shape.box, sx = at ? at[0] : W * (box[0] + (box[2] - box[0]) * (0.12 + 0.76 * rnd())), sy = at ? at[1] : H * (box[1] + (box[3] - box[1]) * (0.15 + 0.7 * rnd()));
      const v0 = unproj(sx, sy); if (!v0) return;
      const s = scaleAt(v0[0], v0[1]), th = (rnd() - 0.5) * 1.3, L0 = px(190) / s;
      packets.push({ x: v0[0] - Math.cos(th) * L0, y: v0[1] - Math.sin(th) * L0, ux: Math.cos(th), uy: Math.sin(th), len: L0, t0: t, dur: 0.55, then: { at: v0, th, s, label }, col: 'g', w: px(10) / s, lam: px(16) / s });
    }
    function convert(c, t) {                              // the photon becomes an electron and a positron
      // the photon's energy is shared unevenly; each track starts at r = p/(qB) and loses momentum steadily along its path
      const [x, y] = c.at, s = c.s, R = px(150 + 170 * rnd()) / s, f = 0.28 + 0.44 * rnd(), v = px(330) / s;
      const e = track('e', x, y, c.th + 0.05, -1, R * f, v, 9 * R * f, t), p = track('p', x, y, c.th - 0.05, 1, R * (1 - f), v, 9 * R * (1 - f), t);
      ripples.push({ x, y, t0: t, c: px(240) / s, w: px(26) / s, a: 1, col: 'g' });
      flashes.push({ x, y, t0: t, size: px(70), col: COL.g, dur: 0.7 });
      if (c.label || labelsLeft > 0) { labelsLeft--; labels.push({ x, y, t0: t, dx: -px(16), dy: -px(10), text: 'γ' }, { tr: e, t0: t + 0.18, text: 'e⁻' }, { tr: p, t0: t + 0.18, text: 'e⁺' }); }
    }
    function annihilate(tr, t) {                          // a slow positron meets an electron: two photons, opposite ways
      const s = scaleAt(tr.x, tr.y), a = rnd() * TAU, L0 = px(130) / s;
      for (const sgn of [1, -1]) packets.push({ x: tr.x, y: tr.y, ux: Math.cos(a) * sgn, uy: Math.sin(a) * sgn, len: L0, t0: t, dur: 0.6, col: 'g', w: px(8) / s, lam: px(13) / s, fadeOut: true });
      ripples.push({ x: tr.x, y: tr.y, t0: t, c: px(200) / s, w: px(20) / s, a: 0.7, col: 'p' });
      flashes.push({ x: tr.x, y: tr.y, t0: t, size: px(54), col: [255, 214, 240], dur: 0.6 });
      if (labelsLeft > -2 && rnd() < 0.5) { labelsLeft--; labels.push({ x: tr.x, y: tr.y, t0: t, dx: px(12), dy: -px(12), text: 'e⁺ e⁻ → γ γ' }); }
    }
    function beams(t) {                                   // a burst of nearly straight, fast beam tracks from the left
      const n = 1 + Math.floor(rnd() * 3), y0 = H * (shape.box[1] + (shape.box[3] - shape.box[1]) * rnd());
      for (let i = 0; i < n; i++) {
        const v0 = unproj(-px(30), clamp(y0 + (i - n / 2) * px(26), 0, H)); if (!v0) continue;
        const s = scaleAt(v0[0], v0[1]), r0 = px(2600 + 1600 * rnd()) / s;
        const b = track('b', v0[0], v0[1], (rnd() - 0.5) * 0.12, rnd() < 0.5 ? 1 : -1, r0, px(1100) / s, 1e9, t);
        b.delta = rnd() < 0.65 ? 0.12 + 0.5 * rnd() : -1;
      }
    }
    let nextPair = o.intro ? 1.4 : 0.4, nextBeam = 3.0;
    function update(t, dt) {
      if (t >= nextPair && !outroAt) { pair(null, t, false); nextPair = t + 1.25 + rnd() * 1.0; }
      if (t >= nextBeam && !outroAt) { beams(t); nextBeam = t + 3.2 + rnd() * 3.5; }
      for (let i = packets.length - 1; i >= 0; i--) { const k = packets[i]; if (t - k.t0 >= k.dur) { packets.splice(i, 1); if (k.then) convert(k.then, t); } }
      for (const tr of tracks) {
        if (tr.ended) continue;
        let ds = tr.v * dt;
        while (ds > 0) {
          const h = Math.min(ds, tr.step); ds -= h;
          if (tr.kind !== 'b') tr.r = Math.max(tr.r0 * 0.012, tr.r0 * (1 - tr.s / tr.L));
          tr.th += (tr.q * h) / tr.r; tr.x += Math.cos(tr.th) * h; tr.y += Math.sin(tr.th) * h; tr.s += h;
          tr.step = Math.max(tr.r * 0.08, tr.r0 * 0.004);
          if (tr.kind === 'b') { if (tr.delta > 0 && t - tr.born > tr.delta) { tr.delta = -1; const s = scaleAt(tr.x, tr.y); const rd = px(9 + 12 * rnd()) / s; track('d', tr.x, tr.y, tr.th + (rnd() < 0.5 ? 1.3 : -1.3), -1, rd, px(170) / s, 5.4 * rd, t); } }
          else if (tr.r <= tr.r0 * 0.0125 || tr.s >= tr.L) { tr.ended = t; if (tr.kind === 'p') annihilate(tr, t); break; }
        }
        const n = tr.pts.length, lx = tr.pts[n - 2], ly = tr.pts[n - 1];
        if (Math.hypot(tr.x - lx, tr.y - ly) > tr.r0 * 0.01 + sp * 0.06) tr.pts.push(tr.x, tr.y);
        if (tr.kind === 'b' && (!proj(tr.x, tr.y, 0) || P[0] > W + px(60) || t - tr.born > 4)) tr.ended = t;
      }
      for (let i = tracks.length - 1; i >= 0; i--) { const tr = tracks[i]; if (tr.ended && t - tr.ended > (tr.kind === 'b' ? 1.2 : 4.5)) tracks.splice(i, 1); }
      for (let i = ripples.length - 1; i >= 0; i--) if (t - ripples[i].t0 > 3.2) ripples.splice(i, 1);
      for (let i = flashes.length - 1; i >= 0; i--) if (t - flashes[i].t0 > flashes[i].dur) flashes.splice(i, 1);
      for (let i = labels.length - 1; i >= 0; i--) if (t - labels[i].t0 > 2.2) labels.splice(i, 1);
      if (tracks.length > 46) tracks.splice(0, tracks.length - 46);
    }

    /* ---------- drawing ---------- */
    const glow = {};                                      // soft round sprites, one per colour
    function sprite(c) {
      const k = c.join(','); if (glow[k]) return glow[k];
      const g = document.createElement('canvas'); g.width = g.height = 64; const x = g.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, rgba([255, 255, 255], 1)); gr.addColorStop(0.18, rgba(c, 0.9)); gr.addColorStop(0.45, rgba(c, 0.28)); gr.addColorStop(1, rgba(c, 0));
      x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return (glow[k] = g);
    }
    const TINTS = ['base', 'e', 'p', 'g'], LEVELS = 7;
    const buckets = TINTS.map(() => Array.from({ length: LEVELS }, () => []));
    const field = { h: null, w: null, c: null };
    function draw(now, T) {
      const t = T == null ? clock : T, q = outroAt ? Math.min(1, (now - outroAt) / 2400) : 0;
      place(t, q);
      const ac = actionCentre(), refS = scaleAt(ac[0], ac[1]);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
      const intro = o.intro && !REDUCED ? sm(0, 1.1, t) : 1, outFade = 1 - sm(0.55, 1, q), boost = 1 + 1.6 * sm(0.15, 0.7, q);
      ctx.globalAlpha = intro * outFade;
      // the sources that excite the field this frame
      const src = [];
      for (const tr of tracks) if (!tr.ended || t - tr.ended < 0.2) { const s = scaleAt(tr.x, tr.y); src.push([tr.x, tr.y, (tr.kind === 'b' ? 0.35 : 0.9) * (tr.ended ? 0.4 : 1), px(tr.kind === 'b' ? 16 : 26) / s, tr.kind === 'p' ? 2 : tr.kind === 'b' ? 0 : 1]); }
      // the lattice: height and colour of every point
      if (!field.h || field.h.length !== NP) { field.h = new Float32Array(NP); field.w = new Float32Array(NP); field.c = new Uint8Array(NP); }
      const fh = field.h, fw = field.w, fc = field.c, sweep = o.intro && !REDUCED ? (t - 0.15) * 26 : 1e9;
      for (let i = 0; i < NP; i++) {
        const x = LX[i], y = LY[i];
        let h = 0.05 * Math.sin(0.9 * x + 1.3 * t) * Math.sin(0.7 * y - 0.9 * t) + 0.035 * Math.sin(1.7 * x - 0.8 * y + 2.1 * t) + 0.03 * Math.sin(t * 6.3 + LP[i]);
        let ex = 0, best = 0, tint = 0;
        for (let k = 0; k < src.length; k++) { const S = src[k], dx = x - S[0], dy = y - S[1], R = S[3], d2 = dx * dx + dy * dy; if (d2 > 9 * R * R) continue; const a = S[2] * Math.exp(-d2 / (R * R)); h += a * 0.8; ex += a; if (a > best) { best = a; tint = S[4]; } }
        for (let k = 0; k < ripples.length; k++) {
          const R = ripples[k], age = t - R.t0, dx = x - R.x, dy = y - R.y, d = Math.sqrt(dx * dx + dy * dy), ph = d - R.c * age;
          if (ph > 2.2 * R.w || ph < -3 * R.w) continue;
          const a = R.a * Math.exp(-(ph * ph) / (R.w * R.w)) * Math.exp(-age * 0.9) * (1 + 0.4 * Math.cos((ph / R.w) * 3));
          h += a * 0.7; ex += a * 0.8; if (a > best) { best = a; tint = R.col === 'p' ? 2 : 3; }
        }
        for (let k = 0; k < packets.length; k++) {
          const K = packets[k], age = (t - K.t0) / K.dur, dx = x - K.x, dy = y - K.y, al = dx * K.ux + dy * K.uy - K.len * age, pe = -dx * K.uy + dy * K.ux;
          if (Math.abs(pe) > 3 * K.w || al > 4 * K.lam || al < -5 * K.lam) continue;
          const a = (K.fadeOut ? 1 - age : 1) * Math.exp(-(al * al) / (K.lam * K.lam * 4) - (pe * pe) / (K.w * K.w)) * (0.65 + 0.35 * Math.cos((al / K.lam) * 3.2));
          h += a * 0.8; ex += a; if (a > best) { best = a; tint = 3; }
        }
        const swept = sm(0, 6, sweep - (y - cam.y));
        fh[i] = h * swept; fw[i] = Math.min(1.6, ex) * swept; fc[i] = ex > 0.07 ? tint : 0;
      }
      // rows and columns of the mesh, faint, then the points
      ctx.globalCompositeOperation = 'lighter';
      const zk = sp * 1.6;
      ctx.lineWidth = Math.max(0.6, 0.75 * dpr);
      for (const pass of [rows, cols]) {
        for (const r of pass) {
          let n = 0, depth = 0; ctx.beginPath();
          for (const i of r) { if (!proj(LX[i], LY[i], fh[i] * zk)) { n = 0; continue; } if (n++) ctx.lineTo(P[0], P[1]); else ctx.moveTo(P[0], P[1]); if (P[3] > depth) depth = P[3]; }
          if (n < 2) continue;
          const fog = clamp((depth * sp) / px(22), 0, 1);
          ctx.strokeStyle = rgba(COL.base, (pass === rows ? 0.15 : 0.1) * fog * boost); ctx.stroke();
        }
      }
      for (const b of buckets) for (const l of b) l.length = 0;
      for (let i = 0; i < NP; i++) {
        if (!proj(LX[i], LY[i], fh[i] * zk)) continue;
        const fog = clamp((P[3] * sp) / px(22), 0.15, 1), br = clamp((0.16 + 0.55 * fw[i] + 0.9 * Math.max(0, fh[i])) * fog * boost, 0, 1);
        const lv = Math.min(LEVELS - 1, Math.floor(br * LEVELS)); if (lv <= 0 && fw[i] < 0.02 && (i & 1)) continue;
        const sz = clamp(P[3] * sp * 0.085, 0.7 * dpr, 2.6 * dpr) * (1 + fw[i] * 0.8);
        buckets[fc[i]][lv].push(P[0] - sz / 2, P[1] - sz / 2, sz);
      }
      for (let ti = 0; ti < TINTS.length; ti++) for (let lv = 0; lv < LEVELS; lv++) {
        const L = buckets[ti][lv]; if (!L.length) continue;
        ctx.fillStyle = rgba(COL[TINTS[ti]], ti ? 0.25 + 0.75 * (lv + 1) / LEVELS : 0.18 + 0.6 * (lv + 1) / LEVELS);
        ctx.beginPath(); for (let k = 0; k < L.length; k += 3) ctx.rect(L[k], L[k + 1], L[k + 2], L[k + 2]); ctx.fill();
      }
      // the tracks: a soft glow under a string of bubbles
      for (const tr of tracks) {
        const age = tr.ended ? t - tr.ended : 0, a = (tr.ended ? Math.exp(-age / (tr.kind === 'b' ? 0.5 : 1.9)) : 1) * (tr.kind === 'b' ? 0.55 : 1);
        if (a < 0.02) continue;
        const c = COL[tr.kind === 'p' ? 'p' : tr.kind === 'b' ? 'b' : 'e'], pts = tr.pts;
        ctx.beginPath(); let n = 0, sc = 1;
        for (let k = 0; k < pts.length; k += 2) { if (!proj(pts[k], pts[k + 1], 0.02)) { n = 0; continue; } if (n++) ctx.lineTo(P[0], P[1]); else ctx.moveTo(P[0], P[1]); sc = P[3]; }
        if (proj(tr.x, tr.y, 0.02)) { if (n++) ctx.lineTo(P[0], P[1]); else ctx.moveTo(P[0], P[1]); }
        if (n < 2) continue;
        const wsc = clamp(sc / refS, 0.5, 1.6);
        ctx.setLineDash([]); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.strokeStyle = rgba(c, 0.045 * a); ctx.lineWidth = px(tr.kind === 'b' ? 8 : 16) * wsc; ctx.stroke();
        ctx.strokeStyle = rgba(c, 0.13 * a); ctx.lineWidth = px(tr.kind === 'b' ? 3.5 : 6) * wsc; ctx.stroke();
        ctx.strokeStyle = rgba(c, 0.9 * a); ctx.lineWidth = px(tr.kind === 'b' ? 1.1 : 1.6) * wsc; ctx.setLineDash([px(1.3) * wsc, px(2.3) * wsc]); ctx.stroke();
        ctx.setLineDash([]);
        if (!tr.ended && proj(tr.x, tr.y, 0.02)) { const g = sprite(c), r = px(tr.kind === 'b' ? 9 : 15) * wsc; ctx.globalAlpha = intro * outFade * (tr.kind === 'b' ? 0.6 : 1); ctx.drawImage(g, P[0] - r, P[1] - r, 2 * r, 2 * r); ctx.globalAlpha = intro * outFade; }
      }
      // flashes where pairs are made and where positrons die
      for (const f of flashes) {
        const age = (t - f.t0) / f.dur; if (age < 0 || !proj(f.x, f.y, 0.02)) continue;
        const r = f.size * (0.4 + 1.2 * age) * clamp(P[3] / refS, 0.5, 1.6);
        ctx.globalAlpha = intro * outFade * (1 - age) * (1 - age); ctx.drawImage(sprite(f.col), P[0] - r, P[1] - r, 2 * r, 2 * r);
      }
      ctx.globalAlpha = intro * outFade;
      // a few labels, the first times things happen
      ctx.globalCompositeOperation = 'source-over'; ctx.font = `500 ${Math.round(px(13))}px ${font}`; ctx.textBaseline = 'middle';
      for (const L of labels) {
        const age = t - L.t0; if (age < 0) continue;
        let x, y; if (L.tr) { const pts = L.tr.pts, k = Math.min(pts.length - 2, 2 * Math.round(pts.length * 0.12)); if (!proj(pts[k], pts[k + 1], 0.02)) continue; x = P[0] + (L.tr.kind === 'e' ? px(10) : px(10)); y = P[1] + (L.tr.kind === 'e' ? -px(12) : px(14)); }
        else { if (!proj(L.x, L.y, 0.02)) continue; x = P[0] + L.dx; y = P[1] + L.dy; }
        ctx.globalAlpha = intro * outFade * sm(0, 0.25, age) * (1 - sm(1.5, 2.2, age)) * 0.9;
        ctx.fillStyle = L.text === 'e⁻' ? rgba(COL.e, 1) : L.text === 'e⁺' ? rgba(COL.p, 1) : 'rgba(232,236,255,1)';
        ctx.fillText(L.text, x, y);
      }
      ctx.globalAlpha = 1;
    }

    /* ---------- running ---------- */
    function resize() {
      const cw = cv.clientWidth || innerWidth, ch = cv.clientHeight || innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(budget / (cw * ch)));
      W = Math.max(2, Math.round(cw * dpr)); H = Math.max(2, Math.round(ch * dpr)); cv.width = W; cv.height = H;
      chooseShape(); lattice();
    }
    function loop(now) {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      const dt = last < 0 ? 0 : now - last; last = now;
      if (!visible) return;
      const step = Math.min(dt, 1000 / 24) / 1000;
      clock += step; update(clock, step); draw(now);
      if (outroAt && outroDone && now - outroAt > 2400 * 0.7) { const f = outroDone; outroDone = null; f(); }
    }
    /* time a few frames before anything is shown, and lighten the field if they are slow (about 9 ms at most) */
    function choose() {
      const keep = labelsLeft;
      for (let i = 0; i < 3; i++) { pair(null, 0, false); packets.forEach(k => { k.t0 = -k.dur; }); update(0.01, 0.01); }
      const ts = []; for (let i = 0; i < 3; i++) { const a = performance.now(); draw(performance.now(), 2 + i * 0.1); ts.push(performance.now() - a); }
      const c = Math.min(ts[1], ts[2]);
      tracks.length = 0; packets.length = 0; ripples.length = 0; flashes.length = 0; labels.length = 0; labelsLeft = keep;
      if (c > 9) { density = c > 18 ? 1.6 : 1.3; budget = c > 18 ? 1.1e6 : 1.6e6; resize(); }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
      return Math.round(c * 10) / 10;
    }
    const onVis = () => { visible = !document.hidden && inView; };
    let io = null;
    if ('IntersectionObserver' in window) { io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; onVis(); }); io.observe(cv); }
    document.addEventListener('visibilitychange', onVis);
    addEventListener('resize', resize);
    resize();
    // tap the field to make a pair there
    const tap = (e) => { if (outroAt || REDUCED) return; const r = cv.getBoundingClientRect(); pair([(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)], clock, true); };
    cv.addEventListener('pointerdown', tap); cv.style.cursor = 'crosshair';
    if (REDUCED) {                                        // one still frame: a few pairs, already drawn out
      clock = 7;
      for (let k = 0; k < 4; k++) { pair(null, 0, false); }
      packets.forEach(k => { k.t0 = -k.dur; }); update(0, 0.001);
      for (let i = 0; i < 160; i++) update(0.05 * i, 0.05);
      tracks.forEach(tr => { if (tr.ended) tr.ended = 7; });
      ripples.length = 0; flashes.length = 0; labels.length = 0;
      draw(performance.now(), 7);
    } else {
      try { cost = choose(); } catch (e) { cost = null; }
      raf = requestAnimationFrame(loop);
    }
    return {
      supported: true,
      get detail() { return { points: NP, dpr: Math.round(dpr * 100) / 100, cost }; },
      stop() { alive = false; cancelAnimationFrame(raf); removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVis); if (io) io.disconnect(); cv.removeEventListener('pointerdown', tap); },
      /* dive into the field; done() runs part-way, while the picture is still fading */
      outro(done) {
        if (REDUCED || !alive) { done(); return; }
        pair(null, clock, false); pair(null, clock, false);   // two last pairs as the camera goes in
        outroDone = done; outroAt = performance.now();
        setTimeout(() => { if (outroDone) { const f = outroDone; outroDone = null; f(); } }, 3200);
      },
      /* draw one frame at a chosen time, for checking stills */
      renderAt(T) { draw(performance.now(), T); }
    };
  }
  WL.qft = { start };
})();
