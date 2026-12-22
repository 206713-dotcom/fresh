/* Blueprint · Fresh Design & Technology (Cambridge IGCSE 0445): the study site.
   Routes: #start · #learn[/<unit or paper key>] · #<lesson id>[/<part>] · #practise[/mcq|written|paper|challenge[/…]] · #revise[/cards|notes|glossary|hooks[/…]]
   · #films[/<film id>] · #search/<words> · #lab[/<name>[/<arg>]] · #me[/<name>[/<arg>]]. The workshop and Me tools come from
   site/labs.js (window.DTLabs = { list, render(name, host, arg) }). Saved data: localStorage keys starting "dt." (core.js). */
import { $, $$, esc, plural, ARROW, TICK, ico, still, store, KEYS, D, UNITS, UNIT, EDITIONS, LABS, ed, chosen, setEd, inEd, edTag, PAPERS, paperOf, lessonsNow, unitLessons, sheetNo, subtopicsNow, sylPoint, subOf, idCmp, load, importLegacy, readMap, mcqMap, writtenMap, lessonScore, mcqNow, writtenNow, cardsNow, filmsNow, glossNow, points } from './core.js?v=11';
import { cleanups, clean, rich, closeTerm, mcqHtml, writtenHtml, figHtml, mountStills, mountFilm, crumbs, head, unitChip, countWords, FIG, loadFigs, figsReady, techFigHtml, closeZoom } from './ui.js?v=11';
import { vPractise, dailyState } from './practise.js?v=11';
import { vRevise, searchIndex, resetSearch } from './revise.js?v=11';
import { vExams, examStrip } from './exams.js?v=11';
import { rank } from './search.js?v=11';

const view = $('#view');
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
let threeP = null; const loadThree = () => (threeP = threeP || (window.THREE ? Promise.resolve() : loadScript('three.min.js').catch(e => { threeP = null; throw e; })));
// work that can wait until the browser has a moment (after the first page is on screen)
const idle = (fn, ms = 2500) => window.requestIdleCallback ? requestIdleCallback(fn, { timeout: ms }) : setTimeout(fn, 400);
// run fn once el comes near the screen
function whenNear(el, fn, margin = '300px') {
  if (!window.IntersectionObserver) { fn(); return; }
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin });
  io.observe(el); cleanups.push(() => io.disconnect());
}

