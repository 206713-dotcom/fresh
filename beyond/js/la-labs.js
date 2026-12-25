/* Fresh Beyond: the labs of the Linear Algebra course, drawn with js/la-kit.js.
   lin     move the plane: drag the columns of a 2 × 2 matrix, see the grid, the area, the eigenvectors and the unit circle
   combo   reach the target with a u + b v                 planes  three equations as three planes in space
   elim    row operations on your own matrix, in exact fractions, with the next step on request
   lsq     drag the points; the least squares line and its squares follow
   proj    drag two vectors: the projection, the error and what Gram–Schmidt keeps
   rank    link four pages and let the surfer walk: PageRank     svd  draw a picture and rebuild it from k singular values
   phase   x' = Ax: the flow for any 2 × 2 matrix, sorted by trace and determinant
   Labs redraw only on a change, except where the student presses Play (rank, phase, lin's "Move it"). */
(function () {
  'use strict';
  const L = window.LA; if (!L || !window.Labs) return;
  const { C, cl, ease, app, det2, eig2, num } = L;
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const tx = (s, d) => window.GC ? GC.tex(s, d) : s;
  const { frame, slider } = Labs, r2 = v => Math.round(v * 100) / 100, near = (v, s) => Math.abs(v - Math.round(v / s) * s) < .06 ? Math.round(v / s) * s : v;
  const texN = v => num(v).replace('−', '-');
  const texM = M => `\\begin{pmatrix}${M.map(r => r.map(texN).join('&')).join('\\\\')}\\end{pmatrix}`;

  /* ---------- a dark board that fits its column ---------- */
  function board(canvas, paint, ratio) {
    const g = canvas.getContext('2d'); let w = 0, h = 0, raf = 0, run = false, t0 = 0, seen = true; canvas.classList.add('is-3d');
    const go = now => { raf = 0; if (run && !seen) return; size(); g.fillStyle = '#0e221b'; g.fillRect(0, 0, w, h); L.setText(1); paint(g, w, h, run ? (now - t0) / 1000 : 0); if (run) raf = requestAnimationFrame(go); };
    function size() { const d = Math.min(devicePixelRatio || 1, 2); w = canvas.clientWidth || 600; h = Math.round(w * (w < 520 ? .86 : ratio || .6)); if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); canvas.style.height = h + 'px'; } g.setTransform(d, 0, 0, d, 0, 0); }
    const B = { draw() { if (!raf) raf = requestAnimationFrame(go); }, play() { run = true; t0 = performance.now(); B.draw(); }, stop() { run = false; B.draw(); }, get on() { return run; }, get w() { return w; }, get h() { return h; }, destroy() { run = false; cancelAnimationFrame(raf); ro && ro.disconnect(); io && io.disconnect(); } };
    const ro = window.ResizeObserver ? new ResizeObserver(() => B.draw()) : null; if (ro) ro.observe(canvas);
    const io = window.IntersectionObserver ? new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && run) B.draw(); }) : null; if (io) io.observe(canvas);
    return B;
  }
  // drag round handles: pick(x, y, reach) gives the handle's name or null, move(name, x, y) follows it
  function drag(canvas, pick, move, end) {
    let who = null; const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('touchstart', e => { const t = e.touches[0]; if (t && pick(...at(t), 34) != null) e.preventDefault(); }, { passive: false });
    canvas.addEventListener('pointerdown', e => { who = pick(...at(e), e.pointerType === 'mouse' ? 20 : 34); if (who != null) { try { canvas.setPointerCapture(e.pointerId); } catch (er) { } move(who, ...at(e)); } });
    canvas.addEventListener('pointermove', e => { if (who != null) move(who, ...at(e)); else if (e.pointerType === 'mouse') canvas.style.cursor = pick(...at(e), 20) != null ? 'grab' : 'default'; });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => canvas.addEventListener(n, () => { if (who != null) { who = null; if (end) end(); } }));
  }
  const spin = (canvas, S, draw) => { let d = null; canvas.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY, S.yaw, S.pit]; try { canvas.setPointerCapture(e.pointerId); } catch (er) { } }); canvas.addEventListener('pointermove', e => { if (!d) return; S.yaw = d[2] + (e.clientX - d[0]) * .01; if (e.pointerType === 'mouse') S.pit = cl(d[3] + (e.clientY - d[1]) * .006, .05, 1.4); draw(); });['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => canvas.addEventListener(n, () => { d = null; })); };
  L.lab = { board, drag };   // for ps-labs.js
  const knob = (g, x, y, c) => { g.globalAlpha = 1; g.fillStyle = L.alpha(c, .22); g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.fillStyle = L.col(c); g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); };
  const grid = (id, M, cls) => `<div class="mt-in ${cls || ''}" style="--mc:${M[0].length}" role="group" aria-label="Matrix">${M.map((r, i) => r.map((v, j) => `<input type="text" inputmode="text" autocomplete="off" spellcheck="false" data-mi="${i}" data-mj="${j}" aria-label="row ${i + 1}, column ${j + 1}" value="${typeof v === 'number' ? num(v).replace('−', '-') : v}">`).join('')).join('')}</div>`;
  const chips = (list, on) => `<div class="lab-fns" role="group" aria-label="Examples">${list.map((p, i) => `<button type="button" class="chip${i === on ? ' is-on' : ''}" data-pre="${i}">${p[0]}</button>`).join('')}</div>`;
  const pickChip = (el, i) => $$('[data-pre]', el).forEach((b, k) => b.classList.toggle('is-on', k === i));

  /* ---------- lin: move the plane ---------- */
  function lin(el) {
    const s = Math.SQRT1_2, PRE = [['Shear', [[1, 1], [0, 1]]], ['Turn 45°', [[r2(s), -r2(s)], [r2(s), r2(s)]]], ['Reflect', [[0, 1], [1, 0]]], ['Stretch', [[2, 0], [0, .5]]], ['Two special lines', [[2, 1], [1, 2]]], ['Flatten', [[1, 2], [.5, 1]]]];
    let M = [[1, 1], [0, 1]], v = [1, 1.5], show = { sq: true, eig: false, circ: false, v: true }, anim = 0;
    const F = frame(el, 'Move the plane', 'The green and rose arrows are where î and ĵ land: they are the two columns of the matrix, and they decide where everything else goes. Drag them.', id => chips(PRE, 0) + grid(id, M) + `<button type="button" class="btn small" data-go>Move it from the start</button><div class="lab-tg"><label><input type="checkbox" data-tg="sq" checked> unit square</label><label><input type="checkbox" data-tg="v" checked> a vector</label><label><input type="checkbox" data-tg="eig"> eigenvectors</label><label><input type="checkbox" data-tg="circ"> unit circle</label></div>`);
    const it = { basis: true, x: 0, y: 0 }, U = () => Math.min(B.w / 8.4, B.h / 5.6), P = p => [B.w / 2 + p[0] * U(), B.h / 2 - p[1] * U()], Q = (x, y) => [(x - B.w / 2) / U(), (B.h / 2 - y) / U()];
    const B = board(F.canvas, (g, w, h, t) => {
      const u = Math.min(w / 8.4, h / 5.6), k = anim ? ease(t / 2.4) : 1, N = L.between([[1, 0], [0, 1]], M, k); Object.assign(it, { w, h, u, shape: [].concat(show.sq ? [{ p: 'square', area: true }] : [], show.circ ? [{ p: 'circle', col: 'blue', flip: false }] : []), eig: show.eig ? M : false, vecs: show.v ? [{ v, lab: 'v' }] : [] }); if (!it.shape.length) it.shape = null;
      L.plane(g, it, 1, 9, N); if (k >= 1) { const i = P([N[0][0], N[1][0]]), j = P([N[0][1], N[1][1]]); knob(g, ...i, 'green'); knob(g, ...j, 'rose'); if (show.v) knob(g, ...P(app(N, v)), 'gold'); if (anim) { anim = 0; B.stop(); } }
    }, .62);
    function read() { const d = det2(M), E = eig2(M), a = app(M, v); F.read.innerHTML = `${tx(`A=${texM(M)}`)} · area scale ${tx(`\\det A = ${texN(d)}`)}${Math.abs(d) < .005 ? ' (the plane is flattened: no inverse)' : d < 0 ? ' (the plane is flipped over)' : ''} · ${E ? (E.length > 1 ? `eigenvalues ${tx(texN(E[0].l))} and ${tx(texN(E[1].l))}` : `eigenvalue ${tx(texN(E[0].l))}, twice`) : 'no real eigenvalues: every direction turns'}${show.v ? ` · ${tx(`A\\mathbf v = (${texN(a[0])}, ${texN(a[1])})`)}` : ''}`; }
    function set(N, from) { M = N; if (from !== 'grid') $$('[data-mi]', F.ctl).forEach(i => { i.value = num(M[i.dataset.mi][i.dataset.mj]).replace('−', '-'); }); if (from !== 'pre') pickChip(F.ctl, -1); read(); B.draw(); }
    drag(F.canvas, (x, y, r) => { const c = { i: P([M[0][0], M[1][0]]), j: P([M[0][1], M[1][1]]) }; if (show.v) c.v = P(app(M, v)); let best = null, d0 = r; for (const k in c) { const d = Math.hypot(x - c[k][0], y - c[k][1]); if (d < d0) { d0 = d; best = k; } } return best; },
      (k, x, y) => { let p = Q(x, y).map(a => r2(near(cl(a, -4, 4), .5))); if (k === 'v') { const d = det2(M); if (Math.abs(d) > .02) { v = app(L.inv2(M), p).map(r2); set(M); } return; } const N = M.map(r => r.slice()), c = k === 'i' ? 0 : 1; N[0][c] = p[0]; N[1][c] = p[1]; set(N); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (p) { pickChip(F.ctl, +p.dataset.pre); set(PRE[+p.dataset.pre][1].map(r => r.slice()), 'pre'); if (!L.STILL) { anim = 1; B.play(); } } if (e.target.closest('[data-go]') && !L.STILL) { anim = 1; B.play(); } });
    F.ctl.addEventListener('input', e => { const i = e.target.closest('[data-mi]'); if (!i) return; const x = BMath.number(i.value); if (!isFinite(x)) return; const N = M.map(r => r.slice()); N[i.dataset.mi][i.dataset.mj] = x; set(N, 'grid'); });
    F.ctl.addEventListener('change', e => { const t = e.target.closest('[data-tg]'); if (t) { show[t.dataset.tg] = t.checked; read(); B.draw(); } });
    read(); B.draw(); return () => B.destroy();
  }

  /* ---------- combo: linear combinations and span ---------- */
  function combo(el) {
    let u = [2, 1], v = [-1, 1], a = 1, b = 1, T = [1, 3.5], won = 0;
    const F = frame(el, 'Reach the target', 'Every point a u + b v is a linear combination of u and v. Find the a and b that land on the star, then drag u and v until they lie on one line and see what you lose.', id => slider(id + 'a', 'a =', -4, 4, .25, 1) + slider(id + 'b', 'b =', -4, 4, .25, 1) + '<button type="button" class="btn small" data-new>New target</button><button type="button" class="chip" data-tell>Show me how to work it out</button><div class="lab-poly" aria-live="polite"></div>');
    const ia = $('#' + F.uid + 'a', el), ib = $('#' + F.uid + 'b', el), out = $('.lab-poly', el), U = () => Math.min(B.w / 14, B.h / 9.4), P = p => [B.w / 2 + p[0] * U(), B.h / 2 - p[1] * U()];
    const B = board(F.canvas, (g, w, h) => {
      const t = Math.min(w / 14, h / 9.4), au = [a * u[0], a * u[1]], s = [au[0] + b * v[0], au[1] + b * v[1]], M = [[u[0], v[0]], [u[1], v[1]]], line = Math.abs(det2(M)) < .05;
      L.plane(g, { x: 0, y: 0, w, h, u: t, grid: !line, gcol: 'lime', lines: line ? [{ d: Math.hypot(...u) > .1 ? u : v, col: 'lime', w: 3 }] : null, vecs: [] }, 1, 9, line ? [[1, 0], [0, 1]] : M);
      L.plane(g, { x: 0, y: 0, w, h, u: t, grid: false, vecs: [{ v: au, dash: true, col: 'green', stay: true }, { v: [b * v[0], b * v[1]], from: au, dash: true, col: 'rose', stay: true }, { v: u, col: 'green', lab: 'u', stay: true }, { v, col: 'rose', lab: 'v', stay: true, side: -1 }, { v: s, col: 'gold', lab: 'a u + b v', stay: true }] }, 1, 9, [[1, 0], [0, 1]]);
      const q = P(T); g.fillStyle = won ? C.green : C.gold2; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, z = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(q[0] + r * Math.cos(z), q[1] + r * Math.sin(z)); } g.fill(); knob(g, ...P(u), 'green'); knob(g, ...P(v), 'rose');
    }, .66);
    function upd() { const s = [a * u[0] + b * v[0], a * u[1] + b * v[1]], d = u[0] * v[1] - u[1] * v[0]; won = Math.hypot(s[0] - T[0], s[1] - T[1]) < .08; $('#' + F.uid + 'a-v', el).textContent = num(a); $('#' + F.uid + 'b-v', el).textContent = num(b); F.read.innerHTML = `${tx(`${texN(a)}\\binom{${texN(u[0])}}{${texN(u[1])}} + ${b < 0 ? `(${texN(b)})` : texN(b)}\\binom{${texN(v[0])}}{${texN(v[1])}} = \\binom{${texN(s[0])}}{${texN(s[1])}}`)} · target ${tx(`(${T[0]}, ${T[1]})`)} ${won ? '<b>Reached.</b>' : Math.abs(d) < .05 ? '<b>u and v lie on one line: only that line can be reached.</b>' : ''}`; B.draw(); }
    ia.addEventListener('input', () => { a = +ia.value; upd(); }); ib.addEventListener('input', () => { b = +ib.value; upd(); });
    drag(F.canvas, (x, y, r) => { const p = P(u), q = P(v), d1 = Math.hypot(x - p[0], y - p[1]), d2 = Math.hypot(x - q[0], y - q[1]); return Math.min(d1, d2) > r ? null : d1 < d2 ? 'u' : 'v'; }, (k, x, y) => { const p = [(x - B.w / 2) / U(), (B.h / 2 - y) / U()].map(z => cl(Math.round(z * 2) / 2, -5, 5)); if (k === 'u') u = p; else v = p; out.innerHTML = ''; upd(); });
    F.ctl.addEventListener('click', e => {
      if (e.target.closest('[data-new]')) { let i = 0; do { const p = Math.floor(Math.random() * 13 - 6) / 2, q = Math.floor(Math.random() * 13 - 6) / 2; T = [r2(p * u[0] + q * v[0]), r2(p * u[1] + q * v[1])]; } while (++i < 200 && (Math.abs(T[0]) > 6 || Math.abs(T[1]) > 4 || Math.hypot(...T) < 1)); out.innerHTML = ''; upd(); }
      if (e.target.closest('[data-tell]')) { const d = u[0] * v[1] - u[1] * v[0]; if (Math.abs(d) < .05) { out.innerHTML = '<p>u and v are on one line, so the two equations below them clash unless the target is on that line too.</p>'; return; } const x = (T[0] * v[1] - T[1] * v[0]) / d, y = (u[0] * T[1] - u[1] * T[0]) / d; out.innerHTML = tx(`\\begin{aligned}${texN(u[0])}a ${v[0] < 0 ? '-' : '+'} ${texN(Math.abs(v[0]))}b &= ${T[0]}\\\\ ${texN(u[1])}a ${v[1] < 0 ? '-' : '+'} ${texN(Math.abs(v[1]))}b &= ${T[1]}\\end{aligned}\\;\\Rightarrow\\; a=${texN(x)},\\ b=${texN(y)}`, true); }
    });
    upd(); return () => B.destroy();
  }

  /* ---------- planes: three equations in space ---------- */
  function planes(el) {
    const PRE = [['One point', [[1, 1, 1, 1], [1, -1, 0, 0], [0, 1, -1, 1]]], ['A whole line', [[1, 1, 1, 1], [1, -1, 1, 0], [2, 0, 2, 1]]], ['A tent: none', [[1, 0, 1, 1], [-1, 0, 1, 1], [0, 0, 1, -1]]], ['Parallel: none', [[0, 0, 1, 1], [0, 0, 1, -1], [1, 1, 1, 0]]]];
    let M = PRE[0][1]; const S = { yaw: -.62, pit: .42 }, COL = ['green', 'rose', 'blue'];
    const F = frame(el, 'Three planes', 'Each equation is a plane. A solution is a point on all three at once. Drag to turn the picture; change any number.', id => chips(PRE, 0) + '<p class="lab-hd">x, y, z and the right-hand side</p>' + grid(id, M, 'aug'));
    const B = board(F.canvas, (g, w, h) => { const R = 2, sol = solve(); L.space3(g, { x: w / 2, y: h * .54, u: Math.min(w / 7.6, h / 6), yaw: S.yaw, pit: S.pit, spin: 0, planes: M.map((r, i) => ({ n: r.slice(0, 3), d: r[3], col: COL[i], op: .24 })), dots: sol.pt && sol.pt.every(x => Math.abs(x) <= R) ? [{ p: sol.pt, r: 8 }] : [], lines: sol.dir ? [{ p: sol.p, d: sol.dir, len: 2.2, w: 5 }] : [] }, 1, 9); }, .66);
    function solve() { // reduce the augmented matrix
      const A = M.map(r => r.slice()), piv = []; let r = 0; for (let c = 0; c < 3 && r < 3; c++) { let p = r; for (let i = r; i < 3; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; if (Math.abs(A[p][c]) < 1e-9) continue; [A[r], A[p]] = [A[p], A[r]]; const k = A[r][c]; A[r] = A[r].map(x => x / k); for (let i = 0; i < 3; i++) if (i !== r) { const f = A[i][c]; A[i] = A[i].map((x, j) => x - f * A[r][j]); } piv.push(c); r++; }
      if (A.slice(r).some(x => Math.abs(x[3]) > 1e-9)) return { none: true, r }; if (r === 3) return { pt: A.map(x => x[3]), r }; if (r === 2) { const f = [0, 1, 2].find(c => !piv.includes(c)), p = [0, 0, 0], d = [0, 0, 0]; d[f] = 1; piv.forEach((c, i) => { p[c] = A[i][3]; d[c] = -A[i][f]; }); const n = Math.hypot(...d); return { p, dir: d.map(x => x / n), r }; } return { r, plane: true }; }
    function read() { const s = solve(); F.read.innerHTML = s.none ? '<b>No solution.</b> No point lies on all three planes.' : s.pt ? `<b>One solution:</b> ${tx(`(${s.pt.map(texN).join(',\\,')})`)}${s.pt.every(x => Math.abs(x) <= 2) ? '' : ' (outside the box drawn)'}` : s.dir ? `<b>Infinitely many:</b> a line of solutions, ${tx(`(${s.p.map(texN).join(',')}) + t(${s.dir.map(texN).join(',')})`)}` : '<b>Infinitely many:</b> a whole plane of solutions, or more.'; B.draw(); }
    spin(F.canvas, S, () => B.draw());
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (!p) return; pickChip(F.ctl, +p.dataset.pre); M = PRE[+p.dataset.pre][1]; $$('[data-mi]', F.ctl).forEach(i => { i.value = M[i.dataset.mi][i.dataset.mj]; }); read(); });
    F.ctl.addEventListener('input', e => { const i = e.target.closest('[data-mi]'); if (!i) return; const x = BMath.number(i.value); if (!isFinite(x)) return; M = M.map(r => r.slice()); M[i.dataset.mi][i.dataset.mj] = x; pickChip(F.ctl, -1); read(); });
    read(); return () => B.destroy();
  }

  /* ---------- elim: exact row operations ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (n, d) => { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const fa = (a, b) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), fm = (a, b) => fr(a[0] * b[0], a[1] * b[1]), fT = a => a[1] === 1 ? String(a[0]) : `${a[0] < 0 ? '-' : ''}\\tfrac{${Math.abs(a[0])}}{${a[1]}}`;
  const readF = s => { const m = /^\s*([-−]?\d+)\s*(?:\/\s*(\d+))?\s*$/.exec(s); if (m && +(m[2] || 1)) return fr(+m[1].replace('−', '-'), +(m[2] || 1)); const d = /^\s*([-−]?\d*\.\d+)\s*$/.exec(s); if (d) { const v = +d[1].replace('−', '-'); return fr(Math.round(v * 1e4), 1e4); } return null; };
  function elim(el) {
    const PRE = [['3 equations', [[1, 1, 1, 6], [2, 3, 1, 11], [1, -1, 2, 5]]], ['Needs a swap', [[0, 2, 1, 7], [1, 1, 1, 6], [2, 1, -1, 1]]], ['A free variable', [[1, 2, 1, 4], [2, 4, 3, 9], [3, 6, 4, 13]]], ['No solution', [[1, 1, 1, 2], [1, 2, 3, 5], [2, 3, 4, 8]]]];
    let M, H; el.className = 'lab'; const uid = 'E' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<div class="lab-head"><span class="lab-tag">Lab</span><h3>Row reduction desk</h3></div><div class="lab-body el-body"><div class="lab-plot"><div class="el-mat" aria-live="polite"></div><p class="lab-read"></p><ol class="el-hist"></ol></div><div class="lab-ctl">${chips(PRE, 0)}<div class="el-op"><b>Add a multiple</b><span>R<select data-e="i" aria-label="row to change"><option>1</option><option selected>2</option><option>3</option></select> + <input data-e="k" value="-2" aria-label="multiple" inputmode="text"> × R<select data-e="j" aria-label="row to use"><option selected>1</option><option>2</option><option>3</option></select></span><button type="button" class="btn small" data-do="add">Do it</button></div><div class="el-op"><b>Swap</b><span>R<select data-e="s" aria-label="first row"><option selected>1</option><option>2</option><option>3</option></select> and R<select data-e="t" aria-label="second row"><option>1</option><option selected>2</option><option>3</option></select></span><button type="button" class="btn small" data-do="swap">Do it</button></div><div class="el-op"><b>Scale</b><span>R<select data-e="r" aria-label="row to scale"><option selected>1</option><option>2</option><option>3</option></select> by <input data-e="c" value="1/2" aria-label="factor" inputmode="text"></span><button type="button" class="btn small" data-do="scale">Do it</button></div><div class="lab-tg"><button type="button" class="btn small" data-do="next">Next step for me</button><button type="button" class="chip" data-do="undo">Undo</button></div></div></div><p class="lab-note">Exact fractions, no rounding. Aim for a staircase of leading entries, then clear above them too. None of these steps changes the solutions.</p>`;
    const V = k => $(`[data-e="${k}"]`, el), say = $('.lab-read', el);
    const load = i => { M = PRE[i][1].map(r => r.map(x => fr(x))); H = []; pickChip(el, i); draw('Start by clearing the first column below its leading entry.'); };
    function next() { // the next move of Gauss–Jordan
      let r = 0; const piv = []; for (let c = 0; c < 3 && r < 3; c++) { let p = -1; for (let i = r; i < 3; i++) if (M[i][c][0]) { p = i; break; } if (p < 0) continue; if (p !== r) return ['swap', r, p]; for (let i = r + 1; i < 3; i++) if (M[i][c][0]) return ['add', i, r, fm(fr(-M[i][c][0], M[i][c][1]), fr(M[r][c][1], M[r][c][0]))]; piv.push([r, c]); r++; }
      for (const [i, c] of piv.slice().reverse()) { if (M[i][c][0] !== M[i][c][1]) return ['scale', i, fr(M[i][c][1], M[i][c][0])]; for (let a = i - 1; a >= 0; a--) if (M[a][c][0]) return ['add', a, i, fr(-M[a][c][0], M[a][c][1])]; } return null; }
    function apply(o) { H.push([M.map(r => r.slice()), o]); if (o[0] === 'swap') [M[o[1]], M[o[2]]] = [M[o[2]], M[o[1]]]; else if (o[0] === 'scale') M[o[1]] = M[o[1]].map(x => fm(x, o[2])); else M[o[1]] = M[o[1]].map((x, j) => fa(x, fm(o[3], M[o[2]][j]))); draw(null, o[1]); }
    const name = o => o[0] === 'swap' ? `R_${o[1] + 1} \\leftrightarrow R_${o[2] + 1}` : o[0] === 'scale' ? `R_${o[1] + 1} \\to ${fT(o[2])}\\,R_${o[1] + 1}` : `R_${o[1] + 1} \\to R_${o[1] + 1} ${o[3][0] < 0 ? '-' : '+'} ${Math.abs(o[3][0]) === o[3][1] ? '' : fT([Math.abs(o[3][0]), o[3][1]])}R_${o[2] + 1}`;
    function draw(msg, hot) {
      const lead = M.map(r => r.findIndex(x => x[0])); $('.el-mat', el).innerHTML = tx(`\\left(\\begin{array}{ccc|c}${M.map((r, i) => r.map((x, j) => { const s = fT(x); return lead[i] === j && j < 3 ? `\\color{#a8741c}{\\boxed{${s}}}` : i === hot ? `\\color{#23805a}{${s}}` : s; }).join('&')).join('\\\\[5pt]')}\\end{array}\\right)`, true);
      const bad = M.some(r => r.slice(0, 3).every(x => !x[0]) && r[3][0]), fin = !next(), rk = M.filter(r => r.slice(0, 3).some(x => x[0])).length;
      say.innerHTML = bad ? `<b>One row says ${tx('0 = ' + fT(M.find(r => r.slice(0, 3).every(x => !x[0]) && r[3][0])[3]))}</b>, which is impossible: no solution.` : fin ? (rk === 3 ? `<b>Finished.</b> Read off ${tx(`x=${fT(M[0][3])},\\ y=${fT(M[1][3])},\\ z=${fT(M[2][3])}`)}.` : `<b>Finished.</b> ${rk} leading entries for 3 unknowns, so ${3 - rk} unknown${rk === 2 ? ' is' : 's are'} free: infinitely many solutions.`) : msg || '';
      $('.el-hist', el).innerHTML = H.slice(-6).map(h => `<li>${tx(name(h[1]))}</li>`).join('');
    }
    el.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (p) return load(+p.dataset.pre); const b = e.target.closest('[data-do]'); if (!b) return; const d = b.dataset.do;
      if (d === 'undo') { const h = H.pop(); if (h) { M = h[0]; draw('Undone.'); } } else if (d === 'next') { const o = next(); if (o) apply(o); }
      else if (d === 'swap') { const i = V('s').value - 1, j = V('t').value - 1; if (i !== j) apply(['swap', i, j]); }
      else { const k = readF(V(d === 'add' ? 'k' : 'c').value); if (!k || (d === 'scale' && !k[0])) { say.innerHTML = d === 'scale' ? 'Type a number other than 0, such as 1/2.' : 'Type a whole number or a fraction, such as -3/2.'; return; } if (d === 'scale') apply(['scale', V('r').value - 1, k]); else { const i = V('i').value - 1, j = V('j').value - 1; if (i === j) { say.textContent = 'Choose two different rows. Adding a row to itself is the Scale move.'; return; } apply(['add', i, j, k]); } } });
    load(0); return () => { };
  }

  /* ---------- lsq: least squares ---------- */
  function lsq(el) {
    let pts = [[-4, -1.5], [-2.5, -2], [-1, .5], [1, .5], [2.5, 2.5], [4, 1.5]], sq = true;
    const F = frame(el, 'The best line', 'The gold line makes the total area of the blue squares as small as it can be. Drag a point far away and see how hard one outlier pulls.', () => '<div class="lab-tg"><label><input type="checkbox" data-tg="sq" checked> squares</label></div><button type="button" class="btn small" data-new>Scatter new points</button><div class="lab-poly" aria-live="polite"></div>');
    const U = () => Math.min(B.w / 13, B.h / 8), P = p => [B.w / 2 + p[0] * U(), B.h / 2 - p[1] * U()], out = $('.lab-poly', el);
    const B = board(F.canvas, (g, w, h) => { L.scatter(g, { pts, x: 0, y: 0, w, h, u: Math.min(w / 13, h / 8), line: -9, res: -9, sq: sq ? -9 : 99, axes: 99, settle: -9, r: 8 }, 1, 9); }, .62);
    function upd() { const q = L.fit(pts), E = pts.reduce((s, p) => s + (p[1] - q.m * p[0] - q.c) ** 2, 0), sx = pts.reduce((s, p) => s + p[0], 0), sxx = pts.reduce((s, p) => s + p[0] * p[0], 0), sy = pts.reduce((s, p) => s + p[1], 0), sxy = pts.reduce((s, p) => s + p[0] * p[1], 0); F.read.innerHTML = `${tx(`y = ${texN(q.m)}x ${q.c < 0 ? '-' : '+'} ${texN(Math.abs(q.c))}`)} · total of the squares <b>${E.toFixed(2)}</b>`; out.innerHTML = '<p class="lab-hd">The normal equations</p>' + tx(`\\begin{pmatrix}${texN(sxx)}&${texN(sx)}\\\\${texN(sx)}&${pts.length}\\end{pmatrix}\\begin{pmatrix}m\\\\c\\end{pmatrix}=\\begin{pmatrix}${texN(sxy)}\\\\${texN(sy)}\\end{pmatrix}`, true); B.draw(); }
    drag(F.canvas, (x, y, r) => { let b = null, d0 = r; pts.forEach((p, i) => { const q = P(p), d = Math.hypot(x - q[0], y - q[1]); if (d < d0) { d0 = d; b = i; } }); return b; }, (i, x, y) => { pts = pts.map((p, k) => k === i ? [cl(Math.round((x - B.w / 2) / U() * 4) / 4, -6, 6), cl(Math.round((B.h / 2 - y) / U() * 4) / 4, -3.75, 3.75)] : p); upd(); });
    F.ctl.addEventListener('click', e => { if (!e.target.closest('[data-new]')) return; const m = Math.random() * 1.4 - .7, c = Math.random() * 2 - 1; pts = [-5, -3.5, -2, -.5, 1, 2.5, 4].map(x => [x + Math.round(Math.random() * 4) / 4, cl(Math.round((m * x + c + (Math.random() - .5) * 3) * 4) / 4, -3.5, 3.5)]); upd(); });
    F.ctl.addEventListener('change', e => { if (e.target.closest('[data-tg]')) { sq = e.target.checked; B.draw(); } });
    upd(); return () => B.destroy();
  }

  /* ---------- proj: projection and Gram–Schmidt ---------- */
  function proj(el) {
    let a = [4, 1], b = [2, 3];
    const F = frame(el, 'Shadow and leftover', 'The blue arrow is the shadow of b on the line of a. What is left over, in rose, always meets that line at a right angle. Gram–Schmidt keeps the leftover.', () => '<div class="lab-poly" aria-live="polite"></div>');
    const U = () => Math.min(B.w / 13, B.h / 8.4), P = p => [B.w / 2 + p[0] * U(), B.h / 2 - p[1] * U()], out = $('.lab-poly', el), dot = (p, q) => p[0] * q[0] + p[1] * q[1];
    const calc = () => { const k = dot(a, b) / dot(a, a); return { k, p: [k * a[0], k * a[1]], e: [b[0] - k * a[0], b[1] - k * a[1]] }; };
    const B = board(F.canvas, (g, w, h) => { const q = calc(); L.plane(g, { x: 0, y: 0, w, h, u: Math.min(w / 13, h / 8.4), grid: false, lines: [{ d: a, col: 'dim', dash: [8, 8] }], vecs: [{ v: a, col: 'green', lab: 'a' }, { v: q.p, col: 'blue', lab: 'p', side: -1 }, { v: q.e, from: q.p, col: 'rose', lab: 'e', w: 3, lx: 26, ly: 30 }, { v: b, col: 'gold', lab: 'b' }] }, 1, 9, [[1, 0], [0, 1]]);
      const n = Math.hypot(...a), m = Math.hypot(...q.e); if (m > .3) { const s = 13 / U(), ua = a.map(x => x / n * s * (q.k > 0 ? -1 : 1)), ue = q.e.map(x => x / m * s), z = [[ua, [0, 0]], [ua, ue], [[0, 0], ue]].map(t => P([q.p[0] + t[0][0] + t[1][0], q.p[1] + t[0][1] + t[1][1]])); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.beginPath(); z.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); } knob(g, ...P(a), 'green'); knob(g, ...P(b), 'gold'); }, .64);
    function upd() { const q = calc(), n = Math.hypot(...a), m = Math.hypot(...q.e); F.read.innerHTML = `${tx(`\\mathbf e\\cdot\\mathbf a = ${texN(dot(q.e, a))}`)} · distance from b to the line ${tx(`|\\mathbf e| = ${texN(m)}`)}`; out.innerHTML = tx(`\\begin{aligned}\\mathbf p&=\\frac{\\mathbf a\\cdot\\mathbf b}{\\mathbf a\\cdot\\mathbf a}\\,\\mathbf a=\\frac{${texN(dot(a, b))}}{${texN(dot(a, a))}}\\,\\mathbf a\\\\ \\mathbf e&=\\mathbf b-\\mathbf p=(${q.e.map(texN).join(',\\,')})${m > .01 ? `\\\\ \\mathbf q_1&=\\tfrac{\\mathbf a}{|\\mathbf a|}=(${a.map(x => texN(x / n)).join(',\\,')})\\\\ \\mathbf q_2&=\\tfrac{\\mathbf e}{|\\mathbf e|}=(${q.e.map(x => texN(x / m)).join(',\\,')})` : ''}\\end{aligned}`, true) + (m > .01 ? '' : '<p>b is on the line already, so nothing is left over: a and b are dependent.</p>'); B.draw(); }
    drag(F.canvas, (x, y, r) => { const p = P(b), q = P(a), d1 = Math.hypot(x - p[0], y - p[1]), d2 = Math.hypot(x - q[0], y - q[1]); return Math.min(d1, d2) > r ? null : d1 <= d2 ? 'b' : 'a'; }, (k, x, y) => { const p = [cl(Math.round((x - B.w / 2) / U() * 2) / 2, -6, 6), cl(Math.round((B.h / 2 - y) / U() * 2) / 2, -4, 4)]; if (k === 'a') { if (Math.hypot(...p) > .4) a = p; } else b = p; upd(); });
    upd(); return () => B.destroy();
  }

  /* ---------- rank: a tiny web ---------- */
  function rank(el) {
    let K = [[0, 1, 1, 0], [0, 0, 1, 0], [1, 0, 0, 0], [0, 0, 1, 0]], d = .85; const N = 'ABCD';   // K[i][j]: i links to j
    const F = frame(el, 'A web of four pages', 'A surfer follows a random link, and now and then jumps to any page. The share of time spent on each page is its rank: the eigenvector for eigenvalue 1.', id => `<p class="lab-hd">Who links to whom</p><div class="rk-t">${[0, 1, 2, 3].map(i => `<div><b>${N[i]} links to</b>${[0, 1, 2, 3].filter(j => j !== i).map(j => `<button type="button" class="chip${K[i][j] ? ' is-on' : ''}" data-lk="${i}${j}" aria-pressed="${!!K[i][j]}">${N[j]}</button>`).join('')}</div>`).join('')}</div>` + slider(id + 'd', 'Follows a link with probability', 0, 1, .05, .85) + '<button type="button" class="btn small" data-run>Let the surfer walk</button>');
    const mat = () => [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => { const o = K[j].reduce((a, b) => a + b, 0); return d * (o ? K[j][i] / o : 1 / 4) + (1 - d) / 4; })), links = () => [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => { const o = K[j].reduce((a, b) => a + b, 0); return o ? K[j][i] / o : 0; }));
    const B = board(F.canvas, (g, w, h, t) => { const P = mat(), S = steady(P), run = B.on, st = Math.floor(t / 1.3), u = Math.min(w, h * 1.6), nodes = [[.27, .24], [.73, .24], [.73, .74], [.27, .74]].map((p, i) => ({ x: w * p[0], y: h * p[1], lab: N[i] })); let p = [1, 0, 0, 0]; if (run) for (let i = 0; i < st; i++) p = app(P, p); else p = S; L.net(g, { nodes, P: links(), p0: p, run: false, read: true, r: u * .055 }, 1, 9); if (run) { const f = ease(cl((t / 1.3 - st) * 1.5)); K.forEach((r, i) => r.forEach((q, j) => { if (!q) return; const o = r.reduce((a, b) => a + b, 0), a = nodes[i], b = nodes[j]; if (f < 1) { g.globalAlpha = .9; g.fillStyle = C.gold2; g.beginPath(); g.arc(L.lerp(a.x, b.x, f), L.lerp(a.y, b.y, f), 2 + 9 * Math.sqrt(p[i] / o), 0, 7); g.fill(); } })); g.globalAlpha = 1; L.text(g, `step ${st}`, w - 18, 24, C.dim, 16, 'right', '500'); if (st > 14) B.stop(); } }, .62);
    function steady(P) { let p = [.25, .25, .25, .25]; for (let i = 0; i < 400; i++) { const q = app(P, p); p = d === 1 ? q.map((x, k) => (x + p[k]) / 2) : q; } return p; }
    function upd() { const p = steady(mat()), o = [0, 1, 2, 3].sort((a, b) => p[b] - p[a]); $('#' + F.uid + 'd-v', el).textContent = d.toFixed(2); F.read.innerHTML = `Ranking: ${o.map(i => `<b>${N[i]}</b> ${p[i].toFixed(3)}`).join(' · ')}${K.some(r => !r.some(Boolean)) ? ' · A page with no links sends the surfer anywhere.' : ''}`; B.stop(); }
    F.ctl.addEventListener('click', e => { const b = e.target.closest('[data-lk]'); if (b) { const [i, j] = b.dataset.lk; K[i][j] = K[i][j] ? 0 : 1; b.classList.toggle('is-on', !!K[i][j]); b.setAttribute('aria-pressed', String(!!K[i][j])); upd(); } if (e.target.closest('[data-run]')) { if (L.STILL) return; B.play(); } });
    $('#' + F.uid + 'd', el).addEventListener('input', e => { d = +e.target.value; upd(); });
    upd(); return () => B.destroy();
  }

  /* ---------- svd: a picture from k layers ---------- */
  function svdLab(el) {
    const Z = 40, night = L.picture(), flag = Array.from({ length: Z }, (_, i) => Array.from({ length: Z }, (_, j) => (i > 14 && i < 25) || (j > 10 && j < 21) ? .95 : .15)), word = (() => { const R = Array.from({ length: Z }, () => new Array(Z).fill(.12)); [[4, 8, 5, 32], [4, 8, 18, 4], [18, 8, 14, 4]].forEach(([i, j, h, w]) => { for (let a = 0; a < (w === 32 ? 5 : h === 18 ? 30 : 5); a++) for (let b = 0; b < (w === 32 ? 24 : h === 18 ? 5 : 18); b++) R[i + a][j + b] = .95; }); return R; })(), PRE = [['Night scene', night], ['A cross', flag], ['A letter', word], ['Draw your own', null]];
    let D = night, S = L.svd(D), k = 4, own = false; const F = frame(el, 'Rebuild a picture', 'On the left, 1600 numbers. On the right, only the first k layers, each a column times a row. The bars are the singular values.', id => chips(PRE, 0) + slider(id + 'k', 'Layers k =', 0, 40, 1, 4) + '<p class="lab-hd" data-tip></p>');
    let cache = null, geo = [0, 0, 1]; const B = board(F.canvas, (g, w, h) => { const s = Math.min((w - 60) / 2 / Z, (h - 96) / Z), y = 26, x1 = w / 2 - 15 - Z * s, x2 = w / 2 + 15; geo = [x1, y, s]; if (!cache || cache[0] !== k || cache[1] !== S) cache = [k, S, L.picRank({ M: D, S }, k)]; L.drawPix(g, D, x1, y, s); L.drawPix(g, cache[2], x2, y, s); g.strokeStyle = L.alpha('lime', .4); g.lineWidth = 1; g.strokeRect(x1, y, Z * s, Z * s); g.strokeRect(x2, y, Z * s, Z * s); L.text(g, 'the picture', x1 + Z * s / 2, 13, C.dim, 14, 'center', '500'); L.text(g, `k = ${k}`, x2 + Z * s / 2, 13, C.gold2, 15, 'center', '600'); const by = h - 10, bh = h - y - Z * s - 24, bw = 2 * (Z * s) / Z; S.forEach((q, i) => { const z = Math.max(1, bh * Math.sqrt(q.s / (S[0].s || 1))); g.fillStyle = i < k ? C.gold : 'rgba(159,179,164,.35)'; g.fillRect(x1 + i * (2 * Z * s + 30) / Z, by - z, bw - 2.5, z); }); }, .66);
    function upd() { const tot = S.reduce((a, q) => a + q.s * q.s, 0) || 1, got = S.slice(0, k).reduce((a, q) => a + q.s * q.s, 0), rk = S.filter(q => q.s > 1e-9 * (S[0].s || 1) && q.s > 1e-9).length; $('#' + F.uid + 'k-v', el).textContent = k; F.read.innerHTML = `Numbers kept: <b>${k * 81}</b> of 1600${k * 81 >= 1600 ? ' (no saving any more)' : ''} · share of the total square kept <b>${(got / tot * 100).toFixed(1)}%</b> · rank of this picture <b>${rk}</b>`; B.draw(); }
    let td = 0; const paint = (x, y) => { const j = Math.floor((x - geo[0]) / geo[2]), i = Math.floor((y - geo[1]) / geo[2]); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (D[i + a] && D[i + a][j + b] != null) D[i + a][j + b] = .95; B.draw(); clearTimeout(td); td = setTimeout(() => { S = L.svd(D); upd(); }, 60); };
    drag(F.canvas, (x, y) => own && x > geo[0] && x < geo[0] + Z * geo[2] && y > geo[1] && y < geo[1] + Z * geo[2] ? 1 : null, (_, x, y) => paint(x, y));
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (!p) return; const i = +p.dataset.pre; pickChip(F.ctl, i); own = !PRE[i][1]; D = own ? Array.from({ length: Z }, () => new Array(Z).fill(.12)) : PRE[i][1]; S = L.svd(D); $('[data-tip]', el).textContent = own ? 'Draw on the left-hand square with a finger or the mouse.' : ''; upd(); });
    $('#' + F.uid + 'k', el).addEventListener('input', e => { k = +e.target.value; upd(); });
    upd(); return () => { clearTimeout(td); B.destroy(); };
  }

  /* ---------- phase: x' = Ax ---------- */
  function phase(el) {
    const PRE = [['Saddle', [[1, 0], [0, -1]]], ['Sink', [[-1, .4], [.2, -.6]]], ['Spiral in', [[-.3, -1.2], [1.2, -.3]]], ['Circles', [[0, -1], [1, 0]]], ['Spiral out', [[.25, -1], [1, .25]]], ['Source', [[.8, .3], [.3, .5]]]];
    let M = PRE[0][1], path = [1.5, 2];
    const F = frame(el, 'Where does it flow?', "Every point moves with velocity Ax. Eigenvectors are the straight roads: rose leads out, blue leads in. Tap the board to let one point go.", id => chips(PRE, 0) + grid(id, M) + '<button type="button" class="btn small" data-run>Play</button>');
    const U = () => Math.min(B.w / 10, B.h / 6.6), it = { x: 0, y: 0 }, B = board(F.canvas, (g, w, h, t) => { Object.assign(it, { w, h, u: Math.min(w / 10, h / 6.6), m: M, path, T: 4 }); L.flow2(g, it, 1, B.on ? t : 2.6); }, .64), btn = $('[data-run]', el);
    function upd() { const t = M[0][0] + M[1][1], d = det2(M), D = t * t - 4 * d, E = eig2(M), kind = Math.abs(d) < 1e-9 ? 'a line of points at rest' : d < 0 ? 'a saddle: in along one road, out along the other' : D < -1e-9 ? (Math.abs(t) < 1e-9 ? 'closed loops (a centre)' : t < 0 ? 'a spiral in' : 'a spiral out') : t < 0 ? 'a sink: everything dies away' : 'a source: everything grows'; F.read.innerHTML = `trace ${tx(texN(t))}, det ${tx(texN(d))} · ${E ? `eigenvalues ${E.map(e => tx(texN(e.l))).join(' and ')}` : `eigenvalues ${tx(`${texN(t / 2)}\\pm ${texN(Math.sqrt(-D) / 2)}i`)}`} · <b>${kind}</b>`; B.draw(); }
    const play = on => { if (on) B.play(); else B.stop(); btn.textContent = on ? 'Pause' : 'Play'; };
    F.canvas.addEventListener('click', e => { const r = F.canvas.getBoundingClientRect(); path = [(e.clientX - r.left - B.w / 2) / U(), (B.h / 2 - e.clientY + r.top) / U()]; if (!L.STILL) play(true); else B.draw(); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (p) { pickChip(F.ctl, +p.dataset.pre); M = PRE[+p.dataset.pre][1]; $$('[data-mi]', F.ctl).forEach(i => { i.value = M[i.dataset.mi][i.dataset.mj]; }); upd(); if (B.on) B.play(); } if (e.target.closest('[data-run]') && !L.STILL) play(!B.on); });
    F.ctl.addEventListener('input', e => { const i = e.target.closest('[data-mi]'); if (!i) return; const x = BMath.number(i.value); if (!isFinite(x)) return; M = M.map(r => r.slice()); M[i.dataset.mi][i.dataset.mj] = cl(x, -3, 3); pickChip(F.ctl, -1); upd(); });
    upd(); return () => B.destroy();
  }

  Object.entries({ lin, combo, planes, elim, lsq, proj, rank, svd: svdLab, phase }).forEach(([k, f]) => Labs.add(k, f));
})();
