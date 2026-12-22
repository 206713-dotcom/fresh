/* Fresh A Level. Addresses: # (every subject) · #<subject> (its topics) · #<subject>/<lesson id> ·
   #<subject>/cards (flashcards of the definitions) · #<subject>/test (mixed questions).
   The lesson list is data/<subject>.json (made by build.mjs); a topic's text is fetched when one of its lessons opens.
   Saved in the browser only: `fresh:alevel:v1` { best: { "biology/1.1": [right, asked, day] }, last: { biology: "1.1" }, cards: { "biology/term": box } }. */
(() => {
  'use strict';
  const V = 1, KEY = 'fresh:alevel:v1', SUBJECTS = window.AL_SUBJECTS, P = window.ALParse, D = window.ALDraw, { esc } = D;
  const main = document.getElementById('main'), root = document.documentElement;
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
    if (k === 'ul' || k === 'ol') return `<${k}>${a.map(x => `<li>${rich(x)}</li>`).join('')}</${k}>`;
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
  const fetched = (url, how) => got[url] || (got[url] = fetch(`${url}?v=${V}`).then(r => { if (!r.ok) throw new Error(r.status); return r[how](); }).catch(e => { delete got[url]; throw e; }));
  const course = s => fetched(`data/${s.id}.json`, 'json');
  const topicText = (s, t) => fetched(`src/${s.id}/${t.file}`, 'text').then(x => P.parse(x).topics.find(y => y.n === t.n));
  const figures = s => !s.figs ? Promise.resolve() : script[s.id] || (script[s.id] = new Promise(done => { const el = document.createElement('script'); el.src = `figs/${s.id}.js?v=${V}`; el.onload = el.onerror = done; document.head.append(el); }));
  const flat = d => d.topics.flatMap(t => t.lessons.map(l => ({ ...l, t })));
  const state = (s, id) => { const b = saved().best[`${s.id}/${id}`]; return !b ? '' : b[0] / b[1] >= PASS ? 'done' : 'begun'; };
  const stateWord = { done: 'Done', begun: 'Try again', '': '' };

  /* ---------- pages ---------- */
  const NIGHT = '<button class="al-night" type="button" data-night>Dark screen</button>';
  const crumbs = (...a) => `<nav class="al-crumbs" aria-label="You are here"><a href="#">All A Levels</a>${a.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('')}${NIGHT}</nav>`;

  async function home() {
    const count = await fetched('data/index.json', 'json');
    const areas = [...new Set(SUBJECTS.map(s => s.area))];
    main.innerHTML = `<nav class="al-crumbs"><a href="../../">Fresh homepage</a>${NIGHT}</nav><h1>A Level</h1><p class="al-lede">Every topic of each syllabus, with notes, diagrams, the wording that earns marks and questions to check yourself.</p>` +
      areas.map(a => `<h2 class="al-area">${esc(a)}</h2><div class="al-tiles">${SUBJECTS.filter(s => s.area === a).map(s => {
        const c = count[s.id], done = c ? Object.entries(saved().best).filter(([k, b]) => k.startsWith(s.id + '/') && b[0] / b[1] >= PASS).length : 0;
        return `<a class="al-tile" style="--tile:${s.hue}" href="${s.own || '#' + s.id}"><b>${esc(s.name)}</b><span>${esc([s.board, s.code].filter(Boolean).join(' '))}</span><i>${c ? (done ? `${done} of ${plural(c.lessons, 'lesson')} done` : plural(c.lessons, 'lesson')) : `On ${esc(s.site)}`}</i></a>`;
      }).join('')}</div>`).join('');
  }

  async function subject(s) {
    const d = await course(s), all = flat(d), done = all.filter(l => state(s, l.id) === 'done').length, last = all.find(l => l.id === saved().last[s.id]);
    const next = last && state(s, last.id) !== 'done' ? last : all.find(l => !state(s, l.id)) || all[0];
    const level = (k, name, sub) => { const T = d.topics.filter(t => t.level === k); return !T.length ? '' : `<section class="al-level"><header><h2>${name}</h2><p>${sub}</p></header><div class="al-topics">${T.map(t => `<section class="al-topic"><h3><b>${esc(t.n)}</b>${rich(t.title)}</h3><ol>${t.lessons.map(l => { const st = state(s, l.id); return `<li><a href="#${s.id}/${l.id}" class="${st}"><i>${esc(l.id)}</i><span>${rich(l.title)}<small>${rich(l.blurb)}</small></span>${st ? `<em>${stateWord[st]}</em>` : ''}</a></li>`; }).join('')}</ol></section>`).join('')}</div></section>`; };
    main.innerHTML = `${crumbs([s.name])}<header class="al-head"><div><p class="al-kick">${esc(s.board)} ${esc(s.code)}${s.years ? `, ${esc(s.years)}` : ''}</p><h1>${esc(s.name)}</h1><p class="al-lede">${plural(d.topics.length, 'topic')}, ${plural(all.length, 'lesson')}.${done ? ` You have done ${done}.` : ''}</p>
      <p class="al-go"><a class="btn" href="#${s.id}/${next.id}">${last ? 'Carry on' : 'Start'}: ${rich(next.title)}</a><a class="btn soft" href="#${s.id}/test">Mixed questions</a><a class="btn soft" href="#${s.id}/cards">Flashcards</a><a class="btn soft" href="${s.href}">${esc(s.site)} (IGCSE)</a></p></div>
      ${s.papers ? `<details class="al-papers"><summary>The papers</summary>${table([['Paper', 'Time', 'Marks', 'What it tests'], ...s.papers.map(p => p.map(String))])}</details>` : ''}</header>
      ${level('AS', s.asName || 'AS Level', s.asNote || 'The first year.')}${level('A2', s.a2Name || 'A Level', s.a2Note || 'The second year, building on AS.')}`;
  }

  async function lesson(s, id) {
    const d = await course(s), all = flat(d), at = all.findIndex(l => l.id === id);
    if (at < 0) return subject(s);
    const me = all[at], [T] = await Promise.all([topicText(s, me.t), figures(s)]), g = T.lessons.find(x => x.id === id);
    save(v => { v.last[s.id] = id; });
    const secs = []; for (const b of g.b) { if (b[0] === 'h2') secs.push({ h: b[1], b: [] }); else if (secs.length) secs[secs.length - 1].b.push(b); else secs.push({ h: '', b: [b] }); }
    const nav = all.map((l, i) => [l, i]).filter(([l]) => l.t.n === me.t.n);
    const step = (l, w) => l ? `<a class="btn ${w === 'Next' ? '' : 'soft'}" href="#${s.id}/${l.id}">${w}: ${rich(l.title)}</a>` : '';
    main.innerHTML = `${crumbs([s.name, '#' + s.id], [`${me.t.n} ${me.t.title.replace(/\*/g, '')}`])}
      <div class="al-lesson"><nav class="al-side" aria-label="Lessons in this topic"><b>${rich(me.t.title)}</b><ol>${nav.map(([l]) => `<li><a href="#${s.id}/${l.id}" ${l.id === id ? 'aria-current="page"' : ''} class="${state(s, l.id)}"><i>${esc(l.id)}</i>${rich(l.title)}</a></li>`).join('')}</ol></nav>
      <article><header><p class="al-kick">${me.t.level === 'AS' ? s.asName || 'AS Level' : s.a2Name || 'A Level'}, ${me.mins} min read</p><h1>${rich(g.title)}</h1><p class="al-first">${rich(g.s)}</p></header>
      <div class="al-notes">${secs.map((x, i) => `<section id="n${i + 1}">${x.h ? `<h2>${rich(x.h)}</h2>` : ''}${x.b.map(b => block(b, s.id)).join('')}</section>`).join('')}</div>
      <div class="al-two"><section class="al-watch"><h2>Watch out</h2><ul>${g.w.map(w => `<li>${rich(w)}</li>`).join('')}</ul></section>
      <section class="al-marks"><h2>What earns the marks</h2><dl>${g.m.map(m => `<div><dt>${rich(m[0])}</dt><dd>${rich(m[1])}</dd></div>`).join('')}</dl></section></div>
      <section class="al-check" id="check"><h2>Check yourself</h2><div data-quiz></div><div data-written></div></section>
      <nav class="al-go end" aria-label="Other lessons">${step(all[at + 1], 'Next')}${step(all[at - 1], 'Back')}</nav></article></div>`;
    quiz($('[data-quiz]'), g.c.map(c => ({ ...c })), (right, asked) => {
      save(v => { const k = `${s.id}/${id}`, o = v.best[k]; if (!o || right / asked >= o[0] / o[1]) v.best[k] = [right, asked, today()]; });
      if (right / asked >= PASS) $(`.al-side a[aria-current]`).className = 'done';
    });
    written($('[data-written]'), [...g.q, ...g.e], s);
  }

  // multiple choice, answered on the page; the options keep their places so a teacher can refer to them
  function quiz(box, qs, end) {
    let right = 0, asked = 0;
    box.innerHTML = `<ol class="al-qs">${qs.map((q, i) => `<li data-i="${i}"><p>${rich(q.q)}</p>${q.from ? `<small><a href="${q.from[1]}">${rich(q.from[0])}</a></small>` : ''}<div class="opts">${q.o.map((o, k) => `<button type="button" data-k="${k}"><i>${'ABCD'[k]}</i><span>${rich(o)}</span></button>`).join('')}</div><p class="why" role="status"></p></li>`).join('')}</ol><p class="al-score" role="status"></p>`;
    box.onclick = e => {
      const b = e.target.closest('[data-k]'); if (!b || b.disabled) return;
      const li = b.closest('li'), q = qs[+li.dataset.i], ok = +b.dataset.k === q.a;
      $$('button', li).forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
      $('.why', li).innerHTML = `<b>${ok ? 'Right.' : `The answer is ${'ABCD'[q.a]}.`}</b> ${rich(q.y)}`;
      asked++; if (ok) right++;
      if (asked === qs.length) { $('.al-score', box).textContent = `You got ${right} of ${asked}.${right / asked >= PASS ? '' : ' Read the notes on the ones you missed, then open the lesson again to retry.'}`; end && end(right, asked); }
    };
  }
  function written(box, qs, s) {
    box.innerHTML = qs.map((q, i) => `<section class="al-w" data-i="${i}"><p><b>${q.essay ? 'Essay' : 'Written'}</b> ${rich(q.q)} <i>[${q.k}]</i></p><textarea rows="${q.essay ? 9 : Math.min(8, 2 + q.k)}" aria-label="Your answer"></textarea><p class="row"><button class="btn" type="button" data-mark>${q.essay ? 'Compare with the plan' : 'Mark my answer'}</button></p><div class="out" role="status"></div></section>`).join('');
    box.onclick = e => {
      const w = e.target.closest('.al-w'); if (!w) return; const q = qs[+w.dataset.i], out = $('.out', w);
      if (e.target.closest('[data-mark]')) {
        const text = $('textarea', w).value; if (!q.essay && text.trim().split(/\s+/).length < 3) { out.innerHTML = '<p>Write an answer first, in a sentence or two.</p>'; return; }
        const r = q.essay ? { hits: q.p.map(() => false) } : P.mark(q, text);
        out.innerHTML = `<p class="got"></p><ul class="pts">${q.p.map((p, k) => `<li><label><input type="checkbox" ${r.hits[k] ? 'checked' : ''}><span>${rich(p[0])}</span></label></li>`).join('')}</ul><p class="hint">${q.essay ? 'Tick what your essay covered.' : 'Marked by key words, so check it: tick a point you made in other words, untick one you did not.'}</p><details><summary>${q.essay ? 'A model paragraph' : 'Model answer'}</summary>${q.a.split('\n').map(x => `<p>${rich(x)}</p>`).join('')}</details>`;
        tally();
      }
      function tally() { const n = $$('input:checked', out).length; $('.got', out).textContent = q.essay ? `${n} of ${q.p.length} plan points covered` : `${Math.min(q.k, n)} of ${plural(q.k, 'mark')}`; }
      if (e.target.matches('input')) tally();
    };
  }

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  async function everything(s) { const d = await course(s); const T = await Promise.all(d.topics.map(t => topicText(s, t))); return T; }
  async function test(s, n) {
    const d = await course(s), picked = d.topics.find(t => t.n === n);
    const T = picked ? [await topicText(s, picked)] : await everything(s);
    const qs = shuffle(T.flatMap(t => t.lessons.flatMap(l => l.c.map(c => ({ ...c, from: [l.title, `#${s.id}/${l.id}`] }))))).slice(0, 10);
    main.innerHTML = `${crumbs([s.name, '#' + s.id], ['Mixed questions'])}<h1>Mixed questions</h1><p class="al-lede">Ten at a time, from ${picked ? rich(picked.title) : 'every topic'}.</p><p class="al-pick"><label>Topic <select><option value="">Every topic</option>${d.topics.map(t => `<option value="${esc(t.n)}" ${t === picked ? 'selected' : ''}>${esc(t.n)} ${esc(t.title.replace(/\*/g, ''))}</option>`).join('')}</select></label></p><section class="al-check"><div data-quiz></div><p class="al-go"><button class="btn" type="button" data-again>Ten more</button></p></section>`;
    quiz($('[data-quiz]'), qs);
    $('select').onchange = e => { location.hash = `${s.id}/test${e.target.value ? '/' + e.target.value : ''}`; };
    $('[data-again]').onclick = () => { test(s, n).then(() => scrollTo(0, 0)); };
  }
  async function cards(s) {
    const T = await everything(s), all = T.flatMap(t => t.lessons.flatMap(l => l.b.filter(b => b[0] === 'def').map(b => ({ t: b[1], d: b[2], l, k: `${s.id}/${b[1]}` })))), box = c => saved().cards[c.k] || 0;
    // the least known first; a new order each visit
    const deck = shuffle(all.slice()).sort((a, b) => box(a) - box(b)); let i = 0;
    main.innerHTML = `${crumbs([s.name, '#' + s.id], ['Flashcards'])}<h1>Flashcards</h1><p class="al-lede">${plural(all.length, 'definition')}. The ones you know least come first.</p><div class="al-card"></div>`;
    const show = () => {
      const c = deck[i % deck.length];
      $('.al-card').innerHTML = `<p class="t">${rich(c.t)}</p><div class="d" hidden><p>${rich(c.d)}</p><a href="#${s.id}/${c.l.id}">${rich(c.l.title)}</a></div><p class="al-go"><button class="btn" type="button" data-turn>Show the meaning</button></p>`;
      $('[data-turn]').onclick = () => { $('.d').hidden = false; $('.al-card .al-go').innerHTML = '<button class="btn soft" type="button" data-r="0">Not yet</button><button class="btn" type="button" data-r="1">I knew it</button>'; $$('[data-r]').forEach(b => { b.onclick = () => { save(v => { v.cards[c.k] = b.dataset.r === '1' ? Math.min(5, (v.cards[c.k] || 0) + 1) : 0; }); i++; show(); $('[data-turn]').focus(); }; }); $('[data-r="1"]').focus(); };
    };
    show();
  }

  /* ---------- the address ---------- */
  let turn = 0;
  async function open() {
    const mine = ++turn, [sid, a, b] = decodeURIComponent(location.hash.slice(1)).split('/'), s = SUBJECTS.find(x => x.id === sid && !x.own);
    root.style.setProperty('--hue', s ? s.hue : '#1d4a2d'); root.style.setProperty('--hue2', s ? s.hue2 : '#7a5ad6'); main.className = s && s.zh ? 'zh' : '';
    document.title = `${s ? s.name + ' ' : ''}A Level | Fresh`;
    try { await (!s ? home() : a === 'cards' ? cards(s) : a === 'test' ? test(s, b) : a ? lesson(s, a) : subject(s)); }
    catch { if (mine === turn) { main.innerHTML = '<p class="al-wait">This page did not load. Check your connection. <button class="btn" type="button">Try again</button></p>'; $('button').onclick = open; } }
    if (mine !== turn) return open();   // another page was asked for while this one loaded
    scrollTo(0, 0); nightWord();
  }
  const nightWord = () => { const b = $('[data-night]'); if (b) b.textContent = root.classList.contains('night') ? 'Light screen' : 'Dark screen'; };
  main.addEventListener('click', e => { if (e.target.closest('[data-night]')) { const on = root.classList.toggle('night'); try { localStorage.setItem('al-night', on ? '1' : '0'); } catch { /* private window */ } nightWord(); } });
  document.querySelector('[data-skip]').onclick = e => { e.preventDefault(); main.focus(); };
  addEventListener('hashchange', open);
  open();
})();