/* ---------- the exam-year switch (always in the top bar) ---------- */
function drawYear() {
  const e = ed(), c = chosen();
  $('#yr').innerHTML = Object.values(EDITIONS).map(x => `<button type="button" role="radio" data-ed="${x.key}" aria-checked="${c && x.key === e}" tabindex="${x.key === e ? 0 : -1}" title="${esc(x.label)}"><b>${x.key === '2027' ? '2027' : '2028–30'}</b><span class="long"> · ${esc(x.p3)}</span><span class="short">${x.key === '2027' ? ' RM' : ''}</span></button>`).join('');
  $('#yr').classList.toggle('unset', !c);
}
$('#yr').addEventListener('click', e => { const b = e.target.closest('[data-ed]'); if (b) setEd(b.dataset.ed); });
$('#yr').addEventListener('keydown', e => { if (!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault(); const n = ed() === '2027' ? '2028' : '2027'; setEd(n); requestAnimationFrame(() => { const b = $(`#yr [data-ed="${n}"]`); if (b) b.focus(); }); });
addEventListener('dt-edition', () => { drawYear(); route(true); });

/* ---------- start: the drawing sheet with the live lamp ---------- */
function vStart() {
  document.title = 'Blueprint · Fresh Design & Technology';
  const L = lessonsNow(), R = readMap(), done = L.filter(l => R[l.id]).length, M = mcqMap(), qs = mcqNow(), ans = qs.filter(q => M[q.id]).length, e = ed(), c = chosen();
  const last = store.get(KEYS.ui, {}).last, lastL = last && D.byId[last] && inEd(D.byId[last]) ? D.byId[last] : null, next = lastL || L.find(l => !R[l.id]) || L[0], nextAt = next && !R[next.id] ? placeNow(next) : '';
  const PARTS = window.DTHero ? window.DTHero.PARTS : [];
  const dly = dailyState(), mis = qs.filter(q => M[q.id] && !M[q.id].lastOk).length;
  const quick = `      ${examStrip()}
      <a class="home-daily${dly.done ? ' is-done' : ''}" href="#practise/mcq/daily"><span class="hd-n">10</span><span class="hd-t"><b>${dly.done ? 'Today’s 10 done ✓' : 'Today’s 10'}</b><span>${dly.done ? 'Come back tomorrow to keep your streak, or do another set.' : 'Ten questions picked for you: your mistakes and weakest lessons first.'}</span></span><span class="hd-s"><b>${dly.streak}</b>day streak</span></a>
      ${mis ? `<a class="home-mis" href="#practise/mcq/mistakes">${plural(mis, 'mistake')} to redo ${ARROW}</a>` : ''}
      <a class="home-mis home-ml" href="#revise/notes">Key notes: every lesson in short ${ARROW}</a>
      <a class="home-mis home-ml" href="#me/profile">Master link: take your progress to another device ${ARROW}</a>
      <nav class="home-quick" aria-label="Quick links">
       <a class="is-main" href="#${next ? esc(next.id) : 'learn'}"><b>${lastL ? 'Continue' : 'Start learning'} ${ARROW}</b><span>${next ? esc(sheetNo(next) + ' · ' + next.title + (nextAt ? ' · ' + nextAt : '')) : 'The syllabus map'}</span></a>
       <a href="#practise"><b>Practise</b><span>Quick questions and written answers, marked</span></a>
       <a href="#exams" class="is-exams"><b>Exams &amp; mocks</b><span>Mock plan, past papers and full mocks</span></a>
       <a href="#lab"><b>Workshop</b><span>Sketch, 3D views and labs</span></a>
       <a href="#a-level"><b>A Level</b><span>Product Design 9705, for Years 12 and 13</span></a>
      </nav>`;
  view.innerHTML = `<section class="home">
   <div class="sheet home-sheet">
    <div class="zones" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span>D</span></div>
    <div class="home-grid">
     <div class="home-copy">
      <p class="eyebrow">Cambridge IGCSE Design &amp; Technology · 0445</p>
      <h1 class="home-h">Design it.<br>Make it.<br><em>Explain it.</em></h1>
      <p class="lede">The whole syllabus as lesson sheets in the official order, exam questions marked on your device, and a workshop to try things out.</p>
      ${c ? quick : ''}
      <div class="ed-pick${c ? ' is-set' : ''}" role="radiogroup" aria-label="Your exam year">${Object.values(EDITIONS).map(x => `<button type="button" role="radio" data-ed="${x.key}" aria-checked="${c && x.key === e}" class="${x.key === e ? 'is-on' : ''}"><span class="ed-k">I sit my exams in</span><b>${x.key === '2027' ? '2027' : '2028, 2029 or 2030'}</b><span class="ed-p">${esc(x.p3 === 'Materials' ? 'Paper 3 · Materials' : 'Paper 3 · Resistant Materials')}</span><span class="ed-b">${esc(x.blurb)}</span></button>`).join('')}</div>
      ${c ? '' : '<p class="ed-hint">Not sure? Year 11 in 2026–27 sits the 2027 exams. You can change this any time at the top of the page.</p>'}
      ${c ? '' : quick}
     </div>
     <div class="home-model" id="hero">
      <div class="hero-stage"><canvas class="hero-gl" role="img" aria-label="A desk lamp, drawn in 3D, that turns and comes apart into its ten numbered parts"></canvas><div class="hero-balloons"></div><p class="hero-dwg" aria-hidden="true">DWG 0445-01 · DESK LAMP · EXPLODED VIEW</p></div>
      <div class="hero-ctl"><button type="button" class="chip" data-hero="explode" aria-pressed="false">Explode it</button><button type="button" class="chip" data-hero="turn" aria-pressed="false">Stop turning</button></div>
      <p class="hero-say" aria-live="off"></p>
      <table class="bom"><caption>Parts list</caption><thead><tr><th scope="col">No.</th><th scope="col">Part</th><th scope="col">Material</th><th scope="col" class="bom-how">Process</th></tr></thead>
       <tbody>${PARTS.map(p => `<tr data-bom="${p.no}" tabindex="0"><td>${p.no}</td><th scope="row">${esc(p.name)}</th><td>${esc(p.mat)}</td><td class="bom-how">${esc(p.how)}</td></tr>`).join('')}</tbody></table>
     </div>
    </div>
    <dl class="title-block">
     <div class="tb-wide"><dt>Project</dt><dd>Cambridge IGCSE D&amp;T 0445</dd></div>
     <div><dt>Exam year</dt><dd>${esc(EDITIONS[e].label)}</dd></div>
     <div><dt>Sheets</dt><dd>${L.length ? plural(L.length, 'lesson') : 'Being drawn'}</dd></div>
     <div><dt>Done</dt><dd>${done} / ${L.length}</dd></div>
     <div><dt>Questions tried</dt><dd>${ans} / ${qs.length}</dd></div>
     <div><dt>Scale</dt><dd>1 : 1</dd></div>
     <div><dt>Drawn by</dt><dd>You</dd></div>
    </dl>
   </div>
   <div class="home-next">
    <a class="next-card" href="#learn"><span class="kicker">Learn</span><b>The syllabus map</b><span>Paper 1, Paper 3 and the project, unit by unit, in the official order.</span></a>
    <a class="next-card" href="#practise/written"><span class="kicker">Practise</span><b>Written answers, marked</b><span>Write an answer, get the mark-scheme points ticked straight away.</span></a>
    <a class="next-card" href="#revise/cards"><span class="kicker">Revise</span><b>Flashcards and quick notes</b><span>${plural(cardsNow().length, 'card')} that come back when they are due.</span></a>
    <a class="next-card" href="#films"><span class="kicker">Watch</span><b>Lesson films</b><span>${filmsNow().length ? plural(filmsNow().length, 'short narrated film') : 'Short narrated films'} drawn live.</span></a>
    ${qod()}
   </div>
  </section>`;
  view.querySelector('.ed-pick').addEventListener('click', ev => { const b = ev.target.closest('[data-ed]'); if (b) setEd(b.dataset.ed); });
  // a tap on a parts-list row lights that part, as hovering does with a mouse
  view.querySelector('.bom').addEventListener('click', ev => { const tr = ev.target.closest('tr[data-bom]'); if (tr) tr.focus({ preventScroll: true }); });
  // three.js (600 KB) loads only when the lamp is near the screen and the page has been drawn
  const host = $('#hero');
  if (window.DTHero) whenNear(host, () => idle(() => { if (!host.isConnected) return; host.classList.add('is-loading'); loadThree().then(() => { if (host.isConnected) { host.classList.remove('is-loading'); cleanups.push(window.DTHero.mount(host)); } }).catch(() => host.classList.add('no-gl')); }, 1200), '150px');
  else host.classList.add('no-gl');
}
// a question of the day: the same one all day, from the chosen year's bank
function qod() {
  const qs = mcqNow(); if (!qs.length) return '';
  const day = Math.floor(Date.now() / 86400000), q = qs[(day * 7919) % qs.length];
  return `<div class="next-card qod"><span class="kicker">Question of the day</span>${mcqHtml(q, 0, { fresh: true })}</div>`;
}

/* ---------- learn: the syllabus map ---------- */
function vLearn(arg) {
  document.title = 'Learn · Blueprint';
  const e = ed(), L = lessonsNow(), R = readMap();
  const papers = PAPERS().map(p => ({ ...p, lessons: L.filter(l => paperOf(l) === p.key) })).filter(p => p.lessons.length || p.key !== 'proj');
  const subs = subtopicsNow();
  const unitBlock = (u, ls) => {
    const d = ls.filter(l => R[l.id]).length;
    let tiles = '', syl = '';
    if (e === '2028') {
      // group by syllabus subtopic, in syllabus order; a subtopic with no lesson yet is shown too
      const mine = subs.filter(s => paperOf({ syllabus: { 2028: [s.id] }, unit: u.key }) === (u.paper) && UNITS_OF[u.key].some(x => s.id === x || s.id.startsWith(x + '.')) && (s.points.length || !subs.some(o => o.id.startsWith(s.id + '.'))));
      const used = new Set();
      for (const s of mine) {
        const teaches = l => ((l.syllabus || {})[e] || []).some(id => id === s.id || id.startsWith(s.id + '.')), here = ls.filter(l => !used.has(l.id) && teaches(l));
        here.forEach(l => used.add(l.id));
        // a subtopic taught by a lesson listed earlier points back to it
        const also = here.length ? [] : L.filter(teaches);
        here.forEach(l => { tiles += row(l, s); });
        syl += `<li><b>${esc(s.id)}</b><span>${esc(s.title)}</span>${D.quick[s.id] ? `<a class="reg-q" href="#revise/notes/${esc(s.id)}">Quick notes</a>` : ''}${also.length ? `<small>Taught in ${also.map(l => `<a href="#${esc(l.id)}">${sheetNo(l)} ${esc(l.title)}</a>`).join(', ')}</small>` : here.length ? '' : '<small>Lesson being drawn</small>'}</li>`;
      }
      tiles += ls.filter(l => !used.has(l.id)).map(l => row(l)).join('');
    } else tiles = ls.map(l => row(l)).join('');
    return `<article class="reg-unit" id="unit-${u.key}" style="--hue:${u.hue}">
      <header class="reg-head"><span class="reg-n">${u.n}</span><div><h3>${esc(u.title)}</h3><p>${esc(u.blurb)}</p></div><div class="reg-meta"><span class="meter" role="img" aria-label="${d} of ${ls.length} lessons done"><i style="width:${ls.length ? d / ls.length * 100 : 0}%"></i></span><small>${d} / ${ls.length} done</small><span class="reg-acts"><a class="chip" href="#practise/mcq/${u.key}">Practise</a><a class="chip" href="#revise/cards/${u.key}">Cards</a></span></div><span class="art" data-art="${{ design: 'markers', systems: 'chain', materials: 'forms', making: 'handtools', project: 'folder' }[u.key]}" aria-hidden="true"></span></header>
      <ol class="reg-tiles">${tiles || '<li class="reg-l is-empty"><b>Lessons being drawn</b> <span>This unit is on its way.</span></li>'}</ol>
      ${syl ? `<details class="reg-syl"><summary>Syllabus sections in this unit, with quick notes</summary><ul>${syl}</ul></details>` : ''}</article>`;
  };
  const row = (l, sub) => { const s = lessonScore(l), at = !R[l.id] && placeNow(l), st = [at ? `<i class="st-at" title="Where you stopped">${at[0].toUpperCase() + at.slice(1)}</i>` : '', s.done ? `<i class="st-q" title="Questions right last time">${s.right}/${s.total} right</i>` : ''].filter(Boolean).join(''); return `<li class="reg-l${R[l.id] ? ' is-done' : ''}"><a class="reg-tile" href="#${esc(l.id)}"><span class="reg-no">${sheetNo(l)}${sub ? ' · ' + esc(sub.title) : ''}</span><b>${esc(l.title)}${edTag(l)}</b><span class="rt-s">${esc(l.summary || '')}</span><span class="reg-st">${st}</span></a></li>`; };
  view.innerHTML = `<div class="page">${head(EDITIONS[e].label, 'The syllabus map', `Every lesson in the order of the ${e === '2027' ? '2027' : '2028–2030'} syllabus. Open a sheet, work through it a part at a time, then check yourself at the end.`)}
    ${L.length ? '' : `<div class="empty-sheet"><b>The lesson sheets are being drawn.</b><p>While they are on their way, the ${plural(writtenNow().length, 'written question')} and ${plural(mcqNow().length, 'multiple-choice question')} from RM Revise are ready in <a href="#practise">Practise</a>, and the glossary is in <a href="#revise/glossary">Revise</a>.</p></div>`}
    <nav class="paper-jump" aria-label="Papers">${papers.map(p => `<a href="#learn/${p.key}" data-jump="paper-${p.key}"><b>${esc(p.title)}</b><span>${plural(p.lessons.length, 'lesson')}</span></a>`).join('')}</nav>
    <nav class="unit-jump spy" aria-label="Units">${UNITS.filter(u => papers.some(p => p.key === u.paper)).map(u => `<a href="#learn/${u.key}" data-jump="unit-${u.key}" style="--hue:${u.hue}"><i aria-hidden="true"></i>${u.n} · ${esc(u.short)}</a>`).join('')}${papers.some(p => p.key === 'proj') ? '<a href="#learn/project" data-jump="unit-project" style="--hue:#0d2a4a"><i aria-hidden="true"></i>Project</a>' : ''}</nav>
    ${papers.map(p => `<section class="reg" id="paper-${p.key}"><h2 class="reg-paper"><span>${esc(p.title)}</span><small>${esc(p.sub)}</small></h2>${p.key === 'proj' ? unitBlock({ key: 'project', n: 'P', title: 'The design project', blurb: 'Coursework: identify a need, research, specify, design, develop, plan, make and evaluate.', hue: '#0d2a4a', paper: 'proj' }, p.lessons) : UNITS.filter(u => p.lessons.some(l => l.unit === u.key) || u.paper === p.key).map(u => unitBlock(u, p.lessons.filter(l => l.unit === u.key))).join('')}</section>`).join('')}
  </div>`;
  spy($('.unit-jump', view), 'jump');
  // #learn/<unit or paper>: open the map at that unit
  const at = arg && (document.getElementById('unit-' + arg) || document.getElementById('paper-' + arg));
  if (at) requestAnimationFrame(() => at.scrollIntoView({ block: 'start' }));
}
const UNITS_OF = { design: ['1.1', '1.2', '1.3'], systems: ['1.4', '1.5', '1.6', '1.7', '1.8'], materials: ['2.1'], making: ['2.2', '2.3', '2.4', '2.5'] };

/* ---------- a lesson: the specification sheet ----------
   A sheet opens one part at a time: each section with its own drawings and one question, then the film and exam tips, then
   Check yourself. The place is kept (dt.place), so #<lesson id> opens where the student stopped and #<lesson id>/<n> opens a
   part. "Show the whole sheet" (dt.ui.whole) puts everything on one page instead. */
const places = () => store.get(KEYS.place, {});
// "part 4 of 9" while a sheet is part-read, or nothing
function placeNow(l) { const p = places()[l.id]; return p && p.at > 1 && p.of ? `part ${Math.min(p.at, p.of)} of ${p.of}` : ''; }
// a section's text: "1. " lines make numbered steps, "- " lines a list, and a quoted exam question gets its own box
function proseHtml(ps, ctx) {
  const out = []; let list = null;
  for (const p of ps) {
    const m = /^(?:(\d+)\.|-) ([\s\S]+)$/.exec(p), kind = m && (m[1] ? 'ol' : 'ul');
    if (m) { if (!list || list.kind !== kind) out.push(list = { kind, items: [] }); list.items.push(`<li>${rich(m[2], ctx)}</li>`); continue; }
    list = null;
    const x = /^(A typical [^:"]+): "([\s\S]+)"\.?$/.exec(p);
    out.push(x ? `<div class="exam-q"><p>${esc(x[1])}</p><blockquote>${rich(x[2], ctx)}</blockquote></div>` : `<p>${rich(p, ctx)}</p>`);
  }
  return out.map(x => typeof x === 'string' ? x : `<${x.kind} class="${x.kind === 'ol' ? 'steps' : 'points'}">${x.items.join('')}</${x.kind}>`).join('');
}
// the question at the end of a part: a multiple-choice question of the lesson (its id) or a flashcard to say from memory (its number)
function askHtml(l, ask) {
  const q = typeof ask === 'string' ? (l.mcq || []).find(x => x.id === ask) : null, c = Number.isInteger(ask) ? (l.cards || [])[ask] : null;
  if (q) return `<section class="ask"><h3>Quick question</h3>${mcqHtml({ ...q, lesson: l.id }, 0, { fresh: true })}</section>`;
  if (c) return `<section class="ask"><h3>Say it before you look</h3><div class="recall"><p class="q-text">${esc(c.front)}</p>${/\?$/.test(c.front) ? '' : '<p class="hm-note">What do you remember about it?</p>'}<details><summary>Show the answer</summary><p>${esc(c.back)}</p></details></div></section>`;
  return '';
}
let SHEET = null;   // the sheet on screen: { id, show(n) }
function vLesson(l, part) {
  try { const r = store.get('dt.recent', []).filter(x => x !== l.id); r.unshift(l.id); store.set('dt.recent', r.slice(0, 5)); } catch (e) { }
  const e = ed(), ls = lessonsNow(), i = ls.indexOf(l), prev = ls[i - 1], next = ls[i + 1], R = readMap(), u = UNIT[l.unit];
  document.title = `${l.title} · Blueprint`;
  const ui = store.get(KEYS.ui, {}); ui.last = l.id; store.set(KEYS.ui, ui);
  const ids = ((l.syllabus || {})[e] || []).slice().sort(idCmp), pts = ids.map(id => sylPoint(id)).filter(Boolean);
  const secs = (l.sections || []).filter(inEd), tables = (l.tables || []).filter(inEd), diags = (l.diagrams || []).filter(inEd);
  const kw = new Set((l.keywords || []).map(k => String(k).toLowerCase())), seenGl = new Set(), rctx = { kw, seenGl };
  const words = secs.reduce((a, s) => a + s.p.join(' ').split(/\s+/).length, 0), mins = Math.max(4, Math.round(words / 160 + (l.mcq || []).length * 0.5 + (l.written || []).reduce((a, q) => a + q.marks, 0) * 0.7));
  // tables and figures sit after the section their "after" names (its place in the full list of sections); when that section is
  // for the other exam year they follow the one before it, and with no "after" they come at the end
  const all = l.sections || [], at = after => { let n = Number.isInteger(after) && after >= 0 ? Math.min(after, all.length - 1) : all.length - 1; while (n > 0 && !inEd(all[n])) n--; return Math.max(0, secs.indexOf(all[n])); };
  const extras = [...diags.map((d, k) => ({ d, k, at: at(d.after) })), ...tables.map(t => ({ t, at: at(t.after) }))];
  let fig = 0;
  const tableHtml = t => `<div class="tbl" tabindex="0" role="region" aria-label="${esc(t.title)}"><table><caption>${esc(t.title)}${edTag(t)}</caption><thead><tr>${t.headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, j) => j ? `<td>${rich(c, rctx)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${t.note ? `<p class="tbl-note">${esc(t.note)}</p>` : ''}</div>`;
  // technical drawings (site/figures.js) go straight after the section the figure map names; the rest at the end
  const tech = FIG.map[l.id] || [], techAt = k => tech.filter(f => at(f.after) === k).map(f => techFigHtml(f.key, { n: ++fig, title: f.title, caption: f.caption })).join('');
  const whole = !!ui.whole;
  const secHtml = secs.map((s, k) => {
    const sctx = { ...rctx, seenKw: new Set() };
    return `<section class="part" id="s${k + 1}"><h2><span class="part-n">${String(k + 1).padStart(2, '0')}</span>${esc(s.h)}${edTag(s)}</h2>${proseHtml(s.p, sctx)}</section>${techAt(k)}${extras.filter(x => x.at === k).map(x => x.t ? tableHtml(x.t) : figHtml(x.d, ++fig, x.k)).join('')}${whole ? '' : askHtml(l, s.ask)}`;
  });
  const films = (l.films || []).filter(f => f && f.scenes && f.scenes.length), mcq = (l.mcq || []), wr = (l.written || []);
  const lab = l.lab && LABS[l.lab] ? l.lab : null;
  const done = !!R[l.id];
  const briefHtml = `<details class="brief" id="brief"${whole || innerWidth > 1020 ? ' open' : ''}><summary><h2>What the syllabus says</h2></summary>${pts.length ? `<ul>${pts.map(p => `<li><span class="brief-id">${esc(p.id)}</span><span>${esc(p.text)}</span></li>`).join('')}</ul>` : '<p class="hm-note">This sheet supports the whole course rather than one syllabus point.</p>'}<p class="brief-src">${esc(EDITIONS[e].label)} syllabus${ids.length ? ' · ' + esc((subOf(ids[0]) || {}).title || '') : ''}</p></details>`;
  const filmHtml = films.length ? `<section class="part film-part" id="film"><h2><span class="part-n">▶</span>Watch it</h2>${films.map((f, k) => `<div data-film="${k}"></div>`).join('')}</section>` : '';
  const notesHtml = `<div class="notes-pair">
          ${(l.tips || []).length ? `<section class="note tips"><h2>Exam tips</h2><ul>${l.tips.map(t => `<li>${rich(t, { kw, seenKw: new Set() })}</li>`).join('')}</ul></section>` : ''}
          ${(l.mistakes || []).length ? `<section class="note mistakes"><h2>Common mistakes</h2><ul>${l.mistakes.map(t => `<li>${rich(t, { kw, seenKw: new Set() })}</li>`).join('')}</ul></section>` : ''}
        </div>`;
  const checkHtml = mcq.length || wr.length ? `<section class="check" id="check"><h2>Check yourself</h2><p class="hm-note">${mcq.length ? plural(mcq.length, 'quick question') : ''}${mcq.length && wr.length ? ', then ' : ''}${wr.length ? plural(wr.length, 'exam-style question') + ' marked on this device' : ''}.</p>
          ${mcq.length ? `${whole ? '' : '<p class="check-had" id="checkHad" hidden></p>'}<div class="check-mcq">${mcq.map((q, k) => mcqHtml({ ...q, lesson: l.id }, k + 1)).join('')}</div><p class="check-score" id="checkScore" aria-live="polite"></p>` : ''}
          ${wr.length ? `<div class="check-wr"><h3>Written questions</h3>${wr.map((q, k) => writtenHtml(q, { n: k + 1 })).join('')}</div>` : ''}
        </section>` : '';
  const doneHtml = `<div class="spec-done"><p>${done ? 'You have finished this sheet.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn${done ? ' ghost' : ''}" data-act="done" aria-pressed="${done}">${done ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
        <nav class="spec-pn" aria-label="Previous and next lesson">${prev ? `<a href="#${esc(prev.id)}"><small>Previous · ${sheetNo(prev)}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a class="nx" href="#${esc(next.id)}"><small>Next · ${sheetNo(next)}</small><b>${esc(next.title)}</b></a>` : `<a class="nx" href="#practise/mcq/${l.unit}"><small>End of the map</small><b>Practise this unit</b></a>`}</nav>`;
  // the parts of the sheet, in order; the last one is Check yourself
  const recap = films.length ? 'Watch it, tips and mistakes' : 'Tips and mistakes';
  const parts = [...secs.map((s, k) => ({ t: s.h, html: secHtml[k] })), ...(films.length || (l.tips || []).length || (l.mistakes || []).length ? [{ t: recap, html: filmHtml + notesHtml }] : []), { t: 'Check yourself', html: checkHtml + doneHtml }], N = parts.length, to = n => `#${esc(l.id)}/${n}`;
  const partHtml = (p, k) => `<div class="step" data-step="${k + 1}" role="group" aria-label="Part ${k + 1} of ${N}: ${esc(p.t)}"${k ? ' hidden' : ''}>${k ? '' : briefHtml}${p.html}
        <nav class="step-pn" aria-label="Parts of this sheet">${k ? `<a class="btn ghost" href="${to(k)}">${ARROW}Back</a>` : ''}${k < N - 1 ? `<a class="btn nx" href="${to(k + 2)}"><span><small>Next</small> ${esc(parts[k + 1].t)}</span>${ARROW}</a>` : ''}</nav>${k ? '' : '<p class="step-save">Your place is saved, so you can stop after any part and pick it up later.</p>'}</div>`;
  const listHtml = () => `<ol class="part-list">${parts.map((p, k) => `<li><a href="${to(k + 1)}" data-part="${k + 1}"><span class="pl-n" aria-hidden="true">${k + 1}</span><span>${esc(p.t)}</span></a></li>`).join('')}</ol><button type="button" class="chip" data-whole="1">Show the whole sheet on one page</button>`;
  const stripHtml = `<nav class="spec-index" aria-label="On this sheet"><button type="button" data-whole="0">One part at a time</button><a href="#${esc(l.id)}" data-to="brief">Syllabus</a>${secs.map((s, k) => `<a href="#${esc(l.id)}" data-to="s${k + 1}">${String(k + 1).padStart(2, '0')} ${esc(s.h)}</a>`).join('')}${films.length ? `<a href="#${esc(l.id)}" data-to="film">Film</a>` : ''}${mcq.length || wr.length ? `<a href="#${esc(l.id)}" data-to="check">Check yourself</a>` : ''}</nav>`;
  const barHtml = `<nav class="step-bar" aria-label="Parts of this sheet"><a class="sb-a sb-back" aria-label="Previous part">${ARROW}</a><button type="button" class="sb-t" aria-expanded="false" aria-controls="sbList"><small></small><b></b></button><div class="sb-list" id="sbList" hidden>${listHtml()}</div><a class="sb-a sb-on" aria-label="Next part">${ARROW}</a><i class="sb-meter" aria-hidden="true"><i></i></i></nav>`;
  view.innerHTML = `<article class="page lesson${whole ? '' : ' in-parts'}" style="--hue:${u.hue}">
    <div class="page-tools">${crumbs([['#learn', 'Learn'], ['#learn/' + u.key, `${u.n} · ${u.title}`], ['', l.title]])}
      <nav class="pager" aria-label="Lessons">${prev ? `<a class="prev" href="#${esc(prev.id)}" title="Previous: ${esc(prev.title)}">${ARROW}<span>Previous</span></a>` : '<a class="prev" aria-disabled="true">' + ARROW + '<span>Previous</span></a>'}<span class="pager-n">${sheetNo(l)} · ${i + 1} of ${ls.length}</span>${next ? `<a class="nx" href="#${esc(next.id)}" title="Next: ${esc(next.title)}"><span>Next</span>${ARROW}</a>` : `<a class="nx" href="#practise/mcq/${l.unit}" title="Practise this unit"><span>Practise</span>${ARROW}</a>`}</nav></div>
    <header class="spec-head">
      <div class="spec-title"><p class="kicker">${esc(PAPERS().find(p => p.key === paperOf(l)).title)}</p><h1>${esc(l.title)}</h1><p class="lede">${esc(l.summary || '')}</p></div>
      <dl class="spec-cells">
        <div><dt>Sheet</dt><dd>${sheetNo(l)}</dd></div>
        <div><dt>Unit</dt><dd>${u.n} · ${esc(u.short)}</dd></div>
        <div><dt>Exam year</dt><dd>${(l.editions || []).length === 1 ? esc(EDITIONS[l.editions[0]].only) : 'Both'}</dd></div>
        <div><dt>Time</dt><dd>About ${mins} min</dd></div>
        <div><dt>Status</dt><dd class="spec-status">${done ? 'Done ✓' : 'To do'}</dd></div>
      </dl>
    </header>
    ${whole ? stripHtml : barHtml}
    <div class="spec-body">
      <div class="spec-main">
        ${whole ? briefHtml + secHtml.join('') + filmHtml + notesHtml + checkHtml + doneHtml : parts.map(partHtml).join('')}
      </div>
      <aside class="spec-margin" aria-label="Key words, tips and the workshop">
        ${whole ? '' : `<nav class="m-card list-card" aria-label="Parts of this sheet"><h2>On this sheet</h2>${listHtml()}</nav>`}
        ${(l.keywords || []).length ? `<section class="m-card kw-card"><h2>Key words</h2><div class="kw-list">${l.keywords.map(k => { const g = D.gByKey.get(String(k).toLowerCase()); return g ? `<button type="button" class="kw-chip" data-gl="${esc(g.key)}" aria-haspopup="dialog" aria-expanded="false">${esc(k)}</button>` : `<span class="kw-chip">${esc(k)}</span>`; }).join('')}</div></section>` : ''}
        ${lab ? `<a class="m-card lab-card" href="#lab/${lab}"><span class="kicker">Try it in the workshop</span><b>${esc(LABS[lab])}</b><span>Open the ${esc(LABS[lab].toLowerCase())} ${ARROW}</span></a>` : ''}
        <section class="m-card prog-card"><h2>Your sheet</h2><p id="sheetProg"></p><a class="chip" href="#practise/mcq/${esc(l.id)}">More questions on this</a> <a class="chip" href="#revise/cards/${l.unit}">Flashcards</a></section>
      </aside>
    </div>
  </article>`;
  // drawings and films need their real width, so each part's are drawn when it is first shown
  const drawn = new Set(), art = host => { if (!host || drawn.has(host)) return; drawn.add(host); mountStills(host, diags); $$('[data-film]', host).forEach(el => mountFilm(el, films[+el.dataset.film])); };
  countWords(view); sheetProg(l);
  if (whole) { art($('.spec-main', view)); spy($('.spec-index', view), 'to'); if (part) { const t = $('#s' + part, view); if (t) requestAnimationFrame(() => t.scrollIntoView({ block: 'start' })); } }
  else partsView(l, parts, part, art);
  view.addEventListener('dt-answer', onAns);
  cleanups.push(() => view.removeEventListener('dt-answer', onAns));
  function onAns() { sheetProg(l); }
}
// one part of the sheet at a time: which one is on screen, the bar, the list of parts and the saved place
function partsView(l, parts, part, art) {
  const el = $('.lesson', view), N = parts.length, steps = $$('.step', el), bar = $('.step-bar', el), btn = $('.sb-t', bar), list = $('.sb-list', bar), main = $('.spec-main', el);
  const clamp = n => Math.max(1, Math.min(N, n | 0)), was = places()[l.id], resumed = !part && was && was.at > 1 && !readMap()[l.id];
  const open = on => { list.hidden = !on; btn.setAttribute('aria-expanded', on); };
  let cur = 0;
  function show(n, first) {
    cur = n = clamp(n);
    steps.forEach((s, k) => { s.hidden = k !== n - 1; }); art(steps[n - 1]);
    const all = places(), p = all[l.id] || {}, seen = [...new Set([...(p.seen || []), n])].sort((a, b) => a - b);
    all[l.id] = { at: n, of: N, seen, t: Date.now() }; store.set(KEYS.place, all);
    el.classList.toggle('is-later', n > 1); el.classList.toggle('is-last', n === N);
    $('small', btn).textContent = `Part ${n} of ${N}`; $('b', btn).textContent = parts[n - 1].t; $('.sb-meter i', bar).style.width = n / N * 100 + '%';
    for (const [sel, to] of [['.sb-back', n - 1], ['.sb-on', n + 1]]) { const a = $(sel, bar); if (to < 1 || to > N) { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); } else { a.href = `#${l.id}/${to}`; a.removeAttribute('aria-disabled'); } }
    $$('[data-part]', el).forEach(a => { const k = +a.dataset.part; a.classList.toggle('is-seen', seen.includes(k) && k !== n); if (k === n) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    open(false); if (n === N) checkPart();
    const note = $('.resume', main); if (note && !first) note.remove();
    if (first && n === 1) return;
    // the part starts just under the bar, and the keyboard and screen readers go to its heading
    if (main.getBoundingClientRect().top + scrollY < innerHeight * 0.26) window.scrollTo(0, 0); else main.scrollIntoView({ block: 'start' });
    if (!first) { const h = $('.part h2, .check h2', steps[n - 1]) || $('h2', steps[n - 1]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  // Check yourself leaves out the questions answered right on the way through; a wrong one is asked again
  function checkPart() {
    const asked = $$('.ask .mcq[data-done="right"]', el).map(f => f.dataset.mcq), had = $('#checkHad', el); if (!had) return;
    const again = had.dataset.again === '1'; let q = 0;
    $$('.check-mcq > .mcq', el).forEach(f => { f.hidden = !again && !f.dataset.done && asked.includes(f.dataset.mcq); if (!f.hidden) { const no = $('.q-no', f); if (no) no.textContent = 'Q' + (++q); } });
    const gone = $$('.check-mcq > .mcq[hidden]', el).length;
    had.hidden = !gone; had.innerHTML = gone ? `You got ${gone === 1 ? 'one of these' : gone + ' of these'} right on the way through, so ${gone === 1 ? 'it is' : 'they are'} left out here. <button type="button" class="chip" data-again>Ask me ${gone === 1 ? 'it' : 'them'} again</button>` : '';
  }
  el.addEventListener('click', e => {
    if (e.target.closest('.sb-t')) { open(list.hidden); return; }
    if (e.target.closest('.sb-list [aria-current]')) { e.preventDefault(); open(false); btn.focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-again]')) { const had = $('#checkHad', el); had.dataset.again = '1'; checkPart(); const f = $('.check-mcq .opt', el); if (f) f.focus({ preventScroll: true }); }
  });
  const away = e => { if (!list.hidden && !(e.target.closest && e.target.closest('.step-bar'))) open(false); };
  const esc1 = e => { if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); open(false); btn.focus({ preventScroll: true }); } };
  // printing gives the whole sheet
  const print = () => { el.classList.add('is-printing'); steps.forEach(art); };
  const printed = () => el.classList.remove('is-printing');
  document.addEventListener('click', away); document.addEventListener('keydown', esc1); addEventListener('beforeprint', print); addEventListener('afterprint', printed);
  cleanups.push(() => { SHEET = null; document.removeEventListener('click', away); document.removeEventListener('keydown', esc1); removeEventListener('beforeprint', print); removeEventListener('afterprint', printed); });
  const n = clamp(part || (resumed ? was.at : 1));
  if (resumed && n > 1) { const p = document.createElement('p'); p.className = 'resume'; p.innerHTML = `You stopped here last time. <a href="#${esc(l.id)}/1">Start from part 1</a>`; main.prepend(p); }
  SHEET = { id: l.id, show };
  // the address names the part, so Back goes back a part and a reload keeps the place
  if (!part) { try { history.replaceState(history.state, '', `#${l.id}/${n}`); } catch (e) { } }
  show(n, true);
}
// a strip of jump links (data-to or data-jump): the link of the part on screen is marked, and kept in view in the strip
function spy(nav, attr) {
  if (!nav) return;
  const links = $$(`[data-${attr}]`, nav).filter(a => document.getElementById(a.dataset[attr]));
  if (!links.length) return;
  let on = null, queued = false;
  const set = () => {
    queued = false; if (!nav.isConnected) return;
    const line = nav.getBoundingClientRect().bottom + 24;
    let cur = null; for (const a of links) { const t = document.getElementById(a.dataset[attr]); if (t && t.getBoundingClientRect().top <= line) cur = a; }
    if (cur === on) return;
    if (on) { on.classList.remove('is-here'); on.removeAttribute('aria-current'); }
    on = cur; if (!cur) return;
    cur.classList.add('is-here'); cur.setAttribute('aria-current', 'location');
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: Math.max(0, cur.offsetLeft - nav.clientWidth / 2 + cur.offsetWidth / 2), behavior: still ? 'auto' : 'smooth' });
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(set); } };
  addEventListener('scroll', onScroll, { passive: true }); cleanups.push(() => removeEventListener('scroll', onScroll));
  set();
}
function sheetProg(l) {
  const s = lessonScore(l), W = writtenMap(), wr = (l.written || []), wd = wr.filter(q => (W[q.id] || []).length).length;
  const el = $('#sheetProg'); if (el) el.textContent = `${s.done} of ${s.total} quick questions tried, ${s.right} right. ${wd} of ${wr.length} written questions answered.`;
  const cs = $('#checkScore'); if (cs && s.done) cs.textContent = `Score: ${s.right} / ${s.total}`;
}
view.addEventListener('click', e => {
  const to = e.target.closest('[data-to]'); if (to) { e.preventDefault(); const t = document.getElementById(to.dataset.to); if (t) { t.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } return; }
  const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); return; }
  const wh = e.target.closest('[data-whole]');
  if (wh) { const u = store.get(KEYS.ui, {}); u.whole = wh.dataset.whole === '1'; store.set(KEYS.ui, u); route(true); window.scrollTo(0, 0); view.focus({ preventScroll: true }); return; }
  const act = e.target.closest('[data-act="done"]');
  if (act) {
    const id = (/^#(?:lesson\/)?([\w-]+)/.exec(location.hash) || [])[1], l = D.byId[id]; if (!l) return;
    const R = readMap(); if (R[id]) delete R[id]; else R[id] = Date.now(); store.set(KEYS.read, R); const on = !!R[id];
    if (on) { points(10, 'D&T lesson completed', 'lesson:' + id); labEvent('lesson', { count: lessonsNow().filter(x => R[x.id]).length }); }
    act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.setAttribute('aria-pressed', on); act.previousElementSibling.textContent = on ? 'You have finished this sheet.' : 'Read it, tried the questions, understood it?';
    const st = $('.spec-status', view); if (st) st.textContent = on ? 'Done ✓' : 'To do';
  }
});

/* ---------- films: every lesson film ---------- */
function vFilms(arg) {
  document.title = 'Films · Blueprint';
  const F = filmsNow();
  view.innerHTML = `<div class="page films-page">${head('Watch', 'Lesson films', F.length ? `${plural(F.length, 'short narrated film')}, drawn live and narrated by your device's voice. Each one is part of a lesson sheet.` : 'The films arrive with the lesson sheets.')}
    <div class="screen" id="screen" hidden></div>
    ${UNITS.map(u => { const fs = F.filter(f => f.unit === u.key); return fs.length ? `<section class="film-unit" style="--hue:${u.hue}"><h2>${u.n} · ${esc(u.title)}</h2><div class="film-grid">${fs.map(f => { const l = D.byId[f.lesson]; return `<button type="button" class="film-tile" data-play="${esc(f.id)}"><span class="ft-pic"><canvas data-poster="${esc(f.id)}" aria-hidden="true"></canvas><span class="ft-play" aria-hidden="true">▶</span></span><b>${esc(f.title)}</b><span>${l ? sheetNo(l) + ' · ' + esc(l.title) : ''} · ${plural(f.scenes.length, 'scene')}</span>${edTag(f)}</button>`; }).join('')}</div></section>` : ''; }).join('')}
    ${F.length ? '' : '<div class="empty-sheet"><b>No films yet.</b><p>Films are being made for the lessons. Come back soon.</p></div>'}</div>`;
  // posters: the first scene, drawn once when it scrolls into view
  const io = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const f = F.find(x => x.id === en.target.dataset.poster); if (f && window.DTFilms) try { window.DTFilms.frame(en.target, f.scenes[0], { dark: true, u: 0.999, t: 2, w: 560 }); } catch (e) { } }), { rootMargin: '200px' }) : null;
  $$('canvas[data-poster]', view).forEach(c => io ? io.observe(c) : null); if (io) cleanups.push(() => io.disconnect());
  let stop = null; const play = id => { const f = F.find(x => x.id === id); if (!f) return; if (stop) stop(); const s = $('#screen'); s.hidden = false; s.innerHTML = `<div class="screen-head"><b>${esc(f.title)}</b>${D.byId[f.lesson] ? `<a class="chip" href="#${esc(f.lesson)}">Open the lesson</a>` : ''}<button type="button" class="chip" data-close>Close</button></div><div class="screen-film"></div>`; stop = window.DTFilms.mount($('.screen-film', s), f); s.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); const b = $('.film-big', s); if (b) b.focus({ preventScroll: true }); };
  view.querySelector('.films-page').addEventListener('click', ev => { const t = ev.target.closest('[data-play]'); if (t) play(t.dataset.play); if (ev.target.closest('[data-close]')) { if (stop) stop(); stop = null; $('#screen').hidden = true; } });
  cleanups.push(() => { if (stop) stop(); });
  if (arg) play(arg);
}

/* ---------- workshop and Me: from site/labs.js ---------- */
// site/labs.js (750 KB) is loaded when a workshop or Me page opens, for #sync=/#card=/#class= links, or once the first
// page is on screen (it keeps the streak and the rewards); progress made before it arrives is queued for it
const labsOn = () => !!(window.DTLabs && typeof window.DTLabs.render === 'function');
let labsP = null; const labQ = [];
export function loadLabs() {
  if (!labsP) labsP = (labsOn() ? Promise.resolve() : loadScript('site/labs.js?v=19')).then(() => { if (!labsOn()) throw new Error('the workshop did not start'); wireLabs(); }).catch(e => { labsP = null; throw e; });
  return labsP;
}
function wireLabs() {
  // links inside the workshop tools: Me pages open under #me, the rest under #lab
  const me = new Set(labList().filter(isMe).map(x => x.name)); window.DTLabs.href = (name, arg) => `#${me.has(name) ? 'me' : 'lab'}/${name}${arg ? '/' + encodeURIComponent(arg) : ''}`;
  resetSearch(); labQ.splice(0).forEach(([t, p]) => labEvent(t, p));
}
// tell the workshop's reward rules about progress made in the lessons and practice
export const labEvent = (type, payload) => { if (!labsOn()) { if (labQ.length < 50) labQ.push([type, payload]); return; } try { if (typeof window.DTLabs.event === 'function') window.DTLabs.event(type, payload); } catch (e) { } };
window.addEventListener('dt-progress', e => labEvent(e.detail.type, e.detail.payload));
// a page that needs the workshop: say it is coming, then draw the page again when it has arrived
function needLabs(kind) {
  const at = location.hash;
  view.innerHTML = `<div class="page"><div class="empty-sheet soon" role="status"><span class="science-spinner" aria-hidden="true"></span><b>${kind === 'me' ? 'Opening your tools…' : 'Opening the workshop…'}</b></div></div>`;
  loadLabs().then(() => { if (location.hash === at) route(true); }).catch(() => { if (location.hash !== at) return; view.innerHTML = `<div class="page">${soon(kind)}<div class="cta"><button type="button" class="btn" data-retry>Try again</button></div></div>`; $('[data-retry]', view).addEventListener('click', () => route(true)); });
}
function labList() {
  const L = window.DTLabs && window.DTLabs.list, arr = typeof L === 'function' ? L() : L;
  const list = Array.isArray(arr) ? arr : arr && typeof arr === 'object' ? Object.entries(arr).map(([k, v]) => typeof v === 'string' ? { name: k, title: v } : { name: k, ...v }) : [];
  return list.map(x => typeof x === 'string' ? { name: x, title: LABS[x] || x } : Array.isArray(x) ? { name: x[0], title: x[1] || LABS[x[0]] || x[0], desc: x[2] || '', group: String(x[3] || '').toLowerCase() } : { name: x.name || x.id || x.key, title: x.title || x.label || LABS[x.name || x.id] || x.name, desc: x.desc || x.blurb || x.sub || x.summary || '', group: String(x.group || x.kind || x.area || x.section || '').toLowerCase(), icon: x.icon || '' }).filter(x => x.name);
}
const isMe = x => x.group === 'me' || x.group === 'progress';
function labCard(x, base) { return `<a class="tool-card" href="#${base}/${esc(x.name)}"><b>${esc(x.title)}</b>${x.desc ? `<span>${esc(x.desc)}</span>` : ''}<i aria-hidden="true">${ARROW}</i></a>`; }
function renderLab(name, arg, base) {
  const host = document.createElement('div'); host.className = 'lab-host';
  view.innerHTML = `<div class="page lab-page">${crumbs([['#' + base, base === 'lab' ? 'Workshop' : 'Me'], ['', (labList().find(x => x.name === name) || {}).title || LABS[name] || name]])}</div>`;
  $('.lab-page', view).appendChild(host);
  try { const c = window.DTLabs.render(name, host, arg); if (typeof c === 'function') cleanups.push(c); else if (c && typeof c.then === 'function') c.then(f => { if (typeof f === 'function') cleanups.push(f); }).catch(err => labError(host, err)); }
  catch (err) { labError(host, err); }
  // the tools either side of this one (in the same group), and the way back to them all
  const same = labList().filter(x => isMe(x) === (base === 'me')), k = same.findIndex(x => x.name === name), pv = same[k - 1], nx = same[k + 1];
  if (k >= 0) {
    const pn = document.createElement('nav'); pn.className = 'spec-pn lab-pn'; pn.setAttribute('aria-label', base === 'lab' ? 'Other workshop tools' : 'Other tools');
    pn.innerHTML = `${pv ? `<a href="#${base}/${esc(pv.name)}"><small>Previous tool</small><b>${esc(pv.title)}</b></a>` : `<a href="#${base}"><small>Back</small><b>${base === 'lab' ? 'All workshop tools' : 'Your record'}</b></a>`}${nx ? `<a class="nx" href="#${base}/${esc(nx.name)}"><small>Next tool</small><b>${esc(nx.title)}</b></a>` : `<a class="nx" href="#${base}"><small>Back</small><b>${base === 'lab' ? 'All workshop tools' : 'Your record'}</b></a>`}`;
    $('.lab-page', view).appendChild(pn);
  }
}
function labError(host, err) { console.warn('workshop tool failed', err); host.innerHTML = `<div class="empty-sheet"><b>This tool could not open.</b><p>Try again in a moment, or choose another one.</p></div>`; }
function soon(kind) { return `<div class="empty-sheet soon"><b>${kind === 'me' ? 'Your progress tools are being fitted.' : 'The workshop is being fitted out.'}</b><p>${kind === 'me' ? 'The checklist, rewards and progress tools will appear here soon.' : 'Sketching, projection, materials, joints, processes, tools, mechanisms, structures and electronics labs will appear here soon.'}</p></div>`; }
function vLab(name, arg) {
  document.title = 'Workshop · Blueprint';
  if (!labsOn()) return needLabs('lab');
  if (name) return renderLab(name, arg, 'lab');
  const items = labsOn() ? labList().filter(x => !isMe(x) && x.group !== 'Exam kit') : [], groups = [...new Set(items.map(x => x.group))];
  view.innerHTML = `<div class="page">${head('Workshop', 'The workshop', 'Hands-on tools for the practical parts of the course: draw, build, test and choose.')}
    <a class="ex-hint" href="#exams"><b>Revising for mocks or exams?</b><span>Past papers, the Exam Success Kit, cheat sheets and full mock papers are all in <u>Exams &amp; mocks</u>.</span></a>
    ${items.length ? groups.map(g => `${groups.length > 1 ? `<h2 class="sec-h">${esc(g ? g[0].toUpperCase() + g.slice(1) : 'Tools')}</h2>` : ''}<div class="tool-grid">${items.filter(x => x.group === g).map(x => labCard(x, 'lab')).join('')}</div>`).join('') : `${soon('lab')}<div class="tool-grid is-soon">${Object.entries(LABS).map(([k, t]) => `<span class="tool-card"><b>${esc(t)}</b><span>Coming soon</span></span>`).join('')}</div>`}</div>`;
}
function vMe(name, arg) {
  document.title = 'Me · Blueprint';
  if (name && !labsOn()) return needLabs('me');
  if (name) return renderLab(name, arg, 'me');
  if (!labsOn()) { const at = location.hash; loadLabs().then(() => { if (location.hash === at) route(true); }).catch(() => { }); }
  const items = labsOn() ? labList().filter(isMe) : [], L = lessonsNow(), R = readMap(), M = mcqMap(), qs = mcqNow(), tried = qs.filter(q => M[q.id]), right = tried.filter(q => M[q.id].lastOk).length, W = writtenMap(), wq = writtenNow().filter(q => (W[q.id] || []).length), P = store.get(KEYS.papers, []), MK = store.get(KEYS.mocks, []).filter(x => x.edition === ed());
  const wpct = wq.length ? Math.round(wq.reduce((a, q) => { const x = W[q.id][W[q.id].length - 1]; return a + x.score / Math.max(1, x.max); }, 0) / wq.length * 100) : 0;
  const n = window.FreshCards ? window.FreshCards.summary(KEYS.cards, cardsNow().map(c => c.id)) : { mastered: 0, learning: 0, due: 0 };
  view.innerHTML = `<div class="page">${head('Me', 'Your record', `Everything here is saved on this device only. Exam year: <b>${esc(EDITIONS[ed()].label)}</b>.`)}
    <nav class="me-quick" aria-label="Points and rewards"><a href="#me/shop"><b>Shop</b><span>Avatars, frames, titles</span></a><a href="#me/shop/theme" class="mq-themes"><b>Themes</b><span><i data-t="sunset"></i><i data-t="violet"></i><i data-t="carbon"></i><i data-t="gold"></i> colour the whole site</span></a><a href="#me/leaderboard"><b>Leaderboard</b><span>You, friends and your class</span></a></nav>
    <div class="rec-grid">
      <a class="rec" href="#learn"><span class="kicker">Lesson sheets</span><b>${L.filter(l => R[l.id]).length} / ${L.length}</b><span>done</span></a>
      <a class="rec" href="#practise/mcq"><span class="kicker">Quick questions</span><b>${right} / ${tried.length}</b><span>right last time · ${qs.length} in the bank</span></a>
      <a class="rec" href="#practise/written"><span class="kicker">Written answers</span><b>${wpct}%</b><span>average on ${plural(wq.length, 'question')}</span></a>
      <a class="rec" href="#practise/paper"><span class="kicker">Mini papers</span><b>${P.length}</b><span>${P.length ? 'last: ' + Math.round(P[P.length - 1].score / Math.max(1, P[P.length - 1].max) * 100) + '%' : 'none yet'}</span></a>
      <a class="rec" href="#practise/mock"><span class="kicker">Mock papers</span><b>${MK.length}</b><span>${MK.length ? 'best: ' + Math.max(...MK.map(x => Math.round(x.score / Math.max(1, x.max) * 100))) + '%' : 'none yet'}</span></a>
      <a class="rec" href="#revise/cards"><span class="kicker">Flashcards</span><b>${n.mastered}</b><span>mastered · ${n.learning} learning · ${n.due} due</span></a>
    </div>
    ${items.length ? `<h2 class="sec-h">Tools</h2><div class="tool-grid">${items.map(x => labCard(x, 'me')).join('')}</div>` : labsOn() ? soon('me') : '<div class="empty-sheet soon" role="status"><span class="science-spinner" aria-hidden="true"></span><b>Opening your tools…</b></div>'}</div>`;
}

/* ---------- search: a palette (Ctrl+K or /) and a results page ---------- */
// with nothing typed, the palette is a menu of every part of Blueprint (on phones the bar calls it Menu)
function jumpList() {
  const L = lessonsNow(), R = readMap(), next = L.find(l => !R[l.id]);
  const recent = store.get('dt.recent', []).map(id => D.byId[id]).filter(l => l && L.includes(l)).slice(0, 4);
  const G = [
    ...(recent.length ? [['Recent sheets', recent.map(l => ['#' + l.id, sheetNo(l) + ' ' + l.title])]] : []),
    ['Go to', [['#start', 'Home'], ['#exams', 'Exams & mocks'], ['#learn', 'Syllabus map'], ['#a-level', 'A Level Product Design'], ...(next ? [['#' + next.id, 'Next sheet: ' + sheetNo(next) + ' ' + next.title]] : [])]],
    ['Practise', [['#practise/mcq/daily', 'Today’s 10'], ['#practise/mcq', 'Quick questions'], ['#practise/written', 'Written answers'], ['#practise/weak', 'Weak spots'], ['#practise/mcq/mistakes', 'Redo my mistakes'], ['#practise/paper', 'Mini papers'], ['#practise/mock', 'Mock papers']]],
    ['Revise', [['#revise/cards', 'Flashcards'], ['#revise/notes', 'Quick notes'], ['#revise/glossary', 'Glossary'], ['#revise/hooks', 'Memory hooks'], ['#films', 'Films']]],
    ['You', [['#me', 'My record'], ['#me/profile', 'Master link (move my progress)'], ['#me/shop', 'Shop'], ['#me/leaderboard', 'Leaderboard'], ['#lab', 'Workshop']]]
  ];
  return `<p class="pal-hint">Type to search every lesson, question and key term, or jump straight to a page.</p><nav class="pal-jump" aria-label="Jump to">${G.map(([h, xs]) => `<div><b>${esc(h)}</b>${xs.map(([u, t]) => `<a href="${u}">${esc(t)}</a>`).join('')}</div>`).join('')}</nav>`;
}
const pal = $('#palette'), pq = $('#pq'), pres = $('#pres'); let palFrom = null, palSel = 0;
export const find = (q, max = 14) => rank(searchIndex(), q, max);
function palDraw() {
  const r = find(pq.value, 12); palSel = Math.min(palSel, Math.max(0, r.length - 1));
  pres.innerHTML = !pq.value.trim() ? jumpList() : r.length ? r.map((x, i) => `<a role="option" id="po${i}" href="${x.href}" class="${i === palSel ? 'is-on' : ''}" aria-selected="${i === palSel}"><b>${esc(x.k)}</b><span>${esc(x.t)}</span>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</a>`).join('') + `<a class="pal-all" href="#search/${encodeURIComponent(pq.value.trim())}">See every result for “${esc(pq.value.trim())}”</a>` : '<p class="pal-hint">Nothing matches. Try one word.</p>';
  pq.setAttribute('aria-activedescendant', r.length ? 'po' + palSel : '');
}
// the results fit above an on-screen keyboard (it shrinks the visual viewport, not the page)
const vv = window.visualViewport;
function palFit() { if (!vv || pal.hidden) return; pal.style.setProperty('--vvh', Math.round(Math.max(180, Math.min(innerHeight * 0.76, vv.height - (parseFloat(getComputedStyle(pal).paddingTop) || 0) - 12))) + 'px'); }
if (vv) vv.addEventListener('resize', palFit);
function palOpen() { palFrom = document.activeElement; pal.hidden = false; document.body.classList.add('pal-open'); pq.value = ''; palSel = 0; palDraw(); palFit(); pres.scrollTop = 0; if (matchMedia('(max-width: 699px)').matches) { const b = $('.palette-box', pal); b.tabIndex = -1; b.focus({ preventScroll: true }); } else pq.focus(); }
function palClose() { if (pal.hidden) return; pal.hidden = true; document.body.classList.remove('pal-open'); if (palFrom && palFrom.focus) palFrom.focus({ preventScroll: true }); }
$('#openSearch').addEventListener('click', palOpen);
pq.addEventListener('input', () => { palSel = 0; palDraw(); });
pq.addEventListener('keydown', e => {
  const opts = $$('a[role=option]', pres);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!opts.length) return; palSel = (palSel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; palDraw(); const a = $('#po' + palSel); if (a) a.scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter' && pq.value.replace(/\s+/g, '').length > 20) { e.preventDefault(); const v = pq.value.trim(), a = opts[palSel], to = a ? a.getAttribute('href') : '#search/' + encodeURIComponent(v); palClose(); loadLabs().then(() => window.DTLabs.owner(v)).then(ok => { if (!ok) location.hash = to; }).catch(() => { location.hash = to; }); }
  else if (e.key === 'Enter') { e.preventDefault(); const a = opts[palSel]; location.hash = a ? a.getAttribute('href') : '#search/' + encodeURIComponent(pq.value.trim()); palClose(); }
  else if (e.key === 'Escape') { e.preventDefault(); palClose(); }
  else if (e.key === 'Tab') { e.preventDefault(); }   // focus stays in the dialog
});
pal.addEventListener('click', e => { if (e.target === pal) palClose(); else if (e.target.closest('a')) setTimeout(palClose, 0); });
document.addEventListener('keydown', e => {
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable)) { e.preventDefault(); pal.hidden ? palOpen() : palClose(); }
});
function vSearch(q) {
  if (q.replace(/\s+/g, '').length > 20 && !vSearch.tried) { vSearch.tried = q; loadLabs().then(() => window.DTLabs.owner(q)).then(ok => { if (ok) history.replaceState(null, '', '#start'); }).catch(() => { }).finally(() => { setTimeout(() => { vSearch.tried = null; }, 1000); }); }
  document.title = `Search: ${q} · Blueprint`;
  const r = find(q, 120), groups = {};
  r.forEach(x => (groups[x.k] = groups[x.k] || []).push(x));
  view.innerHTML = `<div class="page">${head('Search', `“${q}”`, r.length ? plural(r.length, 'result') + (r.length === 120 ? ' (the first 120)' : '') : 'Nothing matches. Try a single word, such as “oak” or “gear”.')}
    <form class="search-again" role="search"><label class="sr" for="sq2">Search again</label><input id="sq2" type="search" value="${esc(q)}" autocomplete="off"><button class="btn" type="submit">Search</button></form>
    ${Object.entries(groups).map(([k, xs]) => `<section class="res-group"><h2>${esc(k)}</h2><ul class="res-list">${xs.map(x => `<li><a href="${x.href}"><b>${esc(x.t)}</b>${x.sub ? `<span>${esc(x.sub)}</span>` : ''}</a></li>`).join('')}</ul></section>`).join('')}</div>`;
  $('.search-again', view).addEventListener('submit', e => { e.preventDefault(); const v = $('#sq2').value.trim(); if (v) location.hash = '#search/' + encodeURIComponent(v); });
}

/* ---------- router ---------- */
let lastHash = '';
const hashNow = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
// pages that show technical drawings wait (briefly) for figures.js and the figure map
// #<lesson id>, #<lesson id>/<part> and the older #lesson/<lesson id>
const lessonAt = h => { const [a, b, c] = h.split('/'), [id, n] = a === 'lesson' ? [b, c] : [a, b]; return D.byId[id] ? { l: D.byId[id], n: Math.max(0, Math.floor(+n) || 0) } : null; };
const wantsFigs = h => { const [a, b] = h.split('/'); return !!lessonAt(h) || (a === 'revise' && b === 'notes') || ((a === 'practise' || a === 'practice') && b === 'mock'); };
function route(keepScroll) {
  let h = hashNow();
  if (/^a-level(\/|$)/.test(h)) { lastHash = h; return; }   // ../a-level/embed.js shows these
  if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } h = 'start'; }
  if (/(^|[#&?])(sync|card|class)=/.test(h)) loadLabs().catch(() => { });   // the workshop opens these links
  if (!FIG.ready && !FIG.late && wantsFigs(h)) { const at = location.hash; figsReady().then(() => { if (location.hash === at) route(keepScroll); }); return; }
  const les = lessonAt(h);
  // another part of the sheet on screen: show it, keeping what has been answered so far
  if (les && les.n && !keepScroll && SHEET && SHEET.id === les.l.id) { closeTerm(true); palClose(); closeZoom(); if (h !== lastHash) SHEET.show(les.n); lastHash = h; return; }
  clean(); closeTerm(true); palClose(); closeZoom();
  const [a, b, ...rest] = h.split('/'), c = rest.join('/');
  // a new page starts at the top (before it is drawn, so a page that opens part-way down, such as a question set
  // started from the map, keeps its own place)
  const fresh = !keepScroll && h !== lastHash;
  if (fresh) window.scrollTo(0, 0);
  let nav = '';
  try {
    if (!h || a === 'start') { nav = 'start'; vStart(); }
    else if (a === 'learn') { nav = 'learn'; vLearn(b); }
    else if (a === 'exams' || a === 'exam' || a === 'mocks' || a === 'mock') { nav = 'exams'; vExams(view); }
    else if (a === 'practise' || a === 'practice') { nav = b === 'mock' || b === 'mocks' || b === 'paper' ? 'exams' : 'practise'; vPractise(view, b || '', c); }
    else if (a === 'revise') { nav = 'revise'; vRevise(view, b || '', c); }
    else if (a === 'films') { nav = 'revise'; vFilms(b); }   // films sit with Revise (its tabs), so the rail stays short
    else if (a === 'lab' || a === 'workshop') { nav = ['exam', 'success', 'cheats'].includes(b) ? 'exams' : 'lab'; vLab(b, c); }
    else if (a === 'me') { nav = 'me'; vMe(b, c); }   // the shop and leaderboard are Me's tabs
    else if (a === 'search') { vSearch(h.slice(7)); }
    else if (les) { nav = 'learn'; if (inEd(les.l) || a === 'lesson') vLesson(les.l, les.n); else notThisYear(les.l); }
    else { nav = 'learn'; vLearn(); }
  } catch (err) {
    // one broken part of a page must not break the site: say so, and keep the menus working
    console.error(err);
    if (!view.children.length) view.innerHTML = `<div class="page"><div class="empty-sheet"><b>This page could not be drawn.</b><p>Try again, or go back to the <a href="#learn">syllabus map</a>.</p></div></div>`;
  }
  // not while sitting a mock paper: nothing to tap away from by mistake
  TABAT = a === 'films' ? ['revise', 'films'] : (a === 'practise' || a === 'practice' || a === 'revise' || a === 'me') && !((b === 'mock' || b === 'mocks') && c) ? [a, b] : null;
  try { if (TABAT) secTabs(...TABAT); } catch (e) { }
  $$('#rail [data-nav]').forEach(x => { const on = x.dataset.nav === nav; x.classList.toggle('is-on', on); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  document.body.dataset.route = a || 'start';
  if (fresh && lastHash) view.focus({ preventScroll: true });
  lastHash = hashNow();
}
// tabs across the top of every Practise and Revise page, so the next tool is one tap away
const TABS = {
  practise: [['', '#practise', 'Overview'], ['mcq', '#practise/mcq', 'Quick questions'], ['written', '#practise/written', 'Written'], ['weak', '#practise/weak', 'Weak spots'], ['paper', '#practise/paper', 'Mini papers'], ['mock', '#practise/mock', 'Mock papers'], ['challenge', '#practise/challenge', 'Challenge']],
  revise: [['', '#revise', 'Overview'], ['cards', '#revise/cards', 'Flashcards'], ['notes', '#revise/notes', 'Quick notes'], ['glossary', '#revise/glossary', 'Glossary'], ['hooks', '#revise/hooks', 'Memory hooks'], ['films', '#films', 'Films']]
};
const TAB_ALIAS = { practice: 'practise', flashcards: 'cards', terms: 'glossary', mocks: 'mock', 'weak-spots': 'weak' };
function secTabs(a, b) {
  const k = TAB_ALIAS[a] || a, page = $('.page', view);
  const list = k === 'me' ? [['', '#me', 'My record'], ...(labsOn() ? labList().filter(isMe).map(x => [x.name, '#me/' + x.name, x.title]) : [['shop', '#me/shop', 'Shop'], ['leaderboard', '#me/leaderboard', 'Leaderboard']])] : TABS[k];
  if (!list || !page || $('.sec-tabs', page)) return;
  let cur = TAB_ALIAS[b] || b || ''; if (cur === 'mcq' && /challenge/.test(location.hash)) cur = 'challenge';
  const nav = document.createElement('nav'); nav.className = 'sec-tabs'; nav.setAttribute('aria-label', { practise: 'Practise', revise: 'Revise', me: 'Me' }[k]);
  nav.innerHTML = list.map(([key, href, t]) => `<a href="${href}"${key === cur ? ' aria-current="page" class="is-on"' : ''}>${esc(t)}</a>`).join('');
  const cr = $('.crumbs', page); if (cr) cr.after(nav); else page.prepend(nav);
  const on = $('.is-on', nav); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - 70;
}
// pages that draw themselves again once their data arrives (the mock papers) get their tabs back
let TABAT = null;
new MutationObserver(() => { try { if (TABAT) secTabs(...TABAT); } catch (e) { } }).observe(view, { childList: true });
function notThisYear(l) {
  const other = l.editions[0];
  view.innerHTML = `<div class="page">${head('Not in your exam year', l.title, `This sheet is for the ${esc(EDITIONS[other].label)} syllabus, and you have chosen ${esc(EDITIONS[ed()].label)}.`)}<div class="cta"><button type="button" class="btn" data-switch="${other}">Switch to ${esc(EDITIONS[other].label)}</button><a class="btn ghost" href="#learn">Back to the map</a></div></div>`;
  $('[data-switch]', view).addEventListener('click', e => setEd(e.currentTarget.dataset.switch));
}

/* ---------- boot ---------- */
try {
  await load();
  importLegacy();
  window.DT = { D, ed, setEd, EDITIONS, UNITS, lessons: lessonsNow, lessonById: id => D.byId[id] || null, store, KEYS, points, mark: window.DTMarker, loadThree, loadLabs, go: h => { location.hash = h; } };
  if (labsOn()) wireLabs();
  drawYear();
  addEventListener('hashchange', () => route());
  // a first page with drawings waits for them (briefly); everything else that is heavy loads afterwards
  if (wantsFigs(hashNow())) await figsReady(); else idle(() => loadFigs());
  addEventListener('dt-papers', () => resetSearch());
  // drawings that arrive after a page gave up waiting for them: draw that page again
  addEventListener('dt-figures', () => { resetSearch(); if (FIG.late && wantsFigs(hashNow()) && !$$('#view textarea').some(t => t.value.trim())) route(true); });
  route();
  dispatchEvent(new Event('fresh-science-ready'));
  idle(() => loadLabs().catch(() => { }), 4000);
} catch (err) { console.error(err); dispatchEvent(new Event('fresh-science-error')); }
