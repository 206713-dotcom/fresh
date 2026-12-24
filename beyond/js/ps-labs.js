/* Fresh Beyond: the labs of the problem-solving courses, drawn with js/ps-kit.js.
   tile     lay dominoes on a chessboard with two squares missing     tromino  take one square off a 2^k board and see it tiled
   cups     turn exactly m of n cups at a time                        party    colour the lines between 5 or 6 people, avoid a triangle
   erase    two numbers go, their difference comes: what is left?
   Everything is drawn again only when the student does something, except the short tiling animation. */
(function () {
  'use strict';
  const L = window.LA; if (!L || !L.lab || !L.CENTRED || !window.Labs) return;
  const { C, col, alpha, cl, ITEMS } = L, { frame, slider } = Labs, { board } = L.lab;
  const $ = (s, r) => r.querySelector(s), chips = (l, on, n) => `<div class="lab-fns" role="group" aria-label="${n || 'Examples'}">${l.map((p, i) => `<button type="button" class="chip${i === on ? ' is-on' : ''}" data-pre="${i}">${p}</button>`).join('')}</div>`;
  const pick = (el, i) => el.querySelectorAll('[data-pre]').forEach((b, k) => b.classList.toggle('is-on', k === i));
  const tap = (c, f) => c.addEventListener('click', e => { const r = c.getBoundingClientRect(); f(e.clientX - r.left, e.clientY - r.top); });
  const btns = (...l) => `<div class="lab-fns">${l.map(([a, t]) => `<button type="button" class="btn small" data-do="${a}">${t}</button>`).join('')}</div>`;

  /* ---------- dominoes on a chessboard ---------- */
  function tileLab(el) {
    const PRE = [['Opposite corners', [[0, 0], [7, 7]]], ['One light, one dark', [[0, 0], [5, 2]]], ['Nothing missing', []]]; let out = PRE[0][1], T = [], bad = '';
    const F = frame(el, 'Cover the board', 'Tap near the edge between two free squares to lay a domino over both. Tap a domino to take it away.', () => chips(PRE.map(p => p[0]), 0) + btns(['undo', 'Undo'], ['clear', 'Clear'], ['help', 'Fill what fits']));
    const G = () => { const s = Math.min((B.h - 24) / 8, (B.w - 24) / 8); return { s, x: B.w / 2 - 4 * s, y: B.h / 2 - 4 * s }; }, key = (r, c) => r + ',' + c, inn = (r, c) => r >= 0 && c >= 0 && r < 8 && c < 8 && !out.some(o => o[0] === r && o[1] === c), used = () => new Set(T.flatMap(t => t.map(q => key(...q))));
    const B = board(F.canvas, (g, w, h) => { const { s } = G(); ITEMS.board(g, { n: 8, s, chess: 1, out, cx: w / 2, cy: h / 2, per: 0, tiles: T.map(cells => ({ cells, t: -9 })) }, 1, 99); }, .8);
    // the largest number of dominoes: matching light squares with dark ones, keeping what is on the board
    function fill() { const U = used(), m = {}, nb = (r, c) => [[r, c + 1], [r + 1, c], [r, c - 1], [r - 1, c]].filter(q => inn(...q) && !U.has(key(...q))); const go = (r, c, seen) => nb(r, c).some(q => { const k = key(...q); if (seen.has(k)) return false; seen.add(k); if (!m[k] || go(...m[k], seen)) { m[k] = [r, c]; return true; } return false; }); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 0 && inn(r, c) && !U.has(key(r, c))) go(r, c, new Set()); Object.keys(m).forEach(k => T.push([m[k], k.split(',').map(Number)])); }
    function upd() { const U = used(); let a = 0, b = 0; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (inn(r, c) && !U.has(key(r, c))) (r + c) % 2 ? b++ : a++; F.read.innerHTML = a + b === 0 ? '<b>Covered.</b> Every domino took one light square and one dark one.' : `${T.length} dominoes. Still free: <b>${a} light</b> and <b>${b} dark</b>.${a !== b ? ' Each domino takes one of each, so this can never come out.' : ''}${bad}`; bad = ''; B.draw(); }
    tap(F.canvas, (x, y) => { const g = G(), c = (x - g.x) / g.s, r = (y - g.y) / g.s, i = Math.floor(r), j = Math.floor(c); if (!inn(i, j)) return; const on = T.findIndex(t => t.some(q => q[0] === i && q[1] === j)); if (on >= 0) { T.splice(on, 1); return upd(); } const U = used(), u = c - j, v = r - i, O = [[u, i, j - 1], [1 - u, i, j + 1], [v, i - 1, j], [1 - v, i + 1, j]].filter(o => inn(o[1], o[2]) && !U.has(key(o[1], o[2]))).sort((a, b) => a[0] - b[0]); if (O.length) T.push([[i, j], [O[0][1], O[0][2]]]); else bad = ' That square has no free neighbour.'; upd(); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'), d = e.target.closest('[data-do]'); if (p) { out = PRE[+p.dataset.pre][1]; T = []; pick(F.ctl, +p.dataset.pre); upd(); } if (d) { if (d.dataset.do === 'undo') T.pop(); else if (d.dataset.do === 'clear') T = []; else fill(); upd(); } });
    upd(); return () => B.destroy();
  }

  /* ---------- a 2^k board without one square ---------- */
  function trominoLab(el) {
    let k = 3, hole = [2, 5]; const F = frame(el, 'One square missing', 'Tap any square to take it away. The board is cut into four, one L goes in the middle, and each quarter is the same problem again.', id => slider(id + 'k', 'Size: 2 to the power k, k =', 1, 5, 1, 3) + btns(['play', 'Show it step by step']));
    const S = () => Math.min(B.w - 20, B.h - 20) / 2 ** k, B = board(F.canvas, (g, w, h, t) => { ITEMS.tromino(g, { k, hole, s: S(), cx: w / 2, cy: h / 2, wait: .4, per: 1.3 }, 1, B.on ? t : 99); if (B.on && t > .4 + k * 1.3 + 1) setTimeout(() => B.stop(), 0); }, .8);
    function upd() { const n = 2 ** k; $('#' + F.uid + 'k-v', el).textContent = k; F.read.innerHTML = `${n} × ${n} squares, one missing: ${n * n - 1} = 3 × <b>${(n * n - 1) / 3}</b> L-shapes.`; B.draw(); }
    tap(F.canvas, (x, y) => { const s = S(), n = 2 ** k, c = Math.floor((x - B.w / 2) / s + n / 2), r = Math.floor((y - B.h / 2) / s + n / 2); if (r < 0 || c < 0 || r >= n || c >= n) return; hole = [r, c]; if (B.on) B.stop(); upd(); });
    $('#' + F.uid + 'k', el).addEventListener('input', e => { k = +e.target.value; const n = 2 ** k; hole = hole.map(v => Math.min(v, n - 1)); if (B.on) B.stop(); upd(); });
    F.ctl.addEventListener('click', e => { if (e.target.closest('[data-do]') && !L.STILL) B.play(); }); upd(); return () => B.destroy();
  }

  /* ---------- cups ---------- */
  function cups(el) {
    const PRE = [['7 cups, turn 4', 7, 4], ['7 cups, turn 3', 7, 3], ['5 cups, turn 2', 5, 2], ['6 cups, turn 4', 6, 4]]; let [, n, m] = PRE[0], v, sel, moves;
    const F = frame(el, 'All cups down?', 'All cups stand up (U). In one move you turn exactly the given number of cups. Tap the cups for your move; they turn when you have enough. Can you get them all down (D)?', () => chips(PRE.map(p => p[0]), 0) + btns(['reset', 'Start again']));
    const s = () => Math.min(70, (B.w - 20) / n / 1.18), B = board(F.canvas, (g, w, h) => { ITEMS.flips(g, { seq: [{ v }], s: s(), cx: w / 2, cy: h / 2, up: 'U', down: 'D' }, 1, 99); sel.forEach(i => { g.strokeStyle = C.rose; g.lineWidth = 4; g.beginPath(); g.arc(w / 2 + (i - (n - 1) / 2) * s() * 1.18, h / 2, s() * .53, 0, 7); g.stroke(); }); }, .34);
    const reset = () => { v = Array(n).fill(1); sel = new Set(); moves = 0; upd(); };
    function upd() { const u = v.reduce((a, b) => a + b, 0); F.read.innerHTML = u === 0 ? `<b>All down</b> after ${moves} move${moves === 1 ? '' : 's'}.` : `Move ${moves + 1}: ${sel.size} of ${m} chosen. Cups up: <b>${u}</b>, ${u % 2 ? 'odd' : 'even'}.${moves > 3 && m % 2 === 0 && n % 2 ? ' Look at that word: it has not changed once.' : ''}`; B.draw(); }
    tap(F.canvas, x => { const i = Math.round((x - B.w / 2) / (s() * 1.18) + (n - 1) / 2); if (i < 0 || i >= n || !v.some(Boolean)) return; sel.has(i) ? sel.delete(i) : sel.add(i); if (sel.size === m) { sel.forEach(j => { v[j] = 1 - v[j]; }); sel = new Set(); moves++; } upd(); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (p) { [, n, m] = PRE[+p.dataset.pre]; pick(F.ctl, +p.dataset.pre); reset(); } if (e.target.closest('[data-do]')) reset(); }); reset(); return () => B.destroy();
  }

  /* ---------- a party of five or six ---------- */
  function party(el) {
    let n = 6, E = {}, c = 'rose'; const F = frame(el, 'Friends and strangers', 'Each line joins two people. Rose means they know each other, blue means they do not. Tap a line to colour it, tap again to change it. Try to colour them all with no triangle in one colour.', () => chips(['6 people', '5 people'], 0) + btns(['clear', 'Clear']));
    const R = () => Math.min(B.w, B.h) / 2 - 24, P = i => { const a = -Math.PI / 2 + i * Math.PI * 2 / n; return [B.w / 2 + R() * Math.cos(a), B.h / 2 + R() * Math.sin(a)]; }, tri = () => { const T = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) { const a = E[i + '' + j], b = E[j + '' + k], d = E[i + '' + k]; if (a && a === b && b === d) T.push([i, j, k, a]); } return T; };
    const B = board(F.canvas, (g, w, h) => { tri().forEach(([a, b, d, q]) => { g.fillStyle = alpha(q, .28); g.beginPath(); g.moveTo(...P(a)); g.lineTo(...P(b)); g.lineTo(...P(d)); g.fill(); }); ITEMS.graph(g, { ring: n, r: R(), full: 1, size: 13, cx: w / 2, cy: h / 2, edges: Object.keys(E).map(k => ({ a: +k[0], b: +k[1], col: E[k], t: -9, w: 4 })) }, 1, 99); }, .8);
    function upd() { const T = tri().length, m = Object.keys(E).length, N = n * (n - 1) / 2; F.read.innerHTML = T ? `<b>A triangle in one colour.</b> ${n === 6 ? 'With six people there is no way round it.' : 'With five people you can avoid it: try again.'}` : m === N ? '<b>All coloured and no triangle.</b> So five people are not enough to force one.' : `${m} of ${N} lines coloured, no triangle yet.`; B.draw(); }
    tap(F.canvas, (x, y) => { let best = null, d = 26; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = P(i), b = P(j), u = [b[0] - a[0], b[1] - a[1]], q = cl(((x - a[0]) * u[0] + (y - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2), .06, .94), z = Math.hypot(x - a[0] - q * u[0], y - a[1] - q * u[1]); if (z < d) { d = z; best = i + '' + j; } } if (!best) return; if (E[best] === 'rose') E[best] = 'blue'; else if (E[best]) delete E[best]; else E[best] = c; upd(); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'); if (p) { n = +p.dataset.pre ? 5 : 6; pick(F.ctl, +p.dataset.pre); E = {}; upd(); } if (e.target.closest('[data-do]')) { E = {}; upd(); } }); upd(); return () => B.destroy();
  }

  /* ---------- two numbers go, their difference comes ---------- */
  function erase(el) {
    const PRE = [['1 to 6', 6], ['1 to 7', 7], ['1 to 10', 10]]; let n = 6, v, s0, H; const F = frame(el, 'What is left?', 'Tap two numbers. They are rubbed out and their difference is written instead. Go on until one number is left. Is it odd or even? Can you choose which?', () => chips(PRE.map(p => p[0]), 0) + btns(['undo', 'Undo'], ['reset', 'Start again']));
    const lay = () => { const c = Math.min(v.length, B.w < 520 ? 5 : 7), rows = Math.ceil(v.length / c), s = Math.min(72, (B.w - 20) / c / 1.18, (B.h - 20) / rows / 1.18); return i => { const r = Math.floor(i / c), m = Math.min(c, v.length - r * c); return [B.w / 2 + (i % c - (m - 1) / 2) * s * 1.18, B.h / 2 + (r - (rows - 1) / 2) * s * 1.18, s]; }; };
    const B = board(F.canvas, (g) => { const P = lay(); v.forEach((x, i) => { const [a, b, s] = P(i); g.fillStyle = x % 2 ? alpha('rose', .34) : 'rgba(240,244,232,.09)'; g.strokeStyle = s0 === i ? C.gold : x % 2 ? C.rose : 'rgba(228,238,178,.45)'; g.lineWidth = s0 === i ? 4 : 2; g.beginPath(); g.arc(a, b, s * .46, 0, 7); g.fill(); g.stroke(); L.text(g, String(x), a, b + 1, C.ink, s * .4, 'center', '600'); }); }, .42);
    const reset = () => { v = Array.from({ length: n }, (_, i) => i + 1); s0 = null; H = []; upd(); };
    function upd() { const odd = v.filter(x => x % 2).length, S = v.reduce((a, b) => a + b, 0); F.read.innerHTML = v.length === 1 ? `Left: <b>${v[0]}</b>, ${v[0] % 2 ? 'odd' : 'even'}. Start again and try to get an ${v[0] % 2 ? 'even' : 'odd'} one.` : `Sum <b>${S}</b>, ${S % 2 ? 'odd' : 'even'}. Odd numbers on the board (rose): <b>${odd}</b>.`; B.draw(); }
    tap(F.canvas, (x, y) => { const P = lay(), i = v.findIndex((_, j) => { const [a, b, s] = P(j); return Math.hypot(x - a, y - b) < s * .55; }); if (i < 0) return; if (s0 == null) s0 = i; else if (s0 === i) s0 = null; else { H.push(v.slice()); const d = Math.abs(v[i] - v[s0]); v = v.filter((_, j) => j !== i && j !== s0); v.push(d); s0 = null; } upd(); });
    F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'), d = e.target.closest('[data-do]'); if (p) { n = PRE[+p.dataset.pre][1]; pick(F.ctl, +p.dataset.pre); reset(); } if (d) { if (d.dataset.do === 'reset') reset(); else if (H.length) { v = H.pop(); s0 = null; upd(); } } }); reset(); return () => B.destroy();
  }

  Object.entries({ tile: tileLab, tromino: trominoLab, cups, party, erase }).forEach(([k, f]) => Labs.add(k, f));
})();
