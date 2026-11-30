/* Fresh Mathematics: Olympiad training. Pages: #olympiad (hub), #olympiad-c-<comp>, #olympiad-u-<unit>, #olympiad-bank,
   #olympiad-drill-<id>, #olympiad-mock-<comp>. Content is in oly-data.js. Answers are checked on this device only. */
(function () {
  'use strict';
  const GC = () => window.GC, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const T = s => GC().inline(s), ARROW = () => GC().ARROW;
  const D = () => window.OLY || { COMPS: [], UNITS: [], PROBS: [] };
  const solved = () => new Set(store.get('mq.oly.solved', []));
  const LV = ['', 'Warm-up', 'Contest', 'Hard contest', 'Olympiad', 'Top olympiad'];
  let timers = [];

  /* ---------- small renderer for lesson text ---------- */
  function lesson(src) {
    const out = []; let para = [], list = [];
    const flushP = () => { if (para.length) { out.push(`<p>${T(para.join(' '))}</p>`); para = []; } }, flushL = () => { if (list.length) { out.push(`<ul>${list.map(x => `<li>${T(x)}</li>`).join('')}</ul>`); list = []; } };
    src.trim().split('\n').forEach(line => { const l = line.trim();
      if (!l) { flushP(); flushL(); return; }
      if (l.startsWith('## ')) { flushP(); flushL(); out.push(`<h3>${T(l.slice(3))}</h3>`); return; }
      if (l.startsWith('- ')) { flushP(); list.push(l.slice(2)); return; }
      if (l.startsWith('!key ')) { flushP(); flushL(); out.push(`<div class="oly-key">${T(l.slice(5))}</div>`); return; }
      flushL(); para.push(l); });
    flushP(); flushL(); return out.join('');
  }
  const md = s => T(String(s));

  /* ---------- answer checking (exact answers only) ---------- */
  function norm(s) { return String(s).toLowerCase().replace(/[−–]/g, '-').replace(/[°\s]/g, '').replace(/^\((.)\)$/, '$1'); }
  function same(given, ans) {
    const g = norm(given), a = norm(ans); if (!g) return null; if (g === a) return true;
    const num = x => { if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(x)) { const [p, q] = x.split('/'); return +p / +q; } return /^-?\d*\.?\d+$/.test(x) ? +x : NaN; };
    const u = num(g), v = num(a); if (!isNaN(u) && !isNaN(v)) return Math.abs(u - v) <= Math.max(1e-9, Math.abs(v) * 0.0015);
    return false;
  }

  /* ---------- a problem card: hint, answer box, step-by-step solution ---------- */
  function card(p, opts) {
    opts = opts || {}; const U = D().UNITS.find(u => u.id === p.u), done = solved().has(p.id);
    return `<article class="oly-prob panel${done ? ' is-solved' : ''}" data-pid="${p.id}">
      <header><span class="oly-lv lv${p.lv}">${LV[p.lv]}</span>${opts.unit !== false && U ? `<a class="oly-tag" href="#olympiad-u-${U.id}">${esc(U.title)}</a>` : ''}${done ? '<span class="oly-done">Solved ✓</span>' : ''}</header>
      <div class="oly-q">${md(p.q)}</div>
      ${p.a === null ? '<p class="oly-proofnote">Proof problem: write your proof on paper, then compare with the model proof step by step.</p>' : p.o ? `<div class="oly-opts">${p.o.map(o => `<button type="button" class="chip" data-pick="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : `<div class="q-in"><input type="text" autocomplete="off" aria-label="Your answer" placeholder="Your answer"><button type="button" class="btn small" data-o="check">Check</button></div>`}
      <div class="oly-fb" hidden></div>
      <div class="hm-row oly-tools"><button type="button" class="chip" data-o="hint">Hint</button><button type="button" class="chip" data-o="step">${p.a === null ? 'Model proof: next step' : 'Solution: next step'}</button><button type="button" class="chip" data-o="all">Show the whole solution</button></div>
      <div class="oly-hint" hidden>${md(p.hint)}</div><ol class="oly-steps"></ol>
    </article>`;
  }
  function wire(host) {
    host.addEventListener('click', e => {
      const box = e.target.closest('.oly-prob'); if (!box) return; const p = D().PROBS.find(x => x.id === box.dataset.pid); if (!p) return;
      const b = e.target.closest('[data-o],[data-pick]'); if (!b) return;
      const fb = $('.oly-fb', box), steps = $('.oly-steps', box);
      const mark = ok => { fb.hidden = false; fb.className = 'oly-fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? `<b>Correct.</b> Read the solution anyway: it may show a faster route.` : '<b>Not yet.</b> Try again, or take a hint.'; GC().tick(ok);
        if (ok) { const s = solved(); if (!s.has(p.id)) { s.add(p.id); store.set('mq.oly.solved', [...s]); if (window.FreshPoints) void window.FreshPoints.earn('Mathematics', 2 + p.lv, 'Olympiad problem solved', 'oly:' + p.id); } box.classList.add('is-solved'); } };
      if (b.dataset.pick) { $$('[data-pick]', box).forEach(x => x.classList.toggle('is-on', x === b)); mark(same(b.dataset.pick, p.a)); return; }
      const o = b.dataset.o;
      if (o === 'check') { const r = same($('input', box).value, p.a); if (r === null) return; mark(r); }
      else if (o === 'hint') { $('.oly-hint', box).hidden = false; }
      else if (o === 'step' || o === 'all') { const n = steps.children.length, upto = o === 'all' ? p.sol.length : Math.min(p.sol.length, n + 1); for (let i = n; i < upto; i++) steps.insertAdjacentHTML('beforeend', `<li>${md(p.sol[i])}</li>`); if (upto >= p.sol.length) { $$('[data-o="step"],[data-o="all"]', box).forEach(x => x.disabled = true); if (p.a !== null) steps.insertAdjacentHTML('beforeend', `<li class="oly-final"><b>Answer:</b> ${md(p.a)}</li>`); } }
    });
    host.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.oly-prob input')) { e.preventDefault(); $('[data-o="check"]', e.target.closest('.oly-prob')).click(); } });
  }
  function example(ex, i, uid) {
    return `<article class="oly-ex panel" data-u="${uid}" data-k="${i}"><p class="kicker">Worked example ${i + 1}</p><div class="oly-q">${md(ex.q)}</div><ol class="oly-steps"></ol><div class="hm-row"><button type="button" class="btn small" data-ex-step>Show step 1 ${ARROW()}</button><button type="button" class="chip" data-ex-all>Show all steps</button></div></article>`;
  }
  function wireEx(host) {
    host.addEventListener('click', e => { const b = e.target.closest('[data-ex-step],[data-ex-all]'); if (!b) return; const art = b.closest('.oly-ex'), ex = D().UNITS.find(u => u.id === art.dataset.u).ex[+art.dataset.k], ol = $('ol', art), n = ol.children.length, upto = b.hasAttribute('data-ex-all') ? ex.steps.length : n + 1;
      for (let i = n; i < Math.min(upto, ex.steps.length); i++) ol.insertAdjacentHTML('beforeend', `<li>${md(ex.steps[i])}</li>`);
      const left = ex.steps.length - ol.children.length; const sb = $('[data-ex-step]', art);
      if (left <= 0) { sb.disabled = true; sb.textContent = 'All steps shown'; $('[data-ex-all]', art).disabled = true; if (!$('.oly-final', art)) ol.insertAdjacentHTML('beforeend', `<li class="oly-final"><b>Answer:</b> ${md(ex.ans)}</li>`); }
      else sb.innerHTML = `Show step ${ol.children.length + 1} ${ARROW()}`; });
  }

  /* ---------- technique drills: endless generated questions ---------- */
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); }, C = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return Math.round(v); };
  const nd = n => { let c = 0; for (let i = 1; i * i <= n; i++) if (n % i === 0) c += i * i === n ? 1 : 2; return c; };
  const pm = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = r * b % m; b = b * b % m; e >>= 1; } return r; };
  const DRILLS = {
    'o-divisors': ['Count the divisors', () => { const n = pick([2, 3, 5]) ** ri(1, 4) * pick([3, 5, 7, 11]) ** ri(1, 3) * pick([1, 1, 13, 17]); return [`How many positive divisors does $${n}$ have?`, nd(n), `Factorise $${n}$, then multiply (power + 1) for each prime.`]; }],
    'o-zeros': ['Zeros at the end of n!', () => { const n = ri(20, 3000); let z = 0, p = 5; while (p <= n) { z += Math.floor(n / p); p *= 5; } return [`How many zeros are at the end of $${n}!$?`, z, `$\\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\lfloor n/125 \\rfloor + \\dots$`]; }],
    'o-div-rule': ['Divisibility tests', () => { const d = pick([3, 4, 8, 9, 11]), n = ri(1000, 99999), r = n % d; return [`What is the remainder when $${n}$ is divided by $${d}$?`, r, d === 9 || d === 3 ? 'Use the digit sum.' : d === 11 ? 'Alternating digit sum.' : `Look at the last ${d === 4 ? 'two' : 'three'} digits.`]; }],
    'o-lastdigit': ['Last digit of a power', () => { const b = ri(2, 99), e = ri(10, 3000); return [`What is the last digit of $${b}^{${e}}$?`, pm(b, e, 10), 'Only the last digit of the base matters; its powers cycle with period at most 4.']; }],
    'o-powmod': ['Powers mod m', () => { const m = pick([7, 11, 13, 17, 9, 100]), b = ri(2, 12), e = ri(20, 2026); return [`Find the remainder when $${b}^{${e}}$ is divided by $${m}$.`, pm(b, e, m), m === 100 ? 'Find the cycle of last two digits.' : 'Find a power of the base that is 1 mod m (Fermat helps for primes).']; }],
    'o-mod-sum': ['Remainders of sums and products', () => { const m = pick([3, 5, 7, 9, 11]), a = ri(100, 9999), b = ri(100, 9999), k = Math.random() < 0.5; return [`Find the remainder of $${a} ${k ? '\\times' : '+'} ${b}$ when divided by $${m}$.`, k ? (a % m) * (b % m) % m : (a % m + b % m) % m, 'Reduce each number first, then combine.']; }],
    'o-gcd': ['GCD by Euclid', () => { const g = ri(2, 40), a = g * ri(5, 60), b = g * ri(5, 60); return [`Find $\\gcd(${a}, ${b})$.`, gcd(a, b), 'Euclid: replace the larger by the remainder.']; }],
    'o-lcm': ['LCM', () => { const a = ri(4, 60), b = ri(4, 60); return [`Find $\\text{lcm}(${a}, ${b})$.`, a * b / gcd(a, b), '$\\text{lcm} = \\frac{ab}{\\gcd}$']; }],
    'o-mcnugget': ['Largest impossible amount', () => { let a, b; do { a = ri(3, 13); b = ri(a + 1, 20); } while (gcd(a, b) !== 1); return [`Coins of ${a} and ${b} units. What is the largest amount that cannot be made?`, a * b - a - b, '$ab - a - b$ for coprime $a, b$.']; }],
    'o-arrange': ['Arrangements with repeats', () => { const w = pick(['LEVEL', 'BANANA', 'APPLE', 'MAMMAL', 'COOKBOOK', 'SUCCESS', 'TOMATO', 'ADDED']), c = {}; [...w].forEach(x => c[x] = (c[x] || 0) + 1); let v = 1; for (let i = 2; i <= w.length; i++) v *= i; Object.values(c).forEach(k => { for (let i = 2; i <= k; i++) v /= i; }); return [`How many arrangements of the letters of ${w}?`, v, `$\\frac{${w.length}!}{\\text{repeats}!}$`]; }],
    'o-grid': ['Grid paths', () => { const a = ri(2, 8), b = ri(2, 7); return [`How many shortest grid paths from $(0, 0)$ to $(${a}, ${b})$?`, C(a + b, b), '$\\binom{a + b}{b}$']; }],
    'o-choose': ['Combinations', () => { const n = ri(5, 20), r = ri(2, Math.min(6, n - 1)); return [`Evaluate $\\binom{${n}}{${r}}$.`, C(n, r), '$\\frac{n!}{r!(n - r)!}$']; }],
    'o-stars': ['Stars and bars', () => { const n = ri(5, 20), k = ri(2, 5), pos = Math.random() < 0.5; return [`How many solutions in ${pos ? 'positive' : 'non-negative'} integers does $${Array.from({ length: k }, (_, i) => 'x_' + (i + 1)).join(' + ')} = ${n}$ have?`, pos ? C(n - 1, k - 1) : C(n + k - 1, k - 1), pos ? '$\\binom{n - 1}{k - 1}$' : '$\\binom{n + k - 1}{k - 1}$']; }],
    'o-incexc': ['Inclusion–exclusion', () => { const N = pick([100, 200, 500, 1000, 2026]), a = pick([2, 3, 4, 6]), b = pick([5, 7, 9, 10]); const l = a * b / gcd(a, b); return [`How many integers from 1 to $${N}$ are divisible by $${a}$ or $${b}$?`, Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / l), `Subtract those divisible by $\\text{lcm}(${a}, ${b}) = ${l}$.`]; }],
    'o-php': ['Pigeonhole', () => { const n = ri(3, 12), k = ri(2, 5); return [`Socks in ${n} colours. How many must you take to be sure of ${k} of the same colour?`, n * (k - 1) + 1, `Worst case: $${k - 1}$ of each colour, then one more.`]; }],
    'o-dice': ['Dice probabilities (as fractions)', () => { const s = ri(2, 12), w = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1][s], g = gcd(w, 36); return [`Two fair dice are rolled. What is the probability the total is ${s}? Give a fraction.`, `${w / g}/${36 / g}`, `Count the pairs: there are ${w} out of 36.`]; }],
    'o-xinv': ['x + 1/x tricks', () => { const t = ri(2, 7), k = Math.random() < 0.5; return [`$x + \\frac{1}{x} = ${t}$. Find $x^${k ? 2 : 3} + \\frac{1}{x^${k ? 2 : 3}}$.`, k ? t * t - 2 : t ** 3 - 3 * t, k ? 'Square: $t^2 - 2$.' : 'Cube: $t^3 - 3t$.']; }],
    'o-sumsq': ['Symmetric sums', () => { const p = ri(-9, 12), q = ri(-12, 20); return [`$a + b = ${p}$ and $ab = ${q}$. Find $a^2 + b^2$.`, p * p - 2 * q, '$(a + b)^2 - 2ab$']; }],
    'o-arith': ['Series sums', () => { const n = ri(10, 100), k = Math.random() < 0.5; return k ? [`Find $1 + 2 + \\dots + ${n}$.`, n * (n + 1) / 2, '$\\frac{n(n + 1)}{2}$'] : [`Find $1^2 + 2^2 + \\dots + ${n % 40 + 5}^2$.`, (n % 40 + 5) * (n % 40 + 6) * (2 * (n % 40 + 5) + 1) / 6, '$\\frac{n(n + 1)(2n + 1)}{6}$']; }],
    'o-telesc': ['Telescoping', () => { const n = ri(5, 199), g = gcd(n, n + 1); return [`Find $\\sum_{k=1}^{${n}} \\frac{1}{k(k + 1)}$. Give a fraction.`, `${n}/${n + 1}`, '$\\frac{1}{k} - \\frac{1}{k + 1}$, so $1 - \\frac{1}{n + 1}$.']; }],
    'o-vieta': ['Vieta', () => { const b = ri(-9, 9), c = ri(-12, 12), k = Math.random() < 0.5; return [`$\\alpha, \\beta$ are the roots of $x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 0$. Find $${k ? '\\alpha^2 + \\beta^2' : '(\\alpha - \\beta)^2'}$.`, k ? b * b - 2 * c : b * b - 4 * c, k ? '$(\\alpha + \\beta)^2 - 2\\alpha\\beta$' : '$(\\alpha + \\beta)^2 - 4\\alpha\\beta$']; }],
    'o-amgm': ['AM–GM minimum', () => { const a = ri(1, 6), b = pick([1, 4, 9, 16, 25, 36]) * a; const m = 2 * Math.sqrt(a * b); return [`Find the minimum of $${a === 1 ? '' : a}x + \\frac{${b}}{x}$ for $x > 0$.`, m, `$2\\sqrt{${a} \\times ${b}}$`]; }],
    'o-polygon': ['Polygon angles', () => { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), k = Math.random() < 0.5; return k ? [`Find the interior angle of a regular ${n}-gon (degrees).`, 180 - 360 / n, '$180 - \\frac{360}{n}$'] : [`Each exterior angle of a regular polygon is $${360 / n}°$. How many sides?`, n, '$\\frac{360}{\\text{exterior}}$']; }],
    'o-heron': ['Heron and integer triangles', () => { const t = pick([[13, 14, 15, 84], [5, 5, 6, 12], [5, 5, 8, 12], [10, 13, 13, 60], [9, 10, 17, 36], [13, 13, 24, 60], [7, 15, 20, 42], [17, 25, 26, 204]]); return [`Find the area of a triangle with sides ${t[0]}, ${t[1]}, ${t[2]}.`, t[3], 'Heron: $s = \\frac{a + b + c}{2}$, area $= \\sqrt{s(s-a)(s-b)(s-c)}$.']; }],
    'o-triples': ['Pythagorean triples', () => { const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), k = ri(1, 6); return [`A right triangle has legs ${t[0] * k} and ${t[1] * k}. Find the hypotenuse.`, t[2] * k, `Spot the triple ${t.join('–')} scaled by ${k}.`]; }],
    'o-power': ['Power of a point', () => { const a = ri(2, 9), b = ri(2, 12), c = pick([1, 2, 3, 4, 6].filter(x => (a * b) % x === 0)); return [`Chords meet at $P$: $AP = ${a}$, $PB = ${b}$, $CP = ${c}$. Find $PD$.`, a * b / c, '$AP \\cdot PB = CP \\cdot PD$']; }]
  };
  function drill(view, id) {
    const d = DRILLS[id]; if (!d) return hub(view);
    let n = 0, right = 0, cur = null;
    view.innerHTML = `<div class="page oly-root">${GC().crumbs([['#maths', 'Mathematics'], ['#olympiad', 'Olympiad']])}<header class="page-head"><p class="kicker">Technique drill · endless</p><h1>${esc(d[0])}</h1><p>New numbers every time. Use these to make a technique automatic.</p></header><div class="arc-stage panel"><div class="arc-hud"><span>Right <b data-r>0</b> of <b data-n>0</b></span></div><div class="drill-q oly-q" data-q></div><div class="q-in"><input type="text" autocomplete="off" aria-label="Your answer"><button type="button" class="btn small" data-a="ok">Check</button><button type="button" class="chip" data-a="skip">Show answer</button></div><div class="arc-note" data-msg></div></div><p class="arc-back"><a class="chip" href="#olympiad">Olympiad home</a></p></div>`;
    const inp = $('input', view), ask = () => { cur = d[1](); $('[data-q]', view).innerHTML = T(cur[0]); inp.value = ''; inp.disabled = false; if (matchMedia('(pointer: fine)').matches) inp.focus(); };
    const done = ok => { n++; if (ok) right++; $('[data-r]', view).textContent = right; $('[data-n]', view).textContent = n; GC().tick(ok); $('[data-msg]', view).innerHTML = `${ok ? '<b>Correct.</b>' : `<b>Answer: ${esc(cur[1])}.</b>`} ${T(cur[2])}`; inp.disabled = true; setTimeout(ask, ok ? 900 : 2600); };
    $('[data-a="ok"]', view).onclick = () => { const r = same(inp.value, cur[1]); if (r === null) return; done(r); };
    $('[data-a="skip"]', view).onclick = () => done(false);
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-a="ok"]', view).click(); } };
    ask();
  }

  /* ---------- pages ---------- */
  const crumbs = extra => GC().crumbs([['#maths', 'Mathematics'], ['#olympiad', 'Olympiad']].concat(extra || []));
  const inBand = (p, C) => p.lv >= C.lv[0] && p.lv <= C.lv[1] && C.units.includes(p.u);
  function hub(view) {
    const { COMPS, UNITS, PROBS } = D(), s = solved(), groups = [...new Set(COMPS.map(c => c.group))], areas = [...new Set(UNITS.map(u => u.area))];
    view.innerHTML = `<div class="page oly-root">${crumbs()}<header class="page-head"><p class="kicker">Competition maths</p><h1>Olympiad training</h1><p>Pick your competition, then train unit by unit: a lesson, worked examples revealed one step at a time, contest problems with hints and full solutions, and endless technique drills. ${PROBS.length} original problems · ${s.size} solved on this device.</p></header>
      ${groups.map(g => `<section class="block"><h2>${esc(g)}</h2><div class="oly-comps">${COMPS.filter(c => c.group === g).map(c => `<a class="oly-comp panel" href="#olympiad-c-${c.id}"><b>${esc(c.short)}</b><span>${esc(c.name)}</span><i>${esc(c.who)}</i><em>${PROBS.filter(p => inBand(p, c)).length} matching problems</em></a>`).join('')}</div></section>`).join('')}
      <section class="block"><h2>Training units</h2>${areas.map(a => `<h3 class="oly-area">${esc(a)}</h3><div class="oly-units">${UNITS.filter(u => u.area === a).map(u => { const ps = PROBS.filter(p => p.u === u.id), k = ps.filter(p => s.has(p.id)).length; return `<a class="oly-unit panel" href="#olympiad-u-${u.id}"><b>${esc(u.title)}</b><span>${ps.length} problems · ${k} solved</span><i class="lt-bar"><i style="--v:${ps.length ? k / ps.length * 100 : 0}%"></i></i></a>`; }).join('')}</div>`).join('')}</section>
      <section class="block"><h2>More ways to train</h2><div class="toolrow"><a class="toolcard panel" href="#olympiad-bank"><b>Problem bank</b><span>Every problem, filtered by unit and level.</span></a><a class="toolcard panel" href="#olympiad-drills"><b>Technique drills</b><span>${Object.keys(DRILLS).length} endless drills: divisors, mod, stars and bars, Vieta, AM–GM…</span></a><a class="toolcard panel" href="#arcade"><b>Maths games</b><span>Make 24 and Target Number are pure olympiad number sense.</span></a></div></section>
      <p class="oly-note">All problems are written for Fresh in the style of each competition; they are not past-paper questions. For official past papers and rules, use the links on each competition page.</p></div>`;
  }
  function comp(view, id) {
    const { COMPS, UNITS, PROBS } = D(), c = COMPS.find(x => x.id === id); if (!c) return hub(view);
    const ps = PROBS.filter(p => inBand(p, c)).sort((a, b) => a.lv - b.lv);
    document.title = c.short + ' training · Fresh Mathematics';
    view.innerHTML = `<div class="page oly-root">${crumbs([['#olympiad-c-' + c.id, c.short]])}<header class="page-head"><p class="kicker">${esc(c.group)}</p><h1>${esc(c.name)}</h1><p>${esc(c.who)}</p></header>
      <div class="oly-two"><section class="panel oly-box"><h2>The format</h2><ul>${c.format.map(f => `<li>${esc(f)}</li>`).join('')}</ul><p><a href="${c.link}" target="_blank" rel="noopener">Official site and past papers ↗</a> — check there for this year's dates and rules.</p></section>
      <section class="panel oly-box"><h2>How to do well</h2><ul>${c.tips.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section></div>
      <section class="block"><h2>Training plan</h2><p>Work through these units in order. Each has a lesson, worked examples and problems.</p><ol class="oly-plan">${c.units.map(u => UNITS.find(x => x.id === u)).filter(Boolean).map(u => `<li><a href="#olympiad-u-${u.id}">${esc(u.title)}</a> <span>${esc(u.area)}</span></li>`).join('')}</ol></section>
      <section class="block"><h2>Mock contest</h2><p>${Math.min(10, ps.length)} problems at ${c.short} level, against the clock. Your answers are kept until you finish, then marked together.</p><a class="btn small" href="#olympiad-mock-${c.id}">Start a mock ${ARROW()}</a></section>
      <section class="block"><h2>${c.short}-style problems (${ps.length})</h2><div class="oly-list">${ps.map(p => card(p)).join('')}</div></section></div>`;
    wire($('.oly-root', view));
  }
  function unit(view, id) {
    const { UNITS, PROBS, COMPS } = D(), u = UNITS.find(x => x.id === id); if (!u) return hub(view);
    const ps = PROBS.filter(p => p.u === u.id).sort((a, b) => a.lv - b.lv), cs = COMPS.filter(c => c.units.includes(u.id));
    document.title = u.title + ' · Olympiad · Fresh Mathematics';
    view.innerHTML = `<div class="page oly-root">${crumbs([['#olympiad-u-' + u.id, u.title]])}<header class="page-head"><p class="kicker">${esc(u.area)} · Olympiad unit</p><h1>${esc(u.title)}</h1><p>Used in: ${cs.map(c => `<a href="#olympiad-c-${c.id}">${esc(c.short)}</a>`).join(', ')}.</p></header>
      <section class="panel oly-lesson">${lesson(u.lesson)}</section>
      <section class="block"><h2>Worked examples</h2><p>Try each one first. Then reveal the solution one step at a time, and stop as soon as you can finish it yourself.</p><div class="oly-list">${u.ex.map((x, i) => example(x, i, u.id)).join('')}</div></section>
      ${u.drills.length ? `<section class="block"><h2>Technique drills</h2><div class="hm-row">${u.drills.map(d => `<a class="chip" href="#olympiad-drill-${d}">${esc(DRILLS[d][0])}</a>`).join('')}</div></section>` : ''}
      <section class="block"><h2>Problems (${ps.length})</h2><div class="oly-list">${ps.map(p => card(p, { unit: false })).join('')}</div></section></div>`;
    wire($('.oly-root', view)); wireEx($('.oly-root', view));
  }
  function bank(view) {
    const { UNITS, PROBS } = D(); let fu = store.get('mq.oly.fu', 'all'), fl = store.get('mq.oly.fl', 0);
    const draw = () => { const ps = PROBS.filter(p => (fu === 'all' || p.u === fu) && (!fl || p.lv === fl)); $('.oly-list', view).innerHTML = ps.map(p => card(p)).join('') || '<p class="def-wait">No problems match.</p>'; $('[data-count]', view).textContent = ps.length; };
    view.innerHTML = `<div class="page oly-root">${crumbs([['#olympiad-bank', 'Problem bank']])}<header class="page-head"><p class="kicker">Olympiad</p><h1>Problem bank</h1><p><b data-count>0</b> problems shown.</p></header>
      <div class="filterbar"><select aria-label="Unit" data-fu><option value="all">All units</option>${UNITS.map(u => `<option value="${u.id}"${fu === u.id ? ' selected' : ''}>${esc(u.title)}</option>`).join('')}</select><div class="seg" role="group" aria-label="Level">${[0, 1, 2, 3, 4, 5].map(l => `<button type="button" data-fl="${l}" class="${fl === l ? 'is-on' : ''}">${l ? LV[l] : 'All levels'}</button>`).join('')}</div></div><div class="oly-list"></div></div>`;
    $('[data-fu]', view).onchange = e => { fu = e.target.value; store.set('mq.oly.fu', fu); draw(); };
    $('.oly-root', view).addEventListener('click', e => { const b = e.target.closest('[data-fl]'); if (!b) return; fl = +b.dataset.fl; store.set('mq.oly.fl', fl); $$('[data-fl]', view).forEach(x => x.classList.toggle('is-on', x === b)); draw(); });
    wire($('.oly-root', view)); draw();
  }
  function drills(view) {
    view.innerHTML = `<div class="page oly-root">${crumbs([['#olympiad-drills', 'Technique drills']])}<header class="page-head"><p class="kicker">Olympiad</p><h1>Technique drills</h1><p>Each drill makes new questions forever. Ten in a row without a mistake means the technique is yours.</p></header><div class="oly-units">${Object.entries(DRILLS).map(([id, d]) => `<a class="oly-unit panel" href="#olympiad-drill-${id}"><b>${esc(d[0])}</b><span>Endless</span></a>`).join('')}</div></div>`;
  }
  function mock(view, id) {
    const { COMPS, PROBS } = D(), c = COMPS.find(x => x.id === id); if (!c) return hub(view);
    const pool = PROBS.filter(p => inBand(p, c) && p.a !== null), set = pool.sort(() => Math.random() - 0.5).slice(0, 10).sort((a, b) => a.lv - b.lv), mins = Math.max(10, set.length * 4);
    const end = Date.now() + mins * 60000;
    view.innerHTML = `<div class="page oly-root">${crumbs([['#olympiad-c-' + c.id, c.short], ['#olympiad-mock-' + c.id, 'Mock']])}<header class="page-head"><p class="kicker">${esc(c.short)} mock</p><h1>${set.length} problems · ${mins} minutes</h1><p>Answer what you can. Press Finish to see your score and every solution.</p></header>
      <div class="arc-hud panel oly-timer"><span>Time left <b data-t>${mins}:00</b></span><button type="button" class="btn small" data-fin>Finish and mark</button></div>
      <ol class="oly-mock">${set.map((p, i) => `<li class="panel" data-i="${i}"><div class="oly-q">${md(p.q)}</div>${p.o ? `<div class="oly-opts">${p.o.map(o => `<button type="button" class="chip" data-mp="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : '<div class="q-in"><input type="text" autocomplete="off" aria-label="Your answer"></div>'}<div class="oly-res"></div></li>`).join('')}</ol></div>`;
    const ans = {}; $('.oly-root', view).addEventListener('click', e => { const b = e.target.closest('[data-mp]'); if (b) { const li = b.closest('li'); ans[li.dataset.i] = b.dataset.mp; $$('[data-mp]', li).forEach(x => x.classList.toggle('is-on', x === b)); } });
    let fin = false; const finish = () => { if (fin) return; fin = true; timers.forEach(clearInterval); let sc = 0;
      set.forEach((p, i) => { const li = $(`li[data-i="${i}"]`, view), inp = $('input', li), g = inp ? inp.value : ans[i] || '', ok = same(g, p.a) === true; if (ok) sc++; if (inp) inp.disabled = true; $$('[data-mp]', li).forEach(x => x.disabled = true);
        $('.oly-res', li).innerHTML = `<p class="${ok ? 'oly-ok' : 'oly-no'}"><b>${ok ? 'Correct' : g ? 'Not right' : 'Not answered'}.</b> Answer: ${md(p.a)}</p><ol class="oly-steps">${p.sol.map(s => `<li>${md(s)}</li>`).join('')}</ol>`; });
      const bst = store.get('mq.oly.mock.' + c.id, 0); if (sc > bst) store.set('mq.oly.mock.' + c.id, sc);
      $('.oly-timer', view).innerHTML = `<span>Score <b>${sc} / ${set.length}</b> · best ${Math.max(sc, bst)}</span><a class="btn small" href="#olympiad-c-${c.id}">Back to ${esc(c.short)}</a>`; window.scrollTo(0, 0); };
    $('[data-fin]', view).onclick = finish;
    const t = setInterval(() => { if (!view.isConnected) return clearInterval(t); const left = Math.max(0, end - Date.now()), el = $('[data-t]', view); if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`; if (left <= 0) finish(); }, 1000); timers.push(t);
  }
  function page(view, h) {
    const rest = h.replace(/^olympiad-?/, '');
    if (rest.startsWith('c-')) return comp(view, rest.slice(2));
    if (rest.startsWith('u-')) return unit(view, rest.slice(2));
    if (rest.startsWith('drill-')) return drill(view, rest.slice(6));
    if (rest.startsWith('mock-')) return mock(view, rest.slice(5));
    if (rest === 'bank') return bank(view);
    if (rest === 'drills') return drills(view);
    document.title = 'Olympiad training · Fresh Mathematics'; hub(view);
  }
  function leave() { timers.forEach(clearInterval); timers = []; }
  window.Olympiad = { page, leave, same, DRILLS };
})();
