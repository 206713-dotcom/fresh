/* Fresh A Level: the course pages, started by embed.js inside a subject's site. Addresses: #a-level (its topics; #a-level/as and
   #a-level/a2 open one level) · #a-level/<lesson id> · #a-level/cards (flashcards of the definitions) · #a-level/test (mixed questions);
   the last two take a topic's number after them.
   The lesson list is data/<subject>.json (made by build.mjs); a topic's text is fetched when one of its lessons opens.
   Saved in the browser only: `fresh:alevel:v1` { best: { "biology/1.1": [right, asked, day] }, last: { biology: "1.1" }, cards: { "biology/term": box } }.
   The answers of the lesson that is open are kept for the visit only (sessionStorage `fresh:alevel:run`), so a reload loses nothing. */
window.AL_START = at => {
  'use strict';
  const { main, host, base, id } = at;
  const V = 3, KEY = 'fresh:alevel:v1', SUBJECTS = window.AL_SUBJECTS, P = window.ALParse, D = window.ALDraw, { esc } = D;
  const $ = (s, el = main) => el.querySelector(s), $$ = (s, el = main) => [...el.querySelectorAll(s)];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const saved = () => { let v; try { v = JSON.parse(localStorage.getItem(KEY)); } catch { /* private window */ } v = v && typeof v === 'object' ? v : {}; for (const k of ['best', 'last', 'cards']) if (!v[k] || typeof v[k] !== 'object') v[k] = {}; return v; };
  const save = fn => { const v = saved(); fn(v); try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private window */ } };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const PASS = .7;   // of a lesson's multiple choice

  /* ---------- text ---------- */
  const inline = s => esc(s)
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<span class="fr"><span>$1</span><span class="fr-s">/</span><span>$2</span></span>')
    .replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(“‘/-])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  const rich = s => String(s || '').split(/(`[^`]+`)/).map(p => p[0] === '`' && p.length > 2 ? `<code>${esc(p.slice(1, -1))}</code>` : inline(p)).join('');
  // on a phone each row of a table with three columns or more becomes a small card, its cells named by data-h
  const plain = c => esc(String(c).replace(/[*`{}^_]|\[\[|\]\]/g, ''));
  const table = r => `<div class="al-tb${r[0].length > 2 ? ' many' : ''}" tabindex="0"><table><thead><tr>${r[0].map(c => `<th scope="col">${rich(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x => `<tr>${x.map((c, i) => i ? `<td data-h="${plain(r[0][i] || '')}">${rich(c)}</td>` : `<th scope="row">${rich(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const CALL = { key: 'Key idea', warn: 'Watch out', exam: 'In the exam', note: 'Note', analogy: 'Picture it', eg: 'Example', think: 'Think about it' };
  function block(b, sid) {
    const [k, a, c, d, e] = b;
    if (k === 'p') return `<p>${rich(a)}</p>`;
    if (k === 'h3') return `<h3>${rich(a)}</h3>`;
    if (k === 'ul' || k === 'ol') return `<${k} class="${k === 'ul' ? 'dots' : 'num'}">${a.map(x => `<li>${rich(x)}</li>`).join('')}</${k}>`;
    if (k === 'tb') return table(a);
    if (k === 'code') return `<pre tabindex="0"><code>${esc(a)}</code></pre>`;
    if (k === 'eq') return `<div class="al-eq"><b>${rich(a)}</b>${c ? `<span>${rich(c)}</span>` : ''}</div>`;
    if (k === 'def') return `<p class="al-def"><dfn>${rich(a)}</dfn> ${rich(c)}</p>`;
    if (k === 'study') return `<section class="al-study"><h4>${rich(a)} <i>${rich(c)}</i></h4><p>${rich(d)}</p>${e ? `<p class="judge">${rich(e)}</p>` : ''}</section>`;
    if (k === 'quote') return `<blockquote>${rich(a)}${c ? `<cite>${rich(c)}</cite>` : ''}</blockquote>`;
    if (k === 'flow') return D.flow(a, c, rich);
    if (k === 'cycle') return D.cycle(a, c);
    if (k === 'scale') return D.scale(a, c, d, e, rich);
    if (k === 'plot') return D.plot(a, c, d, e);
    if (k === 'fig') { const f = ((window.AL_FIGS || {})[sid] || {})[a]; return f ? `<figure class="al-fig drawn">${f()}${c ? `<figcaption class="under">${rich(c)}</figcaption>` : ''}</figure>` : ''; }
    return `<aside class="al-call ${k}"><b>${CALL[k]}</b><p>${rich(a)}</p></aside>`;
  }

  /* ---------- loading ---------- */
  const got = {}, script = {};
  const fetched = (url, how) => got[url] || (got[url] = fetch(`${base}${url}?v=${V}`).then(r => { if (!r.ok) throw new Error(r.status); return r[how](); }).catch(e => { delete got[url]; throw e; }));
  const course = s => fetched(`data/${s.id}.json`, 'json');
  const topicText = (s, t) => fetched(`src/${s.id}/${t.file}`, 'text').then(x => P.parse(x).topics.find(y => y.n === t.n));
  const figures = s => !s.figs ? Promise.resolve() : script[s.id] || (script[s.id] = new Promise(done => { const el = document.createElement('script'); el.src = `${base}figs/${s.id}.js?v=${V}`; el.onload = el.onerror = done; document.head.append(el); }));
  const flat = d => d.topics.flatMap(t => t.lessons.map(l => ({ ...l, t })));
  const state = (s, id) => { const b = saved().best[`${s.id}/${id}`]; return !b ? '' : b[0] / b[1] >= PASS ? 'done' : 'begun'; };

  /* ---------- the pieces every page is made of ---------- */
  const note = t => String(t).replace(/\*/g, ''), LEVEL = { AS: 'AS Level', A2: 'A Level' };
  const crumbs = (lv, ...a) => `<nav class="crumbs" aria-label="You are here">${[[s.name, '#'], ['A Level', `#a-level${lv}`], ...a].map(([t, h], i) => h && i <= a.length ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('')}</nav>`;
  // the site's own drawings (AL_ART in subjects.js); a name it no longer has leaves the place empty
  let draw = null;
  const pictures = s => draw || (draw = Promise.resolve().then(() => window.AL_ART[s.id]()).then(f => k => { try { return f(k) || ''; } catch { return ''; } }, () => () => ''));
  const pic = (f, k) => { const h = String(k).split('+').map(f).join(''); return h ? `<div class="pic" aria-hidden="true">${h}</div>` : ''; };
  const head = (art, kick, title, more) => `<header class="head">${art}<p class="kick">${esc(kick)}</p><h1>${title}</h1>${more}</header>`;
  const topicArt = (s, d, t) => s.art.topics.split(' ')[d.topics.findIndex(x => x.n === t.n)] || s.art.head;
  const options = (d, n) => `<label class="pick">Topic <select><option value="">Every topic</option>${d.topics.map(t => `<option value="${esc(t.n)}" ${t.n === n ? 'selected' : ''}>${esc(t.n)} ${esc(note(t.title))}</option>`).join('')}</select></label>`;
  const picked = where => { $('select').onchange = e => { location.hash = `a-level/${where}${e.target.value ? '/' + e.target.value : ''}`; }; };

  /* ---------- the course page: AS and A Level, one at a time ---------- */
  async function subject(s, want) {
    const [d, f] = await Promise.all([course(s), pictures(s)]), all = flat(d), v = saved(), isDone = l => state(s, l.id) === 'done', done = all.filter(isDone).length;
    const last = all.find(l => l.id === v.last[s.id]), go = last && !isDone(last) ? last : (last && all.slice(all.indexOf(last)).find(l => !isDone(l))) || all.find(l => !isDone(l)) || all[0];
    const lv = want || (last ? go.t.level : 'AS'), T = d.topics.filter(t => t.level === lv), L = T.flatMap(t => t.lessons), n = L.filter(isDone).length;
    const row = l => { const st = state(s, l.id), b = v.best[`${s.id}/${l.id}`]; return `<li><a href="#a-level/${l.id}" class="${st}"><i class="tick"></i><b>${esc(l.id)}</b><span>${rich(l.title)}</span>${st === 'begun' ? `<em>${b[0]} of ${b[1]}</em>` : st ? '<em class="hide">Done</em>' : ''}</a></li>`; };
    main.innerHTML = `${crumbs('')}${head(pic(f, s.art.head), `${s.board} ${s.code}${s.years ? `, ${s.years}` : ''}`, `A Level ${esc(s.name)}`, `<p>Start with AS, then build on it at A Level. Pick a topic, then a lesson.</p><div class="meter" style="--at:${Math.round(done / all.length * 100)}%">${done} of ${plural(all.length, 'lesson')} done<i></i></div>`)}
      <section class="panel next"><div><p class="lbl">${!last ? 'Start here' : go === last ? 'Carry on where you stopped' : 'Next lesson'}</p><b>${esc(go.id)} ${rich(go.title)}</b><small>${esc(LEVEL[go.t.level])}, ${esc(note(go.t.title))}</small></div><a class="btn" href="#a-level/${go.id}">${last && go === last ? 'Carry on' : 'Open lesson'}</a></section>
      <section class="${lv === 'A2' ? 'a2' : 'a1'}"><div class="bar"><nav class="switch" aria-label="AS or A Level"><a href="#a-level/as" ${lv === 'AS' ? 'aria-current="true"' : ''}>AS Level</a><a class="${lv === 'A2' ? '' : 'a2'}" href="#a-level/a2" ${lv === 'A2' ? 'aria-current="true"' : ''}>A Level</a></nav><p>${lv === 'AS' ? 'The first year' : 'The second year, building on AS'}: ${plural(T.length, 'topic')}, ${n ? `${n} of ` : ''}${plural(L.length, 'lesson')}${n ? ' done' : ''}.</p></div>
      <div class="topics">${T.map(t => `<section class="topic panel"><div class="tno">${pic(f, topicArt(s, d, t))}<b>${esc(t.n)}</b></div><div class="in"><h3><span>${rich(t.title)}</span><small>${plural(t.lessons.length, 'lesson')}</small></h3><ol class="list">${t.lessons.map(row).join('')}</ol></div></section>`).join('')}</div></section>
      <div class="cards"><a class="panel" href="#a-level/test">${pic(f, s.art.test)}<div><b>Mixed questions</b><span>Ten at a time from any topic, marked as you go.</span></div></a><a class="panel" href="#a-level/cards">${pic(f, s.art.cards)}<div><b>Flashcards</b><span>Every definition, the ones you know least first.</span></div></a></div>
      ${s.papers ? `<details class="fold panel"><summary>The exam papers</summary>${table([['Paper', 'Time', 'Marks', 'What it tests'], ...s.papers.map(p => p.map(String))])}</details>` : ''}`;
  }

  /* ---------- a lesson ---------- */
  let seen = null;   // watches which section is on screen
  async function lesson(s, id) {
    const d = await course(s), all = flat(d), at = all.findIndex(l => l.id === id);
    if (at < 0) return subject(s);
    const me = all[at], [T, f] = await Promise.all([topicText(s, me.t), pictures(s), figures(s)]), g = T.lessons.find(x => x.id === id), lv = me.t.level;
    save(v => { v.last[s.id] = id; });
    const secs = []; for (const b of g.b) { if (b[0] === 'h2') secs.push({ h: b[1], b: [] }); else if (secs.length) secs[secs.length - 1].b.push(b); else secs.push({ h: '', b: [b] }); }
    let no = 0; for (const x of secs) if (x.h) x.n = ++no;
    const nav = me.t.lessons, asks = g.c.length + g.q.length + g.e.length, code = s.code.split(' and ')[lv === 'A2' ? 1 : 0] || s.code;
    const toc = [...secs.map((x, i) => x.h && [`n${i + 1}`, `${x.n}`, x.h]).filter(Boolean), ['watch', '', 'Watch out'], ['marks', '', 'What earns the marks'], ['check', '', 'Check yourself']].map(([to, n, t]) => `<button type="button" data-to="${to}">${n ? `<i>${n}</i>` : ''}<span>${rich(t)}</span></button>`).join('');
    const end = (l, w) => l ? `<a class="${w === 'Next' ? 'fwd' : ''}" href="#a-level/${l.id}"><small>${w} lesson</small>${esc(l.id)} ${rich(l.title)}</a>` : '';
    main.innerHTML = `<div class="lesson${lv === 'A2' ? ' a2' : ''}">
      <details class="rail side" ${host.clientWidth > 980 ? 'open' : ''}><summary>${esc(LEVEL[lv])}, topic ${esc(me.t.n)}</summary><nav aria-label="Lessons in this topic"><ol>${nav.map(l => `<li><a href="#a-level/${l.id}" ${l.id === id ? 'aria-current="page"' : ''} class="${state(s, l.id)}"><i>${esc(l.id)}</i><span>${rich(l.title)}</span></a></li>`).join('')}</ol><hr><a href="#a-level/${lv.toLowerCase()}">All ${esc(LEVEL[lv])} topics</a><a href="#a-level/test/${esc(me.t.n)}">Questions on topic ${esc(me.t.n)}</a><a href="#a-level/cards/${esc(me.t.n)}">Flashcards for topic ${esc(me.t.n)}</a></nav></details>
      <article class="sheet">${crumbs(`/${lv.toLowerCase()}`, [`${me.t.n} ${note(me.t.title)}`])}
      <header class="lh"><div><p class="tags"><b>${esc(code)} ${esc(id)}</b><span>${me.mins} min read</span><span>${plural(asks, 'question')}</span></p><h1>${rich(g.title)}</h1>${me.blurb ? `<p>${rich(me.blurb)}</p>` : ''}</div>${pic(f, topicArt(s, d, me.t))}<div class="first"><p class="lbl">First look</p><p>${rich(g.s)}</p></div></header>
      <details class="rail toc-in"><summary>In this lesson</summary>${toc}</details>
      <div class="notes">${secs.map((x, i) => `<section id="n${i + 1}">${x.h ? `<h2><i>${x.n}</i><span>${rich(x.h)}</span></h2>` : ''}${x.b.map(b => block(b, s.id)).join('')}</section>`).join('')}</div>
      <div class="block two"><section id="watch"><h2>Watch out</h2><ul>${g.w.map(w => `<li>${rich(w)}</li>`).join('')}</ul></section><section id="marks"><h2>What earns the marks</h2><dl>${g.m.map(m => `<div><dt>${rich(m[0])}</dt><dd>${rich(m[1])}</dd></div>`).join('')}</dl></section></div>
      <section class="block" id="check"><h2>Check yourself</h2><div class="quiz" data-quiz></div><div class="quiz" data-written></div></section>
      <nav class="ends" aria-label="Other lessons">${end(all[at - 1], 'Previous')}${end(all[at + 1], 'Next')}</nav></article>
      <nav class="rail toc" aria-label="In this lesson"><b>In this lesson</b>${toc}</nav></div>`;
    $$('[data-to]').forEach(b => { b.onclick = () => { const to = $('#' + b.dataset.to), box = b.closest('details'); if (box) box.open = false; to.scrollIntoView({ block: 'start' }); }; });
    if (seen) seen.disconnect();
    const mark = k => $$('.toc [data-to]').forEach(b => b.dataset.to === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && mark(e.target.id)), { rootMargin: '-25% 0px -70%' });
    $$('.notes > section, #watch, #marks, #check').forEach(x => seen.observe(x));
    // the answers so far come back after a reload, for this visit only
    const key = `${s.id}/${id}`, size = `${g.c.length}/${g.q.length}/${g.e.length}`; let run; try { run = JSON.parse(sessionStorage.getItem('fresh:alevel:run')); } catch { /* private window */ }
    if (!run || run.key !== key || run.size !== size) run = { key, size, a: [], w: [] };
    const keep = () => { try { sessionStorage.setItem('fresh:alevel:run', JSON.stringify(run)); } catch { /* private window */ } };
    if (g.c.length) quiz($('[data-quiz]'), g.c, run.a, keep, (right, asked) => {
      save(v => { const o = v.best[key]; if (!o || right / asked >= o[0] / o[1]) v.best[key] = [right, asked, today()]; });
      $('.side [aria-current]').className = state(s, id);
    }); else $('[data-quiz]').remove();
    if (g.q.length + g.e.length) written($('[data-written]'), [...g.q, ...g.e], s, run.w, keep); else $('[data-written]').remove();
  }

  /* ---------- questions: one on screen at a time, the rest behind their numbers ---------- */
  // o: { title, n, tone(i): ok, no or did, name(i), body(i): draws a question in .body, first }
  function steps(box, o) {
    let at = o.first || 0;
    const pips = () => { $('.pips', box).innerHTML = Array.from({ length: o.n }, (_, i) => { const t = o.tone(i); return `<li><button type="button" class="${t}" data-at="${i}" ${i === at ? 'aria-current="true"' : ''} aria-label="Question ${i + 1}${t ? { ok: ', right', no: ', wrong', did: ', answered' }[t] : ''}">${i + 1}</button></li>`; }).join(''); };
    const show = (i, move) => {
      at = i; const end = i >= o.n; $('.where', box).textContent = end ? `${plural(o.n, 'question')}` : `Question ${i + 1} of ${o.n}`; pips(); o.body(i);
      if (move) { const q = $('.ask, .score', box); if (q) q.focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 100) box.scrollIntoView({ block: 'start' }); }
    };
    box.innerHTML = `<header><h3>${o.title}</h3><span class="where"></span></header><ol class="pips"></ol><div class="body"></div>`;
    if (o.n < 2) $('.pips', box).hidden = true;
    $('.pips', box).onclick = e => { const b = e.target.closest('[data-at]'); if (b) show(+b.dataset.at, true); };
    show(at);
    return { show, pips, at: () => at };
  }
  // multiple choice; a holds the letter chosen for each. The options keep their places so a teacher can refer to them
  function quiz(box, qs, a, keep, end, extra = '') {
    const n = qs.length, right = () => qs.filter((q, i) => a[i] === q.a).length, full = () => qs.every((_, i) => a[i] != null), free = i => { for (let k = 1; k <= n; k++) if (a[(i + k) % n] == null) return (i + k) % n; return n; };
    const result = () => { const r = right(), ok = r / n >= PASS; $('.body', box).innerHTML = `<p class="score" tabindex="-1">You got ${r} of ${n}.</p><p>${r === n ? 'All of them right.' : `${ok ? 'Good.' : 'Read the notes on the ones you missed, then try again.'} Tap a red number to look at it again.`}</p><p class="row">${extra}<button class="btn ${extra ? 'soft' : ''}" type="button" data-again>${extra ? 'Try these again' : 'Try them all again'}</button></p>`; };
    const put = i => {
      if (i >= n) return result();
      const q = qs[i], c = a[i];
      $('.body', box).innerHTML = `<p class="ask" tabindex="-1">${rich(q.q)}</p>${q.from ? `<p class="from"><a href="${q.from[1]}">From: ${rich(q.from[0])}</a></p>` : ''}<div class="opts">${q.o.map((x, k) => `<button type="button" data-k="${k}" ${c != null ? 'disabled' : ''} class="${c != null && k === q.a ? 'ok' : c === k ? 'no' : ''}"><i>${'ABCD'[k]}</i><span>${rich(x)}</span></button>`).join('')}</div><p class="why" role="status"></p><p class="row"></p>`;
      if (c != null) why(i);
    };
    const why = i => { const q = qs[i], j = free(i); $('.why', box).innerHTML = `<b>${a[i] === q.a ? 'Right.' : `The answer is ${'ABCD'[q.a]}.`}</b> ${rich(q.y)}`; $('.row', box).innerHTML = `<button class="btn" type="button" data-next="${j}">${j < n ? 'Next question' : 'See your result'}</button>`; };
    const go = steps(box, { title: 'Quick questions', n, tone: i => a[i] == null ? '' : a[i] === qs[i].a ? 'ok' : 'no', body: put, first: full() ? n : free(n - 1) });
    $('.body', box).onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.next) return go.show(+b.dataset.next, true);
      if ('again' in b.dataset) { a.length = 0; keep && keep(); return go.show(0, true); }
      if (!b.dataset.k) return;
      a[go.at()] = +b.dataset.k; keep && keep(); put(go.at()); go.pips(); $('[data-next]', box).focus({ preventScroll: true });
      if (full() && end) end(right(), n);
    };
  }
  // written answers; w holds { t: the answer, x: the points ticked once it has been marked }
  function written(box, qs, s, w, keep) {
    const n = qs.length, tally = i => { const q = qs[i], k = w[i].x.filter(Boolean).length; $('.got', box).textContent = q.essay ? `${k} of ${q.p.length} plan points covered` : `${Math.min(q.k, k)} of ${plural(q.k, 'mark')}`; };
    const out = i => {
      const q = qs[i], o = $('.out', box);
      o.innerHTML = `<p class="got"></p><p class="hint">${q.essay ? 'Tick what your essay covered.' : 'Marked by key words, so check it: tick a point you made in other words, untick one you did not.'}</p><ul>${q.p.map((p, k) => `<li><label><input type="checkbox" data-p="${k}" ${w[i].x[k] ? 'checked' : ''}><span>${rich(p[0])}</span></label></li>`).join('')}</ul><details ${q.essay ? '' : 'open'}><summary>${q.essay ? 'A model paragraph' : 'Model answer'}</summary>${q.a.split('\n').map(x => `<p>${rich(x)}</p>`).join('')}</details>`;
      tally(i);
    };
    const put = i => {
      const q = qs[i], h = w[i] || (w[i] = { t: '' });
      $('.body', box).innerHTML = `<p class="ask" tabindex="-1">${rich(q.q)} <i>[${q.essay ? 'essay, ' : ''}${plural(q.k, 'mark')}]</i></p><textarea rows="${q.essay ? 9 : Math.min(8, 2 + q.k)}" aria-label="Your answer"></textarea><p class="row"><button class="btn" type="button" data-mark>${q.essay ? 'Compare with the plan' : 'Mark my answer'}</button>${i + 1 < n ? '<button class="btn soft" type="button" data-next>Next question</button>' : ''}</p><div class="out" role="status"></div>`;
      $('textarea', box).value = h.t; if (h.x) out(i);
    };
    const go = steps(box, { title: 'Written answers', n, tone: i => w[i] && w[i].x ? 'did' : '', body: put });
    box.oninput = e => { if (e.target.matches('textarea')) { w[go.at()].t = e.target.value; keep(); } };
    box.onchange = e => { if (e.target.matches('[data-p]')) { const i = go.at(); w[i].x[+e.target.dataset.p] = e.target.checked; keep(); tally(i); } };
    $('.body', box).onclick = e => {
      const i = go.at(), q = qs[i]; if (e.target.closest('[data-next]')) return go.show(i + 1, true); if (!e.target.closest('[data-mark]')) return;
      const text = w[i].t; if (!q.essay && (s.zh ? (text.match(/\p{Script=Han}/gu) || []).length < 6 : text.trim().split(/\s+/).length < 3)) { $('.out', box).innerHTML = '<p>Write an answer first, in a sentence or two.</p>'; return; }
      w[i].x = q.essay ? q.p.map(() => false) : q.p.map((_, k) => !!P.mark(q, text).hits[k]); keep(); out(i); go.pips();
    };
  }

  /* ---------- mixed questions and flashcards, from every topic or one ---------- */
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  async function texts(s, n) { const d = await course(s), t = d.topics.find(x => x.n === n); return [d, t, await Promise.all((t ? [t] : d.topics).map(x => topicText(s, x))), await pictures(s)]; }
  async function test(s, n) {
    const [d, t, T, f] = await texts(s, n), qs = shuffle(T.flatMap(x => x.lessons.flatMap(l => l.c.map(c => ({ ...c, from: [l.title, `#a-level/${l.id}`] }))))).slice(0, 10);
    main.innerHTML = `${crumbs('', ['Mixed questions'])}${head(pic(f, s.art.test), `A Level ${s.name}`, 'Mixed questions', `<p>${qs.length === 10 ? 'Ten questions' : plural(qs.length, 'question')} from ${t ? rich(t.title) : 'every topic'}, a new set each time.</p>`)}<div class="narrow">${options(d, t && t.n)}<section class="quiz" data-quiz></section></div>`;
    quiz($('[data-quiz]'), qs, [], null, null, '<button class="btn" type="button" data-more>Ten more</button>'); picked('test');
    $('[data-quiz]').addEventListener('click', e => { if (e.target.closest('[data-more]')) test(s, n).then(() => $('.ask').focus({ preventScroll: true })); });
  }
  async function cards(s, n) {
    const [d, t, T, f] = await texts(s, n), all = T.flatMap(x => x.lessons.flatMap(l => l.b.filter(b => b[0] === 'def').map(b => ({ t: b[1], d: b[2], l, k: `${s.id}/${b[1]}` })))), box = c => saved().cards[c.k] || 0;
    // the least known first; a new order each visit
    const deck = shuffle(all.slice()).sort((a, b) => box(a) - box(b)); let i = 0;
    main.innerHTML = `${crumbs('', ['Flashcards'])}${head(pic(f, s.art.cards), `A Level ${s.name}`, 'Flashcards', `<p>${plural(all.length, 'definition')} from ${t ? rich(t.title) : 'every topic'}. The ones you know least come first.</p>`)}<div class="narrow">${options(d, t && t.n)}<section class="panel flash"></section><p class="count"></p></div>`; picked('cards');
    const show = () => {
      const c = deck[i % deck.length], v = saved().cards, known = all.filter(x => v[x.k]).length;
      if (!c) { $('.flash').innerHTML = '<p>There are no definitions in this topic yet. Pick another one.</p>'; return; }
      $('.count').textContent = `You know ${known} of ${all.length}.`;
      $('.flash').innerHTML = `<p class="t">${rich(c.t)}</p><div class="d" role="status"></div><p class="row"><button class="btn" type="button" data-turn>Show the meaning</button></p>`;
      $('[data-turn]').onclick = () => { $('.flash .d').innerHTML = `<p>${rich(c.d)}</p><a href="#a-level/${c.l.id}">${rich(c.l.title)}</a>`; $('.flash .row').innerHTML = '<button class="btn soft" type="button" data-r="0">Not yet</button><button class="btn" type="button" data-r="1">I knew it</button>'; $$('[data-r]').forEach(b => { b.onclick = () => { save(v => { v.cards[c.k] = b.dataset.r === '1' ? Math.min(5, (v.cards[c.k] || 0) + 1) : 0; }); i++; show(); $('[data-turn]').focus({ preventScroll: true }); }; }); $('[data-r="1"]').focus({ preventScroll: true }); };
    };
    show();
  }

  /* ---------- the address ---------- */
  let turn = 0, was = '';
  const s = SUBJECTS.find(x => x.id === id);
  host.style.setProperty('--hue', s.hue); host.style.setProperty('--hue2', s.hue2); if (s.zh) main.className = 'zh'; host.classList.add(s.id);
  const level = a => a === 'as' || a === 'a2';
  async function open() {
    const mine = ++turn, [, a, b] = decodeURIComponent(location.hash.slice(1)).split('/');
    document.title = `A Level ${s.name} | Fresh`;
    try { await (a === 'cards' ? cards(s, b) : a === 'test' ? test(s, b) : level(a) ? subject(s, a.toUpperCase()) : a ? lesson(s, a) : subject(s)); }
    catch { if (mine === turn) { main.innerHTML = '<p class="al-wait">This page did not load. Check your connection. <button class="btn" type="button">Try again</button></p>'; $('button').onclick = open; } }
    if (mine === turn && !(level(a) && was === 'course')) scrollTo(0, 0);   // from AS to A Level the page stays where it is
    was = !a || level(a) ? 'course' : '';
  }
  return open;
};
