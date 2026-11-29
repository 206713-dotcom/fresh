/* Fresh Sociology: the live society on the start screen.
   A few hundred people, each drawn as a small figure, who move towards the places one idea gives them:
   tied into networks, ringed by the agents of socialisation, stacked in a class pyramid, and so on.
   Every person keeps their own identity between ideas, so you can watch the same society rearrange. */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };
  const gauss = (i, k) => { const u = rnd(i, k) || 1e-6, v = rnd(i, k + 17); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };
  const PAL = { cream: '#f6efd8', coral: '#f6bb83', gold: '#f3d77a', teal: '#a8e6c1', violet: '#b79cff', pink: '#ffb3c1', sky: '#9fd3f2', red: '#ff7a6b', dim: '#9bb39b', lime: '#e4eeb2' };
  const COMM = [PAL.lime, PAL.coral, PAL.teal, PAL.violet, PAL.gold, PAL.sky, PAL.pink, '#cfe39a', '#d6cbff'];
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

  const IDEAS = {
    network: { label: 'Social networks', say: 'Society is not a heap of separate individuals. People are tied to each other in families, friendship groups and communities, and a few people bridge between groups. Sociology studies these ties and the patterns they make.', key: [['Each colour', 'a community'], ['Lines', 'social ties']] },
    socialisation: { label: 'Socialisation', say: 'The large figure in the middle is a child. Family surrounds them first (primary socialisation); then school, friends and the media (secondary socialisation). The pulses travelling inwards are the norms and values each agent passes on.', key: [['Family', PAL.coral], ['School', PAL.gold], ['Peers', PAL.teal], ['Media', PAL.violet]] },
    stratification: { label: 'Stratification', say: 'The same people, ranked into layers by wealth, income and status. Few are at the top and many are lower down. Who ends up where is shaped by the family you are born into as well as by talent and effort.', key: [['Upper class', PAL.gold], ['Middle class', PAL.violet], ['Working class', PAL.lime], ['Poorest', PAL.coral]] },
    mobility: { label: 'Social mobility', say: 'People move between the layers: upward mobility (glowing trails rising) and downward mobility (trails falling). Most moves are short, and most people stay near where they started. A completely open society would mix far faster than this.', key: [['Moving up', PAL.gold], ['Moving down', PAL.coral]] },
    labelling: { label: 'Labelling', say: 'Someone is given a label, "deviant". Others start to keep their distance, so the labelled person drifts towards people with the same label. Over time a deviant subculture forms: the label has helped to create the behaviour it described.', key: [['Labelled', PAL.red], ['Labelled subculture', PAL.pink]] },
    global: { label: 'Globalisation', say: 'Separate societies, now tied together. The bright specks are flows of goods, money, media and ideas, and now and then a person migrates along a route. Distance matters less than it did: sociologists call this time–space compression.', key: [['Flows', PAL.gold], ['Migration', PAL.cream]] },
  };
  const ORDER = ['network', 'socialisation', 'stratification', 'mobility', 'labelling', 'global'];

  function View(canvas, opts) {
    opts = opts || {};
    const g = canvas.getContext('2d'), reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const N = opts.n || 320;
    let W = 0, H = 0, dpr = 1, box = { x: 0, y: 0, w: 1, h: 1 }, wide = true;
    const P = [];
    for (let i = 0; i < N; i++) P.push({ i, x: rnd(i, 1), y: rnd(i, 2), vx: 0, vy: 0, tx: 0, ty: 0, col: hex(PAL.cream), tc: hex(PAL.cream), a: 1, ta: 1, s: 1, ts: 1, comm: i % 9, trail: [] });
    // class layers: 5% top, 25% middle, 45% working, 25% poorest; mixed so the layers are not set by index
    const order = P.map(p => p.i).sort((a, b) => rnd(a, 9) - rnd(b, 9));
    const cuts = [0.05, 0.30, 0.75, 1];
    order.forEach((id, k) => { P[id].rank = cuts.findIndex(c => k < c * N); });
    const ties = [];
    for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) { const same = P.filter(q => q.comm === P[i].comm && q.i !== i); const j = same[Math.floor(rnd(i, 30 + k) * same.length)]; if (j && j.i > i) ties.push([i, j.i]); }
    for (let k = 0; k < 14; k++) ties.push([Math.floor(rnd(k, 50) * N), Math.floor(rnd(k, 51) * N)]);

    let idea = 'network', t0 = 0, raf = 0, on = false, last = 0, mouse = null, labels = [], extra = null, drag = false;
    const st = {};   // per-idea state

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      wide = W >= 980;
      box = wide ? { x: W * 0.50, y: H * 0.13, w: W * 0.46, h: H * 0.70 } : { x: W * 0.04, y: H * 0.07, w: W * 0.92, h: H * 0.5 };
      apply(idea, true);
    }
    const X = u => box.x + u * box.w, Y = v => box.y + v * box.h, R = Math.min.bind(Math);

    /* ---------- the ideas: each one sets a target place, colour, size and opacity for everyone ---------- */
    function layout(name) {
      labels = []; extra = null;
      const aspect = box.w / box.h;
      if (name === 'network') {
        const C = []; for (let c = 0; c < 9; c++) { const a = c / 9 * TAU + 0.4, r = c % 2 ? 0.34 : 0.27; C.push([0.5 + Math.cos(a) * r / Math.max(1, aspect) * 1.2, 0.5 + Math.sin(a) * r * 0.95]); }
        P.forEach(p => { const c = C[p.comm]; p.tx = X(c[0] + gauss(p.i, 3) * 0.045 / Math.max(1, aspect)); p.ty = Y(c[1] + gauss(p.i, 4) * 0.055); p.tc = hex(COMM[p.comm]); p.ta = 1; p.ts = 1; });
        extra = 'ties';
      }
      if (name === 'socialisation') {
        const rings = [['Family', 10, 0.11, PAL.coral], ['School', 34, 0.2, PAL.gold], ['Peers', 54, 0.29, PAL.teal], ['Media', 86, 0.39, PAL.violet]];
        const cx = X(0.5), cy = Y(0.5), unit = R(box.w, box.h * 1.05);
        const others = order.filter(id => id !== 0); let k = 0;
        const child = P[0]; child.tx = cx; child.ty = cy; child.tc = hex(PAL.cream); child.ta = 1; child.ts = 2.3;
        st.rings = [];
        rings.forEach(([name, n, r, col], ri) => { st.rings.push([r * unit, col, name]); for (let j = 0; j < n && k < others.length; j++, k++) { const p = P[others[k]], a = j / n * TAU + ri * 0.4; p.tx = cx + Math.cos(a) * r * unit; p.ty = cy + Math.sin(a) * r * unit; p.tc = hex(col); p.ta = 1; p.ts = 1; } labels.push([name, cx, cy - r * unit - 14, col]); });
        for (; k < others.length; k++) { const p = P[others[k]], a = rnd(p.i, 6) * TAU, r = (0.47 + rnd(p.i, 7) * 0.12) * unit; p.tx = cx + Math.cos(a) * r * 1.25; p.ty = cy + Math.sin(a) * r * 0.9; p.tc = hex(PAL.dim); p.ta = 0.22; p.ts = 0.8; }
        extra = 'pulses';
      }
      if (name === 'stratification' || name === 'mobility') {
        const names = ['Upper class', 'Middle class', 'Working class', 'Poorest'], cols = [PAL.gold, PAL.violet, PAL.lime, PAL.coral];
        const top = 0.04, bot = 0.98, apexW = 0.04;
        const byRank = [0, 1, 2, 3].map(r => P.filter(p => p.rank === r));
        // each layer takes a band of the triangle with area in proportion to its people
        const area = y => (y - top) * (apexW + (y - top) / (bot - top) * (1 - apexW)) ;
        let yA = top; st.bands = [];
        byRank.forEach((ps, r) => {
          const share = ps.length / N, total = area(bot), target = area(yA) + share * total;
          let lo = yA, hi = bot; for (let it = 0; it < 30; it++) { const mid = (lo + hi) / 2; if (area(mid) < target) lo = mid; else hi = mid; }
          const yB = r === 3 ? bot : hi; st.bands.push([yA, yB, cols[r], names[r]]);
          const rows = Math.max(1, Math.round((yB - yA) * box.h / 15)), slots = [];
          for (let rr = 0; rr < rows; rr++) { const y = yA + (rr + 0.5) / rows * (yB - yA), wy = apexW + (y - top) / (bot - top) * (1 - apexW); slots.push([y, wy]); }
          const tot = slots.reduce((s, x) => s + x[1], 0); let idx = 0;
          slots.forEach(([y, wy], rr) => { const n = Math.round(wy / tot * ps.length), off = rr % 2 ? 0.5 : 0; for (let j = 0; j < n && idx < ps.length; j++, idx++) { const p = ps[idx]; p.tx = X(0.45 + ((j + 0.25 + off) / n - 0.5) * wy * 0.74); p.ty = Y(y); } });
          for (; idx < ps.length; idx++) { const p = ps[idx]; p.tx = X(0.45 + (rnd(p.i, 8) - 0.5) * 0.4); p.ty = Y((yA + yB) / 2); }
          ps.forEach(p => { p.tc = hex(cols[r]); p.ta = 1; p.ts = 1; });
          labels.push([names[r], X(0.45) + (apexW + ((yA + yB) / 2 - top) / (bot - top) * (1 - apexW)) * box.w * 0.37 + 22, Y((yA + yB) / 2) + 2, cols[r], 'left']);
          yA = yB;
        });
        extra = name === 'mobility' ? 'moves' : 'bands';
      }
      if (name === 'labelling') {
        const cx = X(0.42), cy = Y(0.5), unit = R(box.w, box.h);
        st.crowd = { cx, cy, unit }; st.sub = st.sub || [];
        P.forEach(p => { const a = rnd(p.i, 11) * TAU, r = Math.sqrt(rnd(p.i, 12)) * 0.4 * unit; p.hx = cx + Math.cos(a) * r * 1.15; p.hy = cy + Math.sin(a) * r; p.tx = p.hx; p.ty = p.hy; p.tc = hex(PAL.cream); p.ta = 0.9; p.ts = 1; });
        st.tagged = null; st.tagAt = -9; st.sub = [];
        labels.push(['Labelled subculture', X(0.86), Y(0.84) + 34, PAL.pink]);
        extra = 'labels';
      }
      if (name === 'global') {
        const C = [[0.12, 0.34], [0.2, 0.74], [0.47, 0.26], [0.52, 0.68], [0.8, 0.34], [0.86, 0.78]];
        st.hubs = C.map(c => [X(c[0]), Y(c[1])]);
        P.forEach(p => { const h = p.i % 6, c = st.hubs[h]; p.home = h; p.tx = c[0] + gauss(p.i, 13) * box.w * 0.035; p.ty = c[1] + gauss(p.i, 14) * box.h * 0.055; p.tc = hex(COMM[h + 1]); p.ta = 1; p.ts = 0.9; });
        st.routes = [[0, 2], [0, 1], [2, 4], [2, 3], [3, 5], [4, 5], [1, 3], [0, 4], [2, 5], [1, 5]];
        st.flows = []; for (let k = 0; k < 70; k++) st.flows.push({ r: k % st.routes.length, u: rnd(k, 40), v: 0.08 + rnd(k, 41) * 0.12, back: rnd(k, 42) < 0.5 });
        extra = 'routes';
      }
    }
    function apply(name, now) {
      idea = name; t0 = performance.now() / 1000; layout(name);
      if (now || reduce) P.forEach(p => { p.x = p.tx; p.y = p.ty; p.col = p.tc.slice(); p.a = p.ta; p.s = p.ts; });
      if (opts.onChange) opts.onChange(name, IDEAS[name]);
    }

    /* ---------- live behaviour for some ideas ---------- */
    function live(t, dt) {
      const age = t - t0;
      if (idea === 'mobility' && age > 1.2) {
        st.moveT = (st.moveT || 0) + dt;
        if (st.moveT > 0.55) {
          st.moveT = 0; const a = P[Math.floor(Math.random() * N)], dir = Math.random() < 0.5 ? -1 : 1, r2 = a.rank + dir;
          if (r2 >= 0 && r2 <= 3) { const pool = P.filter(q => q.rank === r2), b = pool[Math.floor(Math.random() * pool.length)];
            const ax = a.tx, ay = a.ty; a.tx = b.tx; a.ty = b.ty; b.tx = ax; b.ty = ay; const ar = a.rank; a.rank = b.rank; b.rank = ar;
            const cols = [PAL.gold, PAL.violet, PAL.lime, PAL.coral]; a.tc = hex(cols[a.rank]); b.tc = hex(cols[b.rank]);
            a.trail = []; b.trail = []; a.up = a.rank < ar; b.up = !a.up; a.moving = b.moving = 3.2; st.ups = (st.ups || 0) + 1; }
        }
      }
      if (idea === 'labelling') {
        const c = st.crowd, cycle = 6.5;
        if (age - st.tagAt > cycle) {
          if (st.tagged) { st.sub.push(st.tagged); }
          const free = P.filter(p => !st.sub.includes(p)); st.tagged = free[Math.floor(Math.random() * free.length)]; st.tagAt = age;
          if (st.sub.length > 9) st.sub.shift();
        }
        const T = st.tagged, ph = age - st.tagAt;
        P.forEach(p => {
          if (st.sub.includes(p)) { const k = st.sub.indexOf(p), a = k / 10 * TAU; p.tx = X(0.86) + Math.cos(a) * 26; p.ty = Y(0.84) + Math.sin(a) * 22 - 6; p.tc = hex(PAL.pink); p.ta = 1; return; }
          if (p === T) { p.tc = hex(PAL.red); p.ts = 1.6; if (ph > 3.6) { p.tx = X(0.86); p.ty = Y(0.84) - 6; } else { p.tx = p.hx; p.ty = p.hy; } return; }
          p.ts = 1; p.tc = hex(PAL.cream);
          if (T && ph > 0.8 && ph < 3.8) { const dx = p.hx - T.x, dy = p.hy - T.y, d = Math.hypot(dx, dy) || 1, gap = c.unit * 0.16; if (d < gap) { p.tx = T.x + dx / d * gap; p.ty = T.y + dy / d * gap; } else { p.tx = p.hx; p.ty = p.hy; } }
          else { p.tx = p.hx; p.ty = p.hy; }
        });
      }
      if (idea === 'global' && age > 2) {
        st.migT = (st.migT || 0) + dt;
        if (st.migT > 1.6) { st.migT = 0; const p = P[Math.floor(Math.random() * N)], rt = st.routes.filter(r => r.includes(p.home)); const r = rt[Math.floor(Math.random() * rt.length)]; if (r) { const to = r[0] === p.home ? r[1] : r[0], c = st.hubs[to]; p.mig = { from: [p.x, p.y], to: [c[0] + gauss(p.i + Math.random() * 99, 13) * box.w * 0.035, c[1] + gauss(p.i, 14) * box.h * 0.055], u: 0 }; p.home = to; p.trail = []; } }
      }
    }

    /* ---------- drawing ---------- */
    function figure(x, y, s, col, a) {
      if (a < 0.02) return;
      g.globalAlpha = a; g.fillStyle = col;
      g.beginPath(); g.arc(x, y - s * 1.05, s * 0.5, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(x - s * 0.72, y + s * 0.95); g.quadraticCurveTo(x - s * 0.78, y - s * 0.38, x, y - s * 0.4); g.quadraticCurveTo(x + s * 0.78, y - s * 0.38, x + s * 0.72, y + s * 0.95); g.closePath(); g.fill();
    }
    function curvePt(a, b, u, bend) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - bend; const x = (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], y = (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]; return [x, y]; }
    function draw(t, dt) {
      g.clearRect(0, 0, W, H);
      const age = t - t0, fade = cl(age / 1.2), base = wide ? 1 : 0.3, S = Math.max(3.6, Math.min(6.2, Math.min(box.w, box.h) / 92));
      g.lineCap = 'round';
      if (extra === 'ties') { g.lineWidth = 1; for (const [i, j] of ties) { const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d > box.w * 0.5) continue; g.globalAlpha = 0.16 * fade * base; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(a.x, a.y - S * 0.4); g.lineTo(b.x, b.y - S * 0.4); g.stroke(); } }
      if (extra === 'pulses' && st.rings) {
        const c = P[0];
        st.rings.forEach(([r, col], k) => { g.globalAlpha = 0.18 * fade * base; g.strokeStyle = col; g.lineWidth = 1.2; g.setLineDash([2, 6]); g.beginPath(); g.ellipse(c.x, c.y, r, r, 0, 0, TAU); g.stroke(); g.setLineDash([]);
          for (let j = 0; j < 4 + k * 2; j++) { const a = (j / (4 + k * 2)) * TAU + k, u = ((t * (0.22 + k * 0.03) + j * 0.37) % 1), rr = r * (1 - u); g.globalAlpha = Math.sin(u * Math.PI) * 0.9 * fade * base; g.fillStyle = col; g.beginPath(); g.arc(c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr, 2.2, 0, TAU); g.fill(); } });
      }
      if ((extra === 'bands' || extra === 'moves') && st.bands) {
        st.bands.forEach(([a, b, col], k) => { const top = 0.04, bot = 0.98, w = y => (0.04 + (y - top) / (bot - top) * 0.96) * box.w * 0.37 + 10; g.globalAlpha = 0.1 * fade * base; g.fillStyle = col; g.beginPath(); g.moveTo(X(0.45) - w(a), Y(a)); g.lineTo(X(0.45) + w(a), Y(a)); g.lineTo(X(0.45) + w(b), Y(b)); g.lineTo(X(0.45) - w(b), Y(b)); g.closePath(); g.fill(); });
      }
      if (extra === 'routes' && st.hubs) {
        st.routes.forEach(([a, b]) => { const A = st.hubs[a], B = st.hubs[b], bend = Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.22; g.globalAlpha = 0.16 * fade * base; g.strokeStyle = '#e4eeb2'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - bend, B[0], B[1]); g.stroke(); });
        st.hubs.forEach(h => { const gr = g.createRadialGradient(h[0], h[1], 2, h[0], h[1], box.w * 0.09); gr.addColorStop(0, 'rgba(228,238,178,.16)'); gr.addColorStop(1, 'rgba(228,238,178,0)'); g.globalAlpha = fade * base; g.fillStyle = gr; g.beginPath(); g.arc(h[0], h[1], box.w * 0.09, 0, TAU); g.fill(); });
        st.flows.forEach(f => { f.u += f.v * dt; if (f.u > 1) f.u -= 1; const [a, b] = st.routes[f.r], A = st.hubs[f.back ? b : a], B = st.hubs[f.back ? a : b], bend = Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.22 * (f.back ? -1 : 1); const p = curvePt(A, B, f.u, f.back ? -bend : bend); g.globalAlpha = Math.sin(f.u * Math.PI) * 0.95 * fade * base; g.fillStyle = PAL.gold; g.beginPath(); g.arc(p[0], p[1], 1.9, 0, TAU); g.fill(); });
      }
      // people
      for (const p of P) {
        if (p.trail.length > 1 && (p.moving > 0 || p.mig)) { g.lineWidth = 2; g.strokeStyle = idea === 'global' ? PAL.cream : (p.up ? PAL.gold : PAL.coral); g.globalAlpha = 0.55 * base; g.beginPath(); p.trail.forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
        const glow = p.s > 1.3;
        if (glow) { const gr = g.createRadialGradient(p.x, p.y - S * 0.4, 1, p.x, p.y - S * 0.4, S * p.s * 3.2); gr.addColorStop(0, `rgba(${p.col.map(Math.round).join(',')},.45)`); gr.addColorStop(1, `rgba(${p.col.map(Math.round).join(',')},0)`); g.globalAlpha = base; g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y - S * 0.4, S * p.s * 3.2, 0, TAU); g.fill(); }
        figure(p.x, p.y, S * p.s, `rgb(${p.col.map(Math.round).join(',')})`, p.a * base);
      }
      // labels
      g.globalAlpha = 1; g.font = `500 ${wide ? 13 : 12}px Jost, system-ui, sans-serif`; g.textBaseline = 'middle';
      labels.forEach(([txt, x, y, col, al]) => { g.textAlign = al || 'center'; g.globalAlpha = fade * (wide ? 0.95 : 0.7); g.fillStyle = col; g.fillText(txt, x, y); });
      if (idea === 'labelling' && st.tagged) { const T = st.tagged, ph = age - st.tagAt; if (ph < 3.6) { g.textAlign = 'center'; g.globalAlpha = cl(ph * 2) * cl((3.6 - ph) * 2) * base; g.fillStyle = PAL.red; g.font = `600 ${wide ? 12 : 11}px Jost, system-ui, sans-serif`; g.fillText('“deviant”', T.x, T.y - S * 4.2); } }
      if (idea === 'mobility') { g.textAlign = 'left'; g.globalAlpha = fade * base * 0.9; g.fillStyle = PAL.cream; g.font = `500 ${wide ? 13 : 12}px Jost, system-ui, sans-serif`; g.fillText(`${st.ups || 0} moves so far`, X(0.66), Y(0.06)); }
      g.globalAlpha = 1;
    }

    function step(dt, t) {
      live(t, dt);
      const k = reduce ? 1 : 1 - Math.pow(0.0009, dt), stiff = 7.5, damp = 0.86;
      for (const p of P) {
        if (p.mig) { p.mig.u += dt * 0.45; const u = cl(p.mig.u), q = curvePt(p.mig.from, p.mig.to, u * u * (3 - 2 * u), 40); p.x = q[0]; p.y = q[1]; p.trail.push([p.x, p.y]); if (p.trail.length > 26) p.trail.shift(); p.tx = p.mig.to[0]; p.ty = p.mig.to[1]; if (p.mig.u >= 1) { p.mig = null; p.trail = []; } }
        else if (reduce) { p.x = p.tx; p.y = p.ty; }
        else {
          const wx = Math.sin(t * 0.7 + p.i) * 0.9, wy = Math.cos(t * 0.6 + p.i * 1.7) * 0.9;
          p.vx = (p.vx + (p.tx + wx - p.x) * stiff * dt) * damp; p.vy = (p.vy + (p.ty + wy - p.y) * stiff * dt) * damp;
          if (mouse) { const dx = p.x - mouse[0], dy = p.y - mouse[1], d2 = dx * dx + dy * dy; if (d2 < 6400) { const d = Math.sqrt(d2) || 1, f = (80 - d) / 80 * 260 * dt; p.vx += dx / d * f; p.vy += dy / d * f; } }
          p.x += p.vx; p.y += p.vy;
          if (p.moving > 0) { p.moving -= dt; p.trail.push([p.x, p.y]); if (p.trail.length > 22) p.trail.shift(); if (p.moving <= 0) p.trail = []; }
        }
        for (let c = 0; c < 3; c++) p.col[c] += (p.tc[c] - p.col[c]) * k;
        p.a += (p.ta - p.a) * k; p.s += (p.ts - p.s) * k;
      }
      draw(t, dt);
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }

    canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; });
    canvas.addEventListener('pointerleave', () => { mouse = null; });
    canvas.addEventListener('pointerdown', () => { drag = true; this.drag = true; });
    window.addEventListener('pointerup', () => { drag = false; this.drag = false; });
    window.addEventListener('resize', () => { size(); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();

    this.N = N; this.reduce = reduce; this.drag = false;
    this.set = (name, now) => { if (!IDEAS[name]) return; apply(name, now); if (reduce || !on) step(0.016, performance.now() / 1000); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
    this.idea = () => idea;
  }
  window.Society = { View, IDEAS, ORDER };
})();
