/* Quilio: Learn. Long lessons (about 45 minutes) for each topic, for students who want to study ahead.
   The short lectures stay as they are, for revision. A lesson is read from src/learn-<stage>.txt:
     == <topic hash>            starts a lesson (e.g. igcse-t1)
     T: title                    I: one-paragraph introduction        O: goal | goal | goal
     @ <minutes> | <part title>  starts a part; the lines below it use the same notes syntax as the lectures
     ?? question :: answer       a "pause and think" card: the answer is hidden until it is tapped
     SIM: <lecture id>           the live simulations of that lecture
     TRY: <lecture id> <n>       n practice questions from that lecture, marked straight away
   Routes: #learn · #learn/<topic hash> */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const G = () => window.GC, esc = s => G().esc(String(s)), inl = s => G().inline(String(s));
  // each stage's lessons, in one or more files
  const FILES = { ks3: ['src/learn-ks3.txt'], igcse: ['src/learn-igcse-1.txt', 'src/learn-igcse-2.txt', 'src/learn-igcse-3.txt'], as: ['src/learn-as-1.txt', 'src/learn-as-2.txt'], 'a-level': ['src/learn-a2-1.txt', 'src/learn-a2-2.txt'] };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const got = {};
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a>${parts.map(p => `<span>${p[0] ? `<a href="${p[0]}">${esc(p[1])}</a>` : esc(p[1])}</span>`).join('')}</nav>`;

  function parse(text) {
    const out = {}; let cur = null, part = null, body = [];
    const flush = () => { if (part && body.length) { part.items.push(['notes', body]); } body = []; };
    String(text).replace(/\r\n?/g, '\n').split('\n').forEach(L => {
      let m;
      if ((m = /^==\s+(\S+)/.exec(L))) { flush(); cur = out[m[1]] = { id: m[1], t: '', i: '', o: [], parts: [] }; part = null; return; }
      if (!cur) return;
      if (!part && L.startsWith('T: ')) { cur.t = L.slice(3).trim(); return; }
      if (!part && L.startsWith('I: ')) { cur.i = L.slice(3).trim(); return; }
      if (!part && L.startsWith('O: ')) { cur.o = L.slice(3).split(' | ').map(s => s.trim()); return; }
      if ((m = /^@\s*(\d+)\s*\|\s*(.*)$/.exec(L))) { flush(); part = { min: +m[1], t: m[2].trim(), items: [] }; cur.parts.push(part); return; }
      if (!part) return;
      if (L.startsWith('?? ')) { flush(); const k = L.indexOf(' :: '); part.items.push(['think', L.slice(3, k < 0 ? undefined : k).trim(), k < 0 ? '' : L.slice(k + 4).trim()]); return; }
      if ((m = /^SIM:\s*(\S+)/.exec(L))) { flush(); part.items.push(['sim', m[1]]); return; }
      if ((m = /^TRY:\s*(\S+)\s*(\d*)/.exec(L))) { flush(); part.items.push(['try', m[1], +(m[2] || 2)]); return; }
      body.push(L);
    });
    flush();
    return out;
  }
  function load(S) {
    const fs = FILES[S.hash] || [];
    return Promise.all(fs.map(f => got[f] || (got[f] = fetch(f + '?v=' + (window.LEARN_V || 2)).then(r => r.ok ? r.text() : '').then(parse).catch(() => { delete got[f]; return {}; })))).then(list => Object.assign({}, ...list));
  }
  const mins = l => l.parts.reduce((a, p) => a + p.min, 0);

  async function hub(view) {
    document.title = 'Learn · Quilio';
    const stages = G().IDX.stages, D = store.get('qlearn', {});
    view.innerHTML = `<div class="page ln">${crumbs([['', 'Learn']])}<header class="page-head"><h1>Learn</h1><p>Full lessons of about 45 minutes, one for each topic, for when you want to study ahead. Each lesson is split into short timed parts, with “pause and think” questions, live simulations and practice questions along the way. The short lectures are still there for revision.</p></header><div class="ln-stages"><p class="cr-wait">Loading the lessons…</p></div></div>`;
    const L = await Promise.all(stages.map(load)); const box = $('.ln-stages', view); if (!box) return;
    box.innerHTML = stages.map((S, k) => `<section class="ps-stage" style="--hue:var(--${S.id})"><h2>${esc(S.label)}</h2><div class="ps-topics">${S.topics.map(T => { const l = L[k][T.hash], d = D[T.hash] || []; return l ? `<a class="panel ps-topic ln-topic" href="#learn/${T.hash}"><span class="ps-n">${T.n}</span><b>${esc(T.title)}</b><small>${mins(l)} min · ${l.parts.length} parts${d.length ? ` · ${d.length}/${l.parts.length} done` : ''}</small></a>` : `<div class="panel ps-topic ln-soon"><span class="ps-n">${T.n}</span><b>${esc(T.title)}</b><small>Lesson coming soon · <a href="#${T.hash}">short lectures</a></small></div>`; }).join('')}</div></section>`).join('');
  }

  function thinkHtml(q, a) { return `<div class="ln-think"><span class="lbl">Pause and think</span><p>${inl(q)}</p>${a ? `<button type="button" class="chip" data-ln="reveal">Show the answer</button><div class="ln-ans" hidden>${inl(a)}</div>` : ''}</div>`; }
  async function tryHtml(lid, n, used) {
    const L = G().BY[lid]; if (!L || !window.Revise) return '';
    let rec = null; try { rec = ((await G().lectData([L]))[L.stage.id] || {})[L.id]; } catch (e) { }
    const d = ((window.QDiagrams || {})[lid] || []).map((q, i) => ({ src: lid, k: 'd', i, q }));
    let pool = d.concat(rec ? Revise.itemsOf(L, rec) : []).filter(it => !used.has(it.src + it.k + it.i));
    if (pool.length < n && G().needOly) { try { await G().needOly(); pool = pool.concat(Revise.ltItems().filter(x => x.src === lid && !used.has(x.src + x.k + x.i))); } catch (e) { } }   // exam-style questions too, when a short lecture runs out
    const pick = pool.slice(0, n); pick.forEach(it => used.add(it.src + it.k + it.i));
    pick.miss = n - pick.length; tryHtml.miss += pick.miss;
    return pick.length ? `<div class="ln-try"><span class="lbl">Try it</span><div class="quiz">${pick.map((it, k) => Revise.card(it, 'Q' + (k + 1))).join('')}</div></div>` : '';
  }

  async function lesson(view, T) {
    const S = T.stage, all = await load(S), l = all[T.hash];
    if (!l) { location.hash = '#learn'; return; }
    document.title = `${l.t || T.title} · Learn · Quilio`;
    const D = store.get('qlearn', {}), done = new Set(D[T.hash] || []), total = mins(l);
    view.innerHTML = `<div class="lecture ln-lesson" style="--hue:var(--${S.id})"><aside class="rail side" aria-label="Parts of this lesson"><div class="rail-box panel"><h4>${esc(S.label)} · Topic ${T.n}</h4>${l.parts.map((p, k) => `<a href="#learn/${T.hash}" data-part="${k}" class="${done.has(k) ? 'is-done' : ''}"><b>${k + 1}</b><span>${inl(p.t)} <small>${p.min} min</small></span></a>`).join('')}<h4 style="margin-top:10px">Also</h4><a href="#${T.hash}" style="grid-template-columns:1fr"><span>Short lectures (revision)</span></a><a href="#practice-sets/${T.hash}" style="grid-template-columns:1fr"><span>Practice sets</span></a></div></aside>
      <article class="sheet">${crumbs([['#learn', 'Learn'], ['', `${S.label} · ${T.title}`]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">${esc(S.label)} · Topic ${T.n}</span><span>About ${total} min</span><span>${l.parts.length} parts</span></div><h1>${esc(l.t || T.title)}</h1>
      ${l.i ? `<p class="ln-intro">${inl(l.i)}</p>` : ''}
      ${l.o.length ? `<div class="call key"><span class="lbl">By the end you can</span><ul>${l.o.map(o => `<li>${inl(o)}</li>`).join('')}</ul></div>` : ''}
      <div class="ln-timer"><button type="button" class="btn small" data-ln="timer">Start a 45-minute timer</button><span class="ln-clock" aria-live="polite"></span><div class="ln-prog"><i style="width:${done.size / l.parts.length * 100}%"></i></div><small class="ln-pc">${done.size} of ${l.parts.length} parts done</small></div></header>
      <div class="ln-body"><p class="cr-wait">Loading the lesson…</p></div></article></div>`;
    const used = new Set(); let h = '';
    for (let k = 0; k < l.parts.length; k++) {
      const p = l.parts[k]; let inner = ''; tryHtml.miss = 0;
      for (const it of p.items) {
        if (it[0] === 'notes') inner += `<div class="notes">${G().blocks(window.Guide.parseNotes(it[1], T.hash)).replace(/<h2 id="sec-\d+" data-secno="\d+"><i>\d+<\/i><span>(.*?)<\/span><\/h2>/g, '<h3>$1</h3>')}</div>`;
        else if (it[0] === 'think') inner += thinkHtml(it[1], it[2]);
        else if (it[0] === 'sim') inner += Widgets.list(it[1]).map(f => `<div class="fig" data-fig="${f}"></div>`).join('');
        else if (it[0] === 'try') inner += await tryHtml(it[1], it[2], used);
      }
      if (p.min0 == null) p.min0 = p.min; p.min = Math.max(2, p.min0 - 2 * tryHtml.miss);   // a short lecture may have fewer questions than asked for: count only the ones shown
      h += `<section class="ln-part${done.has(k) ? ' is-done' : ''}" id="ln-part-${k}" data-k="${k}"><h2 class="ln-ph"><i>${k + 1}</i><span>${inl(p.t)}</span><small>${p.min} min</small></h2>${inner}<div class="ln-done"><button type="button" class="btn small${done.has(k) ? ' ghost' : ''}" data-ln="done">${done.has(k) ? 'Done ✓' : 'Finished this part'}</button></div></section>`;
    }
    const nxt = S.topics[S.topics.indexOf(T) + 1];
    h += `<nav class="lect-nav" aria-label="Lessons"><a href="#practice-sets/${T.hash}"><small>Now practise</small><b>Practice sets for ${esc(T.title)}</b></a>${nxt ? `<a href="#learn/${nxt.hash}"><small>Next lesson</small><b>${nxt.n} · ${esc(nxt.title)}</b></a>` : `<a href="#learn"><small>End of ${esc(S.label)}</small><b>All lessons</b></a>`}</nav>`;
    const body = $('.ln-body', view); if (!body) return;
    body.innerHTML = h;
    $$('.side [data-part] small', view).forEach((x, k) => { x.textContent = l.parts[k].min + ' min'; });
    const tag = $$('.lect-tags span', view)[1]; if (tag) tag.textContent = `About ${mins(l)} min`;
    $$('[data-fig]', body).forEach(el => Widgets.mount(el.dataset.fig, el));
    if (window.renderMathIn) try { window.renderMathIn(body); } catch (e) { }
    const root = $('.ln-lesson', view); let tick = null;
    const prog = () => { const n = done.size; $('.ln-prog i', root).style.width = (n / l.parts.length * 100) + '%'; $('.ln-pc', root).textContent = `${n} of ${l.parts.length} parts done`; };
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-ln]'), a = e.target.closest('[data-part]');
      if (a) { e.preventDefault(); const s = $('#ln-part-' + a.dataset.part, root); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (!b) return;
      if (b.dataset.ln === 'reveal') { const x = b.nextElementSibling; x.hidden = !x.hidden; b.textContent = x.hidden ? 'Show the answer' : 'Hide the answer'; }
      if (b.dataset.ln === 'done') { const sec = b.closest('.ln-part'), k = +sec.dataset.k; if (done.has(k)) done.delete(k); else done.add(k); const on = done.has(k); sec.classList.toggle('is-done', on); b.textContent = on ? 'Done ✓' : 'Finished this part'; b.classList.toggle('ghost', on); const side = $(`.side [data-part="${k}"]`, root); if (side) side.classList.toggle('is-done', on); const D2 = store.get('qlearn', {}); D2[T.hash] = [...done]; store.set('qlearn', D2); prog(); if (on) { const n = $('#ln-part-' + (k + 1), root); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
      if (b.dataset.ln === 'timer') {
        if (tick) { clearInterval(tick); tick = null; b.textContent = 'Start a 45-minute timer'; $('.ln-clock', root).textContent = ''; return; }
        const end = Date.now() + 45 * 60000; b.textContent = 'Stop the timer';
        const show = () => { if (!root.isConnected) { clearInterval(tick); return; } const s = Math.max(0, Math.round((end - Date.now()) / 1000)); $('.ln-clock', root).textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left` : 'Time! Take a break.'; if (!s) { clearInterval(tick); tick = null; b.textContent = 'Start a 45-minute timer'; } };
        show(); tick = setInterval(show, 1000);
      }
    });
  }

  function page(view, h) {
    const k = h.split('/')[1], T = k && (G().IDX.stages.flatMap(S => S.topics)).find(t => t.hash === k);
    if (T) return lesson(view, T);
    return hub(view);
  }
  window.Learn = { page, parse, load };
})();
