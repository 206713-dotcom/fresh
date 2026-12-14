/* Physics Bites: the Level test and Exam prep. Both draw at random from every question there is: the quick questions,
   the exam-style bank (data/bank-*.js, about 840 questions with mark schemes), Twistor's practice questions (data/pq-*.js,
   about 790, each with its worked solution or mark scheme) and the generators (js/gen-*.js), which write
   new numbers every time, so no two tests are the same.
   #level        15 questions that adapt to the student (a logistic model on ability; nothing marked until the end)
   #exam         choose course, topics, difficulty, kind and how many; #exam/<topic> starts with one topic chosen
   Written exam parts are marked by key words, or by the AI marker on the device when it is downloaded (js/pb-ai.js). */
(function () {
  const PB = (window.PB = window.PB || {});
  const X = () => PB.app;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---------- turning every source into one question shape ----------
     { kind: 'mc', html, opts, k, why, whyOpt, topic, d } · { kind: 'num', html, n, u, steps, why, topic, d } ·
     { kind: 'sq', html, parts: [{ html, m, ns?, u?, ord?, ms, a?, w? }], topic, d } */
  const fromCq = (q, topic) => ({ kind: 'mc', html: X().esc(q.q), opts: q.o.map(X().esc), k: q.a, why: X().esc(q.e), whyOpt: (q.w || []).map(X().esc), topic, d: 1, key: 'cq:' + q.q.slice(0, 40) });
  const fromBank = (x, topic) => x.t === 'mc' ? { kind: 'mc', html: x.q, opts: x.o, k: x.k, why: x.w, topic, d: x.d || 2, key: 'x:' + x.q.slice(0, 50) }
    : { kind: 'sq', html: x.q, parts: x.p.map((p) => ({ html: p.q, m: p.m, ns: p.n, u: p.u, ord: p.ord, ms: p.ms, a: p.a, w: p.w })), topic, d: x.d || 2, key: 'x:' + x.q.slice(0, 50) };
  // Twistor's practice questions: one number, several numbers (in order, each with its unit), or written
  const fromPq = (x, topic) => {
    const key = 'p:' + x.q.slice(0, 50);
    if (x.t === 'n') return { kind: 'num', html: x.q, n: x.n, u: x.u, steps: x.s, why: '', topic, d: x.d, key };
    if (x.t === 'm') return { kind: 'sq', html: x.q, parts: [{ html: 'Give each answer in order, with its unit.', m: x.n.length, ns: x.n, u: x.u, ord: 1, ms: x.s, a: x.a }], topic, d: x.d, key };
    return { kind: 'sq', html: x.q, parts: [{ html: '', m: x.ms.length, ms: x.ms, a: x.a, w: (x.s || []).join(' ') }], topic, d: x.d, key };
  };
  function fromGen(topic, d) {
    const g = PB.makeQ && PB.makeQ(topic, d); if (!g) return null;
    const e = X().esc;
    return g.kind === 'mc' ? { kind: 'mc', html: e(g.q), opts: g.o.map(e), k: g.k, why: e(g.w || ''), topic, d: g.d, key: 'g:' + g.q }
      : { kind: 'num', html: e(g.q), n: g.n, u: g.u || '', steps: (g.steps || []).map(e), why: e(g.w || ''), topic, d: g.d, key: 'g:' + g.q };
  }
  const marksOf = (q) => q.kind === 'sq' ? q.parts.reduce((a, p) => a + (p.m || 1), 0) : q.kind === 'num' ? 2 : 1;

  /* ---------- one question on the page ----------
     opts: { reveal (show right/wrong, default true), idk (an "I don't know" button), onDone(marks, max, detail) } */
  function render(host, q, o) {
    const { esc, TOPIC, COURSES } = X();
    const reveal = o.reveal !== false, t = TOPIC[q.topic];
    const tag = `<span class="tag d${q.d}">${['', 'Easy', 'Medium', 'Hard'][q.d] || ''}</span>${t ? `<span>${COURSES[t.course].name} · ${esc(t.t)}</span>` : ''}`;
    host.innerHTML = `<div class="qcard card"><p class="q-n">${o.head || ''}${tag}</p><div class="q-text">${q.html}</div><div class="q-body"></div></div>`;
    const body = host.querySelector('.q-body');
    let finished = false;
    const finish = (got, max, detail) => { if (finished) return; finished = true; o.onDone(got, max, detail); };
    if (q.kind === 'mc') {
      body.innerHTML = `<div class="opts">${X().shuffle(q.opts.map((_, i) => i)).map((i) => `<button class="opt" type="button" data-i="${i}">${q.opts[i]}</button>`).join('')}${o.idk ? '<button class="opt idk" type="button" data-i="-1">I don’t know</button>' : ''}</div><div class="why-host"></div>`;
      body.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.i, ok = i === q.k;
        body.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
        if (reveal) {
          body.querySelectorAll('.opt').forEach((x) => { const k = +x.dataset.i; x.classList.add(k === q.k ? 'right' : k === i ? 'wrong' : 'dim'); });
          body.querySelector('.why-host').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' : i < 0 ? 'Here’s the answer.' : 'Not quite.'}</b>${!ok && i >= 0 && q.whyOpt && q.whyOpt[i] ? `<p>${q.whyOpt[i]}</p>` : ''}${q.why ? `<p>${q.why}</p>` : ''}</div>`;
        } else b.classList.add('chosen');
        finish(ok ? 1 : 0, 1, { chosen: i });
      }));
      return;
    }
    if (q.kind === 'num') {
      body.innerHTML = `<form class="ansrow"><input type="text" inputmode="text" autocomplete="off" placeholder="${q.u ? 'Your answer, with the unit (' + esc(q.u) + ')' : 'Your answer'}" aria-label="Your answer"><button class="btn primary" type="submit">${reveal ? 'Check' : 'Next'}</button>${o.idk ? '<button class="btn" type="button" data-idk>I don’t know</button>' : ''}</form><div class="why-host"></div>`;
      const f = body.querySelector('form'), inp = f.querySelector('input'), wh = body.querySelector('.why-host'); let tries = 0;
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
      const show = (ok, note) => {
        f.querySelectorAll('input,button').forEach((x) => { x.disabled = true; });
        wh.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' : 'The answer is ' + esc(PB.sf(q.n, 3) + (q.u ? ' ' + q.u : '')) + '.'}</b>${note ? `<p>${esc(note)}</p>` : ''}${q.steps && q.steps.length ? `<ol>${q.steps.map((s) => `<li>${s}</li>`).join('')}</ol>` : ''}${q.why ? `<p>${q.why}</p>` : ''}</div>`;
      };
      const idk = f.querySelector('[data-idk]'); if (idk) idk.addEventListener('click', () => { f.querySelectorAll('input,button').forEach((x) => { x.disabled = true; }); finish(0, 2, { idk: true }); });
      f.addEventListener('submit', (e) => {
        e.preventDefault(); const v = inp.value.trim(); if (!v) return;
        const r = PB.grade.num(v, q.n, q.u); tries++;
        if (!reveal) { f.querySelectorAll('input,button').forEach((x) => { x.disabled = true; }); finish(r.ok ? 2 : 0, 2, { answer: v }); return; }
        if (r.ok) { show(true, r.note); finish(tries === 1 ? 2 : 1, 2, { answer: v }); return; }
        if (tries < 2) { wh.innerHTML = `<div class="fb no"><b class="no">Not quite.</b><p>${esc(r.note || 'Check your working and try once more.')}</p></div>`; inp.select(); return; }
        show(false, r.note); finish(0, 2, { answer: v });
      });
      return;
    }
    // structured: every part answered in turn
    const written = q.parts.some((p) => !p.ns), canSelf = reveal && !!window.SelfMark;   // the level test marks for the student
    body.innerHTML = (written && reveal ? '<div class="ai-host"></div>' : '') + q.parts.map((p, i) => `<div class="part" data-p="${i}"><p class="q-part">${q.parts.length > 1 ? `<b>(${'abcdefgh'[i]})</b> ` : ''}${p.html} <span class="mk">[${p.m}]</span></p>
      <form class="ansrow">${p.ns ? `<input type="text" autocomplete="off" placeholder="${Array.isArray(p.u) ? 'Your answers, in order, each with its unit' : p.u ? 'Your answer, with the unit (' + esc(p.u) + ')' : 'Your answer'}" aria-label="Your answer to part ${'abcdefgh'[i]}">` : '<textarea placeholder="Write your answer in full sentences…" aria-label="Your answer to part ' + 'abcdefgh'[i] + '"></textarea>' + (canSelf ? '<button class="btn primary" type="button" data-self>Mark it myself</button>' : '')}<button class="btn${p.ns || !canSelf ? ' primary' : ''}" type="submit">${p.ns || !canSelf ? 'Check' : 'Mark it for me'}</button><button class="btn" type="button" data-idk>Show me</button></form><div class="why-host"></div></div>`).join('');
    if (written && reveal && PB.ai) PB.ai.wire(body.querySelector('.ai-host'));
    let got = 0, left = q.parts.length; const max = marksOf(q);
    const partDone = (g) => { got += g; left--; if (left === 0) finish(got, max, {}); };
    body.querySelectorAll('.part').forEach((el) => {
      const p = q.parts[+el.dataset.p], f = el.querySelector('form'), inp = f.querySelector('input,textarea'), wh = el.querySelector('.why-host'); let tries = 0, closed = false;
      const ms = (hits) => `<ul class="ms">${p.ms.map((x, i) => `<li class="${hits ? (hits[i] ? 'hit' : 'miss') : ''}">${String(x).split('|')[0]}</li>`).join('')}</ul>`;
      const close = (g, html, cls) => { if (closed) return; closed = true; f.querySelectorAll('input,textarea,button').forEach((x) => { x.disabled = true; }); wh.innerHTML = `<div class="fb ${cls}">${html}</div>`; partDone(g); };
      f.querySelector('[data-idk]').addEventListener('click', () => close(0, `<b>Mark scheme</b>${ms()}${p.a ? `<p>Answer: ${p.a}</p>` : ''}`, ''));
      // Mark it myself (../self-mark.js): the student ticks the points, and saving finishes the part
      const self = f.querySelector('[data-self]');
      if (self) self.addEventListener('click', () => {
        if (closed) return; if (!inp.value.trim()) { wh.innerHTML = '<div class="fb">Write your answer first.</div>'; inp.focus(); return; }
        const id = 'pb:' + q.key + ':' + el.dataset.p; window.SelfMark.start(id);
        wh.innerHTML = `<div class="fb">${window.SelfMark.html(id, { max: p.m, points: p.ms.map((x) => String(x).split('|')[0]), model: p.a || '', button: 'btn primary', save: (r) => {
          close(r.score, `<b class="${r.score === p.m ? 'ok' : r.score ? '' : 'no'}">${r.score} / ${p.m} marks</b>${ms(r.hits)}<p class="by">Marked by you.</p>`, r.score === p.m ? 'ok' : r.score ? '' : 'no');
        } })}</div>`;
      });
      f.addEventListener('submit', (e) => {
        e.preventDefault(); const v = inp.value.trim(); if (!v || closed) return;
        if (p.ns) {
          tries++;
          const r = p.ns.length > 1 ? PB.grade.nums(v, p.ns, p.u, p.ord) : (() => { const x = PB.grade.num(v, p.ns[0], p.u); return { got: x.ok ? 1 : 0, of: 1, note: x.note }; })();
          if (r.got === r.of) return close(p.m, `<b class="ok">Right: ${p.m} / ${p.m}.</b>${r.note ? `<p>${esc(r.note)}</p>` : ''}${ms()}`, 'ok');
          if (tries < 2 && reveal) { wh.innerHTML = `<div class="fb no"><b class="no">Not quite.</b><p>${esc(r.note || (r.of > 1 ? r.got + ' of ' + r.of + ' values right.' : 'Check your working and try once more.'))}</p></div>`; return; }
          // method marks: a C1/M1 point earns its mark when the working shows the numbers it needs
          const part = r.of > 1 ? Math.round((p.m * r.got) / r.of) : 0;
          return close(Math.min(p.m - 1, part), `<b class="no">${Math.min(p.m - 1, part)} / ${p.m}.</b>${p.a ? `<p>Answer: ${p.a}</p>` : ''}${ms()}`, 'no');
        }
        f.querySelectorAll('textarea,button').forEach((x) => { x.disabled = true; });
        wh.innerHTML = '<div class="fb"><b>Marking…</b></div>';
        PB.ai.mark((q.html + ' ' + p.html).replace(/<[^>]+>/g, ' '), v, p.ms.map((x) => x.replace(/<[^>]+>/g, ''))).then((r) => {
          const g = Math.min(p.m, r.hits.filter(Boolean).length);
          const by = r.via === 'ai' ? 'Marked by the AI marker on your device.' : r.via === 'rules' ? r.reason : 'Quick marking by key words. ' + (r.reason || '');
          closed = false; close(g, `<b class="${g === p.m ? 'ok' : g ? '' : 'no'}">${g} / ${p.m} marks</b>${ms(r.hits)}<p class="by">${esc(by)}</p>`, g === p.m ? 'ok' : g ? '' : 'no');
        });
      });
    });
  }
  PB.qui = { render, fromGen, fromBank, fromCq, fromPq, marksOf };

  /* ---------- the sources for a set of topics ---------- */
  function loadFor(stages) {
    const A = X();
    return Promise.all(stages.map((s) => Promise.all([A.need(s), A.needBank(s), A.needGen(s), A.needPq(s)]))).then(() => Promise.all([A.script('js/grade.js'), A.script('js/pb-ai.js')]));
  }
  function drawOne(topic, o, used) {
    const A = X(), t = A.TOPIC[topic]; if (!t) return null;
    const D = (window.PB_DATA[t.stage] || {})[topic] || { qs: [] }, B = (window.PB_BANK[t.stage] || {})[topic] || [];
    const P = ((window.PB_PQ || {})[t.stage] || {})[topic] || [];
    const okD = (d) => !o.d || d === o.d;
    const pq = (num) => { const s = P.filter((x) => okD(x.d) && (num ? x.t !== 'w' : true)); return s.length ? fromPq(pick(s), topic) : null; };
    for (let tries = 0; tries < 14; tries++) {
      const r = Math.random(); let q = null;
      const kind = o.kind || 'all';
      if (kind === 'mc') q = r < 0.35 ? fromGen(topic, o.d) : r < 0.75 ? (() => { const m = B.filter((x) => x.t === 'mc' && okD(x.d)); return m.length ? fromBank(pick(m), topic) : null; })() : (D.qs.length && !o.d ? fromCq(pick(D.qs), topic) : null);
      else if (kind === 'calc') q = r < 0.45 ? fromGen(topic, o.d) : r < 0.8 ? pq(true) : (() => { const s = B.filter((x) => x.t === 'sq' && okD(x.d) && x.p.every((p) => p.n)); return s.length ? fromBank(pick(s), topic) : null; })();
      else if (kind === 'exam') { const s = B.filter((x) => x.t === 'sq' && okD(x.d)); q = s.length ? fromBank(pick(s), topic) : null; }
      else q = r < 0.3 ? fromGen(topic, o.d) : r < 0.55 ? pq(false) : r < 0.75 ? (() => { const s = B.filter((x) => x.t === 'sq' && okD(x.d)); return s.length ? fromBank(pick(s), topic) : null; })()
        : r < 0.92 ? (() => { const m = B.filter((x) => x.t === 'mc' && okD(x.d)); return m.length ? fromBank(pick(m), topic) : null; })() : (D.qs.length ? fromCq(pick(D.qs), topic) : null);
      if (q && kind === 'mc' && q.kind !== 'mc') q = null;
      if (q && kind === 'calc' && q.kind === 'mc') q = null;
      if (q && !used.has(q.key)) { used.add(q.key); return q; }
    }
    return fromGen(topic) || null;
  }

  /* ================= Exam prep ================= */
  PB.exam = function (arg) {
    const A = X(), { esc, store, TOPIC, COURSES, STRANDS, HUES, IDX, app } = A;
    document.title = 'Exam prep · Physics Bites';
    if (arg === 'run') return run();
    const pre = TOPIC[arg];
    const st = store.get('pb-exam', { course: 'igcse', topics: [], d: 0, kind: 'all', n: 20 });
    if (pre) { st.course = pre.course; st.topics = [pre.id]; }
    function paint() {
      const C = COURSES[st.course], list = IDX[C.stage], groups = [];
      list.forEach((t) => { let g = groups.find((x) => x.s === t.s); if (!g) groups.push((g = { s: t.s, items: [] })); g.items.push(t); });
      const seg = (name, opts, val) => `<span><span class="lab">${name}</span><span class="seg" data-k="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(v) === String(val) ? 'on' : ''}">${l}</button>`).join('')}</span></span>`;
      app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › Exam prep</p>
        <div class="page-h"><p class="kicker">Practise · as many questions as you like</p><h1>Exam prep</h1><p class="read">Pick your topics and go. Questions come from a bank of exam-style questions with mark schemes, from Twistor’s practice questions with their worked solutions, and from generators that write new numbers every time, so you never run out. Written answers are marked against the mark scheme.</p></div>
        <div class="row"><span class="tabs">${Object.keys(COURSES).map((k) => `<a href="javascript:void 0" data-course="${k}" class="${k === st.course ? 'on' : ''}" style="--hue:${COURSES[k].hue}">${COURSES[k].name}</a>`).join('')}</span></div>
        <div class="opts-bar card">${seg('Level', [[0, 'Mixed'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']], st.d)}${seg('Kind', [['all', 'Everything'], ['calc', 'Calculations'], ['mc', 'Multiple choice'], ['exam', 'Exam-style']], st.kind)}${seg('How many', [[10, '10'], [20, '20'], [40, '40'], [0, 'Endless']], st.n)}</div>
        ${groups.map((g) => `<section style="--hue:${HUES[g.s]}"><div class="pick-h"><h2>${STRANDS[C.stage][g.s]}</h2><button class="btn" type="button" data-all="${g.s}">Select all</button></div>
          <ul class="chk">${g.items.map((t) => `<li><label><input type="checkbox" value="${t.id}" ${st.topics.includes(t.id) ? 'checked' : ''}><span>${esc(t.t)}</span></label></li>`).join('')}</ul></section>`).join('')}
        <div style="height:30px"></div></div>
        <div class="go-bar"><div class="wrap"><span class="small" id="nSel"></span><span class="row"><button class="btn" type="button" id="allT">All ${C.name} topics</button><button class="btn primary big" type="button" id="go">Start</button></span></div></div>`;
      const sync = () => { st.topics = [...app.querySelectorAll('.chk input:checked')].map((x) => x.value); document.getElementById('nSel').textContent = st.topics.length ? `${st.topics.length} topic${st.topics.length > 1 ? 's' : ''} chosen` : 'Choose at least one topic'; document.getElementById('go').disabled = !st.topics.length; };
      app.querySelectorAll('[data-course]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); if (st.course !== a.dataset.course) { st.course = a.dataset.course; st.topics = []; paint(); } }));
      app.querySelectorAll('.seg').forEach((s) => s.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = { Level: 'd', Kind: 'kind', 'How many': 'n' }[s.dataset.k]; st[k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; s.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); }));
      app.querySelectorAll('[data-all]').forEach((b) => b.addEventListener('click', () => { const box = b.closest('section').querySelectorAll('input'); const all = [...box].every((x) => x.checked); box.forEach((x) => { x.checked = !all; }); sync(); }));
      app.querySelectorAll('.chk input').forEach((x) => x.addEventListener('change', sync));
      document.getElementById('allT').addEventListener('click', () => { app.querySelectorAll('.chk input').forEach((x) => { x.checked = true; }); sync(); });
      document.getElementById('go').addEventListener('click', () => { store.set('pb-exam', st); location.hash = 'exam/run'; });
      sync();
    }
    paint();
    return null;

    function run() {
      const s = store.get('pb-exam', null);
      if (!s || !s.topics || !s.topics.length) { location.hash = 'exam'; return null; }
      app.innerHTML = A.loading();
      let alive = true;
      const stages = [...new Set(s.topics.map((id) => TOPIC[id] && TOPIC[id].stage).filter(Boolean))];
      loadFor(stages).then(() => { if (alive) go(); }).catch(() => { if (alive) app.innerHTML = A.loadErr('exam'); });
      function go() {
        const used = new Set(), log = [];
        let got = 0, max = 0, k = 0;
        const per = {};
        function next() {
          if (s.n && k >= s.n) return end();
          k++;
          // the topic with the fewest questions so far, with a little chance
          const topic = A.shuffle(s.topics).sort((a, b) => ((per[a] || { n: 0 }).n - (per[b] || { n: 0 }).n) + (Math.random() - 0.5) * 1.2)[0];
          const q = drawOne(topic, s, used);
          app.innerHTML = `<div class="wrap" style="padding-top:24px"><div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="stat"><span>Question <b>${k}</b>${s.n ? ' of ' + s.n : ''}</span><span>Marks <b>${got} / ${max}</b></span></span><span class="row"><a class="btn" href="#exam">Change topics</a><button class="btn" type="button" id="endBtn">Finish</button></span></div>
            ${s.n ? `<div class="progress"><i style="width:${((k - 1) / s.n) * 100}%"></i></div>` : ''}<div id="qh"></div><div class="next-row" id="nx"></div><div style="height:50px"></div></div>`;
          document.getElementById('endBtn').addEventListener('click', end);
          if (!q) { document.getElementById('qh').innerHTML = '<div class="card pad">No more questions for these choices. Try “Mixed” or more topics.</div>'; return; }
          render(document.getElementById('qh'), q, {
            onDone(g, m) {
              got += g; max += m; const p = (per[q.topic] = per[q.topic] || { g: 0, m: 0, n: 0 }); p.g += g; p.m += m; p.n++;
              log.push({ q, g, m });
              const nx = document.getElementById('nx');
              nx.innerHTML = `<button class="btn primary big" type="button">${s.n && k >= s.n ? 'See my results' : 'Next question →'}</button>`;
              const b = nx.querySelector('button'); b.addEventListener('click', next);
              setTimeout(() => { if (q.kind !== 'sq') b.focus({ preventScroll: true }); }, 50);
              const stat = app.querySelector('.stat'); if (stat) stat.innerHTML = `<span>Question <b>${k}</b>${s.n ? ' of ' + s.n : ''}</span><span>Marks <b>${got} / ${max}</b></span>`;
            }
          });
          window.scrollTo(0, 0);
        }
        function end() {
          const rows = Object.keys(per).map((id) => ({ id, ...per[id], pc: per[id].m ? per[id].g / per[id].m : 0 })).sort((a, b) => a.pc - b.pc);
          const pc = max ? Math.round((100 * got) / max) : 0;
          app.innerHTML = `<div class="wrap"><div class="finish"><p class="kicker">Exam prep</p><div class="big-n">${pc}%</div><h1>${got} of ${max} marks</h1><p class="read">${log.length} question${log.length === 1 ? '' : 's'}</p></div>
            ${rows.length ? `<h2 class="sec">By topic, weakest first</h2><ul class="picks">${rows.map((r) => `<li><a class="card" href="#v/${r.id}">${esc(TOPIC[r.id].t)} <span class="small">${r.g}/${r.m} marks · watch the lesson →</span></a></li>`).join('')}</ul>` : ''}
            <div class="next-row" style="justify-content:center"><a class="btn primary big" href="#exam/run" id="again">Another set</a><a class="btn big" href="#exam">Change topics</a></div><div style="height:60px"></div></div>`;
          document.getElementById('again').addEventListener('click', (e) => { e.preventDefault(); A.render(); });
          window.scrollTo(0, 0);
        }
        next();
      }
      return () => { alive = false; };
    }
  };

  /* ================= Level test =================
     15 questions from five bands: basics, IGCSE, IGCSE Extended / early A Level, A Level, Olympiad. Each question is drawn at random
     (from every topic in its band and every kind of question), so no two tests are alike. Ability θ moves up after a
     right answer and down after a wrong one, by how surprising it was, and the next band is the one nearest θ. */
  const LEVELS = [
    { at: -Infinity, label: 'Getting started', course: 'igcse', say: 'Start at the beginning of IGCSE. The first topics build everything else.' },
    { at: 0.8, label: 'IGCSE', course: 'igcse', say: 'You know the basics. Work through IGCSE, starting with the topics you missed.' },
    { at: 1.7, label: 'Ready for A Level', course: 'alevel', say: 'Your IGCSE is solid. Start A Level, and fill the IGCSE gaps below.' },
    { at: 2.4, label: 'A Level', course: 'alevel', say: 'Strong. Go straight to the A Level topics you missed.' },
    { at: 3.15, label: 'Olympiad', course: 'olympiad', say: 'Excellent. Your A Level physics is secure: stretch yourself with the Olympiad course, and pick up any A Level topics you missed.' }
  ];
  const BAND_B = [0.2, 1.1, 1.9, 2.7, 3.5], N_Q = 15;
  PB.level = function () {
    const A = X(), { esc, store, TOPIC, COURSES, IDX, app } = A;
    document.title = 'Level test · Physics Bites';
    const lv = store.get('pb-level', null);
    app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › Level test</p><div class="page-h"><p class="kicker">Find your level</p><h1>Level test</h1>
      <p class="read">${N_Q} questions, drawn at random from thousands, so every test is different. They get harder when you are right and easier when you are not. Some ask for a number: type it with its unit. Tap “I don’t know” rather than guess. About 8 minutes.</p>
      ${lv ? `<p class="read" style="margin-top:10px">Last time: <b>${esc(lv.label)}</b> (${lv.right}/${lv.of} right).</p>` : ''}</div>
      <button class="btn primary big" type="button" id="go">Start the test</button><div style="height:80px"></div></div>`;
    let alive = true;
    document.getElementById('go').addEventListener('click', () => {
      app.innerHTML = A.loading();
      Promise.all([loadFor(['gcse', 'alevel', 'olympiad']), A.needKs3()]).then(([, k3]) => { if (alive) runL(k3); }).catch(() => { if (alive) app.innerHTML = A.loadErr('level'); });
    });
    function draw(band, used, k3) {
      const gc = IDX.gcse.map((t) => t.id), al = IDX.alevel.map((t) => t.id), ol = (IDX.olympiad || []).map((t) => t.id);
      for (let i = 0; i < 20; i++) {
        let q = null;
        if (band === 0) { const x = Math.random() < 0.6 ? pick(k3) : null; q = x ? Object.assign(fromCq(x, ''), { topic: x.id, d: 1 }) : drawOne(pick(gc), { d: 1, kind: 'mc' }, used); }
        else if (band === 1) q = drawOne(pick(gc), { d: Math.random() < 0.5 ? 1 : 2 }, used);
        else if (band === 2) q = Math.random() < 0.5 ? drawOne(pick(gc), { d: 3 }, used) : drawOne(pick(al), { d: 1 }, used);
        else if (band === 3 || !ol.length) q = drawOne(pick(al), { d: Math.random() < 0.5 ? 2 : 3 }, used);
        else q = drawOne(pick(ol), { d: Math.random() < 0.5 ? 1 : 2 }, used);
        if (!q || q.kind === 'sq' || used.has('L:' + q.key)) continue;
        used.add('L:' + q.key); q.band = band; return q;
      }
      return null;
    }
    function runL(k3) {
      let theta = 1.0;
      const asked = [], used = new Set(), topicsSeen = new Set();
      function show() {
        let band = 0, best = 9; BAND_B.forEach((b, i) => { if (Math.abs(b - theta) < best) { best = Math.abs(b - theta); band = i; } });
        let q = null; for (let i = 0; i < 6 && !q; i++) { const c = draw(band, used, k3); if (c && !topicsSeen.has(c.topic)) q = c; else if (i === 5) q = c; }
        if (!q) return result();
        topicsSeen.add(q.topic);
        app.innerHTML = `<div class="wrap" style="padding-top:24px"><p class="q-n">Question ${asked.length + 1} of ${N_Q}</p><div class="progress"><i style="width:${(asked.length / N_Q) * 100}%"></i></div><div id="qh"></div><div style="height:60px"></div></div>`;
        render(document.getElementById('qh'), q, {
          reveal: false, idk: true, head: '',
          onDone(g, m, det) {
            const right = g === m;
            const p = 1 / (1 + Math.exp(-1.6 * (theta - BAND_B[q.band])));
            const kf = asked.length < 5 ? 1.1 : asked.length < 10 ? 0.7 : 0.45;
            theta += kf * ((right ? 1 : 0) - p);
            asked.push({ q, right, det });
            setTimeout(() => { if (alive) (asked.length >= N_Q ? result() : show()); }, 280);
          }
        });
        window.scrollTo(0, 0);
      }
      function result() {
        const right = asked.filter((x) => x.right).length;
        let li = 0; LEVELS.forEach((L, i) => { if (theta >= L.at) li = i; });
        const L = LEVELS[li], d = A.done(), start = [];
        const add = (id) => { if (TOPIC[id] && !start.includes(id) && start.length < 3) start.push(id); };
        const missed = asked.filter((x) => !x.right);
        missed.filter((x) => TOPIC[x.q.topic] && TOPIC[x.q.topic].course === L.course).forEach((x) => add(x.q.topic));
        missed.forEach((x) => add(x.q.topic));
        IDX[COURSES[L.course].stage].forEach((t) => { if (!d[t.id]) add(t.id); });
        store.set('pb-level', { theta, label: L.label, course: L.course, start, right, of: asked.length, at: Date.now() });
        const bandName = ['Basics', 'IGCSE', 'IGCSE+', 'A Level', 'Olympiad'];
        app.innerHTML = `<div class="wrap">
          <div class="finish"><p class="kicker">Your level</p><h1>${L.label}</h1><p class="read">${right} of ${asked.length} right</p></div>
          <div class="scale" aria-hidden="true">${LEVELS.map((x, i) => `<div class="${i === li ? 'on' : ''}">${x.label}</div>`).join('')}</div>
          <p class="read" style="margin-top:18px">${L.say}</p>
          ${start.length ? '<h2 class="sec">Start with these</h2>' : ''}
          <ul class="picks">${start.map((id) => `<li><a class="card" href="#v/${id}">${esc(TOPIC[id].t)} <span class="small">${COURSES[TOPIC[id].course].name} · watch the lesson →</span></a></li>`).join('')}</ul>
          <h2 class="sec">Your answers</h2>
          ${asked.map((x, i) => {
            const q = x.q, your = q.kind === 'mc' ? (x.det.chosen < 0 ? 'You said you didn’t know.' : 'You said: ' + q.opts[x.det.chosen]) : x.det.idk ? 'You said you didn’t know.' : 'You said: ' + esc(x.det.answer || '');
            const ans = q.kind === 'mc' ? q.opts[q.k] : esc(PB.sf(q.n, 3) + (q.u ? ' ' + q.u : ''));
            return `<details class="rev card"><summary><span class="mark ${x.right ? 'ok' : 'no'}">${x.right ? '✓' : '✗'}</span> ${i + 1}. ${q.html} <span class="small">(${bandName[q.band]})</span></summary>
              <p>${your}</p>${x.right ? '' : `<p><b>Answer:</b> ${ans}</p>`}${q.steps ? `<ol>${q.steps.map((s) => `<li>${s}</li>`).join('')}</ol>` : ''}${q.why ? `<p class="small">${q.why}</p>` : ''}</details>`;
          }).join('')}
          <div class="next-row" style="flex-direction:column">${start[0] ? `<a class="btn primary big wide" href="#v/${start[0]}">Start: ${esc(TOPIC[start[0]].t)} →</a>` : ''}<a class="btn wide" href="#${L.course}">See all ${COURSES[L.course].name} topics</a><a class="btn wide" href="#level" id="again">Take another test</a></div><div style="height:60px"></div>
        </div>`;
        document.getElementById('again').addEventListener('click', (e) => { e.preventDefault(); A.render(); });
        window.scrollTo(0, 0);
      }
      show();
    }
    return () => { alive = false; };
  };

  /* ================= Practice =================
     #practice              pick a course, then a topic (with how many questions each has and how many you have done)
     #practice/<topic>      every question of that topic in turn: Twistor's practice questions, the exam-style bank and the
                            quick questions, easiest first, each with its worked solution or mark scheme. Filter by level
                            and kind; results are kept in this browser (pb-pq: question key -> [marks, out of]; pb-pq-t: topic -> questions tried, which the Fresh Planner reads). */
  function topicQs(t) {
    const D = (window.PB_DATA[t.stage] || {})[t.id] || { qs: [] }, B = (window.PB_BANK[t.stage] || {})[t.id] || [], P = ((window.PB_PQ || {})[t.stage] || {})[t.id] || [];
    const all = [].concat(
      P.map((x) => fromPq(x, t.id)),
      (D.qs || []).map((x) => fromCq(x, t.id)),
      B.map((x) => fromBank(x, t.id))
    ).filter(Boolean);
    const seen = new Set();
    return all.filter((q) => (seen.has(q.key) ? false : seen.add(q.key))).map((q, i) => Object.assign(q, { i })).sort((a, b) => (a.d - b.d) || (a.i - b.i));
  }
  const kindOf = (q) => (q.kind === 'mc' ? 'mc' : q.kind === 'num' || (q.kind === 'sq' && q.parts.every((p) => p.ns)) ? 'calc' : 'written');
  PB.practice = function (arg) {
    const A = X(), { esc, store, TOPIC, COURSES, STRANDS, HUES, IDX, app } = A;
    const mine = () => store.get('pb-pq', {});
    const t = TOPIC[arg];
    if (!t) return list();
    return topic(t);

    function list() {
      document.title = 'Practice · Physics Bites';
      const st = store.get('pb-pq-course', 'igcse'), C = COURSES[COURSES[st] ? st : 'igcse'];
      const course = COURSES[st] ? st : 'igcse';
      app.innerHTML = A.loading();
      let alive = true;
      loadFor([C.stage]).then(() => { if (alive) paint(); }).catch(() => { if (alive) app.innerHTML = A.loadErr('practice'); });
      function paint() {
        const M = mine(), groups = [];
        IDX[C.stage].forEach((x) => { const tt = TOPIC[x.id]; let g = groups.find((y) => y.s === x.s); if (!g) groups.push((g = { s: x.s, items: [] })); g.items.push(tt); });
        let total = 0;
        const card = (tt) => {
          const qs = topicQs(tt), done = qs.filter((q) => M[q.key]).length, right = qs.filter((q) => M[q.key] && M[q.key][0] === M[q.key][1]).length; total += qs.length;
          return `<li><a class="card" href="#practice/${tt.id}"><span class="n">Topic ${tt.n}</span><span class="t">${esc(tt.t)}</span><span class="m"><span>${qs.length} questions</span>${done ? `<span>${done} done · ${right} right</span>` : ''}</span>${qs.length ? `<span class="meter"><i style="width:${(100 * done) / qs.length}%"></i></span>` : ''}</a></li>`;
        };
        const body = groups.map((g) => `<section class="group" style="--hue:${HUES[g.s] || 'var(--accent)'}"><h2>${STRANDS[C.stage][g.s] || g.s}</h2><ul class="tgrid">${g.items.map(card).join('')}</ul></section>`).join('');
        app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › Practice</p>
          <div class="page-h"><p class="kicker">Practice · topic by topic</p><h1>Practice</h1><p class="read">Every question for a topic, one at a time, easiest first: the practice questions from Twistor, the exam-style questions and the quick questions, each with its worked solution or mark scheme. ${total} questions in ${C.name}.</p></div>
          <div class="row" style="margin-bottom:18px"><span class="tabs">${Object.keys(COURSES).map((k) => `<a href="javascript:void 0" data-course="${k}" class="${k === course ? 'on' : ''}" style="--hue:${COURSES[k].hue}">${COURSES[k].name}</a>`).join('')}</span></div>
          ${body}<div style="height:50px"></div></div>`;
        app.querySelectorAll('[data-course]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); store.set('pb-pq-course', a.dataset.course); A.render(); }));
      }
      return () => { alive = false; };
    }

    function topic(t) {
      document.title = t.t + ' · Practice · Physics Bites';
      store.set('pb-pq-course', t.course);
      app.innerHTML = A.loading();
      let alive = true;
      loadFor([t.stage]).then(() => { if (alive) go(); }).catch(() => { if (alive) app.innerHTML = A.loadErr('practice/' + t.id); });
      function go() {
        const ALL = topicQs(t), f = store.get('pb-pq-f', { d: 0, k: 'all' });
        let L = [], i = 0;
        const apply = () => { L = ALL.filter((q) => (!f.d || q.d === f.d) && (f.k === 'all' || kindOf(q) === f.k)); if (!L.length) { f.d = 0; f.k = 'all'; L = ALL.slice(); } };
        apply();
        { const M = mine(), first = L.findIndex((q) => !M[q.key]); i = first < 0 ? 0 : first; }
        const seg = (name, key, opts) => `<span><span class="lab">${name}</span><span class="seg" data-f="${key}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(v) === String(f[key]) ? 'on' : ''}">${l}</button>`).join('')}</span></span>`;
        app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › <a href="#practice">Practice</a> › ${esc(COURSES[t.course].name)}</p>
          <div class="page-h"><p class="kicker">Practice · Topic ${t.n}</p><h1>${esc(t.t)}</h1></div>
          <div class="opts-bar card">${seg('Level', 'd', [[0, 'All'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']])}${seg('Kind', 'k', [['all', 'All'], ['calc', 'Calculations'], ['written', 'Written'], ['mc', 'Multiple choice']])}</div>
          <div class="pq-nav"><button class="btn" type="button" data-go="-1" aria-label="Previous question">←</button><span class="pq-dots" id="dots"></span><button class="btn" type="button" data-go="1" aria-label="Next question">→</button></div>
          <div id="qh"></div><div class="next-row" id="nx"></div>
          <div class="row" style="margin:6px 0 60px"><a class="btn" href="#t/${t.id}">The topic’s notes</a><a class="btn" href="#v/${t.id}">Watch the lesson</a></div></div>`;
        const dots = () => {
          const M = mine();
          document.getElementById('dots').innerHTML = `<span class="pq-at">Question <b>${i + 1}</b> of ${L.length}</span><span class="pq-row">${L.map((q, j) => { const r = M[q.key]; return `<button type="button" data-j="${j}" class="pq-d${j === i ? ' on' : ''}${r ? (r[0] === r[1] ? ' ok' : r[0] ? ' part' : ' no') : ''}" aria-label="Question ${j + 1}"></button>`; }).join('')}</span>`;
        };
        function show() {
          dots();
          const q = L[i], M = mine(), prev = M[q.key], nx = document.getElementById('nx');
          nx.innerHTML = '';
          render(document.getElementById('qh'), q, {
            head: prev ? `<span class="small">Done before: ${prev[0]} / ${prev[1]}</span>` : '',
            onDone(g, m) {
              const S = mine(); if (!S[q.key]) { const T = store.get('pb-pq-t', {}); T[t.id] = (T[t.id] || 0) + 1; store.set('pb-pq-t', T); } S[q.key] = [g, m]; store.set('pb-pq', S); dots();
              nx.innerHTML = i < L.length - 1 ? '<button class="btn primary big" type="button">Next question →</button>' : `<a class="btn primary big" href="#practice">All done: back to the topics</a>`;
              const b = nx.querySelector('button'); if (b) { b.addEventListener('click', () => { i++; show(); window.scrollTo(0, 0); }); setTimeout(() => { if (q.kind !== 'sq') b.focus({ preventScroll: true }); }, 50); }
            }
          });
        }
        app.querySelector('.pq-nav').addEventListener('click', (e) => {
          const b = e.target.closest('[data-go],[data-j]'); if (!b) return;
          i = b.dataset.j != null ? +b.dataset.j : Math.min(L.length - 1, Math.max(0, i + +b.dataset.go)); show();
        });
        app.querySelectorAll('[data-f]').forEach((s) => s.addEventListener('click', (e) => {
          const b = e.target.closest('button'); if (!b) return; const k = s.dataset.f; f[k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v;
          s.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); store.set('pb-pq-f', f); apply(); i = 0; show();
        }));
        show();
      }
      return () => { alive = false; };
    }
  };
})();
