/* Blueprint revise: flashcards (FreshCards), quick notes for every syllabus subtopic, the glossary, RM Revise's memory
   hooks, and the search index used by the search palette and page. */
import { $, $$, esc, plural, ARROW, store, KEYS, D, UNITS, UNIT, EDITIONS, ed, inEd, edTag, lessonsNow, sheetNo, subtopicsNow, cardsNow, filmsNow, glossNow, mcqNow, writtenNow, points, idCmp, paperOf } from './core.js?v=12';
import { cleanups, crumbs, head, rich, unitChip, FIG, techFigHtml, figTitle } from './ui.js?v=12';
import { mockSearch } from './mock.js?v=12';

let V = null;
const crumbR = t => crumbs([['#revise', 'Revise'], ['', t]]);
// long lists draw only what is on screen (content-visibility), so a jump lands at once and is checked again once the rows around it are drawn
const jump = t => { t.scrollIntoView({ block: 'start' }); requestAnimationFrame(() => requestAnimationFrame(() => { if (t.isConnected) t.scrollIntoView({ block: 'start' }); })); };
export function vRevise(view, sub, arg) {
  V = view;
  if (sub === 'cards' || sub === 'flashcards') return vCards(arg);
  if (sub === 'notes') return vNotes(arg);
  if (sub === 'glossary' || sub === 'terms') return vGlossary(arg);
  if (sub === 'hooks') return vHooks();
  return vHub();
}

function vHub() {
  document.title = 'Revise · Blueprint';
  const cs = cardsNow(), n = window.FreshCards ? window.FreshCards.summary(KEYS.cards, cs.map(c => c.id)) : { mastered: 0, due: 0 }, notes = notesNow();
  V.innerHTML = `<div class="page">${head(esc(EDITIONS[ed()].label), 'Revise', 'Cards, words and notes to go over.')}
    <div class="job-grid">
      <a class="job" href="#revise/cards"><span class="job-n">1</span><b>Flashcards</b><span>${plural(cs.length, 'card')} that come back when they are due.</span><small>${n.mastered} mastered · ${n.due} due</small></a>
      <a class="job" href="#revise/notes"><span class="job-n">2</span><b>Key notes</b><span>${notes.length ? plural(notes.length, 'subtopic') + ' in short' : 'Every topic in short'}.</span></a>
      <a class="job" href="#revise/glossary"><span class="job-n">3</span><b>Glossary</b><span>${plural(glossNow().length, 'key term')}, A to Z.</span></a>
      ${(D.legacy.MNEMO || []).length ? `<a class="job" href="#revise/hooks"><span class="job-n">4</span><b>Memory hooks</b><span>${plural(D.legacy.MNEMO.length, 'mnemonic')} for lists you must remember.</span></a>` : ''}
      <a class="job" href="#films"><span class="job-n">5</span><b>Films</b><span>${filmsNow().length ? plural(filmsNow().length, 'short film') : 'Short films'} with narration.</span></a>
    </div></div>`;
}

/* ---------- flashcards ---------- */
function vCards(arg) {
  document.title = 'Flashcards · Blueprint';
  const cards = cardsNow().map(c => { const l = c.lesson && D.byId[c.lesson]; return { ...c, where: l ? sheetNo(l) + ' ' + l.title : c.deck === 'terms' ? 'Glossary · RM Revise' : c.deck === 'hooks' ? 'Memory hook · RM Revise' : '', link: l ? '#' + l.id : '' }; });
  const decks = [...UNITS.filter(u => cards.some(c => c.deck === u.key)).map(u => ({ key: u.key, label: u.title, short: 'Unit ' + u.n, hue: u.hue })), ...(cards.some(c => c.deck === 'terms') ? [{ key: 'terms', label: 'Key terms', short: 'Glossary', hue: '#0d2a4a' }] : []), ...(cards.some(c => c.deck === 'hooks') ? [{ key: 'hooks', label: 'Memory hooks', short: 'Hooks', hue: '#e8771a' }] : [])];
  cleanups.push(window.FreshCards.mount(V, {
    kicker: 'Revise · ' + EDITIONS[ed()].label, crumbs: crumbR('Flashcards'), cards, decks, storeKey: KEYS.cards, startDeck: decks.some(d => d.key === arg) ? arg : 'all',
    onRecall: c => points(2, 'D&T flashcard recalled', 'flashcard:' + c.id),
  }));
}

