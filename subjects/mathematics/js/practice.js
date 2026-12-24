/* Fresh Mathematics: Practice. A "skill" is a small program that writes a question with new numbers every time, knows the
   answer and can show the working. So the practice never runs out.
     Practice.add(id, title, { lec: 'mi-1-4', t: 'c' | 'e', lv: 1 | 2 | 3 }, R => ({ q, a, s: [steps], unit, fig }))
   The answer a is one of:  12 (an exact number) · { n: 3.46, dp: 2 } (a rounded number) · { f: [3, 4] } (a fraction, simp: true to
   insist on lowest terms) · { x: '2x^2-3x' } (algebra) · { o: [options], r: index of the right one } · { p: [x, y] } (a pair) ·
   { set: [2, -3] } (several values, any order) · { t: ['prime'] } (a word).
   Routes: #practice, #practice-<skill>, #practice-mix-<stage>, #practice-topic-<topic>, #practice-daily, #practice-speed, #practice-mistakes. */
(function () {
  'use strict';
  const GC = () => window.GC, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const SK = {}, ORDER = [], STAGE_OF = { mi: 'igcse', ms: 'as', ma: 'a2' };

  /* ---------- random numbers that can be replayed from a seed ---------- */
  function rng(seed) {
    let a = seed >>> 0; const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const R = { f, int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)), pick: arr => arr[Math.floor(f() * arr.length)], bool: () => f() < 0.5,
      nz: (lo, hi) => { let v = 0; while (v === 0) v = lo + Math.floor(f() * (hi - lo + 1)); return v; },
      shuffle: arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
      dec: (lo, hi, dp) => { const k = Math.pow(10, dp); return Math.round((lo + f() * (hi - lo)) * k) / k; } };
    return R;
  }

  /* ---------- helpers for writing skills ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }, lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const round = (x, dp) => { const k = Math.pow(10, dp); return Math.round((x + Number.EPSILON * Math.sign(x)) * k) / k; };
  const sf = (x, n) => { if (x === 0) return 0; const p = Math.pow(10, n - 1 - Math.floor(Math.log10(Math.abs(x)))); return Math.round(x * p) / p; };
  const nf = x => { const s = String(Math.round(x * 1e9) / 1e9); return s; };                       // a number as plain text
  const tn = x => nf(x).replace('-', '-');                                                           // a number inside $…$
  const tfrac = (n, d) => { const [a, b] = fr(n, d); return b === 1 ? String(a) : (a < 0 ? '-' : '') + `\\frac{${Math.abs(a)}}{${b}}`; };
  const plus = x => (x < 0 ? '- ' + tn(-x) : '+ ' + tn(x));                                          // "+ 3" or "- 3"
  const term = (c, v, first) => { if (c === 0) return ''; const a = Math.abs(c), body = (a === 1 && v ? '' : tn(a)) + (v || ''); return first ? (c < 0 ? '-' : '') + body : (c < 0 ? ' - ' : ' + ') + body; };
  // poly([1,-3,2]) -> "x^2 - 3x + 2"; highest power first
  const poly = (cs, v) => { v = v || 'x'; let out = ''; const n = cs.length - 1; cs.forEach((c, i) => { const p = n - i, vv = p === 0 ? '' : p === 1 ? v : `${v}^${p > 9 ? '{' + p + '}' : p}`; const t = term(c, vv, out === ''); out += t; }); return out || '0'; };
  const lin = (a, b, v) => poly([a, b], v);
  const money = x => x.toFixed(2);
  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd', 'th', 'th', 'th', 'th', 'th', 'th'][n % 10]);
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const factors = n => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
  const pf = n => { const o = []; let d = 2; while (n > 1) { while (n % d === 0) { o.push(d); n /= d; } d++; } return o; };
  const pfTex = n => { const c = {}; pf(n).forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => c[p] > 1 ? `${p}^${c[p]}` : p).join(' \\times '); };
  const sci = (m, e) => `${tn(m)} \\times 10^{${e}}`;
  const H = { gcd, lcm, fr, round, sf, nf, tn, tfrac, plus, term, poly, lin, money, ord, isPrime, factors, pf, pfTex, sci, PI: Math.PI, deg: x => x * 180 / Math.PI, rad: x => x * Math.PI / 180 };

  function add(id, title, meta, make) {
    const lec = [].concat(meta.lec || []), st = STAGE_OF[(lec[0] || 'mi').slice(0, 2)] || 'igcse';
    SK[id] = { id, title, lec, t: meta.t || (st === 'igcse' ? 'c' : ''), lv: meta.lv || 1, stage: st, topic: (lec[0] || '').split('-')[1] || '', make, quick: !!meta.quick, few: !!meta.few };
    ORDER.push(id);
  }

  /* ---------- answers ---------- */
  const numbers = s => String(s).replace(/[()\[\]{}]/g, ' ').split(/[,;]|\band\b|\bor\b/i).map(x => x.trim()).filter(Boolean).map(x => MX.num(x));
  function show(a) {
    if (typeof a === 'number') return '$' + tn(a) + '$';
    if (a.show) return a.show;
    if (a.n !== undefined) return '$' + tn(a.n) + '$';
    if (a.f) return '$' + tfrac(a.f[0], a.f[1]) + '$';
    if (a.x) return '$' + (a.tex || a.x) + '$';
    if (a.o) return a.o[a.r];
    if (a.p) return `$(${tn(a.p[0])},\\ ${tn(a.p[1])})$`;
    if (a.set) return a.set.map(v => '$' + tn(v) + '$').join(' and ');
    if (a.t) return a.t[0];
    return '';
  }
  // true, false, or null when nothing readable was typed
  function check(a, input) {
    const s = String(input == null ? '' : input).trim(); if (!s) return null;
    if (typeof a === 'number') { const u = MX.num(s); return isNaN(u) ? null : Math.abs(u - a) <= 1e-9 * Math.max(1, Math.abs(a)); }
    if (a.n !== undefined) { const u = MX.num(s); if (isNaN(u)) return null; const tol = a.tol !== undefined ? a.tol : a.dp !== undefined ? 0.51 * Math.pow(10, -a.dp) : a.sf ? Math.abs(a.n) * 0.6 * Math.pow(10, 1 - a.sf) : 1e-9 * Math.max(1, Math.abs(a.n)); return Math.abs(u - a.n) <= tol + 1e-12 || (a.alt || []).some(v => Math.abs(u - v) <= 1e-9); }
    if (a.f) { const u = MX.num(s); if (isNaN(u)) return null; const v = a.f[0] / a.f[1]; if (Math.abs(u - v) > 1e-9) return false; if (!a.simp) return true; const m = /^\s*(-?\d+)\s*\/\s*(\d+)\s*$/.exec(MX.clean(s)); return !m || gcd(+m[1], +m[2]) === 1; }
    if (a.x) { const t = s.replace(/^\s*(y|f\(x\)|dy\/dx|[a-zA-Z])\s*=\s*/, ''); if (!MX.compile(t)) return null; if (![a.x].concat(a.alt || []).some(e => MX.same(t, e))) return false; if (a.re && !new RegExp(a.re).test(MX.clean(t).replace(/[\s*]/g, ''))) return false; if (!a.form) return true; const br = /\(/.test(MX.clean(t)); return a.form === 'fact' ? br : !br; }
    if (a.p) { const v = numbers(s.replace(/[a-zA-Z]\s*=/g, '')); if (v.length < 2 || v.some(isNaN)) return null; return Math.abs(v[0] - a.p[0]) < 1e-6 && Math.abs(v[1] - a.p[1]) < 1e-6; }
    if (a.set) { const v = numbers(s.replace(/[a-zA-Z]\s*=/g, '')); if (!v.length || v.some(isNaN)) return null; const tol = a.dp !== undefined ? 0.51 * Math.pow(10, -a.dp) : 1e-6; if (v.length !== a.set.length) return false; const left = a.set.slice(); return v.every(u => { const i = left.findIndex(w => Math.abs(w - u) <= tol); if (i < 0) return false; left.splice(i, 1); return true; }); }
    if (a.t) { const n = x => String(x).toLowerCase().replace(/[^a-z0-9<>=≤≥.\-+/]+/g, ' ').trim(); return a.t.some(x => n(x) === n(s)); }
    return null;
  }
  const hintFor = a => typeof a === 'number' || a.n !== undefined ? (a.dp !== undefined ? `to ${a.dp} decimal place${a.dp === 1 ? '' : 's'}` : a.sf ? `to ${a.sf} significant figures` : 'a number') : a.f ? 'a fraction, such as 3/4' : a.x ? 'algebra, such as 2x^2 - 3x' : a.p ? 'two numbers, such as (2, -1)' : a.set ? 'the values, with commas between' : 'your answer';

  /* ---------- records ---------- */
  let PRD = store.get('mq.pr', {}), MISS = store.get('mq.miss', []);
  const stat = id => PRD[id] || [0, 0, 0, 0];                                     // right, tried, streak now, best streak
  function mark(id, seed, ok) {
    const s = stat(id).slice(); s[1]++; if (ok) { s[0]++; s[2]++; s[3] = Math.max(s[3], s[2]); } else s[2] = 0; PRD[id] = s; store.set('mq.pr', PRD);
    const i = MISS.findIndex(m => m[0] === id && m[1] === seed);
    if (ok) { if (i >= 0) MISS.splice(i, 1); } else if (i < 0) { MISS.unshift([id, seed]); if (MISS.length > 80) MISS.length = 80; }
    store.set('mq.miss', MISS);
    const day = new Date().toISOString().slice(0, 10), D = store.get('mq.days', {}); D[day] = D[day] || [0, 0]; D[day][1]++; if (ok) D[day][0]++; const keys = Object.keys(D).sort(); while (keys.length > 60) delete D[keys.shift()]; store.set('mq.days', D);
  }
  const mastery = id => Math.min(5, stat(id)[3]) / 5;

  /* ---------- which skills ---------- */
  const tierOk = k => !(GC() && GC().tierPref() === 'c' && k.stage === 'igcse' && k.t === 'e');
  const all = () => ORDER.map(id => SK[id]);
  const forLecture = lid => all().filter(k => k.lec.includes(lid));
  const forTopic = T => all().filter(k => k.lec.some(l => { const L = GC().BY[l]; return L && L.topic === T; }));
  function pool(mix) {
    if (mix === 'igcse-c') return all().filter(k => k.stage === 'igcse' && k.t === 'c');
    if (mix === 'igcse') return all().filter(k => k.stage === 'igcse');
    return all().filter(k => k.stage === mix);
  }
  function build(id, seed) {
    const k = SK[id]; if (!k) return null;
    for (let n = 0; n < 6; n++) { try { const R = rng(seed + n * 7919), q = k.make(R, H); if (q && q.q && q.a !== undefined) { if (q.a.o) { const right = q.a.o[q.a.r], o = rng(seed ^ 0x5bd1e995).shuffle(q.a.o); q.a = Object.assign({}, q.a, { o, r: o.indexOf(right) }); } return { k, seed, q }; } } catch (e) { if (window.console) console.warn('skill ' + id, e); } }
    return null;
  }
  const newSeed = () => (Math.random() * 2147483647) | 0;

  /* ---------- one drill: a question, a box, the marking, the working ---------- */
  let timers = [];
  function drill(host, opts) {
    opts = opts || {}; let ids = opts.ids || (opts.mix ? pool(opts.mix).map(k => k.id) : []); if (opts.mix) ids = ids.filter(id => tierOk(SK[id]) || opts.mix === 'igcse');
    let cur = null, state = 'ask', triedWrong = false, nDone = 0, nRight = 0, queue = opts.queue ? opts.queue.slice() : null, lastId = '';
    const total = opts.count || (queue ? queue.length : 0);
    if (!ids.length && !queue) { host.innerHTML = '<p class="def-wait">Practice for this part is being written.</p>'; return; }
    function next() {
      if (total && nDone >= total) return summary();
      let item = null;
      if (queue) { const m = queue.shift(); if (!m) return summary(); item = build(m[0], m[1]); if (!item) return next(); }
      else { for (let k = 0; k < 8 && !item; k++) { let id = ids[Math.floor(Math.random() * ids.length)]; if (ids.length > 1 && id === lastId) id = ids[(ids.indexOf(id) + 1) % ids.length]; item = build(id, newSeed()); } if (!item) { host.innerHTML = '<p class="def-wait">This skill could not make a question. Try another one.</p>'; return; } }
      cur = item; lastId = item.k.id; state = 'ask'; triedWrong = false; render();
    }
    function render() {
      const { k, q } = cur, a = q.a, s = stat(k.id), L = GC().BY[k.lec[0]];
      host.innerHTML = `<div class="drill${opts.mini ? ' drill-mini' : ''}" data-skill="${k.id}">
        <div class="drill-top"><span class="drill-skill">${L ? `<a href="#${L.id}" title="Open the lecture">${esc(L.stage.label)} ${esc(L.code)}</a> · ` : ''}${esc(k.title)}</span><span class="drill-score">${total ? `Question ${nDone + 1} of ${total}` : s[2] > 1 ? `${s[2]} in a row` : s[1] ? `${s[0]} of ${s[1]} right` : 'New skill'}</span></div>
        <div class="drill-q">${GC().inline(q.q)}</div>${q.fig && window.Plot ? Plot.svg(q.fig) : ''}
        ${a.o ? `<div class="opts">${a.o.map((o, i) => `<button type="button" data-do="${i}">${GC().inline(o)}</button>`).join('')}</div>` : `<div class="q-in"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="${esc(q.ph || hintFor(a))}">${q.unit ? `<span class="drill-unit">${GC().inline(q.unit)}</span>` : ''}<button type="button" class="btn small" data-d="check">Check</button><button type="button" class="chip" data-d="show">Show working</button></div>`}
        <div class="fb" hidden></div>
        <div class="drill-nav" hidden><button type="button" class="btn small" data-d="next">${total && nDone + 1 >= total ? 'See your score' : 'Next question'} ${GC().ARROW}</button>${opts.mini ? '<a class="chip" href="#practice">More practice</a>' : ''}</div></div>`;
      const inp = $('input', host); if (inp && !opts.mini && !opts.nofocus && matchMedia('(pointer: fine)').matches) try { inp.focus({ preventScroll: true }); } catch (e) { }
    }
    const working = () => { const q = cur.q; return (q.s && q.s.length ? `<ol class="steps">${q.s.map(x => `<li>${GC().inline(x)}</li>`).join('')}</ol>` : '') + `<p class="drill-ans"><b>Answer:</b> ${GC().inline(show(q.a))}${q.unit ? ' ' + GC().inline(q.unit) : ''}</p>`; };
    function finish(ok, revealed) {
      if (state === 'done') return; state = 'done'; const first = !triedWrong && !revealed; nDone++; if (ok && first) nRight++;
      mark(cur.k.id, cur.seed, ok && first);
      if (ok && first && window.FreshPoints) void window.FreshPoints.earn('Mathematics', 2, 'Practice question solved', 'drill:' + cur.k.id + ':' + cur.seed);
      const fb = $('.fb', host); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : revealed ? '' : 'no'); fb.innerHTML = `<b>${ok ? (first ? 'Correct.' : 'Correct this time.') : revealed ? 'Working' : 'Not quite.'}</b>${working()}`;
      $$('.q-in input, .q-in button, .opts button', host).forEach(b => b.disabled = true); $('.drill-nav', host).hidden = false; GC().tick(ok);
      const nb = $('[data-d="next"]', host); if (nb && !opts.mini) try { nb.focus({ preventScroll: true }); } catch (e) { }
      if (opts.onMark) opts.onMark(cur.k.id);
    }
    function summary() {
      host.innerHTML = `<div class="drill drill-sum"><p class="kicker">Finished</p><h3>${nRight} of ${nDone} right first time</h3><p>${nRight === nDone ? 'Every one. Move on to something harder.' : nRight >= nDone * 0.7 ? 'Good. The ones you missed are saved under Redo mistakes.' : 'This needs more work. Read the lecture again, then redo the ones you missed.'}</p><div class="hm-row"><button type="button" class="btn small" data-d="again">Another set ${GC().ARROW}</button><a class="chip" href="#practice-mistakes">Redo mistakes</a><a class="chip" href="#practice">All practice</a></div></div>`;
      if (opts.onEnd) opts.onEnd(nRight, nDone);
    }
    host.onclick = e => {
      const o = e.target.closest('[data-do]'); if (o && state === 'ask') { const pick = +o.dataset.do, a = cur.q.a, ok = pick === a.r; $$('.opts button', host).forEach((b, i) => { if (i === a.r) b.classList.add('is-right'); else if (i === pick) b.classList.add('is-wrong'); }); if (!ok) triedWrong = true; finish(ok, false); return; }
      const b = e.target.closest('[data-d]'); if (!b) return; const act = b.dataset.d;
      if (act === 'next') next();
      else if (act === 'again') { nDone = 0; nRight = 0; if (opts.queueMake) queue = opts.queueMake(); next(); }
      else if (act === 'show' && state === 'ask') { triedWrong = true; finish(false, true); }
      else if (act === 'check' && state === 'ask') {
        const r = check(cur.q.a, $('input', host).value), fb = $('.fb', host);
        if (r === null) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `Type ${hintFor(cur.q.a)} first.`; return; }
        if (r) return finish(true, false);
        if (!triedWrong) { triedWrong = true; fb.hidden = false; fb.className = 'fb no'; fb.innerHTML = '<b>Not yet.</b> Check your working and the sign, then try once more, or press Show working.'; GC().tick(false); const inp = $('input', host); inp.select(); return; }
        finish(false, false);
      }
    };
    host.onkeydown = e => { if (e.key !== 'Enter') return; if (e.target.matches('.q-in input')) { e.preventDefault(); const b = $('[data-d="check"]', host); if (b) b.click(); } };
    next();
    return { next };
  }

  /* ---------- speed round: easy skills against the clock ---------- */
  function speed(host) {
    const ids = all().filter(k => k.quick && tierOk(k)).map(k => k.id); if (!ids.length) { host.innerHTML = '<p class="def-wait">No quick skills yet.</p>'; return; }
    const best = store.get('mq.speed', 0);
    host.innerHTML = `<div class="drill drill-sum"><p class="kicker">Speed round</p><h3>60 seconds. How many can you get?</h3><p>Quick number and algebra questions. Type the answer and press Enter. A wrong answer costs nothing but time.${best ? ` Your best so far: <b>${best}</b>.` : ''}</p><div class="hm-row"><button type="button" class="btn small" data-sp="go">Start ${GC().ARROW}</button></div></div>`;
    host.onclick = e => { if (!e.target.closest('[data-sp]')) return; run(); };
    function run() {
      let score = 0, cur = null, end = Date.now() + 60000;
      const ask = () => { for (let k = 0; k < 8; k++) { cur = build(ids[Math.floor(Math.random() * ids.length)], newSeed()); if (cur && !cur.q.a.o) break; cur = null; } if (!cur) return; $('.sp-q', host).innerHTML = GC().inline(cur.q.q); const i = $('input', host); i.value = ''; i.focus(); };
      host.innerHTML = `<div class="drill drill-speed"><div class="drill-top"><span class="drill-skill">Speed round</span><span class="drill-score"><b class="sp-n">0</b> right · <b class="sp-t">60</b> s</span></div><div class="lt-bar"><i style="--v:100%"></i></div><div class="drill-q sp-q"></div><div class="q-in"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="answer, then Enter"><button type="button" class="chip" data-sp="skip">Skip</button></div><p class="sp-last"></p></div>`;
      const t = setInterval(() => { const left = Math.max(0, end - Date.now()); if (!host.isConnected) return clearInterval(t); $('.sp-t', host).textContent = Math.ceil(left / 1000); $('.lt-bar i', host).style.setProperty('--v', (left / 600) + '%'); if (left <= 0) { clearInterval(t); const b = Math.max(score, store.get('mq.speed', 0)); store.set('mq.speed', b); host.innerHTML = `<div class="drill drill-sum"><p class="kicker">Time</p><h3>${score} right in 60 seconds</h3><p>${score >= b && score > 0 ? 'That is your best.' : `Your best is ${b}.`}</p><div class="hm-row"><button type="button" class="btn small" data-sp="go">Go again ${GC().ARROW}</button><a class="chip" href="#practice">All practice</a></div></div>`; host.onclick = e => { if (e.target.closest('[data-sp]')) run(); }; host.onkeydown = null; } }, 200); timers.push(t);
      host.onclick = e => { if (e.target.closest('[data-sp="skip"]')) { $('.sp-last', host).innerHTML = 'Skipped. Answer: ' + GC().inline(show(cur.q.a)); ask(); } };
      host.onkeydown = e => { if (e.key !== 'Enter' || !cur) return; e.preventDefault(); const r = check(cur.q.a, $('input', host).value); if (r === null) return; if (r) { score++; $('.sp-n', host).textContent = score; $('.sp-last', host).textContent = 'Correct.'; GC().tick(true); } else { $('.sp-last', host).innerHTML = 'No: ' + GC().inline(show(cur.q.a)); GC().tick(false); } ask(); };
      ask();
    }
  }

  /* ---------- the block at the end of a lecture ---------- */
  function lectureBlock(host, L) {
    const ks = forLecture(L.id); let at = ks.length > 1 ? 'all' : ks[0].id;
    const chips = () => `<div class="seg drill-pick" role="group" aria-label="Choose a skill">${ks.length > 1 ? `<button type="button" data-pk="all" class="${at === 'all' ? 'is-on' : ''}">All mixed</button>` : ''}${ks.map(k => `<button type="button" data-pk="${k.id}" class="${at === k.id ? 'is-on' : ''}">${esc(k.title)}${mastery(k.id) >= 1 ? ' ✓' : ''}</button>`).join('')}</div>`;
    host.innerHTML = `<div class="drill-wrap">${chips()}<div class="drill-host"></div></div>`;
    const mount = () => drill($('.drill-host', host), { ids: at === 'all' ? ks.map(k => k.id) : [at], nofocus: true });
    host.addEventListener('click', e => { const b = e.target.closest('[data-pk]'); if (!b) return; at = b.dataset.pk; $$('[data-pk]', host).forEach(x => x.classList.toggle('is-on', x === b)); mount(); });
    mount();
  }

  /* ---------- pages ---------- */
  const head = (crumb, kicker, title, lede) => `${GC().crumbs([['#maths', 'Mathematics']].concat(crumb))}<header class="page-head"><p class="kicker">${kicker}</p><h1>${title}</h1>${lede ? `<p>${lede}</p>` : ''}</header>`;
  function dailyQueue() { const d = new Date(), base = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), R = rng(base), ks = all().filter(k => tierOk(k) && k.stage === (store.get('mq.pstage', 'igcse'))); const src = ks.length ? ks : all(); return Array.from({ length: Math.min(10, src.length ? 10 : 0) }, (x, i) => [R.pick(src).id, base * 31 + i]); }
  function hub(view) {
    const IDX = GC().IDX; let st = store.get('mq.pstage', 'igcse'); if (!IDX.stages.some(S => S.id === st)) st = IDX.stages[0].id;
    const S = IDX.stages.find(x => x.id === st), core = GC().tierPref() === 'c', D = store.get('mq.days', {}), today = D[new Date().toISOString().slice(0, 10)] || [0, 0], tot = Object.values(PRD).reduce((a, s) => [a[0] + s[0], a[1] + s[1]], [0, 0]);
    const rows = S.topics.map(T => { const ks = forTopic(T).filter(tierOk); if (!ks.length) return ''; const m = ks.filter(k => mastery(k.id) >= 1).length;
      return `<section class="topic panel pr-topic"><div class="topic-no"><b>${T.n}</b>${GC().icon(T.domain)}</div><div class="topic-main"><h2><a href="#practice-topic-${T.hash}">${esc(T.title)}</a><small>${m} of ${ks.length} mastered</small></h2><ol class="pr-list">${ks.map(k => { const s = stat(k.id), L = GC().BY[k.lec[0]]; return `<li><a href="#practice-${k.id}"><span class="pr-code">${L ? esc(L.code) : ''}</span><span class="pr-name">${esc(k.title)}${k.stage === 'igcse' && k.t === 'e' ? ' <em class="tier tier-e">E</em>' : ''}</span><span class="pr-meter"><i style="--v:${mastery(k.id) * 100}%"></i></span><span class="pr-stat">${s[1] ? `${s[0]}/${s[1]}` : 'new'}</span></a></li>`; }).join('')}</ol></div></section>`; }).join('');
    view.innerHTML = `<div class="page pr" style="${GC().hue(S)}">${head([['', 'Practice']], 'Practice', 'Practise without limit.', `${ORDER.length} skills. Each one writes a new question every time, marks it here and shows the full working. A skill is mastered when you get 5 right in a row.`)}
      <div class="facts pr-facts"><div class="fact panel"><b>${today[0]}</b><span>right today, of ${today[1]} tried</span></div><div class="fact panel"><b>${tot[0].toLocaleString('en-GB')}</b><span>right in total, of ${tot[1].toLocaleString('en-GB')}</span></div><div class="fact panel"><b>${all().filter(k => mastery(k.id) >= 1).length}</b><span>skills mastered, of ${ORDER.length}</span></div><div class="fact panel"><b>${MISS.length}</b><span>mistakes waiting to be redone</span></div></div>
      <div class="toolrow pr-quick"><a class="toolcard panel" href="#practice-mix-${st === 'igcse' && core ? 'igcse-c' : st}"><b>Mixed practice</b><span>Random skills from all of ${esc(S.label)}${st === 'igcse' ? (core ? ' Core' : ' Extended') : ''}. The best exam preparation.</span></a><a class="toolcard panel" href="#practice-daily"><b>Daily 10</b><span>Ten questions, new every day. Short enough to do every day.</span></a><a class="toolcard panel" href="#practice-speed"><b>Speed round</b><span>60 seconds of quick questions. Beat your best.</span></a><a class="toolcard panel" href="#practice-mistakes"><b>Redo mistakes</b><span>${MISS.length ? `${MISS.length} question${MISS.length === 1 ? '' : 's'} you got wrong, with the same numbers.` : 'Questions you get wrong are kept here until you get them right.'}</span></a></div>
      <div class="tier-bar panel"><div><b>Skills by topic</b><span>Pick a stage, then a skill. The bar fills as your best run reaches 5 in a row.</span></div><div class="seg" role="group" aria-label="Stage">${IDX.stages.map(x => `<button type="button" data-pstage="${x.id}" class="${x.id === st ? 'is-on' : ''}">${esc(x.label)}</button>`).join('')}</div></div>
      ${rows || '<p class="def-wait" style="padding:20px 0">Practice for this stage is being written.</p>'}</div>`;
    view.onclick = e => { const b = e.target.closest('[data-pstage]'); if (b) { store.set('mq.pstage', b.dataset.pstage); hub(view); } };
  }
  function page(view, h) {
    view.onclick = null; document.title = 'Practice · Fresh Mathematics'; PRD = store.get('mq.pr', {}); MISS = store.get('mq.miss', []);
    const rest = h.slice('practice'.length).replace(/^-/, '');
    if (!rest) return hub(view);
    const wrap = (crumb, kicker, title, lede) => { view.innerHTML = `<div class="page pr pr-run">${head([['#practice', 'Practice'], ['', crumb]], kicker, title, lede)}<div class="pr-stage panel"><div id="prHost"></div></div><p class="pr-help">Typing maths: <code>^</code> for a power (x^2), <code>/</code> for a fraction (3/4), <code>sqrt(2)</code> for a root, <code>pi</code> for π. Press Enter to check.</p></div>`; return $('#prHost', view); };
    if (rest === 'daily') { const q = dailyQueue(); return void drill(wrap('Daily 10', 'Practice', 'Daily 10', 'Ten questions chosen for today. Come back tomorrow for ten new ones.'), { queue: q, queueMake: () => Array.from({ length: 10 }, () => [all()[Math.floor(Math.random() * ORDER.length)].id, newSeed()]) }); }
    if (rest === 'speed') return void speed(wrap('Speed round', 'Practice', 'Speed round', ''));
    if (rest === 'mistakes') { const host = wrap('Redo mistakes', 'Practice', 'Redo your mistakes', MISS.length ? `${MISS.length} question${MISS.length === 1 ? '' : 's'}, with the same numbers as when you missed them. Get one right and it leaves the list.` : ''); if (!MISS.length) { host.innerHTML = '<div class="drill drill-sum"><h3>Nothing to redo.</h3><p>When you get a practice question wrong, it is kept here so you can try it again later.</p><div class="hm-row"><a class="btn small" href="#practice">Back to Practice</a></div></div>'; return; } return void drill(host, { queue: MISS.slice(0, 20).map(m => m.slice()), queueMake: () => MISS.slice(0, 20).map(m => m.slice()) }); }
    if (rest.startsWith('mix-')) { const mix = rest.slice(4), name = { 'igcse-c': 'IGCSE Core', igcse: 'IGCSE Extended', as: 'AS Level', a2: 'A Level' }[mix]; if (!name) return hub(view);   // only the four real mixes: anything else from the address never reaches the page
      return void drill(wrap(name + ' mix', 'Mixed practice', name + ': mixed practice', 'Random skills from the whole stage, like a real paper. Keep going as long as you like.'), { ids: pool(mix).map(k => k.id) }); }
    if (rest.startsWith('topic-')) { const T = GC().TOPIC[rest.slice(6)]; if (T) return void drill(wrap('Topic ' + T.n, T.stage.label + ' · Topic ' + T.n, esc(T.title) + ': practice', 'Every skill of this topic, mixed.'), { ids: forTopic(T).filter(tierOk).map(k => k.id) }); }
    const k = SK[rest]; if (!k) return hub(view);
    const Ls = k.lec.map(l => GC().BY[l]).filter(Boolean);
    const host = wrap(k.title, 'Skill' + (k.stage === 'igcse' ? (k.t === 'e' ? ' · Extended' : ' · Core and Extended') : ''), esc(k.title), Ls.length ? 'Taught in ' + Ls.map(L => `<a href="#${L.id}">${esc(L.stage.label)} ${esc(L.code)} · ${esc(L.title)}</a>`).join(' and ') + '. Get 5 right in a row to master it.' : '');
    drill(host, { ids: [k.id] });
  }
  function leave() { timers.forEach(clearInterval); timers = []; }

  window.Practice = { add, H, rng, build, check, show, drill, lectureBlock, page, leave, forLecture, forTopic, all, stat, mastery, get count() { return ORDER.length; }, get skills() { return SK; }, get misses() { return MISS; } };
})();
