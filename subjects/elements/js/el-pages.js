/* Elements — the study pages: your courses (#courses), Welcome back (#back: questions on lessons studied before), Study (#study: a random question, review, today's plan and
   your sets), Tests (#test: make one, sit it, mark it), Plan (#plan: a revision timetable, and #plan/sets: question
   sets) and Activity (#activity: time on the site and questions answered, as charts). The router in el-app.js calls
   EL.pages[name](view, ...rest of the address). */
(function () {
  const EL = window.EL, $ = EL.$, $$ = EL.$$, esc = EL.esc, chev = '<span class="chev" aria-hidden="true">›</span>';
  const P = (EL.pages = {});
  const book = (id) => EL.books.find((b) => b.id === id);
  /* each page's header has a still line drawing from the film at its right (el-art.js) */
  const ART = { 'Your courses': 'courses', Study: 'study', Review: 'review', 'Welcome back': 'review', Tests: 'tests', 'Test result': 'tests', 'Level test': 'tests', Plan: 'plan', 'Question set': 'sets', Practise: 'sets', Activity: 'activity' };
  const head = (k, t, sub, extra = '') => `<header class="ph" id="ph"><canvas class="ph-art" data-art="${ART[k] || 'study'}" aria-hidden="true"></canvas><div class="ph-in"><p class="ph-k">${k}</p><h1 class="ph-t">${t}</h1>${sub ? `<p class="ph-sub">${sub}</p>` : ''}${extra}</div></header>`;
  const body = (html, k = '') => `<div class="pb${k ? ' ' + k : ''}"><div class="pb-in">${html}</div></div>`;
  /* a card with nothing in it yet, or a set just finished: a small drawing beside the words */
  const es = (art, html, k = 'card') => `<div class="${k} es"><span class="es-d" aria-hidden="true">${EL.draw.small(art)}</span><div class="es-b">${html}</div></div>`;
  /* the lessons in today's round, beside the question on wide screens: [id, state], the one being done marked */
  const round = (host, title, list, k) => { if (host) host.innerHTML = `<h2 class="rd-h">${title}</h2><ol class="rd">${list.map(([id, st], i) => `<li class="${i === k ? 'on' : ''}${st ? ' ' + st : ''}"><span class="rd-n">${esc(EL.num(id))}</span><span class="rd-t">${esc((EL.byId[id] || {}).title || '')}</span></li>`).join('')}</ol>`; };
  const strong = (r) => (r >= 0.8 ? 'hi' : r >= 0.5 ? 'mid' : 'lo');
  const mine = () => (EL.my.courses().length ? EL.my.courses() : EL.books.map((b) => b.id));
  EL.studied = (id) => !!(EL.P.r[id] || (EL.P.w[id] || 0) > 60 || (EL.P.p[id] && EL.P.p[id][1]) || EL.rev.has(id));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const seg = (sel, attr, list, on) => `<div class="seg" role="group" aria-label="${esc(sel)}">${list.map(([v, l]) => `<button type="button" data-${attr}="${esc(v)}" aria-pressed="${String(v) === String(on)}">${l}</button>`).join('')}</div>`;
  const segPick = (root, attr, fn) => root.addEventListener('click', (e) => { const b = e.target.closest(`[data-${attr}]`); if (!b || !root.contains(b)) return; b.parentNode.querySelectorAll(`[data-${attr}]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); fn(b.dataset[attr], b); });
  const preview = (it) => { const x = EL.qOf(it); if (!x) return 'Question'; const t = [x.q, x.p[0] && x.p[0].q].filter(Boolean).join(' '); return t.replace(/<[^>]+>/g, ' ').replace(/\$([^$]*)\$/g, (m, s) => s.replace(/\\[a-z]+/gi, ' ').replace(/[{}^_\\]/g, '')).replace(/\s+/g, ' ').trim().slice(0, 110); };
  EL.qPreview = preview;

  /* ---------- your courses ---------- */
  P.courses = function (view) {
    const cur = EL.my.courses(), opts = EL.my.opts(), first = !EL.my.chosen();
    view.innerHTML = head('Your courses', first ? 'What are you studying?' : 'Your courses.', 'Pick one course or more. Study, tests and your plan follow this choice, and you can change it whenever you like.') + body(`
      <form class="cs" id="cs">
        <div class="cs-list">${EL.books.map((b) => `
          <label class="cs-c"><input type="checkbox" name="c" value="${b.id}"${cur.includes(b.id) ? ' checked' : ''}>
            <span class="cs-tick" aria-hidden="true"></span>
            <span class="cs-art" aria-hidden="true">${EL.draw.course(b.id)}</span>
            <span class="cs-b"><span class="cs-k">${esc(b.board)}</span><span class="cs-t">${esc(b.title)}</span><span class="cs-u">${EL.chapters[b.id].length} units · ${EL.ofBook(b.id).length} lessons</span></span></label>`).join('')}</div>
        <fieldset class="cs-opt card" id="cs-opt"><legend class="card-h">Your Further Mathematics options</legend>
          <p>Students take Core Pure and two optional papers. Tick yours, or leave them all ticked if you have not chosen yet.</p>
          <div class="chips">${EL.options().map(([u, name]) => `<label class="chip"><input type="checkbox" name="o" value="${u}"${!opts.length || opts.includes(u) ? ' checked' : ''}><span>${esc(name.replace(/ · Paper (\w+)$/, ' ($1)'))}</span></label>`).join('')}</div></fieldset>
        <p class="cs-go"><button class="pill big" type="submit">Save my courses</button><span class="cs-msg" aria-live="polite"></span></p>
      </form>`, 'p-courses');
    const f = $('#cs'), optBox = $('#cs-opt');
    const sync = () => { optBox.hidden = !f.querySelector('input[name=c][value=fm]').checked; };
    f.addEventListener('change', sync); sync();
    f.onsubmit = (e) => {
      e.preventDefault();
      const c = $$('input[name=c]:checked', f).map((x) => x.value);
      if (!c.length) { $('.cs-msg').textContent = 'Choose at least one course.'; return; }
      let o = $$('input[name=o]:checked', f).map((x) => x.value);
      if (o.length === EL.options().length || !o.length) o = [];
      EL.my.set(c, o); EL.toast('Your courses are saved'); location.hash = '#home';
    };
  };

  /* ---------- Study ---------- */
  let recent = [];
  const pickLevel = () => { const r = Math.random(); return r < 0.3 ? 1 : r < 0.75 ? 2 : 3; };
  /* a random question from the lessons in reach: a written exam question at that level not seen lately, or one
     written fresh (half the time, and always once the written ones are used up) */
  EL.randomItem = async function (pref) {
    let pool = EL.my.topics().filter((t) => pref.b === 'all' || t.b === pref.b);
    if (pref.from === 'studied') pool = pool.filter((t) => EL.studied(t.id));
    if (!pool.length) return { err: pref.from === 'studied' ? 'You have not studied a lesson here yet. Choose Everything, or open a lesson first.' : 'There are no lessons to choose from.' };
    for (let tries = 0; tries < 16; tries++) {
      const t = pool[Math.floor(Math.random() * pool.length)], d = pref.d || pickLevel();
      await EL.bank.load(t.id);
      const bq = EL.bank.of(t.id, d).filter((x) => !recent.includes(x.qid));
      if (bq.length && Math.random() < 0.5) { const x = bq[Math.floor(Math.random() * bq.length)]; recent = [x.qid].concat(recent).slice(0, 30); return { it: { k: 'bank', q: x.qid } }; }
      const it = EL.xq.at(t.id, d); if (it) { await EL.itemReady(it); if (EL.qOf(it)) return { it }; }
      if (bq.length) { const x = bq[Math.floor(Math.random() * bq.length)]; recent = [x.qid].concat(recent).slice(0, 30); return { it: { k: 'bank', q: x.qid } }; }
    }
    return { err: 'No questions at this level here yet. Try another level.' };
  };
  P.study = function (view, sub) {
    if (sub === 'review') return review(view);
    const cs = mine(), due = EL.rev.due(), plan = EL.plan.get(), sets = EL.sets.all();
    const pref = Object.assign({ b: 'all', d: 0, from: 'studied' }, EL.get('el-study', {}));
    if (pref.b !== 'all' && !cs.includes(pref.b)) pref.b = 'all';
    if (!EL.my.topics().some((t) => EL.studied(t.id))) pref.from = 'all';   /* nothing studied yet: a question on anything, not a dead end */
    view.innerHTML = head('Study', 'Keep it fresh.', 'One button for a random question from what you have learned, and the lessons that are due for a second look.') + body(`
      <section class="card rq" aria-labelledby="rq-h">
        <h2 class="card-h" id="rq-h">Random question</h2>
        <div class="filters">
          ${seg('Course', 'b', [['all', 'All my courses']].concat(cs.map((b) => [b, esc(book(b).short)])), pref.b)}
          ${seg('Level', 'd', [[0, 'Any level'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']], pref.d)}
          ${seg('From', 'f', [['studied', 'Lessons I have studied'], ['all', 'Everything']], pref.from)}
        </div>
        <p class="rq-go"><button type="button" class="pill big" id="rq-go">Give me a question</button><span class="rq-msg muted" aria-live="polite"></span></p>
        <div id="rq-q"></div>
        <div class="rq-d" aria-hidden="true">${[...new Set(cs.flatMap((b) => EL.chapters[b].map(([u]) => EL.draw.unit(b, u))))].slice(0, 12).map((d) => `<span>${d}</span>`).join('')}</div>
      </section>
      <div class="grid2">
        <section class="card" aria-labelledby="rv-h">
          <h2 class="card-h" id="rv-h">Review</h2>
          ${due.length ? `<p><b>${due.length}</b> lesson${due.length === 1 ? ' is' : 's are'} due. Recall the key ideas from memory, then check.</p><ul class="mini">${due.slice(0, 4).map((id) => `<li>${esc(EL.num(id))} ${esc(EL.byId[id].title)}</li>`).join('')}${due.length > 4 ? `<li class="muted">and ${due.length - 4} more</li>` : ''}</ul><p><a class="pill" href="#study/review">Start reviewing</a></p>`
            : es('spiral', '<p>Nothing is due today.</p><p class="muted">A lesson joins your review list the day after you first study it, and comes back just before you would forget it.</p>', 'es-in')}
        </section>
        <section class="card" aria-labelledby="tp-h">
          <h2 class="card-h" id="tp-h">Today’s plan</h2>
          ${plan ? todayHtml(plan, 4) + `<p><a class="ax-link dark" href="#plan">Open the plan ${chev}</a></p>` : es('throwing', '<p>No plan yet.</p><p class="muted">Set your exam date and the days you can study, and Elements spreads the lessons out for you.</p><p><a class="pill" href="#plan">Make a plan</a></p>', 'es-in')}
        </section>
      </div>
      <section class="card qsets" aria-labelledby="ms-h">
        <h2 class="card-h" id="ms-h">Your question sets</h2>
        <ul class="sets">${sets.map((s) => `<li><a href="#plan/sets/${s.id}"><span class="sets-n">${esc(s.name)}</span><span class="sets-c">${s.items.length} question${s.items.length === 1 ? '' : 's'}</span></a>${s.items.length ? `<a class="pill small" href="#plan/sets/${s.id}/go">Practise</a>` : ''}</li>`).join('')}</ul>
        <p class="muted">Save any question with the bookmark beside it. Questions you get wrong go into My mistakes until you get them right.</p>
      </section>`, 'p-study');
    const keep = () => EL.put('el-study', pref);
    segPick($('.filters', view), 'b', (v) => { pref.b = v; keep(); });
    segPick($('.filters', view), 'd', (v) => { pref.d = +v; keep(); });
    segPick($('.filters', view), 'f', (v) => { pref.from = v; keep(); });
    const host = $('#rq-q'), msg = $('.rq-msg'), go = $('#rq-go');
    const ask = async () => {
      go.disabled = true; msg.textContent = '';
      const r = await EL.randomItem(pref); go.disabled = false;
      if (r.err) { msg.textContent = r.err; return; }
      go.textContent = 'Another question';
      await EL.itemReady(r.it);
      EL.qcard(host, r.it, { num: 'Random question', next: 'Another question', onNext: () => { ask(); host.scrollIntoView({ behavior: EL.reduced() ? 'auto' : 'smooth', block: 'start' }); }, onDone: (s, it) => EL.record(it, s), focus: true });
    };
    go.onclick = ask;
    bindToday(view);
  };
  /* today's tasks in a plan, as ticks */
  function taskHtml(p, d, t, i) {
    const key = d + ':' + i, auto = t.k === 'lesson' && EL.state(t.id) === 'qed', on = !!p.done[key] || auto;
    let a, s;
    if (t.k === 'lesson') { const x = EL.byId[t.id]; if (!x) return ''; a = `<a href="#t/${x.id}">Lesson ${esc(EL.num(x.id))}: ${esc(x.title)}</a>`; s = `${esc(book(x.b).short)} · watch, learn, then practise${auto ? ' · mastered ∎' : ''}`; }
    else if (t.k === 'review') { a = '<a href="#study">Ten minutes of random questions</a>'; s = 'From the lessons you have studied'; }
    else { const u = (EL.chapters[t.b] || []).find((c) => c[0] === t.ch); a = `<a href="#test/new/${t.b}/${t.ch}">Topic test: ${esc(u ? u[1] : 'mixed')}</a>`; s = `${esc(book(t.b) ? book(t.b).short : '')} · exam pace`; }
    return `<li class="tk${on ? ' on' : ''}"><label><input type="checkbox" data-key="${key}"${on ? ' checked' : ''}${auto ? ' disabled' : ''}><span class="tk-box" aria-hidden="true"></span></label><span class="tk-b">${a}<small>${s}</small></span></li>`;
  }
  function todayHtml(p, max) {
    const d = EL.day(), list = p.days[d] || [];
    if (d >= p.exam) return '<p>Your exam day has come. Good luck.</p>';
    if (!list.length) { const nx = Object.keys(p.days).sort().find((x) => x > d); return `<p>No study planned today.</p>${nx ? `<p class="muted">Next: ${esc(EL.dayName(nx))}.</p>` : ''}`; }
    return `<ul class="tks">${list.slice(0, max || 99).map((t, i) => taskHtml(p, d, t, i)).join('')}</ul>`;
  }
  function bindToday(root) {
    root.addEventListener('change', (e) => {
      const c = e.target.closest('input[data-key]'); if (!c) return;
      const p = EL.plan.get(); if (!p) return;
      if (c.checked) p.done[c.dataset.key] = 1; else delete p.done[c.dataset.key];
      EL.plan.save(p); c.closest('.tk').classList.toggle('on', c.checked);
      const bar = $('.pv-bar i', root); if (bar) { const [a, n] = planProgress(p); bar.style.width = ((100 * a) / Math.max(1, n)).toFixed(1) + '%'; $('.pv-pc', root).textContent = `${a} of ${n} tasks done`; }
    });
  }
  /* review: recall first, then rate */
  function review(view) {
    const ids = EL.rev.due(); let k = 0;
    view.innerHTML = head('Review', 'From memory first.', 'Say or write down everything you remember about each lesson. Then check it against the key ideas and say how well you knew them.') + body(ids.length ? '<div class="rd-w"><div id="rv"></div><aside class="card rd-side" id="rd" aria-label="Due today"></aside></div>' : '<div id="rv"></div>');
    const host = $('#rv');
    const next = () => {
      round($('#rd'), 'Due today', ids.map((id, i) => [id, i < k ? 'done' : '']), k);
      if (k >= ids.length) { host.innerHTML = es('rose', `<h2 class="card-h">All done for today.</h2><p>${ids.length} lesson${ids.length === 1 ? '' : 's'} reviewed. Each comes back when you are about to forget it.</p><p><a class="pill" href="#study">Back to Study</a></p>`); return; }
      const t = EL.byId[ids[k]];
      host.innerHTML = `<article class="card rv-c"><p class="rv-n">${k + 1} of ${ids.length} · ${esc(book(t.b).short)} · Lesson ${esc(EL.num(t.id))}</p><h2 class="card-h">${esc(t.title)}</h2>
        <p class="rv-p">From memory: what are the ${t.k.length} key ideas of this lesson? Include any formulae.</p>
        <p><button type="button" class="pill" id="rv-show">Show the key ideas</button></p>
        <div class="rv-a" hidden><ol class="ideas">${t.k.map((x, i) => `<li class="idea plain"><span class="idea-n">${i + 1}</span><div class="idea-b">${EL.mtext(x)}</div></li>`).join('')}</ol>
          <p class="rv-q">How well did you know them?</p>
          <div class="rv-r"><button type="button" class="pill quiet" data-r="0">I forgot most</button><button type="button" class="pill quiet" data-r="1">Some of it</button><button type="button" class="pill" data-r="2">I knew them</button></div></div>
        <p class="rv-more"><a class="ax-link dark" href="#t/${t.id}/learn">Open the lesson ${chev}</a></p></article>`;
      $('#rv-show').onclick = () => { $('.rv-a').hidden = false; $('#rv-show').parentNode.hidden = true; };
      $('.rv-r').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const due = EL.rev.rate(t.id, +b.dataset.r); EL.toast('Back on ' + EL.dayName(due)); k++; next(); scrollTo(0, 0); };
    };
    if (!ids.length) host.innerHTML = es('spiral', '<h2 class="card-h">Nothing is due.</h2><p>Lessons join your review list the day after you first study them.</p><p><a class="pill" href="#study">Back to Study</a></p>');
    else next();
  }

  /* ---------- Welcome back: a question from each lesson that is waiting (EL.back in el-store.js) ----------
     One question per lesson, from memory. Right at the first go spaces the lesson out; wrong brings it back tomorrow
     and asks for it once more (2 to 5 times in all). A question missed twice suggests the part of the lesson's video
     with its worked examples, and another question of the same kind to try. Today's set is kept in el-back-run. */
  const seedOf = () => Math.floor(Math.random() * 1e9);
  EL.backRun = () => {
    let r = EL.get('el-back-run', null);
    if (r && r.day === EL.day()) return r;
    const ids = EL.back.due();
    return ids.length ? { day: EL.day(), k: 0, list: ids.map((id) => ({ id, s: seedOf(), res: null, again: 0 })) } : null;
  };
  /* how many questions are still to do today (for the home page) */
  EL.backLeft = () => { const r = EL.backRun(); return r ? r.list.length - r.k : 0; };
  P.back = function (view) {
    const r = EL.backRun();
    const save = () => EL.put('el-back-run', r);
    view.innerHTML = head('Welcome back', 'Welcome back.', 'A few questions on lessons you have studied before. Answer from memory first: remembering is what makes it stick.', r && r.k < r.list.length ? '<p class="wb-later"><a class="ax-link" href="#">Later ›</a></p>' : '') + body(r && r.k < r.list.length ? '<div class="rd-w"><div id="wb"></div><aside class="card rd-side" id="rd" aria-label="Today’s questions"></aside></div>' : '<div id="wb"></div>');
    const host = $('#wb');
    if (!r) { host.innerHTML = es('spiral', '<h2 class="card-h">Nothing is waiting today.</h2><p>Lessons join Welcome back the day after you first study them, and each comes back 2 to 5 times, more often when it is hard.</p><p><a class="pill" href="#">Back home</a></p>'); return; }
    save();
    const side = () => round($('#rd'), 'Today’s questions', r.list.map((x) => [x.id, x.res || '']), r.k);
    const next = () => {
      side();
      if (r.k >= r.list.length) {
        const first = r.list.filter((x) => x.res === 'right').length;
        host.innerHTML = es('rose', `<h2 class="card-h">That is everything for today.</h2><p>${first} of ${r.list.length} right at the first go. ${first < r.list.length ? 'The ones you missed come back tomorrow, and once more after that. ' : ''}Each lesson comes back 2 to 5 times in all, more often when it is hard.</p><p><a class="pill" href="#">Back home</a></p>`);
        return;
      }
      const x = r.list[r.k], t = EL.byId[x.id];
      if (!t || !EL.gens[x.id]) { r.k++; save(); return next(); }
      host.innerHTML = `<p class="wb-from">${r.k + 1} of ${r.list.length} · from ${esc(book(t.b).short)} lesson ${esc(EL.num(t.id))}, ${esc(t.title)}${x.again ? ' · another try' : ''}</p><div id="wb-q"></div><div class="wb-help card" hidden></div>`;
      const help = $('.wb-help', host);
      EL.qcard($('#wb-q'), { k: 'gen', t: x.id, s: x.s }, {
        num: `${r.k + 1} of ${r.list.length}`, link: false, more: false, uid: 'wb', focus: true,
        next: r.k + 1 < r.list.length ? 'Next question' : 'Finish',
        onNext: () => { r.k++; save(); next(); scrollTo(0, 0); },
        /* right at the first go spaces the lesson out; anything else brings it back tomorrow */
        onDone: (sc, it) => { EL.record(it, sc); if (x.res == null) { x.res = sc.got === sc.of ? 'right' : 'wrong'; EL.back.mark(x.id, x.res === 'right'); save(); side(); } },
        /* wrong twice (or the answer shown): the worked examples in the video, then another question like it */
        onMiss: () => {
          if (x.res == null) { x.res = 'wrong'; EL.back.mark(x.id, false); save(); side(); }
          const video = (EL.lectureIds || []).includes(x.id);
          help.hidden = false;
          help.innerHTML = `<h2 class="card-h">Not yet, and that is fine.</h2><p>${video ? 'Watch the worked examples in this lesson’s video, then try another question like this one.' : 'Read the worked examples in this lesson’s notes, then try another question like this one.'}</p>
            <p class="wb-acts">${video ? `<a class="pill" href="#t/${x.id}/watch" id="wb-watch">Watch the worked examples</a>` : `<a class="pill" href="#t/${x.id}/learn" id="wb-watch">Read the worked examples</a>`}<button type="button" class="pill glass" id="wb-again">Try another question</button></p>`;
          $('#wb-watch').onclick = () => { try { sessionStorage.setItem('el-vx-go', JSON.stringify({ id: x.id, ch: 'Worked examples' })); } catch (e) {} x.s = seedOf(); x.again++; save(); };
          $('#wb-again').onclick = () => { x.s = seedOf(); x.again++; save(); next(); };
        }
      });
    };
    next();
  };

  /* ---------- Tests ---------- */
  const RUN = 'el-run';
  const getRun = () => { try { return JSON.parse(sessionStorage.getItem(RUN)); } catch (e) { return null; } };
  const putRun = (r) => { try { if (r) sessionStorage.setItem(RUN, JSON.stringify(r)); else sessionStorage.removeItem(RUN); } catch (e) {} };
  const clock = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  P.test = function (view, sub, a, b) {
    if (sub === 'run') return run(view);
    if (sub === 'r') return result(view, +a);
    if (sub === 'level') return a === 'run' ? levelRun(view) : a === 'r' ? levelResult(view, +b) : levelIntro(view);
    builder(view, sub === 'new' ? { b: a, ch: b } : null);
  };
  function builder(view, pre) {
    const cs = mine();
    const cfg = Object.assign({ b: cs[0], ids: [], n: 10, d: 0, time: 'exam', mins: 30, calc: true }, EL.get('el-testcfg', {}));
    if (pre && pre.b && cs.includes(pre.b)) { cfg.b = pre.b; cfg.ids = EL.my.topics(pre.b).filter((t) => !pre.ch || t.ch === pre.ch).map((t) => t.id); }
    if (!cs.includes(cfg.b)) { cfg.b = cs[0]; cfg.ids = []; }
    const live = getRun(), hist = EL.tests.all();
    view.innerHTML = head('Tests', 'Test yourself.', 'Choose the topics, the number of questions and how hard, and whether to race the clock. Typed answers are marked for you; written parts you mark against the mark scheme.') + body(`
      ${live ? `<div class="card tr-live"><p><b>A test is in progress.</b> ${esc(live.title)}</p><p><a class="pill" href="#test/run">Go back to it</a> <button type="button" class="ax-link dark" id="tb-drop">Abandon it</button></p></div>` : ''}
      <div class="col-a">
      ${(() => { const r = lvAll()[0], run = EL.get('el-level-run', null); return `<section class="card lvx-card" aria-labelledby="lvx-h">
        <span class="lv-ic" aria-hidden="true">20</span>
        <div><p class="lvx-k">${r ? `Your last level: <b>${esc(r.grade)}</b> in ${esc(book(r.b).short)}` : 'Start here'}</p><h2 class="card-h" id="lvx-h">Level test: find your level in 20 questions</h2><p>The questions get harder or easier as you answer. At the end you get a rough grade, your strongest and weakest units, and the lessons to start with.</p></div>
        <div class="lvx-go"><a class="pill big" href="${run ? '#test/level/run' : '#test/level'}">${run ? 'Resume the level test' : r ? 'Take it again' : 'Take the level test'}</a>${r ? '<a class="ax-link" href="#test/level/r/0">See your last result</a>' : ''}</div></section>`; })()}
      </div><div class="col-m">
      ${paperList(cs)}
      <form class="card tbf" id="tbf" novalidate>
        <h2 class="card-h">Make a test</h2>
        <div class="row"><span class="lbl">Course</span>${seg('Course', 'b', cs.map((b) => [b, esc(book(b).short)]), cfg.b)}</div>
        <div class="row top"><span class="lbl">Topics</span><div class="tp" id="tp"></div></div>
        <div class="row"><span class="lbl">Questions</span>${seg('Number of questions', 'n', [[5, '5'], [10, '10'], [15, '15'], [20, '20']], cfg.n)}</div>
        <div class="row"><span class="lbl">Level</span>${seg('Level', 'd', [[0, 'Mixed'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']], cfg.d)}</div>
        <div class="row"><span class="lbl">Time</span>${seg('Time limit', 'time', [['exam', 'Exam pace'], ['set', 'My own limit'], ['none', 'No limit']], cfg.time)}<label class="mins"${cfg.time === 'set' ? '' : ' hidden'}><input type="number" id="tb-mins" min="1" max="300" inputmode="numeric" value="${cfg.mins}"> minutes</label></div>
        <p class="row-note" id="tb-note"></p>
        <div class="row"><span class="lbl">Calculator</span><label class="sw"><input type="checkbox" id="tb-calc"${cfg.calc ? ' checked' : ''}><span class="sw-t" aria-hidden="true"></span><span>Allowed</span></label></div>
        <p class="tb-go"><button class="pill big" type="submit">Start the test</button><span class="tb-msg muted" aria-live="polite"></span></p>
      </form>
      </div>
      <section class="card past" aria-labelledby="th-h"><h2 class="card-h" id="th-h">Past tests</h2>${hist.length ? `<ol class="th">${hist.map((r, i) => `<li><a href="#test/r/${i}"><span class="th-d">${esc(EL.dayName(r.when))}</span><span class="th-t">${esc(r.title)}</span><span class="th-b ${strong(r.of ? r.got / r.of : 0)}" aria-hidden="true"><i style="width:${r.of ? ((100 * r.got) / r.of).toFixed(1) : 0}%"></i></span><span class="th-s">${r.of ? Math.round((100 * r.got) / r.of) + '%' : '–'}${r.pending ? ' <small>so far</small>' : ''}</span>${chev}</a></li>`).join('')}</ol>` : es('bars', '<p class="muted">Your results will appear here.</p>', 'es-in')}</section>`, 'p-test');
    const f = $('#tbf');
    if ($('#tb-drop')) $('#tb-drop').onclick = () => { putRun(null); builder(view, pre); };
    /* a past-paper style paper: written now, timed like the real one */
    $$('.pp-b', view).forEach((b) => (b.onclick = async () => {
      const P = EL.paperById(b.dataset.p), msg = $('.pp-msg', view); if (!P) return;
      if (getRun()) { msg.textContent = 'Finish or abandon the test in progress first.'; return; }
      msg.textContent = 'Writing the paper…';
      const items = await EL.buildPaper(P);
      if (!items.length) { msg.textContent = 'There are no questions for this paper yet.'; return; }
      const marks = items.reduce((s, it) => s + EL.qOf(it).tm, 0), ids = [...new Set(items.map(EL.itemLesson))];
      putRun({ at: Date.now(), cfg: { b: P.b, ids, n: items.length, d: 0, time: 'set', mins: P.mins, calc: P.calc, paper: P.id }, items, st: items.map(() => null), i: 0, title: `${P.code}: ${P.name}`, lim: P.mins * 60, marks, warned: false });
      location.hash = '#test/run';
    }));
    const keep = () => EL.put('el-testcfg', cfg);
    const note = () => {
      const marks = cfg.n * (cfg.d === 1 ? 2 : cfg.d === 3 ? 6 : 4);
      $('#tb-note').textContent = cfg.time === 'exam' ? `Exam pace allows 1.2 minutes a mark, as the real papers do: about ${Math.round(marks * 1.2)} minutes for ${cfg.n} questions here.` : cfg.time === 'set' ? 'The test ends itself when the time runs out.' : 'A clock counts up so you can see how long you took.';
    };
    const topics = () => {
      const list = EL.my.topics(cfg.b), units = EL.chapters[cfg.b].filter(([u]) => list.some((t) => t.ch === u));
      cfg.ids = cfg.ids.filter((id) => list.some((t) => t.id === id));
      $('#tp').innerHTML = `<p class="tp-q"><button type="button" data-q="all">All</button><button type="button" data-q="studied">Lessons I have studied</button><button type="button" data-q="none">None</button><span class="tp-c"></span></p>
        ${units.map(([u, name]) => { const ls = list.filter((t) => t.ch === u); return `<div class="tp-u"><label class="tp-uh"><input type="checkbox" data-u="${u}"> <span>${esc(name)}</span> <small>${ls.length}</small></label><details><summary>Choose lessons</summary><div class="tp-ls">${ls.map((t) => `<label><input type="checkbox" data-id="${t.id}"${cfg.ids.includes(t.id) ? ' checked' : ''}> ${esc(EL.num(t.id))} ${esc(t.title)}</label>`).join('')}</div></details></div>`; }).join('')}`;
      sync();
    };
    const sync = () => {
      $$('.tp-u', f).forEach((box) => { const ls = $$('input[data-id]', box), n = ls.filter((x) => x.checked).length, u = $('input[data-u]', box); u.checked = n === ls.length && n > 0; u.indeterminate = n > 0 && n < ls.length; });
      const c = $('.tp-c', f); if (c) c.textContent = cfg.ids.length ? `${cfg.ids.length} lesson${cfg.ids.length === 1 ? '' : 's'} chosen` : 'No lessons chosen yet';
    };
    $('#tp').addEventListener('change', (e) => {
      const u = e.target.closest('input[data-u]'), l = e.target.closest('input[data-id]');
      if (u) $$('input[data-id]', u.closest('.tp-u')).forEach((x) => (x.checked = u.checked));
      cfg.ids = $$('input[data-id]:checked', f).map((x) => x.dataset.id); keep(); sync();
    });
    $('#tp').addEventListener('click', (e) => {
      const q = e.target.closest('[data-q]'); if (!q) return;
      $$('input[data-id]', f).forEach((x) => (x.checked = q.dataset.q === 'all' || (q.dataset.q === 'studied' && EL.studied(x.dataset.id))));
      cfg.ids = $$('input[data-id]:checked', f).map((x) => x.dataset.id); keep(); sync();
    });
    segPick(f, 'b', (v) => { cfg.b = v; cfg.ids = []; keep(); topics(); });
    segPick(f, 'n', (v) => { cfg.n = +v; keep(); note(); });
    segPick(f, 'd', (v) => { cfg.d = +v; keep(); note(); });
    segPick(f, 'time', (v) => { cfg.time = v; keep(); $('.mins', f).hidden = v !== 'set'; note(); });
    $('#tb-mins').oninput = (e) => { cfg.mins = EL.clamp(+e.target.value || 30, 1, 300); keep(); };
    $('#tb-calc').onchange = (e) => { cfg.calc = e.target.checked; keep(); };
    topics(); note();
    f.onsubmit = async (e) => {
      e.preventDefault();
      if (!cfg.ids.length) { $('.tb-msg').textContent = 'Choose at least one lesson.'; return; }
      $('.tb-msg').textContent = 'Choosing questions…';
      const items = await EL.pickTest(cfg.ids, cfg.n, cfg.d, cfg.calc);
      if (!items.length) { $('.tb-msg').textContent = 'There are no questions for these lessons yet.'; return; }
      const marks = items.reduce((s, it) => s + EL.qOf(it).tm, 0);
      const lim = cfg.time === 'exam' ? Math.round(marks * 1.2 * 60) : cfg.time === 'set' ? cfg.mins * 60 : 0;
      const units = [...new Set(cfg.ids.map((id) => EL.byId[id].ch))], uname = (u) => EL.chapters[cfg.b].find((c) => c[0] === u)[1];
      const title = `${book(cfg.b).short}: ${units.length === 1 ? uname(units[0]) : units.length + ' units'}${cfg.d ? ' · ' + EL.LEVEL[cfg.d] : ''}`;
      putRun({ at: Date.now(), cfg: Object.assign({}, cfg), items, st: items.map(() => null), i: 0, title, lim, marks, warned: false });
      location.hash = '#test/run';
    };
  }
  /* the past-paper style papers for the courses chosen */
  const hours = (m) => (m % 60 === 0 ? `${m / 60} hour${m === 60 ? '' : 's'}` : m > 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} minutes`);
  function paperList(cs) {
    const ps = (EL.papers || []).filter((p) => cs.includes(p.b));
    if (!ps.length) return '';
    return `<section class="card pp" aria-labelledby="pp-h"><h2 class="card-h" id="pp-h">Past-paper style papers</h2>
      <p class="pp-p">A whole paper written fresh each time, with the length, marks and time of the real Cambridge paper. Typed answers are marked for you; the rest you mark against the mark scheme.</p>
      <ul class="pp-l">${ps.map((p) => `<li><button type="button" class="pp-b" data-p="${p.id}"><span class="pp-d" aria-hidden="true">${EL.draw.paper(p.id)}</span><b>${esc(p.code)}</b><span>${esc(p.name)}</span><small>${hours(p.mins)}, ${p.marks} marks${p.calc ? '' : ', no calculator'}</small></button></li>`).join('')}</ul>
      <p class="pp-msg muted" aria-live="polite"></p></section>`;
  }
  /* questions for a test: exam questions from each lesson in turn (easier first), topped up with generated ones */
  EL.pickTest = async function (ids, n, d, calc) {
    await EL.bank.load(ids);
    const by = shuffle(ids).map((id) => ({ id, qs: shuffle(EL.bank.of(id).filter((x) => (d ? x.d === d : x.d < 4))).sort((a, b) => (calc ? 0 : (a.c === 0 ? 0 : 1) - (b.c === 0 ? 0 : 1))) }));
    const out = [];
    for (let round = 0; out.length < n && round < 40; round++) {
      let added = false;
      for (const L of by) { if (out.length >= n) break; const x = L.qs[round]; if (x) { out.push({ k: 'bank', q: x.qid }); added = true; } }
      if (!added) break;
    }
    /* topped up with exam questions written fresh, at the chosen level (non-calculator ones for a non-calculator test) */
    for (let tries = 0; out.length < n && tries < n * 8; tries++) {
      const id = ids[Math.floor(Math.random() * ids.length)];
      const it = EL.xq.at(id, d || 1 + Math.floor(Math.random() * 3)); if (!it || out.some((o) => o.q === it.q)) continue;
      await EL.itemReady(it); const x = EL.qOf(it); if (!x || (!calc && x.c !== 0)) continue;
      out.push(it);
    }
    const lvl = (it) => EL.qOf(it).d, order = (it) => EL.topics.indexOf(EL.byId[EL.itemLesson(it)]);
    return out.sort((a, b) => lvl(a) - lvl(b) || order(a) - order(b));
  };
  let tick = 0;
  function run(view) {
    const R = getRun(); if (!R) { location.hash = '#test'; return; }
    EL.tools.allow(R.cfg.calc);
    EL.bank.load(R.items.filter((it) => it.k === 'bank').map((it) => it.q.split(':')[0]));   /* every question's lesson, ready for marking */
    view.innerHTML = `<div class="tr" id="tr">
      <div class="tr-bar"><div class="tr-in"><span class="tr-t">${esc(R.title)}</span><span class="tr-calc">${R.cfg.calc ? '' : 'Non-calculator'}</span><span class="tr-clock" id="tr-clock" role="timer" aria-live="off"></span><button type="button" class="pill small" id="tr-end">Finish</button></div></div>
      ${body(`<nav class="tr-nav" id="tr-nav" aria-label="Questions">${R.items.map((_, i) => `<button type="button" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</nav>
        <div class="tr-m"><div id="tr-q"></div>
        <p class="tr-pn"><button type="button" class="ax-link dark" id="tr-prev">‹ Previous</button><button type="button" class="pill" id="tr-next">Next question</button></p>
        <div class="card tr-sure" id="tr-sure" hidden><h2 class="card-h">Finish the test?</h2><p id="tr-sure-p"></p><p><button type="button" class="pill" id="tr-yes">Finish and mark it</button> <button type="button" class="ax-link dark" id="tr-no">Keep going</button></p></div></div>`, 'p-run')}
    </div>`;
    const host = $('#tr-q');
    let ctrl = null;
    const save = () => { if (ctrl) R.st[R.i] = ctrl.state; putRun(R); };
    const answered = (i) => { const s = R.st[i]; return !!s && s.ans.some((a) => a && a.trim()); };
    const nav = () => $$('#tr-nav button').forEach((b, i) => { b.classList.toggle('on', i === R.i); b.classList.toggle('done', answered(i)); b.setAttribute('aria-current', i === R.i ? 'step' : 'false'); });
    const show = async (i) => {
      save(); R.i = EL.clamp(i, 0, R.items.length - 1); putRun(R);
      await EL.itemReady(R.items[R.i]);
      ctrl = EL.qcard(host, R.items[R.i], { mode: 'test', num: `Question ${R.i + 1} of ${R.items.length}`, state: R.st[R.i] || undefined, uid: 't' + R.i, save: false, link: false, onChange: () => { save(); nav(); }, focus: true });
      if (ctrl) R.st[R.i] = ctrl.state;
      $('#tr-prev').hidden = R.i === 0; $('#tr-next').textContent = R.i === R.items.length - 1 ? 'Review and finish' : 'Next question';
      nav(); window.scrollTo(0, 0);
    };
    $('#tr-nav').onclick = (e) => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    $('#tr-prev').onclick = () => show(R.i - 1);
    $('#tr-next').onclick = () => { if (R.i === R.items.length - 1) sure(); else show(R.i + 1); };
    const sure = () => { save(); const left = R.items.filter((_, i) => !answered(i)).length; $('#tr-sure-p').textContent = left ? `${left} question${left === 1 ? ' has' : 's have'} no typed answer yet. Written parts are fine: you will mark those yourself.` : 'Every question has an answer.'; $('#tr-sure').hidden = false; $('#tr-sure').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    $('#tr-end').onclick = sure; $('#tr-no').onclick = () => { $('#tr-sure').hidden = true; };
    $('#tr-yes').onclick = () => finish(false);
    const el = $('#tr-clock');
    clearInterval(tick);
    const draw = () => {
      if (!document.getElementById('tr-clock')) { clearInterval(tick); return; }
      const used = (Date.now() - R.at) / 1000;
      if (R.lim) {
        const left = R.lim - used; el.textContent = clock(left) + ' left'; el.classList.toggle('low', left < 300);
        if (left < 300 && !R.warned) { R.warned = true; putRun(R); EL.toast('Five minutes left'); }
        if (left <= 0) finish(true);
      } else el.textContent = clock(used);
    };
    tick = setInterval(draw, 1000); draw();
    show(R.i);
    async function finish(timeUp) {
      clearInterval(tick); save();
      await EL.bank.load(R.items.filter((it) => it.k === 'bank').map((it) => it.q.split(':')[0]));
      const st = R.items.map((it, i) => {
        const x = EL.qOf(it), s = R.st[i] || { ans: x.p.map(() => ''), got: x.p.map(() => null), auto: x.p.map(() => false), tries: x.p.map(() => 0) };
        /* a wrong answer keeps the method marks its working earns (js/el-q.js), never all of them */
        x.p.forEach((p, j) => { if (s.got[j] != null) return; if ((p.n || p.e) && !EL.selfOnly((EL.byId[x.t] || {}).b)) { const qt = [x.p.length === 1 ? x.q : '', p.q].filter(Boolean).join(' '); if (EL.checkPart(Object.assign({}, p, { q: qt }), s.ans[j])) { s.got[j] = p.m || 1; s.auto[j] = true; } else s.got[j] = Math.min(EL.methodMarks(p, (s.work || [])[j], [x.q, p.q].filter(Boolean).join(' ')).got, Math.max(0, (p.m || 1) - 1)); } });
        return s;
      });
      const res = { when: EL.day(), at: R.at, title: R.title, b: R.cfg.b, ids: R.cfg.ids, d: R.cfg.d, calc: R.cfg.calc, lim: R.lim, used: Math.min(R.lim || 1e9, Math.round((Date.now() - R.at) / 1000)), timeUp, items: R.items, st };
      score(res); EL.tests.add(res); putRun(null); EL.tools.allow(true);
      res.items.forEach((it, i) => { const x = EL.qOf(it), got = res.st[i].got.reduce((a, g) => a + (g || 0), 0); if (got < x.tm && res.st[i].got.every((g) => g != null)) EL.sets.mistake(it.k === 'bank' ? { k: 'bank', q: it.q } : { k: 'gen', t: it.t, s: it.s }); });
      location.hash = '#test/r/0';
      if (timeUp) setTimeout(() => EL.toast('Time is up'), 300);
    }
  }
  /* totals: marks so far, and parts still waiting for you to mark them */
  function score(r) {
    let got = 0, of = 0, pending = 0;
    r.items.forEach((it, i) => { const x = EL.qOf(it); of += x.tm; x.p.forEach((p, j) => { const g = r.st[i].got[j]; if (g == null) pending++; else got += g; }); });
    Object.assign(r, { got, of, pending });
    return r;
  }
  async function result(view, i) {
    const r = EL.tests.get(i); if (!r) { location.hash = '#test'; return; }
    await EL.bank.load(r.items.filter((it) => it.k === 'bank').map((it) => it.q.split(':')[0]));
    score(r);
    const used = clock(r.used), lim = r.lim ? ` of ${clock(r.lim)}` : '';
    view.innerHTML = head('Test result', esc(r.title), `${esc(EL.dayName(r.when, true))} · ${r.items.length} questions · ${used}${lim}${r.timeUp ? ' · time ran out' : ''}${r.calc ? '' : ' · no calculator'}`) + body(`
      <section class="card res" id="res"></section>
      <div class="col-m">
      <h2 class="sec-t">The questions</h2>
      <p class="sec-p">Typed answers are already marked. For every other part, read the mark scheme and give yourself the marks you earned.</p>
      <div id="res-q">${r.items.map((_, k) => `<div class="res-i" id="rq-${k}"></div>`).join('')}</div>
      <p class="nextstep"><a class="pill" href="#test">Back to tests</a></p></div>`, 'p-res');
    const sum = () => {
      score(r); EL.tests.set(i, r);
      const pc = r.of ? Math.round((100 * r.got) / r.of) : 0, per = {};
      r.items.forEach((it, k) => { const x = EL.qOf(it), id = x.t, o = per[id] || (per[id] = [0, 0]); o[1] += x.tm; o[0] += r.st[k].got.reduce((a, g) => a + (g || 0), 0); });
      $('#res').innerHTML = `<div class="res-top"><span class="res-ring">${EL.draw.ring(r.of ? r.got / r.of : 0, pc + '%', r.pending ? 'so far' : '')}</span><div><p class="res-big"><b>${r.got}</b><span> / ${r.of}</span><small class="sr"> marks, ${pc}%${r.pending ? ' so far' : ''}</small></p>
        ${r.pending ? `<p class="res-wait">${r.pending} part${r.pending === 1 ? '' : 's'} still to mark below.</p>` : '<p class="res-wait done">Fully marked.</p>'}</div></div>
        <ul class="res-by">${Object.entries(per).map(([id, [g, o]]) => `<li><span class="rb-t">${esc(EL.num(id))} ${esc(EL.byId[id].title)}</span><span class="rb-bar ${strong(g / Math.max(1, o))}" aria-hidden="true"><i style="width:${((100 * g) / Math.max(1, o)).toFixed(1)}%"></i></span><span class="rb-n">${g}/${o}</span></li>`).join('')}</ul>
        <p class="res-go"><a class="pill" href="#test/new/${r.b}">Make another test</a></p>`;
    };
    r.items.forEach((it, k) => { EL.qcard($('#rq-' + k), it, { mode: 'review', num: `Question ${k + 1}`, state: r.st[k], uid: 'r' + k, onChange: sum }); });
    sum();
  }

  /* ---------- Level test ----------
     Twenty questions across a course that adapt to the student, as MathQuest's level test does. Ability θ is
     estimated after every answer (a logistic model, P(right) = c + (1 − c) / (1 + e^(−1.2(θ − b))), posterior mean
     on a grid), and the next question is the level most informative at θ, from the next unit in turn, so the whole
     course is sampled. A question's difficulty b comes from its level (Easy −1.2, Medium 0, Hard 1.2), plus 0.4 for
     second-year units of A Level and Further. A part counts when its typed answer is right; several parts score the
     share of marks. "I don't know" scores 0 without the guessing floor. Nothing is shown right or wrong until the end.
     The test in progress is kept in 'el-level-run' (so it can be paused), results in 'el-level'. */
  const LV = { n: 20, a: 1.2, c: 0.02, b: [0, -1.2, 0, 1.2] };
  const GRID = Array.from({ length: 161 }, (_, i) => -4 + i * 0.05);
  const lvP = (th, b, c) => c + (1 - c) / (1 + Math.exp(-LV.a * (th - b)));
  const lvInfo = (th, b, c = LV.c) => { const p = lvP(th, b, c), k = (p - c) / (1 - c); return (LV.a * LV.a * k * k * (1 - p)) / p; };
  const lvB = (bk, unit, d) => LV.b[d] + ((bk === 'ma' || bk === 'fm') && /2$/.test(unit) ? 0.4 : 0);
  function lvEstimate(resp) {
    let max = -Infinity; const lp = GRID.map((th) => {
      let v = -0.5 * th * th;
      resp.forEach((r) => { const p = lvP(th, r.b, r.idk ? 0 : LV.c); v += r.s * Math.log(p) + (1 - r.s) * Math.log(1 - p); });
      if (v > max) max = v; return v;
    });
    let w = 0, m1 = 0, m2 = 0; GRID.forEach((th, i) => { const e = Math.exp(lp[i] - max); w += e; m1 += e * th; m2 += e * th * th; });
    const th = m1 / w; return { th, sd: Math.sqrt(Math.max(0, m2 / w - th * th)) };
  }
  /* Cambridge and Pearson grades both run A* to E; the cut-offs on θ are rough, and the page says so */
  const GRADES = [[1.5, 'A*'], [0.9, 'A'], [0.3, 'B'], [-0.3, 'C'], [-0.9, 'D'], [-1.5, 'E']];
  const gradeAt = (th) => (GRADES.find(([cut]) => th >= cut) || [0, 'U'])[1];
  const autoQ = (x) => x && x.p.every((p) => p.n || p.e);
  /* a question from this lesson at level d whose every part is marked from the typed answer */
  async function lvMake(id, d, seed) {
    for (let k = 0; k < 6; k++) {
      const sd = seed + k * 7919;
      let it = d < 3 && EL.gens[id] ? EL.genAt(id, sd, d) : EL.xq.at(id, d, sd);
      if (!it && EL.gens[id]) it = EL.genAt(id, sd, 0);
      if (!it) return null;
      try { await EL.itemReady(it); } catch (e) { continue; }
      const x = EL.qOf(it); if (autoQ(x)) return it;
    }
    return null;
  }
  /* the next question: the most informative level at the current estimate (a near tie is broken at random, so two
     students at the same point see different questions), from the next unit in turn, in a lesson not yet used */
  async function lvNext(R) {
    const all = EL.my.topics(R.b); if (all[0]) await EL.xq.load([all[0].id]).catch(() => {});
    const lessons = EL.my.topics(R.b).filter((t) => EL.gens[t.id] || EL.xq.at(t.id, 2, 1));
    const k = R.items.length, th = R.th;
    const inf = [1, 2, 3].map((d) => [d, lvInfo(th, LV.b[d]) * (0.85 + Math.random() * 0.3)]).sort((a, b) => b[1] - a[1]);
    for (let tries = 0; tries < 12; tries++) {
      const unit = R.units[(k + tries) % R.units.length];
      let pool = lessons.filter((t) => t.ch === unit && !R.used.includes(t.id));
      if (!pool.length) pool = lessons.filter((t) => !R.used.includes(t.id));
      if (!pool.length) pool = lessons;
      const t = pool[Math.floor(Math.random() * pool.length)];
      for (const [d] of inf) {
        const it = await lvMake(t.id, d, (Math.random() * 1e9) | 0);
        if (it) { R.used.push(t.id); return it; }
      }
    }
    return null;
  }
  const lvGet = () => EL.get('el-level-run', null);
  const lvPut = (R) => { try { if (R) localStorage.setItem('el-level-run', JSON.stringify(R)); else localStorage.removeItem('el-level-run'); } catch (e) {} };
  const lvAll = () => EL.get('el-level', []);
  function levelIntro(view) {
    const cs = mine(), live = lvGet(), hist = lvAll();
    let b = live ? live.b : EL.get('el-level-b', cs[0]); if (!cs.includes(b)) b = cs[0];
    view.innerHTML = head('Level test', 'Find your level.', 'Twenty questions from across a course. They get harder when you are right and easier when you are not, so the test finds your level quickly.') + body(`
      ${live ? `<div class="card tr-live"><p><b>Your level test is paused</b> at question ${live.resp.length + 1} of ${LV.n} (${esc(book(live.b).short)}).</p><p><a class="pill" href="#test/level/run">Resume</a> <button type="button" class="ax-link dark" id="lvx-drop">Start again</button></p></div>` : ''}
      <section class="card lvx-what"><h2 class="card-h">What to expect</h2>
        <ul class="lvx-list">
          <li><b>About 20 to 30 minutes.</b> Twenty questions, one at a time, from every unit of the course.</li>
          <li><b>It adapts to you.</b> Questions get harder or easier as you go.</li>
          <li><b>Type your answers.</b> Use the calculator and paper as in an exam.</li>
          <li><b>Choose "I don't know"</b> rather than guessing: it gives a truer result.</li>
          <li><b>No marks until the end.</b> Then you see every answer with its working.</li>
          <li><b>You can stop</b> and come back later.</li>
        </ul></section>
      ${live ? '' : `<section class="card lvx-which"><h2 class="card-h">Which course?</h2>
        <div class="row">${seg('Course', 'b', cs.map((x) => [x, esc(book(x).short)]), b)}</div>
        <p class="tb-go"><button type="button" class="pill big" id="lvx-go">Start the level test</button><span class="tb-msg muted" aria-live="polite"></span></p></section>`}
      <section class="card lvx-past" aria-labelledby="lvh-h"><h2 class="card-h" id="lvh-h">Your results</h2>${hist.length ? `<ol class="th">${hist.map((r, i) => `<li><a href="#test/level/r/${i}"><span class="th-d">${esc(EL.dayName(r.when))}</span><span class="th-t">${esc(book(r.b) ? book(r.b).title : r.b)}</span><span class="th-s">${r.grade === 'U' ? 'below E' : 'Grade ' + esc(r.grade)}</span>${chev}</a></li>`).join('')}</ol>` : es('normal', '<p class="muted">Your results will appear here: a rough grade, your units from strongest to weakest, and where to start.</p>', 'es-in')}</section>
      <p class="nextstep"><a class="ax-link dark" href="#test">‹ All tests</a></p>`, 'p-level');
    if ($('#lvx-drop')) $('#lvx-drop').onclick = () => { lvPut(null); levelIntro(view); };
    const go = $('#lvx-go'); if (!go) return;
    segPick(view, 'b', (v) => { b = v; EL.put('el-level-b', v); });
    go.onclick = async () => {
      go.disabled = true; $('.tb-msg', view).textContent = 'Choosing the first question…';
      const units = shuffle(EL.chapters[b].map(([u]) => u).filter((u) => EL.my.topics(b).some((t) => t.ch === u)));
      const R = { at: Date.now(), b, units, used: [], items: [], st: [], resp: [], th: 0, sd: 1 };
      const it = await lvNext(R);
      if (!it) { go.disabled = false; $('.tb-msg', view).textContent = 'There are no questions for this course yet.'; return; }
      R.items.push(it); lvPut(R); location.hash = '#test/level/run';
    };
  }
  function levelRun(view) {
    const R = lvGet(); if (!R) { location.hash = '#test/level'; return; }
    view.innerHTML = `<div class="tr">
      <div class="tr-bar"><div class="tr-in"><span class="tr-t">Level test · ${esc(book(R.b).short)}</span><span class="lvx-prog" aria-hidden="true"><i></i></span><span class="tr-clock lvx-n"></span><a class="pill small" href="#test/level" title="Your answers so far are kept">Stop for now</a></div></div>
      ${body(`<div id="lvx-q"></div>
        <p class="lvx-msg" aria-live="polite"></p>
        <p class="tr-pn"><button type="button" class="ax-link dark" id="lvx-idk">I don't know</button><button type="button" class="pill" id="lvx-next">Next question</button></p>`, 'p-lvrun')}
    </div>`;
    const host = $('#lvx-q'), msg = $('.lvx-msg'), next = $('#lvx-next'), idk = $('#lvx-idk');
    let ctrl = null, busy = false;
    const show = async () => {
      const k = R.resp.length, it = R.items[k];
      $('.lvx-n').textContent = `${k + 1} of ${LV.n}`; $('.lvx-prog i').style.width = ((100 * k) / LV.n).toFixed(1) + '%';
      next.textContent = k + 1 === LV.n ? 'Finish' : 'Next question'; msg.textContent = '';
      await EL.itemReady(it);
      ctrl = EL.qcard(host, it, { mode: 'test', typed: true, num: `Question ${k + 1}`, state: R.st[k] || undefined, uid: 'lv', save: false, link: false, focus: true, onChange: () => { R.st[k] = ctrl.state; lvPut(R); msg.textContent = ''; } });
      window.scrollTo(0, 0);
    };
    const answer = async (dontKnow) => {
      if (busy || !ctrl) return;
      const k = R.resp.length, it = R.items[k], x = EL.qOf(it), st = ctrl.state;
      if (!dontKnow && !st.ans.some((a) => a && a.trim())) { msg.textContent = 'Type an answer, or choose "I don\'t know".'; return; }
      busy = true; next.disabled = idk.disabled = true;
      let got = 0;
      x.p.forEach((p, j) => { const qt = [x.p.length === 1 ? x.q : '', p.q].filter(Boolean).join(' '); const ok = !dontKnow && EL.checkPart(Object.assign({}, p, { q: qt }), st.ans[j] || ''); st.got[j] = ok ? p.m || 1 : 0; st.auto[j] = ok; if (ok) got += p.m || 1; });
      const id = EL.itemLesson(it);
      R.st[k] = st; R.resp.push({ id, u: EL.byId[id].ch, d: x.d, b: lvB(R.b, EL.byId[id].ch, x.d), s: got / Math.max(1, x.tm), idk: !!dontKnow });
      Object.assign(R, lvEstimate(R.resp));
      if (R.resp.length >= LV.n) return lvFinish(R);
      msg.textContent = '';
      const it2 = await lvNext(R);
      if (!it2) return lvFinish(R);
      R.items.push(it2); lvPut(R); busy = false; next.disabled = idk.disabled = false; show();
    };
    next.onclick = () => answer(false); idk.onclick = () => answer(true);
    host.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('q-in')) { e.preventDefault(); answer(false); } });
    show();
  }
  function lvFinish(R) {
    const lo = gradeAt(R.th - R.sd), hi = gradeAt(R.th + R.sd);
    const res = { when: EL.day(), at: R.at, b: R.b, th: +R.th.toFixed(3), sd: +R.sd.toFixed(3), grade: gradeAt(R.th), lo, hi, items: R.items.slice(0, R.resp.length), st: R.st.slice(0, R.resp.length), resp: R.resp };
    const all = lvAll(); all.unshift(res); EL.put('el-level', all.slice(0, 12));
    lvPut(null); location.hash = '#test/level/r/0';
  }
  async function levelResult(view, i) {
    const r = lvAll()[i]; if (!r) { location.hash = '#test/level'; return; }
    await Promise.all(r.items.map((it) => EL.itemReady(it).catch(() => {})));
    const B = book(r.b), right = r.resp.reduce((a, x) => a + x.s, 0);
    const headline = r.grade === 'U' ? 'You are working towards grade E.' : `You are working at about grade ${r.grade}.`;
    const range = r.lo === r.hi ? '' : `Most likely between ${r.hi === 'U' ? 'below E' : r.hi} and ${r.lo === 'U' ? 'below E' : r.lo}.`;
    /* units from strongest to weakest, and lessons to start with: those missed, easiest first, in course order */
    const per = {}; r.resp.forEach((x) => { const o = per[x.u] || (per[x.u] = [0, 0]); o[0] += x.s; o[1]++; });
    const uname = (u) => (EL.chapters[r.b].find((c) => c[0] === u) || [u, u])[1];
    const units = Object.entries(per).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]);
    const missed = [...new Set(r.resp.filter((x) => x.s < 0.5).sort((a, b) => a.d - b.d || EL.topics.indexOf(EL.byId[a.id]) - EL.topics.indexOf(EL.byId[b.id])).map((x) => x.id))].slice(0, 8);
    const fmt1 = (v) => (Math.round(v * 10) / 10).toString();
    view.innerHTML = head('Level test', 'Your result.', `${esc(B.title)} · ${esc(EL.dayName(r.when, true))} · ${r.resp.length} questions`) + body(`
      <section class="card lvx-hero"><p class="lvx-g" aria-hidden="true"><small>Grade</small><b>${r.grade === 'U' ? '&lt;E' : esc(r.grade)}</b></p>
        <div><p class="lvx-h">${esc(headline)}</p>${range ? `<p>${esc(range)}</p>` : ''}<p class="muted">A rough estimate from ${r.resp.length} questions (${fmt1(right)} answered right), not an exam grade. It sharpens as you practise; take the test again in a few weeks to see how you have moved.</p></div>${EL.draw.scale(r.grade, r.lo, r.hi)}</section>
      <section class="card lvx-units"><h2 class="card-h">By unit, strongest first</h2>
        <ul class="res-by">${units.map(([u, [g, n]]) => `<li><span class="rb-t">${esc(uname(u))}</span><span class="rb-bar ${strong(g / n)}" aria-hidden="true"><i style="width:${((100 * g) / n).toFixed(1)}%"></i></span><span class="rb-n">${fmt1(g)} of ${n}</span></li>`).join('')}</ul></section>
      ${missed.length ? `<section class="card lvx-start"><h2 class="card-h">Where to start</h2><p class="muted">The lessons behind the questions you missed, easiest first.</p>
        <ol class="lvx-path">${missed.map((id) => `<li><span class="lvx-t">${esc(EL.num(id))} ${esc(EL.byId[id].title)}</span><span class="lvx-a"><a class="ax-link dark" href="#t/${id}">Watch</a><a class="ax-link dark" href="#t/${id}/practise">Practise</a></span></li>`).join('')}</ol></section>` : '<section class="card lvx-start"><h2 class="card-h">Every question right</h2><p>Try a past-paper style paper under Tests to stretch yourself.</p></section>'}
      <h2 class="sec-t">Your answers</h2>
      <p class="sec-p">Each question with your answer, the mark scheme and the working.</p>
      <div id="lvx-rev">${r.items.map((_, k) => `<div class="res-i" id="lv-${k}"></div>`).join('')}</div>
      <p class="nextstep"><a class="pill" href="#test/level">Take it again with new questions</a> <a class="ax-link dark" href="#test">All tests</a></p>`, 'p-lvres');
    r.items.forEach((it, k) => { const st = JSON.parse(JSON.stringify(r.st[k] || {})); if (r.resp[k] && r.resp[k].idk) st.ans = (st.ans || []).map(() => ''); EL.qcard($('#lv-' + k), it, { mode: 'review', typed: true, num: `Question ${k + 1}${r.resp[k] && r.resp[k].idk ? ' · I don\'t know' : ''}`, state: st.ans ? st : undefined, uid: 'lr' + k, save: true }); });
  }

  /* ---------- Plan ---------- */
  const tabs = (on) => `<nav class="ph-tabs" aria-label="Plan"><a href="#plan"${on === 'plan' ? ' aria-current="page"' : ''}>Study plan</a><a href="#plan/sets"${on === 'sets' ? ' aria-current="page"' : ''}>Question sets</a></nav>`;
  function planProgress(p) { let a = 0, n = 0; Object.keys(p.days).forEach((d) => p.days[d].forEach((t, i) => { n++; if (p.done[d + ':' + i] || (t.k === 'lesson' && EL.state(t.id) === 'qed')) a++; })); return [a, n]; }
  P.plan = function (view, sub, a, b) {
    if (sub === 'sets') return sets(view, a, b);
    const p = EL.plan.get();
    view.innerHTML = head('Plan', p ? 'Your revision plan.' : 'Plan your revision.', p ? `Exam on ${esc(EL.dayName(p.exam, true))}.` : 'Set your exam date and the days you can study. The lessons are spread out for you, with the last stretch kept for revision and topic tests.', tabs('plan')) + body(p ? planView(p) : planForm(), p ? 'p-plan' : 'p-form');
    if (!p) bindForm(view); else bindPlan(view, p);
  };
  function planForm() {
    const cs = mine(), wd = [1, 2, 3, 4, 5], soon = EL.dayAdd(EL.day(), 2);
    /* the school's mocks, while they are still ahead (mock-date.js, never written here); for the A Level courses alone, eight weeks */
    const M = window.FreshMockDate, mock = M && M.span.from >= soon && cs.some((b) => ['ig', 'ic', 'am'].includes(b)) ? M.span.from : '', d0 = mock || EL.dayAdd(EL.day(), 56);
    return `<form class="card pf" id="pf"><span class="pf-d" aria-hidden="true">${EL.draw.small('throwing')}</span>
      <h2 class="card-h">Make a plan</h2>
      <div class="row"><label class="lbl" for="pf-date">Exam date</label><input type="date" id="pf-date" min="${soon}" value="${d0}" required>${mock ? `<span class="muted">The school mocks start on ${esc(EL.dayName(mock))}. Change it if your exam is another day.</span>` : ''}</div>
      <div class="row"><span class="lbl">Courses</span><div class="seg multi" role="group" aria-label="Courses">${cs.map((b) => `<button type="button" data-c="${b}" aria-pressed="true">${esc(book(b).short)}</button>`).join('')}</div></div>
      <div class="row"><span class="lbl">Lessons</span>${seg('Lessons', 'l', [['left', 'Not yet mastered'], ['all', 'Every lesson']], 'left')}</div>
      <div class="row"><span class="lbl">Study days</span><div class="seg multi" role="group" aria-label="Study days">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button type="button" data-w="${d}" aria-pressed="${wd.includes(d)}">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]}</button>`).join('')}</div></div>
      <p class="row-note" id="pf-note" aria-live="polite"></p>
      <p><button class="pill big" type="submit">Make my plan</button></p>
    </form>`;
  }
  function bindForm(view) {
    const f = $('#pf'), st = { c: mine(), l: 'left', w: [1, 2, 3, 4, 5] };
    const ids = () => EL.my.topics().filter((t) => st.c.includes(t.b) && (st.l === 'all' || EL.state(t.id) !== 'qed')).map((t) => t.id);
    const note = () => {
      const exam = $('#pf-date').value, n = ids().length; if (!exam || exam <= EL.day()) { $('#pf-note').textContent = 'Choose a date after today.'; return; }
      const p = EL.plan.make({ exam, wd: st.w, ids: ids() });
      if (!p) { $('#pf-note').textContent = 'There are no study days before that date. Add more days.'; return; }
      const days = Object.keys(p.days).length;
      $('#pf-note').textContent = `${n} lesson${n === 1 ? '' : 's'} over ${days} study day${days === 1 ? '' : 's'}: ${p.per ? `about ${p.per} a day` : 'all on the revision days'}, then ${p.rev} day${p.rev === 1 ? '' : 's'} of revision and topic tests.${p.per > 3 ? ' That is a lot each day: an earlier start or more study days would help.' : ''}`;
    };
    f.addEventListener('click', (e) => {
      const c = e.target.closest('[data-c]'), w = e.target.closest('[data-w]');
      if (c) { const on = c.getAttribute('aria-pressed') !== 'true'; if (!on && st.c.length === 1) return; c.setAttribute('aria-pressed', on); st.c = on ? st.c.concat(c.dataset.c) : st.c.filter((x) => x !== c.dataset.c); note(); }
      if (w) { const on = w.getAttribute('aria-pressed') !== 'true'; if (!on && st.w.length === 1) return; w.setAttribute('aria-pressed', on); const d = +w.dataset.w; st.w = on ? st.w.concat(d) : st.w.filter((x) => x !== d); note(); }
    });
    segPick(f, 'l', (v) => { st.l = v; note(); });
    $('#pf-date').oninput = note; note();
    f.onsubmit = (e) => {
      e.preventDefault(); const exam = $('#pf-date').value; if (!exam || exam <= EL.day()) return note();
      const p = EL.plan.make({ exam, wd: st.w, ids: ids() }); if (!p) return note();
      EL.plan.save(p); EL.toast('Your plan is ready'); P.plan(view);
    };
  }
  function planView(p) {
    const t = EL.day(), [a, n] = planProgress(p), left = EL.dayDiff(t, p.exam);
    const behind = Object.keys(p.days).filter((d) => d < t).reduce((s, d) => s + p.days[d].filter((x, i) => !p.done[d + ':' + i] && !(x.k === 'lesson' && EL.state(x.id) === 'qed')).length, 0);
    const up = Object.keys(p.days).sort().filter((d) => d > t);
    const dayBlock = (d) => `<li class="pd"><p class="pd-h">${esc(EL.dayName(d))}</p><ul class="tks">${p.days[d].map((x, i) => taskHtml(p, d, x, i)).join('')}</ul></li>`;
    return `<div class="col-a"><section class="card pv-top">
        <div class="pv-n"><p><b>${Math.max(0, left)}</b> day${left === 1 ? '' : 's'} to go</p><p class="pv-pc">${a} of ${n} tasks done</p></div>
        <span class="pv-bar" aria-hidden="true"><i style="width:${((100 * a) / Math.max(1, n)).toFixed(1)}%"></i></span>
        ${behind ? `<p class="pv-late">${behind} task${behind === 1 ? '' : 's'} from earlier days ${behind === 1 ? 'is' : 'are'} not done. Replanning spreads ${behind === 1 ? 'it' : 'them'} over the days that are left.</p>` : ''}
        <p class="pv-go"><button type="button" class="pill quiet" id="pv-re">Replan from today</button> <button type="button" class="ax-link dark" id="pv-del">Delete the plan</button></p>
        <div class="card pv-sure" id="pv-sure" hidden><p>Delete this plan? Your ticks go with it.</p><p><button type="button" class="pill" id="pv-yes">Delete it</button> <button type="button" class="ax-link dark" id="pv-no">Keep it</button></p></div>
      </section>
      <section class="card"><h2 class="card-h">Today · ${esc(EL.dayName(t))}</h2>${todayHtml(p)}</section></div>
      <section class="card pv-up"><h2 class="card-h">Coming up</h2>${up.length ? `<ol class="pds">${up.slice(0, 7).map(dayBlock).join('')}</ol>${up.length > 7 ? `<details class="pd-more"><summary>Show the whole plan (${up.length - 7} more days)</summary><ol class="pds">${up.slice(7).map(dayBlock).join('')}</ol></details>` : ''}` : '<p class="muted">Nothing else before the exam.</p>'}</section>`;
  }
  function bindPlan(view, p) {
    bindToday(view);
    $('#pv-re').onclick = () => { const np = EL.plan.replan(p); EL.plan.save(np); EL.toast('Replanned from today'); P.plan(view); };
    $('#pv-del').onclick = () => { $('#pv-sure').hidden = false; };
    $('#pv-no').onclick = () => { $('#pv-sure').hidden = true; };
    $('#pv-yes').onclick = () => { EL.plan.clear(); P.plan(view); };
  }

  /* ---------- question sets ---------- */
  async function sets(view, id, go) {
    const s = id && EL.sets.get(id);
    if (s && go === 'go') return practiseSet(view, s);
    if (s) {
      await Promise.all(s.items.filter((it) => it.k === 'bank').map((it) => EL.bank.load(it.q.split(':')[0])));
      view.innerHTML = head('Question set', esc(s.name), `${s.items.length} question${s.items.length === 1 ? '' : 's'}${s.auto ? ' · questions leave this set once you get them right' : ''}`, tabs('sets')) + body(`
        <div class="card"><p class="set-go">${s.items.length ? `<a class="pill" href="#plan/sets/${s.id}/go">Practise this set</a>` : ''}${s.auto ? '' : ` <button type="button" class="ax-link dark" id="set-ren">Rename</button> <button type="button" class="ax-link dark" id="set-del">Delete the set</button>`}</p>
          <form id="set-rf" hidden><label class="sr" for="set-rn">Name</label><input id="set-rn" value="${esc(s.name)}" maxlength="60"> <button class="pill small" type="submit">Save</button></form>
          ${s.items.length ? `<ol class="set-l">${s.items.map((it, k) => { const x = EL.qOf(it); return x ? `<li><span class="lv lv${x.d}">${EL.LEVEL[x.d]}</span><span class="set-b"><span class="set-t">${esc(EL.num(x.t))} ${esc(EL.byId[x.t].title)}</span><span class="set-p">${esc(preview(it))}</span></span><button type="button" class="ax-link dark" data-k="${k}">Remove</button></li>` : ''; }).join('')}</ol>` : es('pascal', '<p class="muted">Empty for now. Use the bookmark on any question to save it here.</p>', 'es-in')}
        </div>`, 'p-set');
      view.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { EL.sets.drop(s.id, s.items[+b.dataset.k]); sets(view, id); }));
      if ($('#set-ren')) { $('#set-ren').onclick = () => { $('#set-rf').hidden = false; $('#set-rn').focus(); }; $('#set-rf').onsubmit = (e) => { e.preventDefault(); EL.sets.rename(s.id, $('#set-rn').value.trim() || s.name); sets(view, id); }; }
      if ($('#set-del')) $('#set-del').onclick = () => { EL.sets.remove(s.id); location.hash = '#plan/sets'; };
      return;
    }
    const L = EL.sets.all();
    view.innerHTML = head('Plan', 'Your question sets.', 'Collect questions to come back to: hard ones, favourites, a list for the night before. My mistakes fills itself.', tabs('sets')) + body(`
      <div class="sets-g">${L.map((x) => `<article class="card set-c"><span class="set-d" aria-hidden="true">${EL.draw.small(x.auto ? 'spiral' : ['pascal', 'waves', 'network', 'conics', 'halves', 'rose'][[...x.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 6])}</span><h2 class="card-h"><a href="#plan/sets/${x.id}">${esc(x.name)}</a></h2><p class="muted">${x.items.length} question${x.items.length === 1 ? '' : 's'}</p><p>${x.items.length ? `<a class="pill small" href="#plan/sets/${x.id}/go">Practise</a> ` : ''}<a class="ax-link dark" href="#plan/sets/${x.id}">Open ${chev}</a></p></article>`).join('')}
        <form class="card set-c set-new" id="set-new"><h2 class="card-h">New set</h2><label class="sr" for="sn">Name</label><input id="sn" placeholder="e.g. Before the mock" maxlength="60"><p><button class="pill small" type="submit">Create</button></p></form></div>`, 'p-sets');
    $('#set-new').onsubmit = (e) => { e.preventDefault(); const n = $('#sn').value.trim(); if (!n) return; const nid = EL.sets.create(n); location.hash = '#plan/sets/' + nid; };
  }
  async function practiseSet(view, s) {
    const items = s.items.slice(); let k = 0, got = 0, of = 0;
    await Promise.all(items.filter((it) => it.k === 'bank').map((it) => EL.bank.load(it.q.split(':')[0])));
    view.innerHTML = head('Practise', esc(s.name), `${items.length} question${items.length === 1 ? '' : 's'}, in order`, tabs('sets')) + body('<div id="sp"></div>', 'p-setgo');
    const host = $('#sp');
    const next = () => {
      if (k >= items.length) { host.innerHTML = es('rose', `<h2 class="card-h">Set finished.</h2><p>${got} of ${of} marks.</p><p><a class="pill" href="#plan/sets/${s.id}">Back to the set</a></p>`); return; }
      const it = items[k];
      EL.qcard(host, it, { num: `${k + 1} of ${items.length}`, next: k === items.length - 1 ? 'Finish' : 'Next question', onNext: () => { k++; next(); scrollTo(0, 0); }, onDone: (sc) => { got += sc.got; of += sc.of; EL.record(it, sc); }, focus: true });
    };
    next();
  }

  /* ---------- Activity ---------- */
  P.activity = function (view) {
    let range = EL.get('el-actr', 14); if (![7, 14, 30, 90].includes(range)) range = 14;
    view.innerHTML = head('Activity', 'Your study time.', 'Time counts while Elements is open and you are using it, or while a lecture plays. It is kept in this browser only.') + body(`
      <div class="filters one">${seg('Show the last', 'r', [[7, '7 days'], [14, '14 days'], [30, '30 days'], [90, '90 days']], range)}</div>
      <div class="tiles" id="ac-tiles"></div>
      <section class="card chart" aria-labelledby="c1"><h2 class="card-h" id="c1">Minutes on Elements each day</h2><div class="ch" id="ch-time"></div></section>
      <section class="card chart" aria-labelledby="c2"><h2 class="card-h" id="c2">Questions answered each day</h2><div class="ch" id="ch-q"></div></section>
      <section class="card chart" aria-labelledby="c3"><h2 class="card-h" id="c3">Time by course</h2><div id="ac-by"></div></section>
      <details class="card tbl"><summary>Show the numbers as a table</summary><div id="ac-tbl"></div></details>
      <section class="card keep" aria-labelledby="c4"><h2 class="card-h" id="c4">Keep your progress</h2><div id="ac-keep"></div></section>`, 'p-act');
    /* a backup file of everything Elements keeps in this browser (../../fresh-tools.js) */
    const KEEP = { site: 'elements', name: 'Elements', prefixes: ['el-'], btn: 'pill', btn2: 'btn ghost' };
    if (window.FreshBackup) { const k = $('#ac-keep'); k.innerHTML = FreshBackup.card(KEEP); FreshBackup.wire(k, KEEP); }
    const draw = () => {
      const D = EL.act.days(range), tot = D.reduce((s, d) => s + d.s, 0), q = D.reduce((s, d) => s + (d.q || 0), 0), c = D.reduce((s, d) => s + (d.c || 0), 0), today = EL.act.get(EL.day());
      const mastered = EL.topics.filter((t) => EL.state(t.id) === 'qed').length;
      $('#ac-tiles').innerHTML = [['Today', EL.mins(today.s || 0)], [`Last ${range} days`, EL.mins(tot)], ['Streak', `${EL.act.streak()} day${EL.act.streak() === 1 ? '' : 's'}`], ['Questions', String(q), q ? `${Math.round((100 * c) / q)}% right` : ''], ['Lessons mastered', String(mastered)]]
        .map(([k, v, sub]) => `<div class="tile"><p class="tile-k">${k}</p><p class="tile-v">${v}</p>${sub ? `<p class="tile-s">${sub}</p>` : ''}</div>`).join('');
      cols($('#ch-time'), D, (d) => Math.round(d.s / 60), (v) => `${v} min`, 'var(--chart-a)');
      cols($('#ch-q'), D, (d) => d.q || 0, (v, d) => `${v} answered${v ? ` · ${d.c || 0} right` : ''}`, 'var(--chart-b)');
      const by = EL.books.map((b) => [b, D.reduce((s, d) => s + (d[b.id] || 0), 0)]), other = Math.max(0, tot - by.reduce((s, x) => s + x[1], 0)), mx = Math.max(1, ...by.map((x) => x[1]), other);
      $('#ac-by').innerHTML = `<ul class="hb">${by.concat([[{ title: 'Study, tests and planning' }, other]]).map(([b, s]) => `<li><span class="hb-t">${esc(b.title)}</span><span class="hb-bar" aria-hidden="true"><i style="width:${((100 * s) / mx).toFixed(1)}%"></i></span><span class="hb-n">${EL.mins(s)}</span></li>`).join('')}</ul>`;
      $('#ac-tbl').innerHTML = `<div class="scroll"><table class="qt"><thead><tr><th>Day</th><th>Minutes</th><th>Answered</th><th>Right</th><th>Lecture minutes</th></tr></thead><tbody>${D.slice().reverse().map((d) => `<tr><td>${esc(EL.dayName(d.d))}</td><td>${Math.round(d.s / 60)}</td><td>${d.q || 0}</td><td>${d.c || 0}</td><td>${Math.round((d.l || 0) / 60)}</td></tr>`).join('')}</tbody></table></div>`;
    };
    segPick($('.filters', view), 'r', (v) => { range = +v; EL.put('el-actr', range); draw(); });
    draw();
  };
  /* columns: one series, a hairline grid, rounded tops, a tooltip on hover and on keyboard focus */
  function cols(host, D, val, tipText, color) {
    host.innerHTML = '<svg class="ch-s" role="img"></svg><div class="ch-tip" role="status" hidden></div>';
    const svg = host.querySelector('svg'), tip = host.querySelector('.ch-tip'), vals = D.map(val);
    svg.setAttribute('aria-label', `${vals.reduce((a, b) => a + b, 0)} in total over ${D.length} days; the table below lists each day.`);
    let geo = null, cur = -1;
    /* the scale: two to five whole-number steps of 1, 2 or 5 times a power of ten, so every tick is a whole number */
    const scale = (m) => { for (let p = 1; ; p *= 10) for (const f of [1, 2, 5]) { const step = f * p, nt = Math.max(2, Math.ceil(m / step)); if (nt <= 5) return { top: nt * step, nt }; } };
    const draw = () => {
      const W = Math.max(280, host.clientWidth), H = innerWidth >= 1200 ? 280 : 220, L = 40, Bm = 26, T = 12, n = D.length, { top, nt } = scale(Math.max(...vals, 0)), band = (W - L - 4) / n, bw = Math.max(2, Math.min(24, band - 2));
      const Y = (v) => T + (H - T - Bm) * (1 - v / top);
      let s = '';
      for (let k = 0; k <= nt; k++) { const v = (top * k) / nt, y = Math.round(Y(v)) + 0.5; s += `<line x1="${L}" x2="${W}" y1="${y}" y2="${y}" class="ch-g"/><text x="${L - 8}" y="${y + 4}" class="ch-y">${Number(v.toFixed(1))}</text>`; }
      const every = Math.ceil(n / Math.max(1, Math.floor((W - L) / 56)));
      D.forEach((d, i) => {
        const v = vals[i], x = L + 2 + band * i + (band - bw) / 2, y = Y(v), h = H - Bm - y, r = Math.min(4, h, bw / 2);
        if (v > 0) s += `<path class="ch-b${i === cur ? ' on' : ''}" fill="${color}" d="M${x},${H - Bm} V${y + r} Q${x},${y} ${x + r},${y} H${x + bw - r} Q${x + bw},${y} ${x + bw},${y + r} V${H - Bm} Z"/>`;
        if ((n - 1 - i) % every === 0) { const t = EL.dayDate(d.d); s += `<text x="${x + bw / 2}" y="${H - 8}" class="ch-x">${t.getDate()}/${t.getMonth() + 1}</text>`; }
      });
      s += `<rect class="ch-hit" x="${L}" y="0" width="${W - L}" height="${H - Bm}" fill="transparent"/>`;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.innerHTML = s;
      geo = { L, band, n };
    };
    const show = (i) => {
      if (i < 0 || i >= D.length) { tip.hidden = true; cur = -1; draw(); return; }
      cur = i; draw();
      const d = D[i]; tip.innerHTML = ''; const b = document.createElement('b'); b.textContent = tipText(vals[i], d); const sm = document.createElement('span'); sm.textContent = EL.dayName(d.d, true); tip.append(b, sm);
      tip.hidden = false; const x = geo.L + geo.band * (i + 0.5); tip.style.left = EL.clamp(x, 70, host.clientWidth - 70) + 'px';
    };
    svg.addEventListener('pointermove', (e) => { const r = svg.getBoundingClientRect(), i = Math.floor(((e.clientX - r.left) * (host.clientWidth / Math.max(1, r.width)) - geo.L) / geo.band); show(i); });
    svg.addEventListener('pointerleave', () => show(-1));
    host.tabIndex = 0; host.setAttribute('aria-label', 'Chart. Use the arrow keys to read each day.');
    host.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(EL.clamp((cur < 0 ? D.length : cur) + (e.key === 'ArrowRight' ? 1 : -1), 0, D.length - 1)); } });
    host.addEventListener('blur', () => show(-1));
    draw();
    const ro = new ResizeObserver(() => draw()); ro.observe(host);
  }
})();