/* ---------- quick notes: one block per syllabus subtopic ---------- */
const sylIds = e => { const s = new Set(); if (D.syl) for (const t of D.syl.editions[e].subtopics) { s.add(t.id); t.points.forEach(p => s.add(p.id)); } return s; };
function notesNow() {
  const e = ed(), Q = Object.values(D.quick), s28 = sylIds('2028'), s27 = sylIds('2027'), L = lessonsNow();
  const subs28 = D.syl ? D.syl.editions['2028'].subtopics : [];
  const out = [];
  for (const q of Q) {
    const is28 = subs28.some(s => s.id === q.id), is27 = !is28 && s27.has(q.id);
    if (e === '2028' && !is28) continue;
    if (e === '2027' && is28 && !L.some(l => ((l.syllabus || {})['2028'] || []).some(id => id === q.id || id.startsWith(q.id + '.')))) continue;
    if (!is28 && !is27) continue;
    // a 2028 subtopic id first; otherwise a 2027 section id (its title) or a 2027 point id (its text)
    const s27sub = !is28 && D.syl.editions['2027'].subtopics.find(s => s.id === q.id);
    const title = is28 ? subs28.find(s => s.id === q.id).title : s27sub ? s27sub.title : ((D.syl.editions['2027'].subtopics.flatMap(s => s.points).find(p => p.id === q.id) || {}).text || '').replace(/^(\w)/, c => c.toUpperCase());
    const lessons = L.filter(l => ((l.syllabus || {})[is28 ? '2028' : '2027'] || []).some(id => id === q.id || id.startsWith(q.id + '.')));
    out.push({ ...q, title, lessons, num: is28 ? '2028' : '2027', only: is27 ? '2027' : null });
  }
  return out.sort((a, b) => UNIT[a.unit].n - UNIT[b.unit].n || (a.num === b.num ? idCmp(a.id, b.id) : a.num === '2027' ? 1 : -1));
}
function vNotes(arg) {
  document.title = 'Key notes · Blueprint';
  const N = notesNow();
  V.innerHTML = `<div class="page">${head(esc(EDITIONS[ed()].label), 'Key notes', 'The points to learn for each part of the syllabus, and the mistake to avoid.')}
    ${N.length ? `<div class="notes-wrap"><select class="notes-pick" aria-label="Go to a topic"><option value="">Go to a topic…</option>${UNITS.map(u => { const ns = N.filter(n => n.unit === u.key); return ns.length ? `<optgroup label="${u.n} · ${esc(u.short)}">${ns.map(n => `<option value="${esc(n.id)}">${esc(n.id)} ${esc(n.title)}</option>`).join('')}</optgroup>` : ''; }).join('')}</select><nav class="notes-index" aria-label="Subtopics">${UNITS.map(u => { const ns = N.filter(n => n.unit === u.key); return ns.length ? `<p>${u.n} · ${esc(u.short)}</p>${ns.map(n => `<a href="#revise/notes/${esc(n.id)}" data-note="${esc(n.id)}"><span>${esc(n.id)}</span>${esc(n.title)}</a>`).join('')}` : ''; }).join('')}</nav>
    <div class="notes-list">${N.map(n => { const terms = new Set((n.terms || []).map(t => String(t).toLowerCase())); return `<article class="qnote" id="qn-${esc(n.id)}" style="--hue:${UNIT[n.unit].hue}"><header><span class="qn-id">${esc(n.id)}</span><h2>${esc(n.title)}</h2>${n.only ? edTag({ editions: [n.only] }) : ''}</header><ul>${(n.points || []).map(p => `<li>${rich(p, { kw: terms, seenKw: new Set(), seenGl: new Set() })}</li>`).join('')}</ul>${FIG.quick[n.id] ? techFigHtml(FIG.quick[n.id], { small: true }) : ''}${n.watch ? `<p class="qn-watch"><b>Watch out</b> ${esc(n.watch)}</p>` : ''}${n.lessons.length ? `<p class="qn-ls">Lessons: ${n.lessons.map(l => `<a href="#${esc(l.id)}">${sheetNo(l)} ${esc(l.title)}</a>`).join(' · ')}</p>` : ''}</article>`; }).join('')}</div></div>`
      : '<div class="empty-sheet"><b>The key notes arrive with the lessons.</b><p>Each unit adds a block of exam-ready points for every syllabus subtopic.</p></div>'}</div>`;
  if (arg) { const t = document.getElementById('qn-' + arg); if (t) requestAnimationFrame(() => { jump(t); t.classList.add('is-flash'); }); }
  const open = id => { const t = document.getElementById('qn-' + id); if (t) { jump(t); t.classList.remove('is-flash'); void t.offsetWidth; t.classList.add('is-flash'); try { history.replaceState(null, '', '#revise/notes/' + id); } catch (er) { } } };
  V.querySelector('.page').addEventListener('click', e => { const a = e.target.closest('[data-note]'); if (a) { e.preventDefault(); open(a.dataset.note); } });
  const sel = V.querySelector('.notes-pick'); if (sel) sel.addEventListener('change', () => { if (sel.value) open(sel.value); });
}

