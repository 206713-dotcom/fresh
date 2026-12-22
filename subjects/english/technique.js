/* Exam technique (subjects/english/technique.html): one lesson per question part of Cambridge IGCSE First Language
   English 0500 (2027–2029), from technique/*.json (format in technique/FORMAT.md).
   Routes: #  (all lessons)  #p/<paper>  #l/<id>
   Progress, in this browser only: localStorage "fresh-english-0500:technique"
     { done: {id: ms}, best: {id: right of 4}, draft: {id: text} }
   A lesson is done when its Check yourself gets 3 or 4 right (or the student marks it done). The Fresh Planner reads
   `done` to tick English Language sessions (planner-links.js), and a first pass earns GIS Points once per lesson. */
(() => {
  'use strict';
  const S = window.Studio, A = window.EnglishArt;   // look.js and look-art.js: the bar, the drawings and which one each lesson has
  const FILES = ['p1a', 'p1b', 'p2a', 'p2b'], V = '3';
  const KEY = 'fresh-english-0500:technique';
  const PAPER = {
    1: { name: 'Paper 1 · Reading', blurb: '2 hours · 80 marks · three texts, four questions of 20 marks' },
    2: { name: 'Paper 2 · Directed writing and composition', blurb: '2 hours · 80 marks · directed writing (40) and one composition (40)' },
    0: { name: 'Accuracy in both papers', blurb: 'Spelling, punctuation and grammar: the marks you keep by being careful' },
  };
  const TASK = { comprehension: 'Comprehension', summary: 'Summary', attitude: 'Writer’s attitude', 'short-language': 'Short language questions', language: 'Writer’s effects', extended: 'Extended response', directed: 'Directed writing', evaluation: 'Evaluating ideas', descriptive: 'Descriptive writing', narrative: 'Narrative writing' };
  const root = document.getElementById('xt');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const paras = (s) => String(s || '').split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;

  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return Object.assign({ done: {}, best: {}, draft: {} }, v && typeof v === 'object' ? v : {}); } catch { return { done: {}, best: {}, draft: {} }; } };
  const save = (f) => { const s = read(); f(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* not saved */ } return s; };

  let ALL = [];
  const byId = (id) => ALL.find((l) => l.id === id);
  const ofPaper = (p) => ALL.filter((l) => l.paper === p);

  const look = (l) => S.LESSON[l.id] || ['all', 'clock'];
  function card(l, s) {
    return `<a class="xt-card${s.done[l.id] ? ' is-done' : ''}${/overview/.test(l.id) ? ' is-wide' : ''}" data-part="${look(l)[0]}" href="#l/${esc(l.id)}"><span class="ls-pic">${A.tile(look(l)[1], look(l)[2], true)}</span><span class="xt-q">${esc(l.q)}</span><b>${esc(l.title)}</b><small>${esc(l.marks)}</small>${s.done[l.id] ? '<i aria-label="done">✓</i>' : ''}</a>`;
  }
  function home(only) {
    const s = read(), papers = only != null ? [only] : [1, 2, 0];
    const done = ALL.filter((l) => s.done[l.id]).length;
    delete root.dataset.part;
    root.innerHTML = `<header class="ls-band is-scene" data-part="all"><div class="ls-in"><div class="ls-txt xt-head"><p class="ls-k">Cambridge IGCSE 0500 · 2027–2029</p>
      <h1>${only != null ? esc(PAPER[only].name) : 'Exam technique, part by part'}</h1>
      <p>${only != null ? esc(PAPER[only].blurb) + '.' : 'What each question part is really asking, a method you can follow under time, an annotated model answer, the mistakes that cost marks, and a short check.'}</p>
      <p class="ls-done"><span class="ls-meter" aria-hidden="true">${ALL.map((l) => `<i data-part="${look(l)[0]}"${s.done[l.id] ? ' class="is-on"' : ''}></i>`).join('')}</span><b>${done} of ${ALL.length} lessons done</b></p></div><div class="ls-art" data-scene="learn"></div></div></header>
      <div class="ls-in"><nav class="ls-seg xt-tabs" aria-label="Exam technique">${[['', 'All lessons'], ['p/1', 'Paper 1'], ['p/2', 'Paper 2'], ['p/0', 'Accuracy']].map(([h, n]) => `<a href="#${h}"${h === (only != null ? `p/${only}` : '') ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      ${papers.map((p) => `<section class="xt-paper${only != null ? ' is-only' : ''}">${only != null ? '' : `<div class="xt-ptop"><h2>${esc(PAPER[p].name)}</h2><span>${esc(PAPER[p].blurb)}</span></div>`}
        <div class="xt-grid">${ofPaper(p).map((l) => card(l, s)).join('')}</div></section>`).join('')}</div>`;
    S.fill(root);
  }

  function lesson(l) {
    const s = read(), list = ofPaper(l.paper), k = list.indexOf(l), next = list[k + 1] || ALL[ALL.indexOf(l) + 1];
    const draft = s.draft[l.id] || '';
    const [part, art, arg] = look(l);
    root.dataset.part = part;
    root.innerHTML = `<header class="ls-band"><div class="ls-in"><div class="ls-txt xt-lhead"><p class="ls-k">${esc(PAPER[l.paper].name)} · ${esc(l.q)}</p><h1 tabindex="-1">${esc(l.title)}</h1>
          <p class="xt-chips"><span>${esc(l.marks)}</span><span>${esc(l.time)}</span>${s.done[l.id] ? '<span class="is-ok">Done ✓</span>' : ''}</p></div><div class="ls-art">${A.alone(art, arg)}</div></div></header>
      <div class="xt-lesson ls-in">
      <aside class="xt-rail" aria-label="${esc(PAPER[l.paper].name)}"><h4><a href="#p/${l.paper}">${esc(PAPER[l.paper].name)}</a></h4>
        ${list.map((x) => `<a href="#l/${esc(x.id)}" class="${x === l ? 'is-on' : ''}${s.done[x.id] ? ' is-done' : ''}"${x === l ? ' aria-current="page"' : ''} data-part="${look(x)[0]}"><span>${esc(x.q)}</span><span>${esc(x.title)}</span></a>`).join('')}</aside>
      <article class="xt-body">
        <section class="xt-sec"><h2>What it tests</h2><p class="xt-lead">${esc(l.tests)}</p>
          <p class="xt-sub">How the question is usually worded</p><ul class="xt-asks">${l.asks.map((a) => `<li>“${esc(a)}”</li>`).join('')}</ul></section>
        <section class="xt-sec"><h2>The method</h2><ol class="xt-steps">${l.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></section>
        ${l.text ? `<section class="xt-sec"><h2>The text</h2><figure class="xt-text"><figcaption><b>${esc(l.text.title)}</b>${l.text.kind ? `<span>${esc(l.text.kind)}</span>` : ''}</figcaption>${paras(l.text.body)}</figure></section>` : ''}
        <section class="xt-sec"><h2>A model answer, annotated</h2><p class="xt-qbox"><b>Question</b>${esc(l.question)}</p>
          <ol class="xt-model">${l.model.map((m) => `<li><p>${esc(m.line)}</p><small>${esc(m.note)}</small></li>`).join('')}</ol></section>
        <section class="xt-sec"><h2>Not this, write this</h2><div class="xt-weak">${l.weak.map((w) => `<div class="xt-w"><p class="xt-not"><b>Not this</b>${esc(w.not)}</p><p class="xt-yes"><b>Write this</b>${esc(w.write)}</p><small>${esc(w.why)}</small></div>`).join('')}</div></section>
        <section class="xt-sec"><h2>What earns the marks</h2><ul class="xt-earns">${l.earns.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></section>
        <section class="xt-sec xt-try"><h2>Your turn</h2><p class="xt-qbox"><b>Try it</b>${esc(l.tryit.question)}</p>
          <label class="xt-sr" for="xt-draft">Your answer</label><textarea id="xt-draft" rows="7" placeholder="Write your answer here. It is kept in this browser.">${esc(draft)}</textarea>
          <p class="xt-count" aria-live="polite">${words(draft)} words</p>
          <p class="xt-sub">Check your answer</p><ul class="xt-check">${l.tryit.checklist.map((c, i) => `<li><label><input type="checkbox" data-tick="${i}"> ${esc(c)}</label></li>`).join('')}</ul>
          <details class="xt-sample"><summary>Show a sample answer</summary><div>${paras(l.tryit.sample)}</div></details>
          ${l.practice ? `<p class="xt-more">More like this: <a href="desk.html#t/${esc(l.practice)}">${esc(TASK[l.practice] || 'Exam practice')} on the Practice Desk</a>, marked against the mark scheme.</p>` : ''}</section>
        <section class="xt-sec xt-quiz"><h2>Check yourself</h2><p class="xt-sub">Get three of four right and this lesson is marked done.</p>
          ${l.check.map((c, i) => `<div class="xt-mcq" data-i="${i}"><p>${i + 1}. ${esc(c.q)}</p><div class="xt-opts">${c.options.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="xt-why" hidden>${esc(c.why)}</p></div>`).join('')}
          <p class="xt-score" aria-live="polite"></p><button type="button" class="xt-btn ghost" data-retry hidden>Try again</button></section>
        <nav class="xt-next">${s.done[l.id] ? '' : '<button type="button" class="xt-btn ghost" data-done>Mark this lesson done</button>'}${next ? `<a class="xt-btn" href="#l/${esc(next.id)}">Next: ${esc(next.q)} · ${esc(next.title)} →</a>` : `<a class="xt-btn" href="#">All lessons</a>`}</nav>
      </article></div>`;

    const ta = root.querySelector('#xt-draft'), cnt = root.querySelector('.xt-count');
    let t = 0;
    ta.addEventListener('input', () => { cnt.textContent = `${words(ta.value)} words`; clearTimeout(t); t = setTimeout(() => save((x) => { if (ta.value.trim()) x.draft[l.id] = ta.value.slice(0, 6000); else delete x.draft[l.id]; }), 400); });
    const answered = new Map();
    root.querySelector('.xt-quiz').addEventListener('click', (e) => {
      if (e.target.closest('[data-retry]')) { answered.clear(); root.querySelectorAll('.xt-mcq').forEach((q) => { q.querySelectorAll('button').forEach((b) => { b.disabled = false; delete b.dataset.r; }); q.querySelector('.xt-why').hidden = true; }); root.querySelector('.xt-score').textContent = ''; delete root.querySelector('.xt-score').dataset.r; e.target.hidden = true; return; }
      const b = e.target.closest('.xt-opts button'); if (!b) return;
      const q = b.closest('.xt-mcq'), i = +q.dataset.i, j = +b.dataset.j, c = l.check[i];
      if (answered.has(i)) return;
      answered.set(i, j === c.answer);
      q.querySelectorAll('button').forEach((x) => { x.disabled = true; if (+x.dataset.j === c.answer) x.dataset.r = 'right'; else if (x === b) x.dataset.r = 'wrong'; });
      q.querySelector('.xt-why').hidden = false;
      if (answered.size === l.check.length) {
        const got = [...answered.values()].filter(Boolean).length, pass = got >= 3, first = pass && !read().done[l.id];
        save((x) => { x.best[l.id] = Math.max(got, x.best[l.id] || 0); if (pass) x.done[l.id] = x.done[l.id] || Date.now(); });
        root.querySelector('.xt-score').dataset.r = pass ? 'right' : 'wrong';
        root.querySelector('.xt-score').textContent = `${got} out of 4. ${got === 4 ? 'Full marks.' : pass ? 'Good: this lesson is marked done.' : 'Reread the method and the model, then try again.'}`;
        root.querySelector('[data-retry]').hidden = false;
        if (first) { root.querySelector('[data-done]')?.remove(); points(l); }
      }
    });
    root.querySelector('[data-done]')?.addEventListener('click', (e) => { save((x) => { x.done[l.id] = x.done[l.id] || Date.now(); }); e.target.remove(); });
    root.querySelector('h1').focus({ preventScroll: true });
    const on = root.querySelector('.xt-rail .is-on'), rail = root.querySelector('.xt-rail');
    if (on && rail.scrollWidth > rail.clientWidth) rail.scrollLeft = on.offsetLeft - rail.offsetLeft - 12;   // phones: the rail shows this lesson
  }
  // GIS Points: once per lesson, the first time its Check yourself is passed
  function points(l) { try { window.FreshPoints?.earn('First Language English', 5, `Exam technique: ${l.q} ${l.title}`, `technique:${l.id}`); } catch { /* points are a bonus */ } }

  function route() {
    const h = location.hash.slice(1);
    let m;
    if ((m = /^l\/([\w-]+)$/.exec(h)) && byId(m[1])) lesson(byId(m[1]));
    else if ((m = /^p\/([012])$/.exec(h))) home(+m[1]);
    else home(null);
    scrollTo(0, 0);
  }
  Promise.all(FILES.map((f) => fetch(`technique/${f}.json?v=${V}`).then((r) => (r.ok ? r.json() : [])).catch(() => [])))
    .then((lists) => { ALL = lists.flat().filter((l) => l && l.id); if (!ALL.length) { root.innerHTML = '<p class="xt-loading">The lessons could not be loaded. Check your connection and reload.</p>'; return; } route(); });
  addEventListener('hashchange', route);
})();
