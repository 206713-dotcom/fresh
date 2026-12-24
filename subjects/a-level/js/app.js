/* Fresh A Level: the course pages, started by embed.js inside a subject's site. Addresses: #a-level (its topics; #a-level/as and
   #a-level/a2 open one level, #a-level/as/3 at topic 3) · #a-level/<lesson id> · #a-level/cards (flashcards of the definitions) ·
   #a-level/test (mixed questions) · #a-level/practice (multiple choice, written questions and essays); the last three take a topic's number after them.
   The course page opens on a wide picture of the subject's own world after dark, and each topic's picture stands on a ground from the
   same world in the topic's own colour (worlds/<id>.js, drawn with js/kit.js; `tones` in js/subjects.js). Moving about (the bar on a
   phone, the end card, the arrow keys, Back to your place) is ../nav.js, as on every site.
   The lesson list is data/<subject>.json (made by build.mjs); a topic's text is fetched when one of its lessons opens.
   Saved in the browser only: `fresh:alevel:v1` { best: { "biology/1.1": [right, asked, day] }, last: { biology: "1.1" }, cards: { "biology/term": box } }.
   The answers of the lesson that is open are kept for the visit only (sessionStorage `fresh:alevel:run`), so a reload loses nothing. */
window.AL_START = at => {
  'use strict';
  const { main, host, base, id } = at;
  const V = 10, KEY = 'fresh:alevel:v1', SUBJECTS = window.AL_SUBJECTS, P = window.ALParse, D = window.ALDraw, { esc } = D, W = window.AL_WORLD, K = window.AL_KIT;
  const $ = (s, el = main) => el.querySelector(s), $$ = (s, el = main) => [...el.querySelectorAll(s)];
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const saved = () => { let v; try { v = JSON.parse(localStorage.getItem(KEY)); } catch { /* private window */ } v = v && typeof v === 'object' ? v : {}; for (const k of ['best', 'last', 'cards', 'practice']) if (!v[k] || typeof v[k] !== 'object') v[k] = {}; return v; };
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
  const bare = t => String(t).replace(/[*`{}^_]|\[\[|\]\]/g, '');
  const crumbs = (lv, ...a) => `<nav class="crumbs" aria-label="You are here">${[[s.name, s.home], ['A Level', `#a-level${lv}`], ...a].map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`).join('')}</nav>`;
  // the way between the subject's two courses, for a site whose own bar does not have it
  const swap = () => s.swap === false ? '' : `<nav class="swap" aria-label="IGCSE or A Level"><a href="${s.home}">IGCSE</a><a href="#a-level" aria-current="true">A Level</a></nav>`;
  // the site's own drawings (AL_ART in subjects.js); a name it no longer has leaves the place empty
  let draw = null;
  const pictures = s => draw || (draw = Promise.resolve().then(() => window.AL_ART[s.id]()).then(f => (k, band) => { try { return f(k, band) || ''; } catch { return ''; } }, () => () => ''));
  const pic = (f, k) => { const h = String(k).split('+').map(x => f(x)).join(''); return h ? `<div class="pic" aria-hidden="true">${h}</div>` : ''; };
  const topicArt = (s, d, t) => s.art.topics.split(' ')[d.topics.findIndex(x => x.n === t.n)] || s.art.head;
  const tone = (s, d, t) => { const a = s.tones.split(' '); return a[d.topics.findIndex(x => x.n === t.n) % a.length]; };
  // a picture on the ground of the subject's world
  const stage = (f, k, band) => { const h = s.full && f(k, band); return h ? `<div class="stage full" aria-hidden="true">${h}</div>` : `<div class="stage" aria-hidden="true"><div class="ground">${K.back(W)}</div>${pic(f, k)}</div>`; };
  // the band at the top of a page: the trail, a title and its picture
  const band = (f, k, trail, inner, more = '') => `<header class="band">${stage(f, k, true)}<div class="band-in">${trail}<div class="words">${inner}</div></div>${more}</header>`;
  const place = (s, d, l) => { const lv = l.t.level.toLowerCase(); return `#a-level/${lv}/${l.t.n}`; };
  const options = (d, n) => `<label class="pick">Topic <select><option value="">Every topic</option>${d.topics.map(t => `<option value="${esc(t.n)}" ${t.n === n ? 'selected' : ''}>${esc(t.n)} ${esc(note(t.title))}</option>`).join('')}</select></label>`;
  const picked = where => { $('select').onchange = e => { location.hash = `a-level/${where}${e.target.value ? '/' + e.target.value : ''}`; }; };

  /* ---------- the course page: AS and A Level, one at a time ---------- */
  async function subject(s, want, at) {
    const [d, f] = await Promise.all([course(s), pictures(s)]), all = flat(d), v = saved(), isDone = l => state(s, l.id) === 'done', done = all.filter(isDone).length;
    const last = all.find(l => l.id === v.last[s.id]), go = last && !isDone(last) ? last : (last && all.slice(all.indexOf(last)).find(l => !isDone(l))) || all.find(l => !isDone(l)) || all[0];
    const lv = want || (last ? go.t.level : 'AS'), T = d.topics.filter(t => t.level === lv), L = T.flatMap(t => t.lessons), n = L.filter(isDone).length;
    const row = l => { const st = state(s, l.id), b = v.best[`${s.id}/${l.id}`]; return `<li><a href="#a-level/${l.id}" class="${st}"${go === l ? ' data-go' : ''}><i class="tick"></i><b>${esc(l.id)}</b><span>${rich(l.title)}</span>${st === 'begun' ? `<em>${b[0]} of ${b[1]}</em>` : st ? '<em class="hide">Done</em>' : ''}</a></li>`; };
    const all1 = t => t.lessons.every(isDone), some = t => t.lessons.filter(isDone).length;
    main.innerHTML = `<header class="ban${lv === 'A2' ? ' late' : ''}"><div class="scene" aria-hidden="true">${K.banner(W, f, lv)}</div><div class="ban-in"><div class="ban-top">${crumbs('')}${swap()}</div>
        <div class="words"><p class="kick">${esc(`${s.board} ${s.code}`)}</p><h1>A Level ${esc(s.name)}</h1><p class="say">${esc(s.say)}</p>
        <a class="btn go" href="#a-level/${go.id}"><span>${!last ? 'Start learning' : go === last ? 'Carry on' : 'Next lesson'}</span><small>${esc(go.id)} ${rich(go.title)}</small></a>
        ${done ? `<div class="meter" style="--at:${Math.round(done / all.length * 100)}%">${done} of ${plural(all.length, 'lesson')} done<i></i></div>` : ''}</div></div></header>
      <div class="wrap"><div class="bar"><nav class="switch" aria-label="First or second year"><a href="#a-level/as" ${lv === 'AS' ? 'aria-current="true"' : ''}>AS Level<small>first year</small></a><a href="#a-level/a2" ${lv === 'A2' ? 'aria-current="true"' : ''}>A Level<small>second year</small></a></nav><p>${plural(T.length, 'topic')}, ${n ? `${n} of ` : ''}${plural(L.length, 'lesson')}${n ? ' done' : ''}</p></div>
      <div class="topics">${T.map(t => `<section class="topic panel th${all1(t) ? ' full' : ''}${t.lessons.length < 4 ? ' few' : ''}" id="t${esc(t.n)}" style="--hue:${tone(s, d, t)}"><div class="tno">${stage(f, topicArt(s, d, t))}<b class="no">${esc(t.n)}</b></div><div class="in"><h3><span>${rich(t.title)}</span><small>${some(t) ? `${some(t)} of ${t.lessons.length} done` : plural(t.lessons.length, 'lesson')}</small></h3><ol class="list">${t.lessons.map(row).join('')}</ol></div></section>`).join('')}</div>
      <div class="cards"><a class="panel th" style="--hue:${s.hue}" href="#a-level/practice">${stage(f, s.art.test)}<div><b>Practice</b><span>Multiple choice, written questions and essays, marked as you go.</span></div></a><a class="panel th" style="--hue:${s.hue}" href="#a-level/test">${stage(f, s.art.test)}<div><b>Mixed questions</b><span>Ten at a time from any topic, marked as you go.</span></div></a><a class="panel th" style="--hue:${s.hue2}" href="#a-level/cards">${stage(f, s.art.cards)}<div><b>Flashcards</b><span>Every definition, the ones you know least first.</span></div></a></div>
      ${s.papers ? `<details class="fold panel"><summary>The exam papers${s.years ? ` (${esc(s.years)})` : ''}</summary>${table([['Paper', 'Time', 'Marks', 'What it tests'], ...s.papers.map(p => p.map(String))])}</details>` : ''}</div>`;
    const to = at && $(`#t${CSS.escape(at)}`); if (to) to.classList.add('here'); return to;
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
    main.innerHTML = `<div class="wrap"><div class="lesson th" style="--hue:${tone(s, d, me.t)}">
      <details class="rail side" ${host.clientWidth > 980 ? 'open' : ''}><summary>${esc(LEVEL[lv])}, topic ${esc(me.t.n)}</summary><nav aria-label="Lessons in this topic"><b>${rich(me.t.title)}</b><ol>${nav.map(l => `<li><a href="#a-level/${l.id}" ${l.id === id ? 'aria-current="page"' : ''} class="${state(s, l.id)}"><i>${esc(l.id)}</i><span>${rich(l.title)}</span></a></li>`).join('')}</ol><hr><a href="#a-level/${lv.toLowerCase()}">All ${esc(LEVEL[lv])} topics</a><a href="#a-level/test/${esc(me.t.n)}">Questions on topic ${esc(me.t.n)}</a><a href="#a-level/cards/${esc(me.t.n)}">Flashcards for topic ${esc(me.t.n)}</a><a href="#a-level/practice/${esc(me.t.n)}">Practice for topic ${esc(me.t.n)}</a></nav></details>
      <article class="sheet">${band(f, topicArt(s, d, me.t), crumbs(`/${lv.toLowerCase()}`, [`${me.t.n} ${note(me.t.title)}`, place(s, d, me)]), `<p class="tags"><b>${esc(code)} ${esc(id)}</b><span>${me.mins} min read</span><span>${plural(asks, 'question')}</span></p><h1>${rich(g.title)}</h1>${me.blurb ? `<p class="say">${rich(me.blurb)}</p>` : ''}`)}
      <div class="body"><div class="first"><p class="lbl">First look</p><p>${rich(g.s)}</p></div>
      <details class="rail toc-in"><summary>In this lesson</summary>${toc}</details>
      <div class="notes">${secs.map((x, i) => `<section id="n${i + 1}">${x.h ? `<h2><i>${x.n}</i><span>${rich(x.h)}</span></h2>` : ''}${x.b.map(b => block(b, s.id)).join('')}</section>`).join('')}</div>
      <div class="block two"><section id="watch"><h2>Watch out</h2><ul>${g.w.map(w => `<li>${rich(w)}</li>`).join('')}</ul></section><section id="marks"><h2>What earns the marks</h2><dl>${g.m.map(m => `<div><dt>${rich(m[0])}</dt><dd>${rich(m[1])}</dd></div>`).join('')}</dl></section></div>
      <section class="block" id="check"><h2>Check yourself</h2><div class="quiz" data-quiz></div><div class="quiz" data-written></div></section>
      <div data-fn-end></div></div></article>
      <nav class="rail toc" aria-label="In this lesson"><b>In this lesson</b>${toc}</nav></div></div>`;
    $$('[data-to]').forEach(b => { b.onclick = () => { const to = $('#' + b.dataset.to), box = b.closest('details'); if (box) box.open = false; to.scrollIntoView({ block: 'start' }); }; });
    // the open lesson in view in the list at the side; then the shared way about
    const on = $('.side [aria-current]'), side = $('.side'); side.scrollTop = Math.max(0, on.offsetTop - side.clientHeight / 2);
    const about = () => { if (!window.FreshNav) return; const it = l => l && { href: `#a-level/${l.id}`, code: l.id, title: bare(l.title) }, nx = all[at + 1];
      FreshNav.lesson({ root: host.shadowRoot, head: '.band h1', up: { href: place(s, d, me), title: bare(me.t.title) }, code: id, title: bare(g.title), list: nav.map(l => ({ ...it(l), done: state(s, l.id) === 'done', on: l.id === id })), prev: it(all[at - 1]), next: nx && { ...it(nx), pic: `<span class="th" style="--hue:${tone(s, d, nx.t)}">${stage(f, topicArt(s, d, nx.t))}</span>` } }); };
    document.documentElement.style.setProperty('--al-tone', tone(s, d, me.t)); about();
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
      $('.side [aria-current]').className = state(s, id); about();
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
  const plain1 = () => { if (window.FreshNav) FreshNav.page(); };   // a page that is not a lesson
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  async function texts(s, n) { const d = await course(s), t = d.topics.find(x => x.n === n); return [d, t, await Promise.all((t ? [t] : d.topics).map(x => topicText(s, x))), await pictures(s)]; }
  async function test(s, n) {
    const [d, t, T, f] = await texts(s, n), qs = shuffle(T.flatMap(x => x.lessons.flatMap(l => l.c.map(c => ({ ...c, from: [l.title, `#a-level/${l.id}`] }))))).slice(0, 10);
    main.innerHTML = `<div class="wrap th" style="--hue:${t ? tone(s, d, t) : s.hue}">${band(f, s.art.test, crumbs('', ['Mixed questions']), `<h1>Mixed questions</h1><p class="say">${qs.length === 10 ? 'Ten questions' : plural(qs.length, 'question')} from ${t ? rich(t.title) : 'every topic'}, a new set each time.</p>`)}<div class="narrow">${options(d, t && t.n)}<section class="quiz" data-quiz></section></div></div>`; plain1();
    quiz($('[data-quiz]'), qs, [], null, null, '<button class="btn" type="button" data-more>Ten more</button>'); picked('test');
    $('[data-quiz]').addEventListener('click', e => { if (e.target.closest('[data-more]')) test(s, n).then(() => $('.ask').focus({ preventScroll: true })); });
  }
  async function cards(s, n) {
    const [d, t, T, f] = await texts(s, n), all = T.flatMap(x => x.lessons.flatMap(l => l.b.filter(b => b[0] === 'def').map(b => ({ t: b[1], d: b[2], l, k: `${s.id}/${b[1]}` })))), box = c => saved().cards[c.k] || 0;
    // the least known first; a new order each visit
    const deck = shuffle(all.slice()).sort((a, b) => box(a) - box(b)); let i = 0;
    main.innerHTML = `<div class="wrap th" style="--hue:${t ? tone(s, d, t) : s.hue2}">${band(f, s.art.cards, crumbs('', ['Flashcards']), `<h1>Flashcards</h1><p class="say">${plural(all.length, 'definition')} from ${t ? rich(t.title) : 'every topic'}. The ones you know least come first.</p>`)}<div class="narrow">${options(d, t && t.n)}<section class="panel flash"></section><p class="count"></p></div></div>`; picked('cards'); plain1();
    const show = () => {
      const c = deck[i % deck.length], v = saved().cards, known = all.filter(x => v[x.k]).length;
      if (!c) { $('.flash').innerHTML = '<p>There are no definitions in this topic yet. Pick another one.</p>'; return; }
      $('.count').textContent = `You know ${known} of ${all.length}.`;
      $('.flash').innerHTML = `<p class="t">${rich(c.t)}</p><div class="d" role="status"></div><p class="row"><button class="btn" type="button" data-turn>Show the meaning</button></p>`;
      $('[data-turn]').onclick = () => { $('.flash .d').innerHTML = `<p>${rich(c.d)}</p><a href="#a-level/${c.l.id}">${rich(c.l.title)}</a>`; $('.flash .row').innerHTML = '<button class="btn soft" type="button" data-r="0">Not yet</button><button class="btn" type="button" data-r="1">I knew it</button>'; $$('[data-r]').forEach(b => { b.onclick = () => { save(v => { v.cards[c.k] = b.dataset.r === '1' ? Math.min(5, (v.cards[c.k] || 0) + 1) : 0; }); i++; show(); $('[data-turn]').focus({ preventScroll: true }); }; }); $('[data-r="1"]').focus({ preventScroll: true }); };
    };
    show();
  }

  /* ---------- practice: every question in the course, read once and kept for the visit ---------- */
  let indexOf = null;
  const practiceIndex = s => indexOf || (indexOf = (async () => {
    const d = await course(s), T = await Promise.all(d.topics.map(t => topicText(s, t)));
    const out = { d, mcq: [], written: [], essay: [], lessons: 0 };
    d.topics.forEach((t, ti) => {
      const parsed = T[ti]; if (!parsed) return;
      parsed.lessons.forEach(l => {
        out.lessons++;
        const at = { topic: t.n, topicTitle: t.title, lesson: l.id, lessonTitle: l.title };
        l.c.forEach((q, i) => out.mcq.push({ ...q, ...at, key: `${t.n}/${l.id}/c${i}` }));
        l.q.forEach((q, i) => out.written.push({ ...q, ...at, key: `${t.n}/${l.id}/q${i}` }));
        l.e.forEach((q, i) => out.essay.push({ ...q, ...at, key: `${t.n}/${l.id}/e${i}` }));
      });
    });
    return out;
  })().catch(e => { indexOf = null; throw e; }));

  async function practice(s, n) {
    const [idx, f] = await Promise.all([practiceIndex(s), pictures(s)]), d = idx.d, topics = d.topics;
    let topic = n && topics.some(t => t.n === n) ? n : '', mode = 'mcq';
    main.innerHTML = `<div class="wrap th" style="--hue:${s.hue}">${band(f, s.art.test, crumbs('', ['Practice']), `<h1>Practice</h1><p class="say">${idx.mcq.length} multiple choice, ${idx.written.length} written and ${idx.essay.length} essay questions from ${plural(idx.lessons, 'lesson')}, marked as you go.</p>`)}<div class="narrow">
      <label class="pick">Topic <select data-topic><option value="">Every topic</option>${topics.map(t => `<option value="${esc(t.n)}" ${t.n === topic ? 'selected' : ''}>${esc(t.n)} ${esc(note(t.title))}</option>`).join('')}</select></label>
      <div class="modes" role="tablist" aria-label="Practice type">
        <button type="button" role="tab" data-mode="mcq"><b>Multiple choice</b><small>${idx.mcq.length} questions, right or wrong</small></button>
        <button type="button" role="tab" data-mode="written"><b>Written questions</b><small>${idx.written.length} with mark schemes and model answers</small></button>
        <button type="button" role="tab" data-mode="essay"><b>Essays</b><small>${idx.essay.length} with plans and model paragraphs</small></button>
      </div>
      <p class="practice-stat" role="status"></p>
      <section class="quiz" data-practice></section>
    </div></div>`;
    plain1();
    const box = $('[data-practice]'), stat = $('.practice-stat');
    const showStat = () => {
      const p = saved().practice || {}, bits = [];
      if (p.mcq && p.mcq.asked) bits.push(`Multiple choice: ${p.mcq.right} of ${p.mcq.asked} in your last set`);
      if (p.written && p.written.done) bits.push(`Written: ${p.written.score} of ${p.written.out} marks over ${plural(p.written.done, 'answer')}`);
      if (p.essay && p.essay.done) bits.push(`Essays: ${p.essay.score} of ${p.essay.out} marks over ${plural(p.essay.done, 'essay')}`);
      stat.textContent = bits.join(' · ');
    };
    const pool = arr => arr.filter(q => !topic || q.topic === topic);
    const startMcq = list => {
      const start = () => {
        const qs = shuffle(list.slice()).slice(0, Math.min(10, list.length)).map(q => ({ ...q, from: [q.lessonTitle, `#a-level/${q.lesson}`] })), a = [];
        quiz(box, qs, a, null, (right, asked) => { save(v => { v.practice.mcq = { right, asked, day: today() }; }); showStat(); }, '<button class="btn" type="button" data-newset>New set</button>');
      };
      box.onclick = e => { if (e.target.closest('[data-newset]')) start(); };
      start();
    };
    const startWritten = list => {
      const ans = list.map(q => ({ q, t: '', res: null }));
      const saveIt = () => save(v => { let done = 0, score = 0, out = 0; ans.forEach(x => { if (!x.res) return; done++; score += x.res.score; out += x.q.k; }); v.practice.written = { done, score, out, day: today() }; });
      const out = i => {
        const x = ans[i], q = x.q, r = x.res, o = $('.out', box), hit = r.hits.filter(Boolean).length, missed = r.hits.length - hit;
        o.innerHTML = `<p class="got">${r.score} out of ${q.k} marks</p><p class="hint">${hit} of ${plural(r.hits.length, 'mark scheme point')} hit${missed ? `, ${missed} missed` : ''}.${r.score >= q.k ? ' Full marks.' : ' Read the missed points, then try again.'}</p><h4>Mark scheme</h4><ul class="marks">${q.p.map((p, k) => `<li class="${r.hits[k] ? 'hit' : 'miss'}"><b>${r.hits[k] ? 'Hit' : 'Missed'}</b> <span>${rich(p[0])}</span>${p[1] ? `<small>${rich(p[1])}</small>` : ''}</li>`).join('')}</ul><details open><summary>Model answer</summary>${q.a.split('\n').map(y => `<p>${rich(y)}</p>`).join('')}</details>`;
      };
      const put = i => {
        const x = ans[i], q = x.q;
        $('.body', box).innerHTML = `<p class="ask" tabindex="-1">${rich(q.q)} <i>[${plural(q.k, 'mark')}]</i></p><p class="from"><a href="#a-level/${q.lesson}">From ${esc(q.lesson)}: ${rich(q.lessonTitle)}</a></p><textarea rows="${Math.min(8, 2 + q.k)}" aria-label="Your answer"></textarea><p class="row"><button class="btn" type="button" data-mark>Mark my answer</button>${i + 1 < ans.length ? '<button class="btn soft" type="button" data-next>Next question</button>' : ''}</p><div class="out" role="status"></div>`;
        $('textarea', box).value = x.t;
        if (x.res) out(i);
      };
      const go = steps(box, { title: 'Written questions', n: ans.length, tone: i => ans[i].res ? 'did' : '', body: put });
      box.oninput = e => { if (e.target.matches('textarea')) ans[go.at()].t = e.target.value; };
      $('.body', box).onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const i = go.at(), x = ans[i];
        if (b.dataset.next) return go.show(i + 1, true);
        if (!('mark' in b.dataset)) return;
        const text = x.t; if (text.trim().split(/\s+/).filter(Boolean).length < 3) { $('.out', box).innerHTML = '<p>Write an answer first, in a sentence or two.</p>'; return; }
        x.res = P.mark(x.q, text); saveIt(); out(i); go.pips(); showStat();
      };
    };
    const startEssay = list => {
      const ans = list.map(q => ({ q, t: '', res: null }));
      const saveIt = () => save(v => { let done = 0, score = 0, out = 0; ans.forEach(x => { if (!x.res) return; done++; score += x.res.score; out += x.q.k; }); v.practice.essay = { done, score, out, day: today() }; });
      const recalc = x => { x.res.score = Math.min(x.q.k, x.res.hits.filter(Boolean).length); };
      const tally = i => {
        const x = ans[i], q = x.q, r = x.res, got = $('.got', box); if (got) got.textContent = `${r.score} out of ${q.k} marks`;
        $$('.plan li', box).forEach((li, k) => { const on = !!r.hits[k]; li.classList.toggle('hit', on); li.classList.toggle('miss', !on); const b = $('b', li); if (b) b.textContent = on ? 'Hit' : 'Missed'; });
      };
      const out = i => {
        const x = ans[i], q = x.q, r = x.res, o = $('.out', box);
        o.innerHTML = `<p class="got">${r.score} out of ${q.k} marks</p><p class="hint">${r.auto ? 'Marked by key words, so check it: tick a point you made in other words, untick one you did not.' : 'Marked by you: tick each plan point your essay covered, then compare with the model paragraphs.'}</p><h4>Plan</h4><ul class="plan">${q.p.map((p, k) => `<li class="${r.hits[k] ? 'hit' : 'miss'}"><label><input type="checkbox" data-p="${k}" ${r.hits[k] ? 'checked' : ''}><span><b>${r.hits[k] ? 'Hit' : 'Missed'}</b> ${rich(p[0])}</span></label></li>`).join('')}</ul><details open><summary>Model paragraphs</summary>${q.a.split('\n').map(y => `<p>${rich(y)}</p>`).join('')}</details>`;
      };
      const put = i => {
        const x = ans[i], q = x.q;
        $('.body', box).innerHTML = `<p class="ask" tabindex="-1">${rich(q.q)} <i>[essay, ${plural(q.k, 'mark')}]</i></p><p class="from"><a href="#a-level/${q.lesson}">From ${esc(q.lesson)}: ${rich(q.lessonTitle)}</a></p><textarea rows="9" aria-label="Your essay"></textarea><p class="row"><button class="btn" type="button" data-mark>Compare with the plan</button>${i + 1 < ans.length ? '<button class="btn soft" type="button" data-next>Next question</button>' : ''}</p><div class="out" role="status"></div>`;
        $('textarea', box).value = x.t;
        if (x.res) out(i);
      };
      const go = steps(box, { title: 'Essays', n: ans.length, tone: i => ans[i].res ? 'did' : '', body: put });
      box.oninput = e => { if (e.target.matches('textarea')) ans[go.at()].t = e.target.value; };
      box.onchange = e => {
        if (!e.target.matches('[data-p]')) return;
        const i = go.at(), x = ans[i]; if (!x.res) return;
        x.res.hits[+e.target.dataset.p] = e.target.checked; recalc(x); saveIt(); tally(i); showStat();
      };
      $('.body', box).onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const i = go.at(), x = ans[i], q = x.q;
        if (b.dataset.next) return go.show(i + 1, true);
        if (!('mark' in b.dataset)) return;
        const text = x.t; if (text.trim().split(/\s+/).filter(Boolean).length < 3) { $('.out', box).innerHTML = '<p>Write an answer first, in a few sentences.</p>'; return; }
        const marked = P.mark(q, text), auto = q.p.some(p => p[1]), hits = auto ? marked.hits.slice() : q.p.map(() => false);
        x.res = { hits, score: auto ? marked.score : 0, auto };
        if (!auto) recalc(x);
        saveIt(); out(i); go.pips(); showStat();
      };
    };
    const draw = () => {
      box.onclick = null; box.oninput = null; box.onchange = null; box.innerHTML = '';
      $$('.modes button').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      const list = pool(idx[mode]);
      if (!list.length) { box.innerHTML = `<p class="al-wait">No ${mode === 'mcq' ? 'multiple-choice' : mode} questions in this topic yet.</p>`; return; }
      if (mode === 'mcq') startMcq(list); else if (mode === 'written') startWritten(list); else startEssay(list);
      showStat();
    };
    $('[data-topic]').onchange = e => { topic = e.target.value; draw(); };
    $$('.modes button').forEach(b => { b.onclick = () => { mode = b.dataset.mode; draw(); }; });
    draw();
  }

  /* ---------- a page the course has not written yet ---------- */
  const SOON = { videos: 'Videos', diagrams: 'Diagrams', lab: 'Lab', notes: 'Your notes', models: 'Models', mocks: 'Mock exams', papers: 'Exam papers', revision: 'Revision tools', perform: 'Perform', cases: 'Case studies', 'other-subject': 'Other subjects', planner: 'Planner' };
  function soon(s, slug) {
    main.innerHTML = `<div class="wrap"><div class="narrow"><section class="panel" style="padding:24px"><h1>${esc(SOON[slug] || 'This part of the course')}</h1><p>This part of the course is not written yet.</p><p><a class="btn" href="#a-level">Back to A Level</a></p></section></div></div>`;
    plain1();
  }

  /* ---------- the address ---------- */
  let turn = 0, was = false;
  const s = SUBJECTS.find(x => x.id === id);
  host.style.setProperty('--hue', s.hue); host.style.setProperty('--hue2', s.hue2); host.style.setProperty('--two', s.hue2); if (s.zh) main.className = 'zh'; host.classList.add(s.id);
  const level = a => a === 'as' || a === 'a2';
  async function open(returning) {
    const mine = ++turn, [, a, b] = decodeURIComponent(location.hash.slice(1)).split('/'); let to;
    document.title = `A Level ${s.name} | Fresh`;
    try { to = await (a === 'cards' ? cards(s, b) : a === 'test' ? test(s, b) : a === 'practice' ? practice(s, b) : a === 'soon' ? soon(s, b) : level(a) ? subject(s, a.toUpperCase(), b) : a ? lesson(s, a) : subject(s)); }
    catch { if (mine === turn) { main.innerHTML = '<p class="al-wait">This page did not load. Check your connection. <button class="btn" type="button">Try again</button></p>'; $('button').onclick = () => open(); } }
    if (mine !== turn) return; const course = !a || level(a); if (course) plain1();
    if (returning) scrollTo({ top: returning, behavior: 'instant' });   // Back: to the place the student left (nav.js)
    else if (to) to.scrollIntoView({ block: 'start', behavior: 'instant' });
    else if (!(level(a) && was)) scrollTo({ top: 0, behavior: 'instant' });   // from AS to A Level the page stays where it is
    was = course;
  }
  return open;
};
