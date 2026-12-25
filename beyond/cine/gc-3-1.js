/* 3D film: Six handshakes (lecture gc-3-1, random networks). How a film is written: the top of js/cine.js. The crowd is a real random network: friendships fall in at random, and who hangs together is counted, not drawn. */
Cine.add('gc-3-1', {
  title: 'Six handshakes', sub: 'How a crowd of strangers becomes one world, all at once.', mins: 5, poster: [4, 13],
  make(K) {
    const { V, TAU, cl, lerp, C, col, THREE } = K, sm = K.smooth, ease = K.ease, GOLD = col(C.gold), BLUE = col(C.blue), ROSE = col(C.rose), GREEN = col(C.green), DIM = col('#58736f'), PALE = col('#cfe3da');
    const N = 500, CM = 3, E = N * CM / 2, STEPS = 150;

    /* ---------- the network: E friendships in a random order; after k of them the mean number of friends is 2k/N ---------- */
    K.seed(20); const ea = new Int16Array(E), eb = new Int16Array(E), seen = {}; for (let k = 0; k < E;) { const a = Math.floor(K.rnd() * N), b = Math.floor(K.rnd() * N), q = Math.min(a, b) * N + Math.max(a, b); if (a === b || seen[q]) continue; seen[q] = 1; ea[k] = a; eb[k++] = b; }
    // who belongs to whom, found again at every step: size[s][i] = how many people hang together with i
    const up = Int16Array.from({ length: N }, (_, i) => i), cnt = new Int16Array(N).fill(1), find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, size = [], big = [], share = [];
    for (let s = 0, k = 0; s <= STEPS; s++) { const to = Math.round(E * s / STEPS); for (; k < to; k++) { const a = find(ea[k]), b = find(eb[k]); if (a !== b) { up[a] = b; cnt[b] += cnt[a]; } } let r = 0; for (let i = 0; i < N; i++) if (up[i] === i && cnt[i] > cnt[r]) r = i; if (up[r] !== r) r = find(r); const z = new Int16Array(N), g = new Uint8Array(N); for (let i = 0; i < N; i++) { const q = find(i); z[i] = cnt[q]; g[i] = q === r ? 1 : 0; } size.push(z); big.push(g); share.push(cnt[r] / N); }
    // where they stand: strangers all over the room; as friendships fall in, friends pull each other close and everybody else keeps a distance.
    // One picture of the room for every tenth of a friend, each worked out from the one before.
    const LAY = 30, P0 = Array.from({ length: N }, () => { const u = K.rnd() * 2 - 1, a = K.rnd() * TAU, r = 5 * Math.cbrt(K.rnd()), q = Math.sqrt(1 - u * u); return V(r * q * Math.cos(a), r * u * .8, r * q * Math.sin(a)); }), lay = [], deg = new Int16Array(N);
    { const X = Float32Array.from({ length: 3 * N }, (_, i) => P0[Math.floor(i / 3)].getComponent(i % 3)), F = new Float32Array(3 * N); lay.push(X.slice());
      for (let s = 1; s <= LAY; s++) { const m = Math.round(E * s / LAY); for (let k = Math.round(E * (s - 1) / LAY); k < m; k++) { deg[ea[k]]++; deg[eb[k]]++; }
        for (let it = 0; it < 9; it++) { F.fill(0); for (let i = 0; i < 3 * N; i += 3) { const x0 = X[i], y0 = X[i + 1], z0 = X[i + 2]; let fx = 0, fy = 0, fz = 0; for (let j = i + 3; j < 3 * N; j += 3) { const x = x0 - X[j], y = y0 - X[j + 1], z = z0 - X[j + 2], q = x * x + y * y + z * z; if (q > 6) continue; const g = .02 / (q + .06); fx += x * g; fy += y * g; fz += z * g; F[j] -= x * g; F[j + 1] -= y * g; F[j + 2] -= z * g; } F[i] += fx; F[i + 1] += fy; F[i + 2] += fz; }
          for (let k = 0; k < m; k++) { const a = 3 * ea[k], b = 3 * eb[k], ga = .55 / (1 + deg[ea[k]]), gb = .55 / (1 + deg[eb[k]]); for (let c = 0; c < 3; c++) { const d = X[b + c] - X[a + c]; F[a + c] += d * ga; F[b + c] -= d * gb; } }
          for (let i = 0; i < 3 * N; i += 3) { const l = Math.hypot(F[i], F[i + 1], F[i + 2]), g = Math.min(1, .45 / (l || 1)) * .8, r = Math.hypot(X[i], X[i + 1] * 1.25, X[i + 2]), w = r > 5 ? 5 / r : 1; for (let c = 0; c < 3; c++) X[i + c] = (X[i + c] + F[i + c] * g) * w; } }
        lay.push(X.slice()); } }
    // an outbreak in the full network, from one person, step by step; and again when some are immune
    const nb = Array.from({ length: N }, () => []); for (let k = 0; k < E; k++) { nb[ea[k]].push(eb[k]); nb[eb[k]].push(ea[k]); }
    const spread = (s, wall) => { const d = new Int16Array(N).fill(99); d[s] = 0; let q = [s]; while (q.length) { const n = []; for (const i of q) for (const j of nb[i]) if (d[j] > 98 && !(wall && wall[j])) { d[j] = d[i] + 1; n.push(j); } q = n; } return d; };
    const zero = deg.indexOf(5), ill = spread(zero), wall = new Uint8Array(N); { const o = Array.from({ length: N }, (_, i) => i).filter(i => i !== zero); for (let i = 0; i < Math.round(N * .72); i++) { const j = Math.floor(K.rnd() * o.length); wall[o[j]] = 1; o.splice(j, 1); } } const safe = spread(zero, wall);

    /* ---------- the room ---------- */
    const G = K.set('crowd', { sky: 61, lum: .45 }), ppl = G.dots(N, { s: 1, soft: .22, add: false }), halo = G.dots(N, { s: 1, soft: 1 }), ties = G.arrows(E, { w: .01, head: .01, flat: 1, solid: false }), now = P0.map(p => p.clone()), tmp = V(0, 0, 0);
    const place = (i, c) => { const s = cl(c / CM) * LAY, a = Math.min(LAY - 1, Math.floor(s)), k = s - a, A = lay[a], B = lay[a + 1]; now[i].set(lerp(A[3 * i], B[3 * i], k), lerp(A[3 * i + 1], B[3 * i + 1], k), lerp(A[3 * i + 2], B[3 * i + 2], k)); };
    // the crowd when everybody has c friends on average
    function crowd(c, o) {
      o = o || {}; const s = Math.max(0, Math.min(STEPS, Math.floor(c / CM * STEPS + 1e-6))), z = size[s], g = big[s], real = z.length && share[s] > .09, kk = E * c / CM; ppl.a = halo.a = ties.a = 1;
      for (let i = 0; i < N; i++) { place(i, c); const p = now[i]; let q = g[i] && real ? GOLD : z[i] > 1 ? BLUE : DIM, r = g[i] && real ? .12 : z[i] > 1 ? .105 : .085; if (o.sick) { const d = o.sick[i], t = o.day - d; q = o.wall && o.wall[i] ? GREEN : t > 0 ? ROSE : PALE; r = t > 0 ? .12 + .10 * Math.exp(-t * 2.4) : o.wall && o.wall[i] ? .11 : .085; } ppl.put(i, p.x, p.y, p.z, r, q); halo.put(i, p.x, p.y, p.z, (o.sick ? o.day - o.sick[i] > 0 : g[i] && real) ? r * 3 : 0, tint(q)); }
      for (let k = 0; k < E; k++) { const a = ea[k], b = eb[k], w = cl(kk - k); if (!w) { ties.put(k, now[a], tmp.set(0, 0, 0), 0); continue; } let q = g[a] && real ? GOLD : BLUE, al = g[a] && real ? .34 : .5; if (o.sick) { const on = o.day > Math.max(o.sick[a], o.sick[b]); q = on ? ROSE : PALE; al = on ? .55 : o.wall && (o.wall[a] || o.wall[b]) ? .05 : .16; } ties.put(k, now[a], tmp.copy(now[b]).sub(now[a]).multiplyScalar(w), al * (kk - k < 6 ? 1.4 : 1), q); }
      ppl.done(); halo.done(); ties.done(); return s;
    }
    const soft = {}, tint = q => soft[q.getHexString()] || (soft[q.getHexString()] = q.clone().multiplyScalar(.16)), pct = x => Math.round(100 * x) + '%', cam = (f, r, y, w) => { const a = .3 + f.T * (w || .05); return [Math.sin(a) * r * (f.phone ? 1.45 : 1), y, Math.cos(a) * r * (f.phone ? 1.45 : 1)]; };

    /* ---------- S = 1 - e^(-cS): the curve, with this crowd's own numbers as dots ---------- */
    const Q = K.set('curve', { sky: 63, lum: .5 }), giant = c => { let s = 1; for (let i = 0; i < 400; i++) s = 1 - Math.exp(-c * s); return c <= 1 ? 0 : s; }, CX = c => (c - 1.5) * 2.1, CY = s => s * 3, pane = Q.mesh(new THREE.PlaneGeometry(7.2, 4), { flat: 1, two: 1, glass: 1, frag: 'vec2 q=abs(uv-.5)*2.; col=vec3(.04,.12,.15); col+=vec3(.35,.55,.55)*smoothstep(.985,1.,max(q.x,q.y)); al=.82;' }), cur = Q.line(K.curve(c => V(CX(c), CY(giant(c)), .04), 0, 3, 420), { w: 5, c: C.gold, tip: 1 }), pts = Q.dots(STEPS / 3 + 1, { s: 1, soft: .3, add: false, c: C.blue }), base = Q.line([V(CX(0), 0, .02), V(CX(3), 0, .02)], { w: 1.6, c: '#7d9f98' }), one = Q.line([V(CX(1), 0, .02), V(CX(1), 3, .02)], { w: 1.6, c: C.rose, dash: .13 }); pane.renderOrder = -1;

    /* ---------- one person, and the shells of friends of friends ---------- */
    const S = K.set('shells', { sky: 65, lum: .5 }), SH = [[1.1, 100], [1.9, 700], [2.75, 1600], [3.65, 2600], [4.6, 3800]], shell = SH.map(([r, n], j) => { const d = S.dots(n, { s: 1, soft: .4, add: false }), H = [C.gold, C.rose, C.violet, C.blue, C.green]; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996323; d.put(i, r * q * Math.cos(a), r * y, r * q * Math.sin(a), .05 - j * .004, col(H[j])); } d.done(); return d; }), me = S.ball(.16, { c: '#fff1cf', amb: 1 }), spokes = S.arrows(100, { w: .012, head: .01, flat: 1, c: C.gold }); { for (let i = 0; i < 100; i++) { const y = 1 - 2 * (i + .5) / 100, q = Math.sqrt(1 - y * y), a = i * 2.39996323; spokes.put(i, V(0, 0, 0), V(1.1 * q * Math.cos(a), 1.1 * y, 1.1 * q * Math.sin(a)), .4); } spokes.done(); }

    const scenes = [
      { set: 'crowd', mood: 0, say: "Five hundred people in a room, and nobody knows anybody. So we play a game. I pick two people, completely at random, and they become friends. Then two more. And two more.",
        draw(f) { crowd(.5 * f.p(1, f.d - f.at(1), 0)); f.cam(cam(f, lerp(6.4, 11, ease(f.u)), lerp(.8, 2.6, f.u)), f.phone ? [0, 0, 0] : [0, -.3, 0], 46); f.post.glow = .5; } },
      { set: 'crowd', mood: 1, say: "At first, not much happens. You get pairs. Little chains of three or four. The blue ones have found somebody, but every group is tiny. If you started a rumour, it'd be dead in a minute.",
        draw(f) { crowd(lerp(.5, .72, f.u)); f.cam(cam(f, lerp(11, 7, ease(f.u)), 1.8), [0, 0, 0], 46); f.post.glow = .5; },
        over: [{ at: 1, fn: q => `${lerp(.5, .72, q.u).toFixed(1)} friends each, on average`, cls: 'num', pos: 'tl' }] },
      { set: 'crowd', mood: 3, k: 'q', q: 'How many friends does each person need, on average, before most of the small groups start joining into one giant one?', qn: "So here's the question. How many friends does each person need, on average, before one giant group appears?", o: ['Just over 1', 'About 10', 'About 100', 'Nearly everybody in the room'], c: 0, a: 'Just over 1', an: "Just over one! Below one, each new person brings in less than one more, so every group dies out. Above one, each brings in more than one, and it snowballs. The size of the crowd doesn't matter. It's one for five hundred people, and it's one for eight billion.", m: 1,
        draw(f) { const an = this.phase; crowd(an ? lerp(.8, 1.5, f.p(0, f.d - 1.5, 0)) : .75); const c = cam(f, 10.5, 2.4); f.cam(c, f.phone ? [0, an ? -1 : -5.4, 0] : (() => { const l = Math.hypot(c[0], c[2]); return [-c[2] / l * 3.4, 0, c[0] / l * 3.4]; })(), 46); f.post.glow = .5; } },
      { set: 'crowd', mood: 2, say: "Watch it happen. Point nine. One. One point one. And there it is. The gold ones all hang together now, one giant, and it's eating the little groups. Nobody planned it. No one was in charge. It just suddenly turns up.",
        draw(f) { crowd(cAt(f)); f.cam(cam(f, lerp(10, 9, f.u), lerp(3, 1.2, ease(f.u)), .07), [0, .8, 0], 46); f.post.glow = .6; },
        over: [{ at: 0, fn: q => { const c = cAt(q); return `${c.toFixed(1)} friends each<br><span class="gold">biggest group: ${pct(share[Math.floor(c / CM * STEPS + 1e-6)])}</span>`; }, cls: 'num', pos: 'tl' }] },
      { set: 'crowd', mood: 1, say: "Your turn. Slide it to and fro across the one. See how a tiny change turns a room full of strangers into a world.",
        play: { label: 'Friends each, on average', min: 0, max: 3, value: 1, fmt: v => v.toFixed(2) },
        draw(f) { crowd(f.val == null ? 1.7 - .7 * f.p(0, 2.5) : f.val); f.cam(cam(f, 10.5, 2), f.phone ? [0, -.6, 0] : [0, -.7, 0], 46); f.post.glow = .55; },
        over: [{ at: 0, fn: q => `<span class="gold">biggest group: ${pct(share[Math.floor((q.val == null ? 1.7 - .7 * q.p(0, 2.5) : q.val) / CM * STEPS + 1e-6)])}</span>`, cls: 'num', pos: 'tl' }] },
      { set: 'curve', mood: 2, say: "Here's the same thing as a curve. Friends along the bottom, and the share of people in the giant going up. Before one, it's nothing. After one, it shoots up. With two friends each, four fifths of everybody hang together. The blue dots are our own room. Not bad, is it?",
        draw(f) { pane.a = 1; pane.position.set(0, 1.45, -.05); base.a = 1; one.a = f.p(2, 1); cur.a = 1; cur.U.grow.value = f.p(2, 5.5, 0) || .0001; pts.a = 1; const k = f.p(5, 2); for (let i = 0; i <= STEPS / 3; i++) pts.put(i, CX(i * 3 / STEPS * CM), CY(share[i * 3]), .09, i / (STEPS / 3) <= k && k > 0 ? .09 : 0); pts.done(); f.cam(f.phone ? [.6, 1.7, 10.4] : [lerp(-2.6, 1.6, ease(f.u)), 1.9, lerp(6.8, 7.4, f.u)], [0, 1.35, 0], 44); f.post.glow = .5; },
        over: [{ at: 2, w: [CX(1), 3.18, 0], html: '1 friend each', cls: 'rose' }, { at: 4, tex: 'S=1-e^{-cS}', pos: 'tl' }] },
      { set: 'shells', mood: 0, say: "Now make it big. Say you know a hundred people. Each of them knows a hundred more. So two steps away, that's ten thousand. Three steps, a million. Four, a hundred million. Five steps, ten billion, and that's more than everyone on Earth.",
        draw(f) { me.a = 1; const st = [1, 3, 4, 5, 6]; shell.forEach((d, j) => { const k = f.p(st[j], 1.4); d.a = k * (j < 4 ? 1 - .45 * f.p(st[Math.min(4, j + 1)], 2) : 1); d.scale.setScalar(.7 + .3 * k); d.rotation.y = f.T * (.10 - j * .015) * (j % 2 ? -1 : 1); }); spokes.a = f.p(1, 1); spokes.rotation.y = f.T * .10; const r = lerp(3.4, 13, ease(f.p(2, f.d - f.at(2) - 1, 0))); f.cam([r * .5 * (f.phone ? 1.4 : 1), r * .28, r * .85 * (f.phone ? 1.4 : 1)], [0, 0, 0], 46); f.post.glow = .5; },
        over: [{ at: 1, fn: q => { const j = [3, 4, 5, 6].filter(x => q.t >= q.at(x)).length; return `<span class="${['gold', 'rose', 'violet', 'blue', 'green'][j]}">${['100', '10 000', '1 000 000', '100 000 000', '10 000 000 000'][j]}</span>`; }, cls: 'num', pos: 'tl' }] },
      { set: 'crowd', mood: 0, say: "Real friends aren't random, of course. Your friends know each other. But it turns out that a few odd ones are enough. A cousin in Brazil. Somebody you met on a plane. A few long threads like that, and the whole world is only a handful of handshakes wide.",
        draw(f) { crowd(2.2 + .5 * f.u); f.cam(cam(f, lerp(9.6, 4.6, ease(f.u)), lerp(3, .6, f.u), .06), [0, 0, 0], 48); f.post.glow = .65; } },
      { set: 'crowd', mood: 3, say: "But a virus likes that too. If each sick person infects more than one other, on average, then there's a giant, and the giant catches it. It's exactly the same sum, with the same one in the middle.",
        draw(f) { crowd(3, { sick: ill, day: f.t < f.at(1) ? .4 : .4 + f.p(1, 8, 0) * 9 }); f.cam(cam(f, lerp(9, 10, f.u), 2), [0, 0, 0], 46); f.post.glow = .6; },
        over: [{ at: 1, fn: q => { const d = q.t < q.at(1) ? .4 : .4 + q.p(1, 8, 0) * 9; let n = 0; for (let i = 0; i < N; i++) if (ill[i] < d) n++; return `<span class="rose">infected: ${pct(n / N)}</span>`; }, cls: 'num', pos: 'tl' }] },
      { set: 'crowd', mood: 2, say: "So how do you stop it? You don't have to protect everyone. You only have to break the giant. Here, each person would infect three others. Make a bit more than two thirds immune, the green ones, and look. It fizzles out. Even most of the people who aren't immune never catch it. For measles, though, you need about ninety three percent.",
        draw(f) { const k = f.t < f.at(4); crowd(3, { sick: safe, wall: k ? null : wall, day: k ? .4 : .4 + f.p(5, 6, 0) * 9 }); f.cam(cam(f, lerp(10, 8, ease(f.u)), 1.6), [0, 0, 0], 46); f.post.glow = .5; },
        over: [{ at: 4, tex: 'v>1-\\frac1{R_0}=\\frac23', pos: 'tl' }] },
      { set: 'crowd', mood: 0, say: "So remember the number one. Less than one, and things die out. More than one, and they take over. It's true for friends, for rumours, for viruses. And one for the comments. Who's the most famous person you can reach in two handshakes?",
        draw(f) { crowd(lerp(.6, 2.6, f.p(1, 7))); f.cam(cam(f, lerp(7, 13, ease(f.u)), lerp(1, 3.6, f.u)), [0, 1.3, 0], 46); f.post.glow = .6; if (f.t > f.d - 1.2) f.post.dim = cl((f.d - f.t) / 1.2 + .12); },
        over: [{ at: 1, html: 'Less than 1: it dies out.', cls: 'big', pos: 'tl' }, { at: 2, html: '<br><span class="gold">More than 1: it takes over.</span>', cls: 'big', pos: 'tl' }] },
    ];
    const cAt = q => q.t < q.at(4) ? lerp(.8, 1.1, q.p(0, q.at(4), 0)) : 1.1 + .9 * q.p(4, q.d - q.at(4) - 1, 0);
    return { scenes };
  },
});
