/* Fresh Mathematics: the Arcade. Ten short maths games for practice that feels like play.
   Each game keeps its best score on this device only (localStorage). No database. */
(function () {
  'use strict';
  const GC = () => window.GC, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)], shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const tex = s => GC().inline(s), ARROW = () => GC().ARROW, FX = () => window.ArcadeFX;
  let curHost = null, scenes = [];
  const tick = (ok, quiet) => { GC().tick(ok); const F = FX(); if (!F || !curHost || quiet) return; const st = curHost.closest('.arc-stage'), tg = curHost.querySelector('.arc-big, .arc-graph, .arc-vs, .arc-tiles') || curHost; if (ok) { F.burst(tg, { n: 34 }); F.pop(tg); } else { F.shake(st, 9); F.flash(st); } };
  let timers = [];
  const every = (f, ms) => { const t = setInterval(f, ms); timers.push(t); return t; };
  const best = (id, v, low) => { const k = 'mq.arc.' + id, b = store.get(k, null); if (v === undefined) return b; if (b === null || (low ? v < b : v > b)) { store.set(k, v); return v; } return b; };
  const points = (n, why, key) => { if (window.FreshPoints) void window.FreshPoints.earn('Mathematics', n, why, key); };

  /* ---------- exact fractions and a small safe expression reader (for 24 and Target) ---------- */
  const F = (n, d) => { d = d === undefined ? 1 : d; if (d === 0) return null; if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const op = { '+': (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), '-': (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), '*': (a, b) => F(a[0] * b[0], a[1] * b[1]), '/': (a, b) => (b[0] === 0 ? null : F(a[0] * b[1], a[1] * b[0])) };
  function readExpr(src) {   // returns {v: fraction, used: [numbers]} or {err}
    const s = src.replace(/×|x|X/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\s+/g, ''); let i = 0; const used = [];
    if (!s) return { err: 'Type a calculation first.' }; if (/[^0-9+\-*/()]/.test(s)) return { err: 'Use only numbers, + − × ÷ and brackets.' };
    function atom() { if (s[i] === '(') { i++; const v = sum(); if (s[i] !== ')') throw 0; i++; return v; } if (s[i] === '-') { i++; const v = atom(); return v && F(-v[0], v[1]); } const m = /^\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; used.push(+m[0]); return F(+m[0]); }
    function prod() { let v = atom(); while (s[i] === '*' || s[i] === '/') { const o = s[i++], w = atom(); v = v && w && op[o](v, w); } return v; }
    function sum() { let v = prod(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = prod(); v = v && w && op[o](v, w); } return v; }
    try { const v = sum(); if (i !== s.length) throw 0; if (!v) return { err: 'That divides by zero.' }; return { v, used }; } catch (e) { return { err: 'That calculation is not complete. Check the brackets.' }; }
  }
  const usesOnly = (used, avail) => { const c = {}; avail.forEach(n => c[n] = (c[n] || 0) + 1); return used.every(n => c[n]-- > 0); };
  function solve(nums, target, exact, all) {   // search for an expression; returns [string, value] closest to target
    let bestE = null, bestD = Infinity;
    (function go(items) {
      if (!all || items.length === 1) for (const it of items) { if (it.v[1] === 1) { const d = Math.abs(it.v[0] - target); if (d < bestD) { bestD = d; bestE = it.e; } } }
      if (bestD === 0 || items.length < 2) return;
      for (let a = 0; a < items.length; a++) for (let b = 0; b < items.length; b++) {
        if (a === b) continue; const A = items[a], B = items[b], rest = items.filter((_, k) => k !== a && k !== b);
        for (const o of ['+', '-', '*', '/']) { if ((o === '+' || o === '*') && a > b) continue; const v = op[o](A.v, B.v); if (!v || (!exact && (v[1] !== 1 || v[0] < 0))) continue; go(rest.concat([{ v, e: `(${A.e} ${o === '*' ? '×' : o === '/' ? '÷' : o} ${B.e})` }])); if (bestD === 0) return; }
      }
    })(nums.map(n => ({ v: F(n), e: String(n) })));
    return [bestE ? bestE.replace(/^\((.*)\)$/, '$1') : '', bestD];
  }

  /* ---------- the games ---------- */
  const GAMES = [
    { id: 'sprint', name: 'Mental Sprint', tag: 'Speed', blurb: '60 seconds of mental arithmetic. Choose your level. Every right answer is a point.', icon: '⚡' },
    { id: 'twentyfour', name: 'Make 24', tag: 'Puzzle', blurb: 'Four numbers. Use each once with + − × ÷ and brackets to make exactly 24.', icon: '🃏' },
    { id: 'target', name: 'Target Number', tag: 'Puzzle', blurb: 'Six numbers and a three-digit target. Get as close as you can, like the TV numbers game.', icon: '🎯' },
    { id: 'graphs', name: 'Graph Match', tag: 'Graphs', blurb: 'A graph appears. Which equation drew it? Lines, curves, trig and more.', icon: '📈' },
    { id: 'ladder', name: 'Equation Ladder', tag: 'Algebra', blurb: 'Solve equations that get harder rung by rung. Three lives. How high can you climb?', icon: '🪜' },
    { id: 'higher', name: 'Higher or Lower', tag: 'Number sense', blurb: 'Two values. Which is bigger? Powers, roots, fractions, logs and trig.', icon: '⚖️' },
    { id: 'primes', name: 'Prime Rush', tag: 'Speed', blurb: 'Prime or not prime? 45 seconds. Press P or N, or tap.', icon: '🔢' },
    { id: 'estimate', name: 'Estimation Duel', tag: 'Number sense', blurb: 'No calculator. Estimate ten answers. The closer you are, the more you score.', icon: '🧮' },
    { id: 'sequence', name: 'Next in Line', tag: 'Patterns', blurb: 'Spot the rule of the sequence and type the next term. Streak game.', icon: '🔁' },
    { id: 'boss', name: 'Boss Battle', tag: 'Exam skills', blurb: 'Real practice questions from your stage. Hit the boss with right answers before it hits you three times.', icon: '🐉' }
  ];
  const shell = (G, inner) => `${GC().crumbs([['#maths', 'Mathematics'], ['#arcade', 'Games']])}<header class="page-head"><p class="kicker">Games · ${esc(G.tag)}</p><h1>${G.icon} ${esc(G.name)}</h1><p>${esc(G.blurb)}${best(G.id) !== null ? ` Your best: <b>${esc(best(G.id))}</b>.` : ''}</p></header><div class="arc-stage panel">${inner}</div><p class="arc-back"><a class="chip" href="#arcade">All games</a></p>`;
  const over = (host, title, line, again) => { host.innerHTML = `<div class="arc-over"><p class="kicker">Game over</p><h2>${title}</h2><p>${line}</p><div class="hm-row"><button type="button" class="btn small" data-a="again">Play again ${ARROW()}</button><a class="chip" href="#arcade">Other games</a></div></div>`; $('[data-a="again"]', host).onclick = again; };
  const startCard = (host, text, go, extra) => { host.innerHTML = `<div class="arc-start"><p>${text}</p>${extra || ''}<button type="button" class="btn small" data-a="go">Start ${ARROW()}</button></div>`; $('[data-a="go"]', host).onclick = go; };
  const focus = el => { if (el && matchMedia('(pointer: fine)').matches) try { el.focus({ preventScroll: true }); } catch (e) { } };
  const numIn = v => { const t = String(v).replace(/−/g, '-').replace(/\s/g, ''); if (/^-?\d+\/\d+$/.test(t)) { const [a, b] = t.split('/'); return +a / +b; } return t === '' ? NaN : +t; };

  /* 1. Mental Sprint */
  function sprint(host) {
    const lv = store.get('mq.arc.sprintlv', 1);
    const make = L => { const k = L === 1 ? ri(0, 3) : L === 2 ? ri(0, 5) : ri(0, 7);
      if (k === 0) { const a = ri(L * 5, L * 40), b = ri(L * 3, L * 30); return [`${a} + ${b}`, a + b]; }
      if (k === 1) { const a = ri(L * 10, L * 60), b = ri(2, a); return [`${a} − ${b}`, a - b]; }
      if (k === 2) { const a = ri(2, L === 1 ? 10 : 12), b = ri(2, L === 1 ? 10 : 15); return [`${a} × ${b}`, a * b]; }
      if (k === 3) { const b = ri(2, 12), q = ri(2, 12); return [`${b * q} ÷ ${b}`, q]; }
      if (k === 4) { const a = ri(11, 25); return [`${a}^2`, a * a]; }
      if (k === 5) { const p = pick([10, 20, 25, 50, 75, 5, 15]), n = pick([40, 60, 80, 120, 200, 360, 440]); return [`${p}\\% \\text{ of } ${n}`, p * n / 100]; }
      if (k === 6) { const a = ri(-20, 20), b = ri(-20, 20); return [`${a} \\times (${b})`, a * b]; }
      const n = pick([2, 3, 5]), e = ri(2, n === 2 ? 10 : 4); return [`${n}^{${e}}`, n ** e]; };
    const go = () => { let score = 0, wrong = 0, cur = null; const end = Date.now() + 60000;
      host.innerHTML = `<div class="arc-hud"><span>Score <b data-s>0</b></span><span><b data-t>60</b> s</span></div><div class="lt-bar"><i style="--v:100%"></i></div><div class="arc-big" data-q></div><div class="q-in"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Your answer"><button type="button" class="btn small" data-a="ok">Enter</button></div><p class="arc-note" data-msg>Type the answer and press Enter.</p>`;
      const inp = $('input', host), ask = () => { cur = make(lv); $('[data-q]', host).innerHTML = tex('$' + cur[0] + '$'); inp.value = ''; focus(inp); };
      const sub = () => { if (!cur || inp.value.trim() === '') return; const ok = Math.abs(numIn(inp.value) - cur[1]) < 1e-9; if (ok) { score++; $('[data-s]', host).textContent = score; } else wrong++; $('[data-msg]', host).innerHTML = ok ? 'Correct.' : `No: ${tex('$' + cur[0] + ' = ' + cur[1] + '$')}`; tick(ok); ask(); };
      $('[data-a="ok"]', host).onclick = sub; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } };
      const t = every(() => { const left = Math.max(0, end - Date.now()); if (!host.isConnected) return clearInterval(t); $('[data-t]', host).textContent = Math.ceil(left / 1000); $('.lt-bar i', host).style.setProperty('--v', left / 600 + '%'); if (left <= 0) { clearInterval(t); const b = best('sprint', score); if (score >= 15) points(3, 'Mental Sprint', 'sprint:' + Date.now()); over(host, `${score} right`, `${wrong} wrong. Best: <b>${b}</b>. ${score >= 30 ? 'Elite speed. Try the next level.' : score >= 18 ? 'Strong. Keep going.' : 'Do one round a day and watch it climb.'}`, go); } }, 200); ask(); };
    startCard(host, 'Answer as many as you can in 60 seconds.', go, `<div class="seg" role="group" aria-label="Level">${[1, 2, 3].map(n => `<button type="button" data-lv="${n}" class="${lv === n ? 'is-on' : ''}">${['', 'Level 1: tables', 'Level 2: bigger numbers', 'Level 3: negatives and powers'][n]}</button>`).join('')}</div>`);
    host.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) { store.set('mq.arc.sprintlv', +b.dataset.lv); sprint(host); } });
  }

  /* 2. Make 24 */
  function twentyfour(host) {
    let solved = 0, skips = 0; const deal = () => { for (;;) { const n = [ri(1, 9), ri(1, 9), ri(1, 13), ri(1, 9)]; const [e, d] = solve(n, 24, true, true); if (d === 0) return [shuffle(n), e]; } };
    const round = () => { const [nums, sol] = deal();
      host.innerHTML = `<div class="arc-hud"><span>Solved <b>${solved}</b></span><span>Skipped ${skips}</span></div><div class="arc-tiles">${nums.map(n => `<button type="button" class="arc-tile" data-n="${n}">${n}</button>`).join('')}</div><div class="arc-ops">${['+', '−', '×', '÷', '(', ')'].map(o => `<button type="button" class="chip" data-o="${o}">${o}</button>`).join('')}<button type="button" class="chip" data-o="del">⌫</button></div><div class="q-in"><input type="text" autocomplete="off" aria-label="Your calculation" placeholder="e.g. (8 − 2) × 4 × 1"><button type="button" class="btn small" data-a="ok">Check</button></div><p class="arc-note" data-msg>Use every number exactly once.</p><div class="hm-row"><button type="button" class="chip" data-a="skip">Show a solution and skip</button></div>`;
      const inp = $('input', host);
      host.onclick = e => { const n = e.target.closest('[data-n]'), o = e.target.closest('[data-o]'); if (n && n.tagName === 'BUTTON') { inp.value += n.dataset.n; } if (o) { inp.value = o.dataset.o === 'del' ? inp.value.slice(0, -1) : inp.value + o.dataset.o; } if (n || o) return;
        const a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'skip') { skips++; $('[data-msg]', host).innerHTML = `One way: <b>${esc(sol)} = 24</b>`; setTimeout(round, 2200); return; }
        const r = readExpr(inp.value), N = $('[data-msg]', host);
        if (r.err) { N.textContent = r.err; return; }
        if (r.used.length !== 4 || !usesOnly(r.used, nums)) { N.textContent = 'Use each of the four numbers exactly once.'; tick(false); return; }
        if (r.v[0] === 24 && r.v[1] === 1) { solved++; best('twentyfour', solved); tick(true); points(1, 'Make 24 solved', '24:' + nums.join(',') + ':' + Date.now()); N.innerHTML = '<b>24! Nice.</b>'; setTimeout(round, 900); }
        else { tick(false); N.textContent = `That makes ${r.v[1] === 1 ? r.v[0] : r.v[0] + '/' + r.v[1]}, not 24.`; } };
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-a="ok"]', host).click(); } }; focus(inp); };
    startCard(host, 'Every hand can be solved. Your best is the most solved in one session.', round);
  }

  /* 3. Target Number */
  function target(host) {
    let total = 0, n = 0;
    const round = () => { if (n === 5) { const b = best('target', total, true); return over(host, `${total} away in total`, `Five rounds. Lower is better. Best: <b>${b}</b>.`, () => { total = 0; n = 0; round(); }); }
      const big = shuffle([25, 50, 75, 100]).slice(0, ri(1, 2)), nums = big.concat(Array.from({ length: 6 - big.length }, () => ri(1, 10))), tg = ri(101, 999); let left = 60;
      host.innerHTML = `<div class="arc-hud"><span>Round ${n + 1} of 5</span><span>Total off: <b>${total}</b></span><span><b data-t>60</b> s</span></div><div class="arc-big">${tg}</div><div class="arc-tiles">${nums.map(x => `<span class="arc-tile">${x}</span>`).join('')}</div><div class="q-in"><input type="text" autocomplete="off" aria-label="Your calculation" placeholder="e.g. (75 + 3) × 8 − 6"><button type="button" class="btn small" data-a="ok">Submit</button></div><p class="arc-note" data-msg>Use each number at most once. Whole numbers only.</p>`;
      const inp = $('input', host), N = $('[data-msg]', host); let done = false;
      const finish = r => { if (done) return; done = true; clearInterval(t); const [sol, d] = solve(nums, tg, false); let off = 1000;
        if (r && !r.err && usesOnly(r.used, nums) && r.v[1] === 1) off = Math.abs(r.v[0] - tg);
        off = Math.min(off, Math.max(tg, 100)); total += off; n++; tick(off === 0);
        N.innerHTML = `${r && !r.err ? `You were <b>${off}</b> away.` : 'No valid answer: counted as far away.'} Best possible: ${esc(sol)} = ${tg + (d ? '' : '')}${d ? ` (${d} away)` : ''}.`; setTimeout(round, 3200); };
      $('[data-a="ok"]', host).onclick = () => { const r = readExpr(inp.value); if (r.err) { N.textContent = r.err; return; } if (!usesOnly(r.used, nums)) { N.textContent = 'You used a number that is not there, or used one twice.'; return; } if (r.v[1] !== 1) { N.textContent = 'Fractions are not allowed on the way.'; return; } finish(r); };
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-a="ok"]', host).click(); } };
      const t = every(() => { if (!host.isConnected) return clearInterval(t); left--; const el = $('[data-t]', host); if (el) el.textContent = left; if (left <= 0) finish(readExpr(inp.value)); }, 1000); focus(inp); };
    startCard(host, 'Five rounds, 60 seconds each. Your score is how far away you finish in total, so lower is better.', round);
  }

  /* 4. Graph Match */
  const GRAPHS = [
    () => { const m = pick([1, 2, 3, -1, -2, 0.5]), c = ri(-3, 3); return { f: `${m}*x+${c}`, t: `y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${c < 0 ? '- ' + -c : '+ ' + c}`, w: [-5, 5, -8, 8] }; },
    () => { const a = pick([1, -1]), p = ri(-2, 2), q = ri(-3, 3); return { f: `${a}*(x-${p})^2+${q}`, t: `y = ${a < 0 ? '-' : ''}(x ${p < 0 ? '+ ' + -p : '- ' + p})^2 ${q < 0 ? '- ' + -q : '+ ' + q}`, w: [-5, 5, -8, 8] }; },
    () => { const r1 = ri(-3, 0), r2 = ri(1, 3); return { f: `(x-${r1})*(x-${r2})`, t: `y = (x ${r1 < 0 ? '+ ' + -r1 : '- ' + r1})(x - ${r2})`, w: [-5, 5, -8, 8] }; },
    () => { const a = pick([1, -1]); return { f: `${a}*x^3`, t: `y = ${a < 0 ? '-' : ''}x^3`, w: [-3, 3, -8, 8] }; },
    () => { const a = pick([1, 2, 4]); return { f: `${a}/x`, t: `y = \\dfrac{${a}}{x}`, w: [-5, 5, -6, 6], from: true }; },
    () => { const b = pick([2, 3, 0.5]); return { f: `${b}^x`, t: `y = ${b}^x`, w: [-3, 3, -1, 8] }; },
    () => { const a = pick([1, 2, 3]); return { f: `${a}*sin(x*pi/180)`, t: `y = ${a === 1 ? '' : a}\\sin x°`, w: [0, 360, -3.5, 3.5] }; },
    () => { const a = pick([1, 2]); return { f: `${a}*cos(x*pi/180)`, t: `y = ${a === 1 ? '' : a}\\cos x°`, w: [0, 360, -3.5, 3.5] }; },
    () => ({ f: 'sqrt(x)', t: 'y = \\sqrt{x}', w: [-1, 9, -1, 4] }),
    () => ({ f: 'abs(x)', t: 'y = \\lvert x \\rvert', w: [-5, 5, -2, 6] }),
    () => ({ f: 'ln(x)', t: 'y = \\ln x', w: [-1, 8, -4, 3] }),
    () => ({ f: '-(x^2)+4', t: 'y = 4 - x^2', w: [-4, 4, -6, 6] })
  ];
  function graphs(host) {
    let score = 0, streak = 0, n = 0;
    const round = () => { if (n === 12) { const b = best('graphs', score); return over(host, `${score} of 12`, `Best: <b>${b}</b>.`, () => { score = 0; streak = 0; n = 0; round(); }); }
      const gens = shuffle(GRAPHS.map((g, i) => i)), right = GRAPHS[gens[0]](), others = []; for (let k = 1; others.length < 3 && k < gens.length; k++) { const o = GRAPHS[gens[k]](); if (o.t !== right.t) others.push(o); }
      const sameW = others.map(o => o); const opts = shuffle([right].concat(sameW)); const w = right.w, fdom = right.f.startsWith('ln') || right.f.startsWith('sqrt') ? ` from ${right.f.startsWith('ln') ? 0.05 : 0} to ${w[1]}` : '';
      const spec = right.f.includes('/x') ? `| win ${w.join(' ')} | f ${right.f} from ${w[0]} to -0.15 c0 | f ${right.f} from 0.15 to ${w[1]} c0 | h 260` : `| win ${w.join(' ')} | f ${right.f}${fdom} c0 | h 260`;
      host.innerHTML = `<div class="arc-hud"><span>Graph ${n + 1} of 12</span><span>Score <b>${score}</b></span><span>Streak ${streak}</span></div><div class="arc-graph">${window.Plot ? Plot.svg(spec) : ''}</div><div class="opts arc-opts">${opts.map((o, i) => `<button type="button" data-i="${i}">${tex('$' + o.t + '$')}</button>`).join('')}</div><p class="arc-note" data-msg>Which equation drew this graph?</p>`;
      host.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; const ok = opts[+b.dataset.i] === right; $$('[data-i]', host).forEach((x, i) => { x.disabled = true; if (opts[i] === right) x.classList.add('is-right'); else if (x === b) x.classList.add('is-wrong'); }); n++; if (ok) { score++; streak++; } else streak = 0; tick(ok); $('[data-msg]', host).textContent = ok ? 'Right.' : 'Not that one: the green answer is right.'; setTimeout(round, ok ? 800 : 1800); }; };
    startCard(host, 'Twelve graphs. Look at the shape, the intercepts and where it crosses the axes.', round);
  }

  /* 5. Equation Ladder */
  function ladderQ(r) {
    const x = ri(-9, 9) || 4;
    if (r < 3) { const a = ri(2, 9), b = ri(-20, 20); return [`${a}x ${b < 0 ? '- ' + -b : '+ ' + b} = ${a * x + b}`, x]; }
    if (r < 6) { const a = ri(2, 6), b = ri(-5, 5), c = ri(1, 4), d = ri(-9, 9); if (a === c) return ladderQ(r); return [`${a}(x ${b < 0 ? '- ' + -b : '+ ' + b}) = ${c}x ${(a * (x + b) - c * x) < 0 ? '- ' + -(a * (x + b) - c * x) : '+ ' + (a * (x + b) - c * x)}`, x]; }
    if (r < 9) { const d = pick([2, 3, 4, 5]), b = ri(-6, 6); const top = d * ri(-6, 6); const xx = top - b; return [`\\dfrac{x ${b < 0 ? '- ' + -b : '+ ' + b}}{${d}} = ${top / d}`, xx]; }
    if (r < 12) { const p = ri(1, 9), q = ri(-9, -1); return [`x^2 ${-(p + q) < 0 ? '- ' + (p + q) : '+ ' + -(p + q)}x ${p * q < 0 ? '- ' + -(p * q) : '+ ' + p * q} = 0 \\text{ (positive root)}`, p]; }
    if (r < 15) { const b = pick([2, 3, 5]), e = ri(2, 5); return [`${b}^{x + 1} = ${b ** (e + 1)}`, e]; }
    const y = ri(-5, 5), a = ri(1, 4), b = ri(1, 4), c = ri(1, 4), d = ri(-4, -1); return [`${a}x + ${b}y = ${a * x + b * y},\\; ${c}x ${d < 0 ? '- ' + -d : '+ ' + d}y = ${c * x + d * y} \\text{ (find } x)`, x];
  }
  function ladder(host) {
    const go = () => { let rung = 0, lives = 3, cur = null; host.innerHTML = ''; host._cl = null;
      const ask = () => { if (lives <= 0) { const b = best('ladder', rung); if (rung >= 10) points(3, 'Equation Ladder', 'ladder:' + Date.now()); return over(host, `Rung ${rung}`, `Best: <b>${b}</b>. ${rung >= 15 ? 'That is A-grade algebra.' : 'Each block of three rungs is a new kind of equation.'}`, go); }
        cur = ladderQ(rung); if (!$('.arc-scene', host)) { host.innerHTML = '<canvas class="arc-scene arc-climb"></canvas><div class="arc-play"></div>'; if (FX()) { const cl = FX().Climber($('.arc-scene', host)); scenes.push(cl); host._cl = cl; } } if (host._cl) host._cl.set(rung); const play = $('.arc-play', host); play.innerHTML = `<div class="arc-hud"><span>Rung <b>${rung + 1}</b></span><span>${'❤️'.repeat(lives)}${'🤍'.repeat(3 - lives)}</span></div><div class="arc-big">${tex('$' + cur[0] + '$')}</div><div class="q-in"><span>${tex('$x =$')}</span><input type="text" autocomplete="off" aria-label="x ="><button type="button" class="btn small" data-a="ok">Check</button></div><p class="arc-note" data-msg></p>`;
        const inp = $('input', host); focus(inp); const sub = () => { const v = numIn(inp.value); if (isNaN(v)) return; const ok = Math.abs(v - cur[1]) < 1e-6; tick(ok); if (ok) { rung++; if (host._cl) host._cl.set(rung); } else { lives--; if (host._cl) host._cl.slip(); } $('[data-msg]', host).innerHTML = ok ? 'Up you go.' : `No: ${tex('$x = ' + cur[1] + '$')}`; setTimeout(ask, ok ? 500 : 1700); };
        $('[data-a="ok"]', host).onclick = sub; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } }; };
      ask(); };
    startCard(host, 'Rungs 1–3 one-step, 4–6 brackets, 7–9 fractions, 10–12 quadratics, 13–15 indices, 16+ simultaneous. Three wrong answers and you fall.', go);
  }

  /* 6. Higher or Lower */
  const PAIRS = [
    () => { const a = ri(2, 5), b = ri(5, 12), c = ri(2, 5), d = ri(5, 12); return [[`${a}^{${b}}`, a ** b], [`${c}^{${d}}`, c ** d]]; },
    () => { const a = ri(1, 9), b = ri(a + 1, 13), c = ri(1, 9), d = ri(c + 1, 13); return [[`\\tfrac{${a}}{${b}}`, a / b], [`\\tfrac{${c}}{${d}}`, c / d]]; },
    () => { const n = ri(10, 150), k = Math.sqrt(n), m = Math.round(k * 10 + pick([-2, -1, 1, 2])) / 10; return [[`\\sqrt{${n}}`, k], [`${m}`, m]]; },
    () => { const n = ri(10, 2000), b = pick([2, 3, 10]), m = Math.round(Math.log(n) / Math.log(b)); return [[`\\log_{${b}} ${n}`, Math.log(n) / Math.log(b)], [`${m}`, m]]; },
    () => { const a = ri(5, 85), b = ri(5, 85); return [[`\\sin ${a}°`, Math.sin(a * Math.PI / 180)], [`\\cos ${b}°`, Math.cos(b * Math.PI / 180)]]; },
    () => { const p = ri(5, 95), n = ri(20, 400), q = ri(5, 95), m = ri(20, 400); return [[`${p}\\% \\text{ of } ${n}`, p * n / 100], [`${q}\\% \\text{ of } ${m}`, q * m / 100]]; },
    () => { const a = ri(2, 9); return [[`${a}^{-1}`, 1 / a], [`${a}^{-2}`, 1 / a ** 2]]; },
    () => { const n = ri(3, 8); return [[`${n}!`, [1, 1, 2, 6, 24, 120, 720, 5040, 40320][n]], [`${n}^{${n - 2}}`, n ** (n - 2)]]; },
    () => [['\\pi^2', Math.PI ** 2], ['10', 10]], () => [['e^3', Math.E ** 3], ['20', 20]], () => [['2^{10}', 1024], ['10^3', 1000]], () => [['\\sqrt{2} + \\sqrt{3}', Math.SQRT2 + Math.sqrt(3)], ['\\pi', Math.PI]]
  ];
  function higher(host) {
    const go = () => { let streak = 0; const ask = () => { let p; do p = pick(PAIRS)(); while (Math.abs(p[0][1] - p[1][1]) < 1e-9);
      host.innerHTML = `<div class="arc-hud"><span>Streak <b>${streak}</b></span><span>Best ${best('higher') || 0}</span></div><p class="arc-note">Which is bigger?</p><div class="arc-vs"><button type="button" class="arc-card" data-i="0">${tex('$' + p[0][0] + '$')}</button><span>or</span><button type="button" class="arc-card" data-i="1">${tex('$' + p[1][0] + '$')}</button></div><p class="arc-note" data-msg>Use the keys ← and → if you like.</p>`;
      const choose = i => { const ok = p[i][1] > p[1 - i][1]; tick(ok); $$('[data-i]', host).forEach((b, k) => { b.disabled = true; b.innerHTML += `<small>${+p[k][1].toPrecision(5)}</small>`; b.classList.add(p[k][1] > p[1 - k][1] ? 'is-right' : 'is-wrong'); });
        if (ok) { streak++; setTimeout(ask, 900); } else { const b = best('higher', streak); setTimeout(() => over(host, `Streak of ${streak}`, `Best: <b>${b}</b>.`, go), 1500); } };
      host.onclick = e => { const b = e.target.closest('[data-i]'); if (b && !b.disabled) choose(+b.dataset.i); };
      host.onkeydown = null; document.onkeydown = e => { if (!host.isConnected) { document.onkeydown = null; return; } if (e.key === 'ArrowLeft') choose(0); if (e.key === 'ArrowRight') choose(1); }; };
      ask(); };
    startCard(host, 'Keep the streak alive. One wrong answer ends it. No calculator.', go);
  }

  /* 7. Prime Rush */
  function primes(host) {
    const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    const go = () => { let score = 0, wrong = 0, n = 0; const end = Date.now() + 45000;
      host.innerHTML = `<div class="arc-hud"><span>Score <b data-s>0</b></span><span><b data-t>45</b> s</span></div><div class="lt-bar"><i style="--v:100%"></i></div><div class="arc-big arc-huge" data-q></div><div class="arc-vs"><button type="button" class="btn" data-p="1">Prime (P)</button><button type="button" class="btn ghost" data-p="0">Not prime (N)</button></div><p class="arc-note" data-msg>Right +1, wrong −1.</p>`;
      const ask = () => { do n = ri(2, 199); while (!isP(n) && n % 2 === 0 && Math.random() < 0.6); $('[data-q]', host).textContent = n; };
      const ans = p => { const ok = isP(n) === p; score += ok ? 1 : -1; if (!ok) wrong++; $('[data-s]', host).textContent = score; tick(ok); if (!ok) { const f = [...Array(n).keys()].slice(2).find(d => n % d === 0); $('[data-msg]', host).textContent = isP(n) ? `${n} is prime.` : `${n} = ${f} × ${n / f}`; } else $('[data-msg]', host).textContent = 'Right.'; ask(); };
      host.onclick = e => { const b = e.target.closest('[data-p]'); if (b) ans(b.dataset.p === '1'); };
      document.onkeydown = e => { if (!host.isConnected) { document.onkeydown = null; return; } const k = e.key.toLowerCase(); if (k === 'p') ans(true); if (k === 'n') ans(false); };
      const t = every(() => { const left = Math.max(0, end - Date.now()); if (!host.isConnected) return clearInterval(t); $('[data-t]', host).textContent = Math.ceil(left / 1000); $('.lt-bar i', host).style.setProperty('--v', left / 450 + '%'); if (left <= 0) { clearInterval(t); document.onkeydown = null; const b = best('primes', score); over(host, `${score} points`, `${wrong} wrong. Best: <b>${b}</b>. Tip: test divisibility by 2, 3, 5, 7, 11 and 13 — that covers every number up to 200.`, go); } }, 200); ask(); };
    startCard(host, 'Numbers from 2 to 199. Prime or not?', go);
  }

  /* 8. Estimation Duel */
  function estimate(host) {
    const Q = [() => { const a = ri(21, 99), b = ri(21, 99); return [`${a} \\times ${b}`, a * b]; }, () => { const a = ri(200, 999), b = ri(11, 49); return [`${a} \\div ${b}`, a / b]; }, () => { const n = ri(20, 999); return [`\\sqrt{${n}}`, Math.sqrt(n)]; }, () => { const n = ri(5, 30); return [`${n}^3`, n ** 3]; }, () => { const p = ri(3, 97), n = ri(100, 900); return [`${p}\\% \\text{ of } ${n}`, p * n / 100]; }, () => { const a = (ri(11, 99) / 10), b = (ri(11, 99) / 10); return [`${a} \\times ${b}`, a * b]; }, () => { const n = ri(2, 9); return [`\\pi \\times ${n}^2`, Math.PI * n * n]; }, () => [`2^{${ri(11, 20)}}`, null]];
    const go = () => { let total = 0, n = 0; const ask = () => { if (n === 10) { const b = best('estimate', total); if (total >= 700) points(3, 'Estimation Duel', 'est:' + Date.now()); return over(host, `${total} points`, `Out of 1000. Best: <b>${b}</b>. Tip: round to one significant figure first, then adjust.`, go); }
      let q = pick(Q)(); if (q[1] === null) { const e = +q[0].match(/\d+(?=\})/)[0]; q = [q[0], 2 ** e]; }
      host.innerHTML = `<div class="arc-hud"><span>Question ${n + 1} of 10</span><span>Points <b>${total}</b></span></div><div class="arc-big">${tex('$' + q[0] + ' \\approx \\;?$')}</div><div class="q-in"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Your estimate"><button type="button" class="btn small" data-a="ok">Lock in</button></div><p class="arc-note" data-msg>Within 2% scores 100. Within 25% still scores something.</p>`;
      const inp = $('input', host); focus(inp); const sub = () => { const v = numIn(inp.value); if (isNaN(v)) return; const err = Math.abs(v - q[1]) / Math.abs(q[1]), pts = err <= 0.02 ? 100 : Math.max(0, Math.round(100 * (1 - (err - 0.02) / 0.23))); total += pts; n++; tick(pts >= 60); $('[data-msg]', host).innerHTML = `Exact: <b>${+q[1].toPrecision(6)}</b>. You were ${(err * 100).toFixed(1)}% off: <b>+${pts}</b>.`; inp.disabled = true; setTimeout(ask, 1900); };
      $('[data-a="ok"]', host).onclick = sub; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } }; };
      ask(); };
    startCard(host, 'Ten questions, no calculator, no time limit. Think, then estimate.', go);
  }

  /* 9. Next in Line */
  function seqQ(level) {
    const k = ri(0, Math.min(7, 2 + level));
    if (k === 0) { const a = ri(-10, 20), d = ri(-7, 9) || 3; return [Array.from({ length: 5 }, (_, i) => a + d * i), a + 5 * d, `add ${d} each time`]; }
    if (k === 1) { const a = ri(1, 5), r = pick([2, 3, -2]); return [Array.from({ length: 5 }, (_, i) => a * r ** i), a * r ** 5, `multiply by ${r} each time`]; }
    if (k === 2) { const s = ri(1, 6); return [Array.from({ length: 5 }, (_, i) => (i + s) ** 2), (5 + s) ** 2, 'square numbers']; }
    if (k === 3) { return [[1, 3, 6, 10, 15], 21, 'triangular numbers: add 2, 3, 4, 5, 6']; }
    if (k === 4) { const a = ri(1, 4), b = ri(1, 4), s = [a, b]; while (s.length < 6) s.push(s[s.length - 1] + s[s.length - 2]); return [s.slice(0, 5), s[5], 'add the two before (Fibonacci-style)']; }
    if (k === 5) { const a = ri(1, 3), b = ri(-3, 3), c = ri(-5, 5), f = n => a * n * n + b * n + c; return [[1, 2, 3, 4, 5].map(f), f(6), 'second differences are constant: a quadratic']; }
    if (k === 6) { const s = ri(1, 3); return [Array.from({ length: 5 }, (_, i) => (i + s) ** 3), (5 + s) ** 3, 'cube numbers']; }
    const a = ri(2, 9), b = ri(2, 4); return [Array.from({ length: 5 }, (_, i) => a + b ** (i + 1)), a + b ** 6, `${a} + powers of ${b}`];
  }
  function sequence(host) {
    const go = () => { let streak = 0; const ask = () => { const [s, nx, why] = seqQ(Math.floor(streak / 3));
      host.innerHTML = `<div class="arc-hud"><span>Streak <b>${streak}</b></span><span>Best ${best('sequence') || 0}</span></div><div class="arc-big">${s.join(', ')}, <b>?</b></div><div class="q-in"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Next term"><button type="button" class="btn small" data-a="ok">Check</button></div><p class="arc-note" data-msg>Harder rules appear as your streak grows.</p>`;
      const inp = $('input', host); focus(inp); const sub = () => { const v = numIn(inp.value); if (isNaN(v)) return; const ok = v === nx; tick(ok); $('[data-msg]', host).innerHTML = `${ok ? 'Yes' : 'No'}: next is <b>${nx}</b> (${esc(why)}).`; inp.disabled = true; if (ok) { streak++; setTimeout(ask, 1100); } else { const b = best('sequence', streak); setTimeout(() => over(host, `Streak of ${streak}`, `Best: <b>${b}</b>.`, go), 2200); } };
      $('[data-a="ok"]', host).onclick = sub; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } }; };
      ask(); };
    startCard(host, 'One wrong answer ends the streak.', go);
  }

  /* 10. Boss Battle: questions from the practice skills, against an animated dragon */
  function boss(host) {
    const P = window.Practice;
    const BOSSES = { igcse: ['Algebrax the Emerald Wyrm', 12, { body: ['#2f9a6c', '#0c3a2a'], wing: ['#3fb07f', '#0f4a35'], belly: '#f0d27a', eye: '#ffe14a' }], as: ['Calcularis the Storm Drake', 14, { body: ['#4f5ee0', '#151b4f'], wing: ['#6a74ff', '#1b2160'], belly: '#d9e3ff', eye: '#7af7ff' }], a2: ['Imaginus the Crimson Dragon', 16, { body: ['#c8343c', '#3e0a10'], wing: ['#e0484f', '#4a0c12'], belly: '#ffcf8a', eye: '#ffef6a' }] };
    const go = stage => {
      const [name, HP, look] = BOSSES[stage], ids = P.all().filter(k => k.stage === stage).map(k => k.id); let hp = HP, me = 3, cur = null, hits = 0, combo = 0;
      host.innerHTML = `<div class="boss-arena"><canvas class="arc-scene boss-cv"></canvas><div class="boss-top"><b>${esc(name)}</b><div class="boss-hp"><i style="--v:100%"></i><span>${HP} / ${HP}</span></div></div><div class="boss-me"><span class="boss-hearts">${'❤️'.repeat(3)}</span><span class="boss-combo"></span></div><div class="boss-hero" aria-hidden="true">🧙</div></div><div class="arc-play boss-play"></div>`;
      const dragon = FX() ? FX().Dragon($('.boss-cv', host), look) : null; if (dragon) scenes.push(dragon);
      const arena = $('.boss-arena', host), play = $('.boss-play', host), heroEl = $('.boss-hero', host);
      const hud = () => { $('.boss-hp i', host).style.setProperty('--v', hp / HP * 100 + '%'); $('.boss-hp span', host).textContent = `${hp} / ${HP}`; $('.boss-hearts', host).textContent = '❤️'.repeat(me) + '🖤'.repeat(3 - me); $('.boss-combo', host).textContent = combo > 1 ? `Combo ×${combo}` : ''; };
      const ask = () => {
        if (hp <= 0) { if (dragon) dragon.die(); if (FX()) { FX().burst(arena, { n: 140, speed: 12, size: 9 }); FX().text('VICTORY!', arena, { size: 64, color: '#ffd84a', life: 110 }); } const b = best('boss', hits); points(5, 'Boss defeated', 'boss:' + stage + ':' + Date.now()); play.innerHTML = `<div class="arc-over"><p class="kicker">Victory</p><h2>${esc(name)} is defeated! 🏆</h2><p>You lost ${3 - me} heart${3 - me === 1 ? '' : 's'}. Best hits in a battle: <b>${b}</b>.</p><div class="hm-row"><button type="button" class="btn small" data-a="again">Fight again ${ARROW()}</button><a class="chip" href="#arcade">Other games</a></div></div>`; $('[data-a="again"]', host).onclick = () => go(stage); return; }
        if (me <= 0) { if (FX()) { FX().fire(dragon ? dragon.mouth() : arena, [innerWidth / 2, innerHeight], { n: 160 }); FX().text('DEFEATED', arena, { size: 56, color: '#ff6a4a', life: 110 }); } play.innerHTML = `<div class="arc-over"><p class="kicker">Defeat</p><h2>${esc(name)} won this time</h2><p>You hit it ${hits} times out of ${HP}. Practise the skills you missed, then come back stronger.</p><div class="hm-row"><button type="button" class="btn small" data-a="again">Try again ${ARROW()}</button><a class="chip" href="#practice">Practise skills</a></div></div>`; $('[data-a="again"]', host).onclick = () => go(stage); return; }
        cur = null; for (let k = 0; k < 10 && !cur; k++) { const b = P.build(pick(ids), (Math.random() * 2147483647) | 0); if (b && !b.q.fig) cur = b; }
        const q = cur.q, a = q.a; hud();
        play.innerHTML = `<p class="kicker">${esc(cur.k.title)}</p><div class="drill-q">${tex(q.q)}</div>${a.o ? `<div class="opts">${a.o.map((o, i) => `<button type="button" data-o="${i}">${tex(o)}</button>`).join('')}</div>` : `<div class="q-in"><input type="text" autocomplete="off" aria-label="Your answer"><button type="button" class="btn small" data-a="ok">⚔️ Attack</button></div>`}<div class="arc-note" data-msg></div>`;
        const res = ok => { GC().tick(ok); const F = FX();
          if (ok) { combo++; const dmg = combo >= 3 ? 2 : 1; hp = Math.max(0, hp - dmg); hits++; if (F) { F.bolt(heroEl, dragon ? dragon.mouth() : arena, combo >= 3 ? 'rgba(255,220,90,1)' : 'rgba(140,230,255,1)'); setTimeout(() => { if (dragon) dragon.hurt(); F.burst(dragon ? dragon.mouth() : arena, { n: 40, colors: ['#fff', '#8ce6ff', '#ffd84a'] }); F.text((combo >= 3 ? 'CRIT −' : '−') + dmg, dragon ? dragon.mouth() : arena, { size: combo >= 3 ? 52 : 40 }); F.shake(arena, 6); }, 260); } }
          else { combo = 0; me--; if (dragon) dragon.roar(); if (F) { setTimeout(() => { F.fire(dragon ? dragon.mouth() : arena, heroEl, { n: 110 }); }, 250); setTimeout(() => { F.shake(arena, 14); F.flash(arena, 'rgba(255,90,20,.45)'); F.text('−1 ❤️', heroEl, { color: '#ff6a4a' }); }, 650); } }
          hud(); const shown = P.show(a); $('[data-msg]', play).innerHTML = ok ? `<b>${combo >= 3 ? 'Critical hit!' : 'Hit!'}</b>` : `<b>The dragon breathes fire.</b> Answer: ${tex(shown)}${q.s && q.s.length ? `<ol class="steps">${q.s.map(x => `<li>${tex(x)}</li>`).join('')}</ol>` : ''}`; $$('input, [data-a], [data-o]', play).forEach(x => x.disabled = true); setTimeout(ask, ok ? 1100 : 4600); };
        play.onclick = e => { const o = e.target.closest('[data-o]'); if (o && !o.disabled) return res(+o.dataset.o === a.r); const b = e.target.closest('[data-a="ok"]'); if (b && !b.disabled) { const r = P.check(a, $('input', play).value); if (r === null) return; res(r); } };
        const inp = $('input', play); if (inp) { focus(inp); inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-a="ok"]', play).click(); } }; } };
      ask(); };
    host.innerHTML = `<div class="arc-start"><p>Choose your dragon. Each right answer is a magic bolt; three right in a row is a critical hit for double damage. Each wrong answer and the dragon breathes fire — you lose a heart and see the full working.</p><div class="arc-bosses">${Object.entries(BOSSES).map(([s, [n, hp, lk]]) => `<button type="button" class="arc-card boss-pick" data-st="${s}" style="--b1:${lk.body[0]};--b2:${lk.body[1]}"><span class="boss-egg">🐉</span><b>${esc(n)}</b><small>${{ igcse: 'IGCSE', as: 'AS Level', a2: 'A Level' }[s]} · ${hp} HP</small></button>`).join('')}</div></div>`;
    host.onclick = e => { const b = e.target.closest('[data-st]'); if (b) { host.onclick = null; go(b.dataset.st); } };
  }

  const RUN = { sprint, twentyfour, target, graphs, ladder, higher, primes, estimate, sequence, boss };
  function hub(view) {
    view.innerHTML = `<div class="page">${GC().crumbs([['#maths', 'Mathematics'], ['#arcade', 'Games']])}<header class="page-head"><p class="kicker">Practice that feels like play</p><h1>Maths games</h1><p>Ten games for speed, number sense, algebra, graphs and exam skills. Best scores stay on this device.</p></header>
      <div class="arc-grid">${GAMES.map(G => `<a class="arc-tilecard panel" href="#arcade-${G.id}"><span class="arc-ico">${G.icon}</span><b>${esc(G.name)}</b><i>${esc(G.tag)}</i><span>${esc(G.blurb)}</span>${best(G.id) !== null ? `<em>Best: ${esc(best(G.id))}</em>` : ''}</a>`).join('')}</div>
      <section class="block"><h2>More ways to practise</h2><div class="toolrow"><a class="toolcard panel" href="#practice-speed"><b>Speed round</b><span>60 seconds of quick skills from the lectures.</span></a><a class="toolcard panel" href="#practice"><b>Skill practice</b><span>Every skill, with new numbers each time and full working.</span></a><a class="toolcard panel" href="#olympiad"><b>Olympiad training</b><span>Competition problems, technique by technique.</span></a><a class="toolcard panel" href="#level-test"><b>Level Test</b><span>40 questions to find where you are.</span></a></div></section></div>`;
  }
  function page(view, h) {
    const id = h.replace(/^arcade-?/, ''), G = GAMES.find(g => g.id === id);
    if (!G) return hub(view);
    document.title = G.name + ' · Fresh Mathematics';
    view.innerHTML = `<div class="page">${shell(G, '<div class="arc-host"></div>')}</div>`;
    curHost = $('.arc-host', view); RUN[G.id](curHost);
  }
  function leave() { timers.forEach(clearInterval); timers = []; document.onkeydown = null; scenes.forEach(x => x.stop()); scenes = []; curHost = null; if (FX()) FX().clear(); }
  window.Arcade = { page, leave, games: GAMES, readExpr, solve };
})();