/* ---------- glossary ---------- */
function vGlossary(arg) {
  document.title = 'Glossary · Blueprint';
  const G = glossNow(), letters = [...new Set(G.map(g => g.term[0].toUpperCase()))].sort();
  V.innerHTML = `<div class="page">${crumbR('Glossary')}${head('Revise', 'Glossary', `${plural(G.length, 'key term')}. Prefer cards? The <a href="#revise/cards/terms">key-term flashcards</a> test the same words.`)}
    <div class="filterbar"><label class="grow"><span class="sr">Filter terms</span><input id="gF" type="search" placeholder="Filter terms" autocomplete="off"></label><label><span class="sr">Unit</span><select id="gU"><option value="">Every unit</option>${UNITS.map(u => `<option value="${u.key}">${u.n} · ${esc(u.title)}</option>`).join('')}</select></label><span class="hm-note" id="gN" aria-live="polite"></span></div>
    <nav class="az" aria-label="Jump to a letter">${letters.map(L => `<a href="#revise/glossary" data-az="${L}">${L}</a>`).join('')}</nav>
    <dl class="gloss">${G.map(g => { const l = g.lesson && D.byId[g.lesson]; return `<div class="g-item" data-l="${esc(g.term[0].toUpperCase())}" data-u="${esc(g.unit || '')}" data-t="${esc((g.term + ' ' + g.def).toLowerCase())}"><dt>${esc(g.term)}${edTag(g)}</dt><dd>${esc(g.def)}${l ? ` <a href="#${esc(l.id)}">${sheetNo(l)} ${esc(l.title)}</a>` : g.src === 'rm' ? ' <small>RM Revise</small>' : ''}</dd></div>`; }).join('')}</dl></div>`;
  const f = $('#gF'), u = $('#gU'), apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.g-item', V).forEach(x => { x.hidden = (!!q && !x.dataset.t.includes(q)) || (!!u.value && x.dataset.u !== u.value); if (!x.hidden) n++; }); $('#gN').textContent = plural(n, 'term'); };
  f.addEventListener('input', apply); u.addEventListener('change', apply);
  if (arg) { const g = D.gByKey.get(arg.toLowerCase()); f.value = g ? g.term : arg; }
  apply();
  $('.az', V).addEventListener('click', e => { const a = e.target.closest('[data-az]'); if (!a) return; e.preventDefault(); const t = $(`.g-item[data-l="${a.dataset.az}"]:not([hidden])`, V); if (t) jump(t); });
}

/* ---------- memory hooks (RM Revise) ---------- */
const bOnly = s => esc(String(s || '').replace(/<(?!\/?b>)[^>]*>/g, '')).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
function vHooks() {
  document.title = 'Memory hooks · Blueprint';
  const H = D.legacy.MNEMO || [];
  V.innerHTML = `<div class="page">${crumbR('Memory hooks')}${head('Revise', 'Memory hooks', 'Mnemonics for the lists examiners ask for. Say the phrase, then expand each letter.')}
    <div class="hooks">${H.map(m => `<article class="hook"><span class="kicker">${esc(m[0])}</span><b>${esc(m[1])}</b><p>${bOnly(m[2])}</p>${m[3] ? `<small>${bOnly(m[3])}</small>` : ''}</article>`).join('')}</div></div>`;
}

/* ---------- search index ----------
   Each entry: k (kind), t (title), sub, href, ed (exam years), and the lower-case text the ranking reads:
   kw (key words), h (headings), b (body) and hay (all of it). find() in app.js ranks titles first, then key words,
   headings and how often the body uses the word. */
