/* Xinyu: the level test (#level). The student first says how confident they feel, from 1 to 10, and the test starts
   at that level: each confidence gives a different test. Every answer moves it: a right answer brings a harder question,
   a wrong one (or "I don't know") an easier one. Ability is estimated on the same 1–10 scale from all the answers so far
   (a logistic model with a chance of guessing, and the confidence as the starting belief), so one slip does not sink it.
   Up to 20 questions, rotating through sounds, characters, words, grammar and reading. No right or wrong is shown until the end. */
(function () {
  'use strict';
  const X = () => window.XY;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const RUN = 'xy.level.run', RES = 'xy.level', MAXQ = 20, MINQ = 14;
  const SKILL = { sound: 'Sounds and tones', chars: 'Characters', words: 'Vocabulary', grammar: 'Grammar', reading: 'Reading' };
  const ORDER = ['grammar', 'words', 'reading', 'sound', 'chars'];
  const CONF = ['', 'I\'m new: I know a few words at most', 'I know greetings, numbers and family words', 'I can say simple things about myself', 'I can read short, simple sentences', 'I can talk about daily life, with mistakes', 'I\'m comfortable with most IGCSE topics', 'I can write a short email with few mistakes', 'I follow longer texts and most of the grammar', 'I\'m aiming for an A', 'I\'m aiming for an A* and could explain the grammar'];
  const NAME = th => th < 2.5 ? 'Beginner' : th < 4.5 ? 'Elementary' : th < 6.5 ? 'IGCSE core' : th < 8.5 ? 'IGCSE strong' : 'Top grades';
  const GRADE = th => th < 3.5 ? 'not yet at IGCSE level' : th < 4.5 ? 'about an E' : th < 5.3 ? 'about a D' : th < 6.1 ? 'about a C' : th < 6.9 ? 'about a B' : th < 7.8 ? 'about an A' : 'about an A*';
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plainEn = s => String(s || '').replace(/\*\*/g, '').replace(/[〈〉]/g, '').replace(/\s*\([^)]*\)\s*$/, '').trim();

  /* ---------- the questions ---------- */
  let BANK = null;
  function bank() {
    if (BANK) return BANK;
    BANK = String(window.XY_LEVEL_BANK || '').split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => {
      const p = l.split('|'), opts = p.slice(4, 8);
      return { id: 'b' + i, d: +p[0], s: p[1], L: p[2], q: p[3], o: opts.map(o => o.replace(/^\*/, '')), a: opts.findIndex(o => o.startsWith('*')), y: p.slice(8).join('|') };
    }).filter(q => q.d >= 1 && q.d <= 10 && q.a >= 0 && q.o.length === 4);
    return BANK;
  }
  // questions made from each lesson's new words: the meaning of a word, and the characters for a meaning
  const wordLevel = id => /^sl-/.test(id) ? 7 : id[0] === 'f' ? 2 : /^[ab]-/.test(id) ? 3 : /^[cd]-/.test(id) ? 4 : /^e-\d$/.test(id) ? 5 : 6;
  function wordItems() {
    const pool = X().ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => w.zh && w.en && w.L.stage.id !== 'fl');   // First Language terms (比喻, 通假字) are not a learner's words
    const out = [];
    pool.forEach((w, i) => {
      const others = shuffle(pool.filter(o => o.zh !== w.zh && plainEn(o.en) !== plainEn(w.en))), d = wordLevel(w.L.id);
      if (others.length < 3) return;
      const near = others.filter(o => o.L.stage === w.L.stage).concat(others).filter((o, k, a) => a.indexOf(o) === k).slice(0, 3);
      const o1 = shuffle([w, ...near]);
      out.push({ id: 'w' + i, d, s: 'words', L: w.L.id, zh: w.zh, q: `What does ${w.zh} mean?`, o: o1.map(o => plainEn(o.en)), a: o1.indexOf(w), y: `${w.zh} ${w.py}: ${plainEn(w.en)}.`, gen: 1 });
      const o2 = shuffle([w, ...near]);
      out.push({ id: 'v' + i, d: Math.min(10, d + 1), s: 'chars', L: w.L.id, zh: w.zh, q: `Which is "${plainEn(w.en)}"?`, o: o2.map(o => o.zh), a: o2.indexOf(w), y: `${plainEn(w.en)} is ${w.zh} ${w.py}.`, gen: 1 });
    });
    return out;
  }

  /* ---------- the estimate: a grid over levels 0.5 to 10.5 ---------- */
  const GRID = Array.from({ length: 101 }, (_, i) => 0.5 + i * 0.1);
  const lg = (th, d) => 1 / (1 + Math.exp(-1.3 * (th - d)));
  const pRight = (th, d) => 0.22 + 0.78 * lg(th, d);   // four options: some right answers are guesses
  function estimate(prior, sd, ans) {
    const w = GRID.map(th => {
      let p = Math.exp(-((th - prior) ** 2) / (2 * sd * sd));
      ans.forEach(a => { p *= a.ok ? pRight(th, a.d) : a.idk ? 1 - lg(th, a.d) : 1 - pRight(th, a.d); });
      return p;
    });
    const tot = w.reduce((a, b) => a + b, 0) || 1, m = GRID.reduce((a, th, i) => a + th * w[i], 0) / tot;
    const v = GRID.reduce((a, th, i) => a + (th - m) ** 2 * w[i], 0) / tot;
    return { m, sd: Math.sqrt(v) };
  }

  /* ---------- running a test ---------- */
  let run = null, items = null;
  const save = () => X().store.set(RUN, run);
  function next() {
    const ans = run.ans, e = estimate(run.conf, 2.2, ans), last = ans[ans.length - 1];
    const target = ans.length ? cl(Math.round(e.m + (last.ok ? 0.35 : -0.35)), 1, 10) : run.conf;
    const used = new Set(run.qs.map(q => q.id)), usedZh = new Set(run.qs.map(q => q.zh).filter(Boolean));
    const count = s => run.qs.filter(q => q.s === s).length;
    const skills = ORDER.slice().sort((a, b) => count(a) - count(b) || ORDER.indexOf(a) - ORDER.indexOf(b));
    for (const tol of [0, 1, 2, 10]) {
      for (const sk of skills) {
        const c = shuffle(items.filter(q => q.s === sk && !used.has(q.id) && !(q.zh && usedZh.has(q.zh)) && Math.abs(q.d - target) <= tol));
        if (!c.length) continue;
        c.sort((a, b) => Math.abs(a.d - target) - Math.abs(b.d - target) || (a.gen || 0) - (b.gen || 0));
        return c[0];
      }
    }
    return null;
  }
  function finished() { const e = estimate(run.conf, 2.2, run.ans); return run.ans.length >= MAXQ || (run.ans.length >= MINQ && e.sd < 0.55); }

  /* ---------- pages ---------- */
  function shell(inner) {
    const x = X();
    $('#view').innerHTML = `<div class="page lv-page">${x.band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'Level test']], h1: 'Level test <span class="zh-s" lang="zh-CN">水平测试</span>', p: `Find out where you are, from your first words to an A*. Up to ${MAXQ} questions, about ten minutes.`, art: XYArt.tool('level') })}<div id="lvBody">${inner}</div></div>`;
  }
  function vStart() {
    const x = X(), past = x.store.get(RES, []), saved = x.store.get(RUN, null);
    let conf = (saved && saved.conf) || (past[0] && past[0].conf) || 5;
    const tr = window.XYTrack && XYTrack.get();
    shell(`${tr && tr.lang === 'fl' ? '<p class="panel lv-card lv-note">This test is made for students learning Chinese as a second or foreign language. As a First Language student you will probably reach the top level quickly; your own course is <a href="#first">First Language</a>.</p>' : ''}<section class="panel lv-card">
      <p class="kicker">Step 1</p><h2>How confident do you feel in Mandarin?</h2>
      <p class="sub">1 is "I'm new", 10 is "I could teach it". Your test starts at the level you choose, so each number gives a different test. Then every answer moves it: right answers bring harder questions, wrong ones easier questions.</p>
      <div class="lv-conf" role="radiogroup" aria-label="Confidence from 1 to 10">${Array.from({ length: 10 }, (_, i) => `<button type="button" role="radio" data-conf="${i + 1}" style="--k:${i}" aria-checked="${i + 1 === conf}">${i + 1}</button>`).join('')}</div>
      <p class="lv-desc" id="lvDesc"></p>
      <div class="lv-go"><button type="button" class="btn" data-lv="start">Start at level <span id="lvStartN">${conf}</span> ${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'}</button>${saved && saved.ans && saved.ans.length ? `<button type="button" class="btn ghost" data-lv="resume">Carry on with your test (${saved.ans.length} answered)</button>` : ''}</div>
      <ul class="lv-rules"><li>No marks are shown until the end, and you can't go back.</li><li>If you don't know, press <b>I don't know</b>: guessing makes the result less accurate.</li><li>You can leave and come back: your test is kept on this device.</li></ul>
    </section>
    ${past.length ? `<section class="panel lv-card"><h3>Your earlier results</h3><ol class="lv-past">${past.slice(0, 6).map(r => `<li><span>${new Date(r.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span>felt ${r.conf}</span><b>level ${r.level}</b><span>${NAME(r.th)}</span></li>`).join('')}</ol></section>` : ''}`);
    const desc = () => { $('#lvDesc').textContent = `${conf}: ${CONF[conf]}`; $('#lvStartN').textContent = conf; $$('.lv-conf button').forEach(b => b.setAttribute('aria-checked', +b.dataset.conf === conf)); };
    desc();
    $('#lvBody').onclick = e => {
      const c = e.target.closest('[data-conf]'); if (c) { conf = +c.dataset.conf; desc(); return; }
      const b = e.target.closest('[data-lv]'); if (!b) return;
      if (b.dataset.lv === 'resume') { run = x.store.get(RUN, null); return begin(); }
      run = { conf, at: Date.now(), qs: [], ans: [] }; save(); begin();
    };
    $('#lvBody').onkeydown = e => {
      if (!e.target.closest('.lv-conf')) return; const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
      if (d) { e.preventDefault(); conf = cl(conf + d, 1, 10); desc(); $(`.lv-conf [data-conf="${conf}"]`).focus(); }
    };
  }
  async function begin() {
    $('#lvBody').innerHTML = '<p class="def-wait">Getting your questions ready…</p>';
    try { await X().allData(); } catch (e) { $('#lvBody').innerHTML = '<p class="def-wait">The questions did not load. Check your connection and try again.</p>'; return; }
    if (location.hash !== '#level') return;
    items = bank().concat(wordItems());
    $('#lvBody').onkeydown = null; ask();
  }
  function ask() {
    if (location.hash !== '#level') return;
    if (finished()) return result();
    let q = run.qs.length > run.ans.length ? run.qs[run.qs.length - 1] : null;
    if (!q) { q = next(); if (!q) return result(); run.qs.push(q); save(); }
    const x = X(), k = run.ans.length, zh = (q.q.match(/[㐀-鿿][㐀-鿿，。？！、：；…]*/g) || []).join('，');
    $('#lvBody').innerHTML = `<section class="panel lv-card lv-run">
      <div class="lv-top"><span>Question ${k + 1} <small>of up to ${MAXQ}</small></span><span class="lv-meter" aria-label="This question is level ${q.d} of 10">${Array.from({ length: 10 }, (_, i) => `<i class="${i + 1 === q.d ? 'on' : i + 1 < q.d ? 'below' : ''}"></i>`).join('')}<b>Level ${q.d}</b></span></div>
      <div class="lv-prog"><i style="width:${k / MAXQ * 100}%"></i></div>
      <p class="lv-skill">${SKILL[q.s]}</p>
      <h2 class="lv-q">${x.inline(q.q)} ${zh && zh.replace(/[，。？！、：；…]/g, '').length > 1 ? x.sayBtn(zh) : ''}</h2>
      <div class="opts lv-opts">${q.o.map((o, i) => `<button type="button" data-pick="${i}"><b>${'ABCD'[i]}</b><span>${x.inline(o)}</span></button>`).join('')}</div>
      <div class="lv-foot"><button type="button" class="chip" data-pick="-1">I don't know</button><span class="grow"></span>${k >= 8 ? '<button type="button" class="chip" data-lv="stop">Finish now</button>' : ''}<a class="chip" href="#mandarin">Leave (it's saved)</a></div>
    </section>`;
    const body = $('#lvBody');
    body.onclick = e => {
      const b = e.target.closest('[data-pick]'); if (b) {
        const pick = +b.dataset.pick; body.onclick = null;
        run.ans.push({ id: q.id, d: q.d, s: q.s, pick, ok: pick === q.a, idk: pick < 0 }); save();
        if (pick >= 0) b.classList.add('is-picked');
        setTimeout(ask, pick >= 0 ? 260 : 80); return;
      }
      const s = e.target.closest('[data-lv="stop"]'); if (s) { body.onclick = null; result(); }
    };
  }
  function result() {
    const x = X(), A = run.ans, qs = run.qs.slice(0, A.length), e = estimate(run.conf, 2.2, A), th = cl(e.m, 1, 10), level = Math.round(th);
    const lo = Math.max(1, Math.round((th - e.sd) * 2) / 2), hi = Math.min(10, Math.round((th + e.sd) * 2) / 2), right = A.filter(a => a.ok).length;
    const diff = th - run.conf, conf = Math.abs(diff) < 1 ? `You said ${run.conf}, and that is about right: your confidence matches your level.` : diff < 0 ? `You said ${run.conf}. You scored lower than that, so spend time on the lessons below before moving on.` : `You said ${run.conf}, but you know more than you think: you are working at level ${level}.`;
    const skills = Object.keys(SKILL).map(s => { const a = A.filter(z => z.s === s); if (!a.length) return null; const es = estimate(th, 1.5, a); return { s, n: a.length, r: a.filter(z => z.ok).length, th: cl(es.m, 1, 10) }; }).filter(Boolean).sort((a, b) => b.th - a.th);
    const wrong = qs.map((q, i) => ({ q, a: A[i] })).filter(z => !z.a.ok).sort((p, q) => p.q.d - q.q.d), seen = new Set(), start = [];
    wrong.forEach(z => { if (!seen.has(z.q.L) && x.BY[z.q.L]) { seen.add(z.q.L); start.push(x.BY[z.q.L]); } });
    if (!start.length) ['e-3-2', 'e-2-2', 'g-5-1'].forEach(id => x.BY[id] && start.push(x.BY[id]));
    // keep the result (once per test)
    const past = x.store.get(RES, []); if (!past.some(r => r.at === run.at)) { past.unshift({ at: run.at, conf: run.conf, th: +th.toFixed(2), level, n: A.length, right }); x.store.set(RES, past.slice(0, 20)); if (window.FreshPoints) void window.FreshPoints.earn('Mandarin', 20, 'Level test finished', 'level:' + run.at); }
    x.store.set(RUN, null);
    $('#lvBody').innerHTML = `<section class="panel lv-card lv-res">
      <div class="lv-big"><span>Your level</span><b>${level}</b><small>of 10 · ${NAME(th)}</small></div>
      <div class="lv-scale" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i + 1 >= Math.floor(lo) && i + 1 <= Math.ceil(hi) ? 'in' : ''}${i + 1 === level ? ' on' : ''}${i + 1 === run.conf ? ' you' : ''}"><em>${i + 1}</em></i>`).join('')}</div>
      <p class="lv-key"><span class="k-on"></span> your level <span class="k-in"></span> likely range, ${lo} to ${hi} <span class="k-you"></span> what you said</p>
      <p class="lv-say">${conf}</p>
      <p>As an IGCSE grade that is <b>${GRADE(th)}</b>. This is a rough guide from ${A.length} questions, not a prediction. ${right} of ${A.length} were right, and the questions you met went from level ${Math.min(...qs.map(q => q.d))} to ${Math.max(...qs.map(q => q.d))}.</p>
      <div class="lv-go"><button type="button" class="btn" data-lv="again">Take another test</button><a class="btn ghost" href="#mandarin">All lessons</a></div>
    </section>
    <section class="panel lv-card"><h3>Your skills, strongest first</h3><div class="lv-skills">${skills.map(k => `<div><span>${SKILL[k.s]}</span><span class="lv-bar"><i style="width:${k.th * 10}%"></i></span><b>${k.th.toFixed(1)}</b><small>${k.r} of ${k.n}</small></div>`).join('')}</div></section>
    <section class="panel lv-card"><h3>${wrong.length ? 'Start with these lessons' : 'Everything was right. Next, polish the exam skills'}</h3><div class="lv-start">${start.slice(0, 5).map(L => `<a href="#${L.id}"><small>${L.stage.label} ${L.code}</small><b>${x.esc(L.title)}</b></a><a class="chip" href="#video/${L.id}">Video</a>`).join('')}</div></section>
    <details class="panel lv-card lv-review"><summary>Every question, with the answers</summary><ol>${qs.map((q, i) => { const a = A[i]; return `<li class="${a.ok ? 'ok' : 'no'}"><p><small>Level ${q.d} · ${SKILL[q.s]}</small> ${x.inline(q.q)}</p><p>${a.idk ? 'You said you didn\'t know.' : `You chose <b>${x.inline(q.o[a.pick])}</b>${a.ok ? ' ✓' : ' ✗'}.`} ${a.ok ? '' : `The answer is <b>${x.inline(q.o[q.a])}</b>.`}</p><p class="sub">${x.inline(q.y)} ${x.BY[q.L] ? `<a href="#${q.L}">${x.BY[q.L].stage.label} ${x.BY[q.L].code}</a>` : ''}</p></li>`; }).join('')}</ol></details>`;
    $('#lvBody').onclick = e => { if (e.target.closest('[data-lv="again"]')) { run = null; vStart(); window.scrollTo(0, 0); } };
    window.scrollTo(0, 0);
  }
  function view() {
    document.title = 'Level test · Xinyu Mandarin';
    run = null; vStart();
  }
  window.XYLevel = { view, estimate, bank };
})();
