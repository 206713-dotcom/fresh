/* Lessons (subjects/english/technique.html): one lesson per question part of Cambridge IGCSE First Language English 0500
   (2027–2029), from technique/*.json (format in technique/FORMAT.md). Which topic and paper each belongs to is in site.js.
   Routes: #  (every lesson)  #p/<paper>  #q/<topic>  #l/<id>
   Progress, in this browser only: localStorage "fresh-english-0500:technique"
     { done: {id: ms}, best: {id: right of 4}, draft: {id: text} };  "last-open" is what the first page carries on with
   A lesson is done when its Check yourself gets 3 or 4 right (or the student marks it done). The Fresh Planner reads
   `done` to tick English Language sessions (planner-links.js), and a first pass earns GIS Points once per lesson. */
(() => {
  'use strict';
  const S = window.Studio, { esc, PAPERS } = S;
  const FILES = ['p1a', 'p1b', 'p2a', 'p2b'], V = '3';
  const KEY = 'fresh-english-0500:technique';
  const root = document.getElementById('xt');
  const paras = (s) => String(s || '').split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const label = (t) => (t.id === 'spag' ? '' : t.q + ' · ');

  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return Object.assign({ done: {}, best: {}, draft: {} }, v && typeof v === 'object' ? v : {}); } catch { return { done: {}, best: {}, draft: {} }; } };
  const save = (f) => { const s = read(); f(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* not saved */ } return s; };

  let ALL = [];
  const byId = (id) => ALL.find((l) => l.id === id);
  const topicCode = (x) => { const o = S.topicOf(x); return o.id === 'spag' ? '' : o.q === 'Start' ? 'Start' : o.q.replace(')–(', '–'); };
  /* ---- a paper (a stage of the course), or every lesson ---- */
  function paper(p) {
    const s = read(), P = p === null ? { name: 'All lessons', title: 'All lessons', line: 'A lesson for every question on both papers: the method, a model answer and a short check.', art: ['book'] } : PAPERS[p];
    const topics = p === null ? S.TOPICS : S.ofPaper(p).concat(p ? S.ofPaper(0) : []);
    const own = p === null ? S.ORDER : S.ofPaper(p).flatMap((t) => t.lessons);
    root.className = 'page'; root.dataset.part = p ? `p${p}start` : p === 0 ? 'spag' : 'p2narr';
    root.innerHTML = `<div class="stage-head">${S.crumbs([P.name])}<header class="page-head has-qa">${S.band(P.art)}<p class="kicker">Cambridge IGCSE 0500</p><h1 tabindex="-1">${P.title}</h1><p>${P.line}</p>
        ${p ? `<p class="hm-row">${S.chip('Exam guide', 'english-language.html#course-guide')}${S.chip('Sit a mock paper', 'english-language.html#paper-mocks')}</p>` : ''}</header>
        <p class="stage-meta">${S.meter(own.filter((l) => s.done[l]).length, own.length, 'lessons done')}</p></div>
      ${topics.map(S.topicBlock).join('')}`;
    S.mark(p ? `paper-${p}` : '');
  }

  /* ---- a question part ---- */
  function topicPage(t) {
    const s = read(), P = PAPERS[t.paper], list = S.TOPICS, k = list.indexOf(t), prev = list[k - 1], next = list[k + 1], n = S.tasksOf(t.id).length;
    root.className = 'page'; root.dataset.part = t.id;
    const step = (x, word, cls = '') => (x ? `<a class="${cls}" href="#q/${x.id}"><small>${word}</small><b>${label(x)}${x.name}</b></a>` : '<span></span>');
    root.innerHTML = `${S.crumbs([P.name, `#p/${t.paper}`], [t.name])}
      <header class="page-head has-qa">${S.band(t.art)}<p class="kicker">${P.name}${t.id === 'spag' ? '' : ` · ${t.q}`} · ${t.marks}</p><h1 tabindex="-1">${t.name}</h1><p>${t.lessons.length > 1 ? `${t.lessons.length} lessons. Work through them in order${n ? ', then practise' : ''}.` : `One lesson${n ? ', then practise' : ''}.`}</p></header>
      <div class="cards">${t.lessons.map(byId).filter(Boolean).map((l, i) => `<a class="lcard panel" href="#l/${l.id}">${S.pic(S.artOf(l.id))}<div class="lcard-top"><b>${i + 1}</b>${s.done[l.id] ? S.tick(true) + '<span class="sr">Done</span>' : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.tests)}</p>
        <ul>${l.asks.slice(0, 4).map((a) => `<li>${esc(a)}</li>`).join('')}</ul><div class="lcard-foot"><span>${esc(l.marks)}</span><span>${esc(l.time)}</span></div></a>`).join('')}</div>
      ${n ? `<div class="resume panel"><div><p class="kicker">Practise ${t.q} on the desk</p><b>${n} original tasks with mark schemes and model answers · ${S.marked(t.id)} marked</b></div><a class="btn" href="desk.html#p/${t.id}">Open the tasks ${S.svg(S.ICON.go)}</a></div>` : ''}
      <nav class="lect-nav" aria-label="Other topics">${step(prev, 'Previous topic')}${step(next, 'Next topic', 'is-next')}</nav>`;
    S.mark(t.paper ? `paper-${t.paper}` : '');
  }

  /* ---- a lesson: the paper's lessons on the left, the sheet, its sections on the right ---- */
  function lesson(l) {
    const s = read(), t = S.topicOf(l.id), P = PAPERS[t.paper], k = S.ORDER.indexOf(l.id), next = S.ORDER[k + 1], prev = S.ORDER[k - 1];
    const draft = s.draft[l.id] || '', short = (x) => x.q.replace('(a)–(c)', '(a–c)');
    S.put('last-open', 'l/' + l.id);
    root.className = 'lecture'; root.dataset.part = t.id;
    const secs = [
      ['How it is asked', `<p class="xt-sub">How the question is usually worded</p><ul class="xt-asks">${l.asks.map((a) => `<li>${/^(Q\d|Question|Section|Any task|Accuracy|The top)/.test(a) ? esc(a) : `“${esc(a)}”`}</li>`).join('')}</ul>`],
      ['The method', `<ol class="xt-steps">${l.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`],
      l.text && ['The text', `<figure class="xt-text"><figcaption><b>${esc(l.text.title)}</b>${l.text.kind ? `<span>${esc(l.text.kind)}</span>` : ''}</figcaption>${paras(l.text.body)}</figure>`],
      ['A model answer, annotated', `<p class="xt-qbox"><b>Question</b>${esc(l.question)}</p><ol class="xt-model">${l.model.map((m) => `<li><p>${esc(m.line)}</p><small>${esc(m.note)}</small></li>`).join('')}</ol>`],
      ['Not this, write this', `<div class="xt-weak">${l.weak.map((w) => `<div class="xt-w"><p class="xt-not"><b>Not this</b>${esc(w.not)}</p><p class="xt-yes"><b>Write this</b>${esc(w.write)}</p><small>${esc(w.why)}</small></div>`).join('')}</div>`],
      ['What earns the marks', `<ul class="xt-earns">${l.earns.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`],
      ['Your turn', `<p class="xt-qbox"><b>Try it</b>${esc(l.tryit.question)}</p>
          <label class="sr" for="xt-draft">Your answer</label><textarea id="xt-draft" rows="7" placeholder="Write your answer here. It is kept in this browser.">${esc(draft)}</textarea>
          <p class="xt-count" aria-live="polite">${words(draft)} words</p>
          <p class="xt-sub">Check your answer</p><ul class="xt-check">${l.tryit.checklist.map((c, i) => `<li><label><input type="checkbox" data-tick="${i}"> ${esc(c)}</label></li>`).join('')}</ul>
          <details class="fold"><summary>Show a sample answer</summary><div class="xt-sample">${paras(l.tryit.sample)}</div></details>
          ${l.practice ? `<p class="xt-more">More like this: <a href="desk.html#t/${esc(l.practice)}">a full task on the Practice Desk</a>, marked against the mark scheme.</p>` : ''}`, 'xt-try'],
      ['Check yourself', `<p class="xt-sub">Get three of four right and this lesson is marked done.</p>
          ${l.check.map((c, i) => `<div class="xt-mcq" data-i="${i}"><p>${i + 1}. ${esc(c.q)}</p><div class="xt-opts">${c.options.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="xt-why" hidden>${esc(c.why)}</p></div>`).join('')}
          <p class="xt-score" aria-live="polite"></p><button type="button" class="btn ghost" data-retry hidden>Try again</button>`, 'xt-quiz'],
    ].filter(Boolean);
    const box = (name, list) => `<h4>${name}</h4>${list.map((x) => { const o = S.topicOf(x), L = byId(x); return L ? `<a href="#l/${x}" class="${x === l.id ? 'is-on' : ''}${s.done[x] ? ' is-done' : ''}"${x === l.id ? ' aria-current="page"' : ''} data-part="${o.id}"><b>${o.id === 'spag' ? '' : short(o)}</b><span>${esc(L.title)}</span></a>` : ''; }).join('')}`;
    root.innerHTML = `<aside class="rail side" aria-label="Lessons in ${P.name}"><div class="rail-box">${box(P.title, S.ofPaper(t.paper).flatMap((x) => x.lessons))}</div>
        <div class="rail-box"><h4>Go to</h4><a href="#q/${t.id}">${t.id === 'spag' ? 'Accuracy' : t.q === 'Start' ? P.name : t.q} overview</a>${S.tasksOf(t.id).length ? `<a href="desk.html#p/${t.id}">Practise ${t.q}</a>` : ''}<a href="#p/${t.paper || 1}">All ${t.paper === 2 ? 'Paper 2' : 'Paper 1'} topics</a></div></aside>
      <article class="sheet"><header class="lect-head has-qa">${S.crumbs([P.name, `#p/${t.paper}`], [t.id === 'spag' ? t.name : `${t.q === 'Start' ? '' : t.q + ' '}${t.name}`, `#q/${t.id}`])}
          <p class="lect-tags"><span class="tag">${esc(l.q)}</span><span>${esc(l.marks)}</span><span>${esc(l.time)}</span>${s.done[l.id] ? '<span class="is-ok">Done</span>' : ''}</p><h1 tabindex="-1">${esc(l.title)}</h1>
          ${S.band(S.artOf(l.id))}<div class="first-look"><b class="lbl">First look</b><p class="xt-lead">${esc(l.tests)}</p></div></header>
        ${secs.map(([name, html, cls], i) => `<section class="block xt-sec${cls ? ' ' + cls : ''}" id="sec-${i + 1}"><h2><i>${i + 1}</i>${name}</h2>${html}</section>`).join('')}
        ${s.done[l.id] ? '' : '<p class="done-row"><button type="button" class="btn ghost" data-done>Mark this lesson done</button></p>'}
        <div data-fn-end></div>
      </article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box"><h4>In this lesson</h4>${secs.map(([name], i) => `<button type="button" data-to="sec-${i + 1}">${i + 1}. ${name}</button>`).join('')}</div></aside>`;
    S.mark(t.paper ? `paper-${t.paper}` : '');
    toc();
    const link = (x) => x && { href: '#l/' + x, title: byId(x).title, code: topicCode(x) };
    window.FreshNav?.lesson({ up: { href: '#p/' + t.paper, title: P.title }, title: l.title, code: topicCode(l.id), list: S.ofPaper(t.paper).flatMap((x) => x.lessons).filter(byId).map((x) => ({ ...link(x), done: !!s.done[x], on: x === l.id })), prev: link(prev), next: next && { ...link(next), pic: S.pic(S.artOf(next)).replace('<svg', `<svg data-part="${S.topicOf(next).id}"`) } });
    root.querySelector('.side .is-on')?.scrollIntoView({ block: 'nearest' });

    const ta = root.querySelector('#xt-draft'), cnt = root.querySelector('.xt-count');
    let wait = 0;
    ta.addEventListener('input', () => { cnt.textContent = `${words(ta.value)} words`; clearTimeout(wait); wait = setTimeout(() => save((x) => { if (ta.value.trim()) x.draft[l.id] = ta.value.slice(0, 6000); else delete x.draft[l.id]; }), 400); });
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
        if (first) { root.querySelector('.done-row')?.remove(); points(l); }
      }
    });
    root.querySelector('[data-done]')?.addEventListener('click', (e) => { save((x) => { x.done[l.id] = x.done[l.id] || Date.now(); }); e.target.closest('p').innerHTML = '<span class="is-ok">This lesson is marked done.</span>'; });
  }
  // the right-hand list goes to a section and lights the one being read
  let seen = null;
  function toc() {
    seen?.disconnect();
    const links = [...root.querySelectorAll('.toc button')], at = (id) => root.querySelector('#' + id);
    links.forEach((b) => b.addEventListener('click', () => { at(b.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }));
    seen = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) links.forEach((b) => b.classList.toggle('is-on', b.dataset.to === e.target.id)); }, { rootMargin: '-22% 0px -70% 0px' });
    links.forEach((b) => seen.observe(at(b.dataset.to)));
  }
  // GIS Points: once per lesson, the first time its Check yourself is passed
  function points(l) { try { window.FreshPoints?.earn('First Language English', 5, `Exam technique: ${l.q} ${l.title}`, `technique:${l.id}`); } catch { /* points are a bonus */ } }

  let first = true;
  function route() {
    const h = location.hash.slice(1);
    let m;
    window.FreshNav?.page();
    if ((m = /^l\/([\w-]+)$/.exec(h)) && byId(m[1])) lesson(byId(m[1]));
    else if ((m = /^q\/(\w+)$/.exec(h)) && S.topic(m[1])) topicPage(S.topic(m[1]));
    else if ((m = /^p\/([012])$/.exec(h))) paper(+m[1]);
    else paper(null);
    scrollTo(0, 0);
    if (!first) root.querySelector('h1').focus({ preventScroll: true });
    first = false;
  }
  Promise.all(FILES.map((f) => fetch(`technique/${f}.json?v=${V}`).then((r) => (r.ok ? r.json() : [])).catch(() => [])))
    .then((lists) => { ALL = lists.flat().filter((l) => l && l.id); if (!ALL.length) { root.innerHTML = '<p class="note">The lessons could not be loaded. Check your connection and reload.</p>'; return; } route(); });
  addEventListener('hashchange', route);
})();