let IDX = null;
export const resetSearch = () => { IDX = null; };
const low = a => a.filter(Boolean).join(' ').toLowerCase();
const entry = (o, kw, h, b) => { o.kw = low(kw); o.h = low(h); o.b = low(b); o.hay = low([o.t, o.kw, o.h, o.b]); return o; };
export function searchIndex() {
  if (!IDX) {
    const L = D.lessons, out = [];
    for (const l of L) out.push(entry({ k: 'Lessons', t: l.title, sub: (l.summary || ''), href: '#' + l.id, ed: l.editions }, l.keywords || [],
      [...(l.sections || []).map(s => s.h), ...(l.tables || []).map(t => t.title), ...(l.diagrams || []).map(d => d.title)],
      [l.summary, ...(l.sections || []).flatMap(s => s.p), ...(l.tables || []).flatMap(t => t.rows.flat()), ...(l.tips || []), ...(l.mistakes || []), ...(l.diagrams || []).map(d => d.caption)]));
    for (const g of D.glossary) out.push(entry({ k: 'Key terms', t: g.term, sub: g.def, href: '#revise/glossary/' + encodeURIComponent(g.key), ed: g.editions }, [], [], [g.def]));
    for (const q of Object.values(D.quick)) out.push(entry({ k: 'Key notes', t: (q.id + ' ' + (((D.syl && D.syl.editions['2028'].subtopics.find(s => s.id === q.id)) || {}).title || '')).trim(), sub: (q.points || [])[0] || '', href: '#revise/notes/' + encodeURIComponent(q.id) }, q.terms || [], [], [...(q.points || []), q.watch]));
    for (const f of D.films) out.push(entry({ k: 'Films', t: f.title, sub: D.byId[f.lesson] ? D.byId[f.lesson].title : '', href: '#films/' + encodeURIComponent(f.id), ed: f.editions }, [], [], f.scenes.map(s => s.say)));
    for (const q of D.written) out.push(entry({ k: 'Written questions', t: q.q, sub: `${q.marks} marks`, href: '#practise/written/' + encodeURIComponent(q.id), ed: q.editions }, [], [], q.scheme || []));
    for (const q of D.mcq) out.push(entry({ k: 'Quick questions', t: q.q, sub: q.options[q.answer], href: q.lesson ? '#' + q.lesson : '#practise/mcq/' + q.unit, ed: q.editions }, [], [], [...q.options, q.why]));
    (D.legacy.MNEMO || []).forEach(m => out.push(entry({ k: 'Memory hooks', t: m[1], sub: m[0], href: '#revise/hooks' }, [], [m[0]], [String(m[2]).replace(/<[^>]+>/g, ''), String(m[3] || '').replace(/<[^>]+>/g, '')])));
    // technical drawings, by their titles and captions
    for (const [id, figs] of Object.entries(FIG.map)) { const l = D.byId[id]; if (l) figs.forEach(f => out.push(entry({ k: 'Figures', t: f.title || figTitle(f.key) || 'Figure', sub: l.title, href: '#' + l.id, ed: l.editions }, [], [], [f.caption]))); }
    out.push(entry({ k: 'Pages', t: 'Weak spots', sub: 'Lessons to fix first, your mistakes to redo and a map of every lesson', href: '#practise/weak' }, ['weak', 'weak spots', 'mistakes', 'wrong', 'improve', 'fix', 'progress'], ['Weak spots'], []));
    out.push(entry({ k: 'Pages', t: 'Exams & mocks', sub: 'Mock countdown, four-step plan, mock papers, past papers and cheat sheets', href: '#exams' }, ['exam', 'exams', 'mock', 'mocks', 'revision', 'past papers', 'paper 1', 'paper 3', 'test'], ['Exam and mock revision'], []));
    mockSearch().forEach(m => out.push(entry({ k: 'Mock papers', t: m.title, sub: m.sub, href: m.href, ed: m.ed }, [], [], [m.text])));
    const labs = window.DTLabs && window.DTLabs.list;
    (Array.isArray(labs) ? labs : []).forEach(x => { const o = typeof x === 'string' ? { name: x } : Array.isArray(x) ? { name: x[0], title: x[1], desc: x[2], group: x[3] } : x, n = o.name || o.id; if (n) { const me = String(o.group || '').toLowerCase() === 'me'; out.push(entry({ k: me ? 'Me' : 'Workshop', t: o.title || n, sub: o.desc || o.blurb || '', href: '#' + (me ? 'me/' : 'lab/') + n }, [n], [], [o.desc || o.blurb])); } });
    IDX = out;
  }
  return IDX.filter(x => !x.ed || !x.ed.length || x.ed.includes(ed()));
}
