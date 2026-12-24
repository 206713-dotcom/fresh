/* Quilio: Practice sets. Every topic's questions arranged into fixed, numbered sets of about ten, for class work.
   Each set mixes multiple choice, calculations, written answers and diagram questions, in the same order for everyone,
   so a teacher can say "everyone do Set 2". Answers are marked straight away (this is practice, not homework).
   Routes: #practice-sets · #practice-sets/<topic hash> · #practice-sets/<topic hash>/<set number>
   A topic's page lists its exam questions first (js/exam-questions.js, #practice-sets/<topic hash>/e<number>). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const G = () => window.GC, esc = s => G().esc(String(s)), ARROW = '<span aria-hidden="true">→</span>';
  const SIZE = 10, store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const done = () => store.get('qps.done', {});
  // a fixed shuffle, so Set 2 is the same Set 2 on every device
  const seeded = (arr, seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topics = () => (G().IDX ? G().IDX.stages : []).flatMap(S => S.topics);
  const topicBy = hash => topics().find(t => t.hash === hash);

  async function itemsFor(T) {
    const R = window.Revise, data = await G().lectData(T.lectures), out = { d: [], other: [] };
    T.lectures.forEach(L => {
      const rec = (data[L.stage.id] || {})[L.id];
      R.itemsOf(L, rec).forEach(it => out.other.push(it));
      ((window.QDiagrams || {})[L.id] || []).forEach((q, i) => out.d.push({ src: L.id, k: 'd', i, q }));
    });
    if (G().needOly) { try { await G().needOly(); } catch (e) { } }
    R.ltItems().filter(x => T.lectures.some(L => L.id === x.src)).forEach(it => out.other.push(it));
    return out;
  }
  async function setsFor(T) {
    const R = window.Revise, lv = it => R && R.levelOf ? R.levelOf(it) : 2;
    const { d, other } = await itemsFor(T), all = seeded(d.concat(other), T.hash);
    // sets at upper Extended level: about 6 upper : 3 core : 1 foundation in each set of ten.
    // The hardest questions decide how many sets there are; core questions left over stay in the lectures and in homework.
    const by = { 1: [], 2: [], 3: [] }; all.forEach(it => by[lv(it)].push(it));
    const mixKinds = list => { const k = {}; list.forEach(it => (k[it.k] = k[it.k] || []).push(it)); const out = []; let more = true; while (more) { more = false; Object.keys(k).sort().forEach(x => { if (k[x].length) { out.push(k[x].shift()); more = true; } }); } return out; };
    [1, 2, 3].forEach(l => { by[l] = mixKinds(by[l]); });
    const n = Math.max(1, Math.round(by[3].length / 6) || Math.ceil(all.length / SIZE)), sets = Array.from({ length: n }, () => []);
    const deal = (list, each) => { let k = 0; while (list.length && sets.some(x => x.filter(it => lv(it) === lv(list[0])).length < each)) { const x = sets[k++ % n]; if (x.filter(it => lv(it) === lv(list[0])).length < each) x.push(list.shift()); } };
    const h3 = Math.ceil(by[3].length / n), rated = by[3].length > 0;
    deal(by[3], h3); deal(by[2], rated ? Math.max(3, SIZE - 1 - h3) : SIZE); deal(by[1], rated ? 1 : SIZE);
    sets.forEach(x => { while (x.length < SIZE - 1 && by[2].length) x.push(by[2].shift()); });
    if (!rated) [2, 1].forEach(l => { while (by[l].length) { let m = 0; sets.forEach((x, i) => { if (x.length < sets[m].length) m = i; }); sets[m].push(by[l].shift()); } });   // stages without levels: every question, as before   // a set short of hard questions is topped up with core ones
    return sets.filter(x => x.length).map(x => x.sort((a, b) => lv(a) - lv(b) || (a.k === 'd') - (b.k === 'd')));   // warm-up first, hardest last
  }
  const kindName = { c: 'multiple choice', n: 'calculation', q: 'written', d: 'diagram', lt: 'exam-style' };
  const mix = set => { const c = {}; set.forEach(it => { const k = kindName[it.k] || 'question'; c[k] = (c[k] || 0) + 1; }); return Object.entries(c).map(([k, v]) => `${v} ${k}`).join(' · '); };

  function hub(view) {
    const D = done(), stages = G().IDX.stages;
    view.innerHTML = `<div class="page ps">${crumbs([['#practice-sets', 'Practice sets']])}<header class="page-head"><h1>Practice sets</h1><p>Every topic's questions in numbered sets of about ten, the same on every device, so a class can all do “Set 2” together. Each set mixes multiple choice, calculations, written answers and diagram questions. Answers are marked as you go.</p></header>
      ${stages.map(S => `<section class="ps-stage" style="--hue:var(--${S.id})"><h2>${esc(S.label)}</h2><div class="ps-topics">${S.topics.map(T => { const k = Object.keys(D).filter(x => x.startsWith(T.hash + '/')).length; return `<a class="panel ps-topic" href="#practice-sets/${T.hash}"><span class="ps-n">${T.n}</span><b>${esc(T.title)}</b><small>${T.lectures.length} lectures${k ? ` · ${k} done` : ''}</small></a>`; }).join('')}</div></section>`).join('')}</div>`;
  }
  async function topicPage(view, T) {
    view.innerHTML = `<div class="page ps">${crumbs([['#practice-sets', 'Practice sets'], ['#practice-sets/' + T.hash, T.title]])}<header class="page-head" style="--hue:var(--${T.stage.id})"><p class="kicker">${esc(T.stage.label)} · Topic ${T.n}</p><h1>${esc(T.title)}</h1><p>Loading the sets…</p></header><div class="ps-sets"></div></div>`;
    const [sets, exam] = await Promise.all([setsFor(T), window.ExamQs ? window.ExamQs.list(T).catch(() => '') : '']), D = done(); if (!$('.ps-sets', view)) return;
    if (exam) $('.ps-sets', view).insertAdjacentHTML('beforebegin', exam);
    $('.page-head p:last-child', view).textContent = `${sets.length} set${sets.length === 1 ? '' : 's'} · ${sets.reduce((a, s) => a + s.length, 0)} questions from ${T.lectures.length} lectures. Pick a set and work through it in order.`;
    $('.page > .ps-sets', view).innerHTML = sets.map((s, k) => { const r = D[T.hash + '/' + (k + 1)]; return `<a class="panel ps-set${r ? ' is-done' : ''}" href="#practice-sets/${T.hash}/${k + 1}"><b>Set ${k + 1}</b><span>${s.length} questions</span><small>${esc(mix(s))}</small>${r ? `<em>Best: ${r.got}/${r.max}</em>` : ''}</a>`; }).join('');
  }
  async function setPage(view, T, n) {
    view.innerHTML = `<div class="page ps">${crumbs([['#practice-sets', 'Practice sets'], ['#practice-sets/' + T.hash, T.title], ['', 'Set ' + n]])}<p class="cr-wait">Loading Set ${n}…</p></div>`;
    const sets = await setsFor(T), set = sets[n - 1]; if (!set) return topicPage(view, T);
    const page = $('.page', view); if (!page) return;
    page.innerHTML = `${crumbs([['#practice-sets', 'Practice sets'], ['#practice-sets/' + T.hash, T.title], ['', 'Set ' + n]])}
      <header class="page-head ps-head"><p class="kicker">${esc(T.stage.label)} · ${esc(T.title)}</p><h1>Set ${n} <small>of ${sets.length}</small></h1><p>${set.length} questions · ${esc(mix(set))}</p><div class="ps-bar"><i></i></div><p class="ps-count"><b>0</b> of ${set.length} answered</p></header>
      <div class="quiz ps-quiz">${set.map((it, k) => `<div class="ps-item" data-k="${k}">${window.Revise.card(it, 'Q' + (k + 1))}</div>`).join('')}</div>
      <div class="ps-end"></div>
      <nav class="ps-nav">${n > 1 ? `<a class="chip" href="#practice-sets/${T.hash}/${n - 1}">← Set ${n - 1}</a>` : '<span></span>'}<a class="chip" href="#practice-sets/${T.hash}">All sets</a>${n < sets.length ? `<a class="chip" href="#practice-sets/${T.hash}/${n + 1}">Set ${n + 1} →</a>` : '<span></span>'}</nav>`;
    if (window.renderMathIn) try { window.renderMathIn(page); } catch (e) { }
    const res = {}, total = set.length, t0 = Date.now();
    const tally = () => { const k = Object.keys(res).length, got = Object.values(res).reduce((a, r) => a + r[0], 0), max = Object.values(res).reduce((a, r) => a + r[1], 0);
      $('.ps-bar i', page).style.width = (k / total * 100) + '%'; $('.ps-count', page).innerHTML = `<b>${k}</b> of ${total} answered`;
      if (k < total) return; const secs = Math.round((Date.now() - t0) / 1000), key = T.hash + '/' + n, D = done(), was = D[key];
      if (!was || got > was.got) { D[key] = { got, max, at: Date.now() }; store.set('qps.done', D); }
      $('.ps-end', page).innerHTML = `<section class="panel ps-done"><p class="kicker">Set ${n} complete</p><h2>${got} / ${max} marks</h2><p>${Math.round(got / Math.max(1, max) * 100)}% · ${Math.floor(secs / 60)} min ${secs % 60} s${was ? ` · best before: ${was.got}/${was.max}` : ''}</p><div class="hm-row">${n < sets.length ? `<a class="btn" href="#practice-sets/${T.hash}/${n + 1}">Next: Set ${n + 1} ${ARROW}</a>` : ''}<a class="chip" href="#practice-sets/${T.hash}/${n}" data-ps="again">Do this set again</a><a class="chip" href="#mistakes">Mistakes notebook</a></div></section>`;
      $('.ps-end', page).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    page.addEventListener('rv-answer', e => { const box = e.target.closest('.ps-item'), q = e.target.closest('.q'); if (!box || !q) return; const k = +box.dataset.k; if (res[k]) return; const it = set[k];
      const marks = it.k === 'n' || it.k === 'q' || it.k === 'd' ? it.q.k || 1 : 1;
      let got = 0; if (it.k === 'd') got = +q.dataset.score || 0; else if (it.k === 'q') got = Math.min(marks, (q.dataset.pts || '').split('').map(Number).reduce((a, b) => a + b, 0)); else got = q.dataset.res === '1' ? marks : 0;
      res[k] = [got, marks]; tally(); });
    page.addEventListener('click', e => { if (e.target.closest('[data-ps="again"]')) { e.preventDefault(); setPage(view, T, n); } });
  }
  function crumbs(list) { return `<nav class="crumbs" aria-label="You are here"><a href="#chemistry">Chemistry</a>${list.map(([h, t]) => `<span>${h ? `<a href="${h}">${esc(t)}</a>` : esc(t)}</span>`).join('')}</nav>`; }
  function page(view, h) {
    const parts = h.split('/'); document.title = 'Practice sets · Quilio';
    if (parts.length === 1) return hub(view);
    const T = topicBy(parts[1]); if (!T) return hub(view);
    if (/^e\d+$/.test(parts[2] || '') && window.ExamQs) return window.ExamQs.page(view, T, +parts[2].slice(1), crumbs);
    if (parts[2]) return setPage(view, T, Math.max(1, parseInt(parts[2], 10) || 1));
    return topicPage(view, T);
  }
  window.PracticeSets = { page, setsFor };
})();
