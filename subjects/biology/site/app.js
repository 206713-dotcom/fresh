/* Fresh Biology: the study site. It reads Fresh Biology's own content (src/content.js: topics, lessons, questions,
   flashcards, glossary, exam papers and the GIS school plan), its lesson diagrams and its saved progress
   (fresh-biology-v1), and shows them in the same structure as Quilio Chemistry. The Biology workspace's other tools
   (practicals, exam centre, diagrams, mistakes, progress, planner and coverage) open inside this site. */
import { topics, lessons, questions, cards as bioCards, glossary, papers } from '../src/content.js';
import { defaults, valid, KEY, mistakes as logMistakes } from '../src/state.js';
import { renderLessonVisual } from '../src/curriculum/lesson-visuals.js';
import { ART_MAP, ART_REPLACES } from './art/map.js?v=1';
import { keyMark, canCheck, isNote, isLong } from './bmark.js?v=2';   // written answers marked at once by their mark-scheme points
import { readPart, places, placeText, placeReset, partList, partBar, partEnd, mountParts, onePerTurn } from './parts.js?v=1';   // a lesson one part at a time
import { notesSections, sqParts, sqHtml, sqMarks, fillArt, inline, figHtml } from './sq.js?v=2';   // subtopic lessons and exam-style questions (site/sub/)   // the drawn diagrams each lesson has (site/art/; the drawings load when a lesson opens)

const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
const view = $('#view'), bar = $('#bar'), startEl = $('#start');
const plural = (n, w) => `${Number(n).toLocaleString('en-GB')} ${w}${n === 1 ? '' : 's'}`;
const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const points = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn('Biology', amount, label, claim); } catch (e) { } };

/* ---------- Biology's saved progress, shared with the Biology workspace ---------- */
function loadState() { try { const raw = localStorage.getItem(KEY); if (!raw) return defaults(); const d = JSON.parse(raw); return valid(d) ? d : defaults(); } catch (e) { return defaults(); } }
function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
let S = loadState();
const extended = () => S.prefs.tier === 'extended';
// a lesson merged into a syllabus subtopic lesson (into) is no longer listed; its address opens the subtopic
const eligible = x => !x.into && (extended() || x.tier !== 'supplement');

/* ---------- the course: the 21 topics of Cambridge IGCSE Biology 0610, numbered and named as the syllabus does ---------- */
const OFFICIAL = ['Characteristics and classification of living organisms', 'Organisation of the organism', 'Movement into and out of cells', 'Biological molecules', 'Enzymes', 'Plant nutrition', 'Human nutrition', 'Transport in plants', 'Transport in animals', 'Diseases and immunity', 'Gas exchange in humans', 'Respiration', 'Excretion in humans', 'Coordination and response', 'Drugs', 'Reproduction', 'Inheritance', 'Variation and selection', 'Organisms and their environment', 'Human influences on ecosystems', 'Biotechnology and genetic modification'];
const TOPIC = {};
// tiers corrected against the 2026-2028 syllabus (Supplement: 8.4 translocation, 16.3.9-10 self- and cross-pollination, 17.2 mitosis)
const TIER_FIX = { 'lesson-gis-y10-translocation': { '': 'supplement' }, 'lesson-gis-y10-pollination': { 'Self and cross': 'supplement' }, 'lesson-gis-y11-mitosis-meiosis': { 'Mitosis': 'supplement' } };
for (const l of lessons) { const f = TIER_FIX[l.id]; if (!f) continue; if (f['']) l.tier = f['']; for (const s of l.sections || []) if (f[s[0]]) s[2] = f[s[0]]; }
topics.forEach(t => { t.name = OFFICIAL[t.n - 1] || t.title; TOPIC[t.id] = t; });
const lessonsOf = t => lessons.filter(l => l.topicId === t.id && eligible(l));
const BY = {}; lessons.forEach(l => BY[l.id] = l);
const allLessons = () => topics.flatMap(t => lessonsOf(t));
const hueOf = t => `--hue:var(--ch${(t.n - 1) % 6})`;
const num = l => { if (l.code) return l.code; const t = TOPIC[l.topicId], i = lessonsOf(t).indexOf(l); return i < 0 ? t.n + '.' + (lessons.filter(x => x.topicId === t.id).indexOf(l) + 1) : t.n + '.' + (i + 1); };
const firstSentence = s => { const m = /^(.+?[.!?])(\s|$)/.exec(String(s || '')); return m ? m[1] : String(s || ''); };
const secsOf = l => (l.sections || []).filter(x => x[2] !== 'supplement' || extended());
const EXTRA = {};   // site/extra/tNN.json: deeper notes, more questions and a film for each topic
const EXTRA2 = {}; let SYLLABUS = [], SUBTOPICS = null;   // site/extra2/tNN.json (syllabus audit, tables, diagrams, key words, films) and the official objectives
const x2 = l => EXTRA2[l.topicId] || {};
const tierOk = x => x && (x.tier !== 'supplement' || extended());
const moreOf = l => [...(((EXTRA[l.topicId] || {}).notes || {})[l.id] || []), ...((x2(l).notes || {})[l.id] || [])].filter(x => x && x.h && tierOk(x));
const tablesOf = l => ((x2(l).tables || {})[l.id] || []).filter(tierOk);
const diagramsOf = l => ((x2(l).diagrams || {})[l.id] || []).filter(d => tierOk(d) && !(d.kind === 'gis' && (String(l.visual || '').split(/[:+]/).includes(d.key) || (ART_REPLACES[l.id] || []).includes(d.key))));   // never the same labelled diagram twice, and not one a drawn diagram stands in for
// a lesson's own labelled diagram, unless a drawn diagram (site/art/) shows the same structure better
/* An older lesson can feed two or more subtopics (from). site/sub/where.json says which of them each of its diagrams, tables,
   questions and films is about, so a subtopic lesson shows only its own; one not listed belongs to all of them. */
let WHERE = {};
const isHere = (l, kind, key) => { const w = l.code && WHERE[kind + ':' + key]; return !w || w.includes(l.code) || !w.some(c => c.split('.')[0] === l.code.split('.')[0]); };   // (a diagram can also belong to another topic, where the list says nothing)
const visualOf = l => { const v = String(l.visual || ''); if (!v) return ''; const gis = v.startsWith('gis:') ? v.slice(4).split('+') : []; return gis.length && gis.every(k => (ART_REPLACES[l.id] || []).includes(k)) ? '' : v; };
const kwOf = l => (x2(l).keywords || {})[l.id] || [];
const objsOf = l => SYLLABUS.filter(o => ((x2(l).objectives || {})[o.id] || []).includes(l.id) && tierOk(o));
const filmsOfLesson = l => l.from ? uniq(l.from.flatMap(id => BY[id] ? filmsOfLesson(BY[id]) : []), f => f.title).filter(f => isHere(l, 'film', f.title)) : (x2(l).films || []).filter(f => f.lessonId === l.id && f.scenes && f.scenes.length);
function uniq(list, key) { const seen = new Set(); return list.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); }
// one video per syllabus subtopic; Core students see only its Core scenes
const FILMS2 = {};
const subFilms = t => ((FILMS2[t.id] || {}).films || []).map(f => ({ ...f, title: `${f.subtopic} · ${f.title}`, scenes: (f.scenes || []).filter(x => extended() || x.tier !== 'supplement') })).filter(f => f.scenes.length >= 4).sort((a, b) => a.subtopic.localeCompare(b.subtopic, 'en', { numeric: true }));
const subFilmsOfLesson = l => { const all = subFilms(TOPIC[l.topicId]); if (!l.from) return all.filter(f => f.lessonId === l.id); const own = all.filter(f => f.subtopic === l.code); return own.length ? own : all.filter(f => l.from.includes(f.lessonId)); };
const coverage = id => { const t = topics.find(x => String(x.n) === id.split('.')[0]); return t ? ((EXTRA2[t.id] || {}).objectives || {})[id] || [] : []; };
const filmOf = t => (EXTRA[t.id] || {}).film || null;
function mergeExtra() {
  const have = new Set(questions.map(q => q.id));
  // two older questions ask only about Supplement content (17.2, 17.3 and 18.2.3), so Core students are not given them
  for (const q of questions) if (q.id === 'q-lesson-t17-detail-genes-wr1' || q.id === 'q-lesson-t18-detail-variation-wr1') q.tier = 'supplement';
  for (const [tid, d] of Object.entries(EXTRA)) for (const q of d.questions || []) {
    if (!q || have.has(q.id) || !BY[q.lessonId]) continue; have.add(q.id);
    // options are shuffled in a fixed order per question, so the right answer is not always in the same place
    if (q.type === 'mcq' && Array.isArray(q.options) && q.options.length === 4) { let h = [...q.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const order = [0, 1, 2, 3], numeric = q.options.every(o => /^[−\-$£]?\d/.test(String(o).trim())); if (!numeric) for (let i = 3; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [order[i], order[j]] = [order[j], order[i]]; } questions.push({ id: q.id, topicId: tid, lessonId: q.lessonId, tier: q.tier || 'core', type: 'mcq', stem: q.stem, options: order.map(k => ({ id: String(k), text: q.options[k] })), correct: String(q.correct), max: 1, explanation: q.explanation || '', ao: 'AO1', refs: [] }); }
    else if (q.type === 'written' && Array.isArray(q.rubric)) questions.push({ id: q.id, topicId: tid, lessonId: q.lessonId, tier: q.tier || 'core', type: 'written', stem: q.stem, max: q.max || q.rubric.length, rubric: q.rubric, explanation: q.explanation || '', ao: 'AO2', refs: [] });
  }
}
/* ---------- one lesson per syllabus subtopic, the way Chemistry and revision sites set the course out ----------
   site/sub/index.json (loaded at start) lists them and the older lessons each one takes in; a topic's notes,
   exam-style questions and flashcards (site/sub/tNN.json) load when they are first needed. */
const SUB_V = 1, SUBD = {}, subLoads = {}, SQP = new Map();
let SUBIX0 = null, SUBIX = null;
const subId = code => 'lesson-s' + String(code).replace('.', '-');
function mergeSubs(ix) {
  if (!ix || !Array.isArray(ix.subs) || !ix.subs.length) return;
  SUBIX = ix;
  for (const x of ix.subs) {
    if (!TOPIC[x.topicId]) continue;
    const id = subId(x.code), l = { id, code: x.code, topicId: x.topicId, tier: x.tier, title: x.title, from: x.from, body: x.first, summary: [x.first], refs: [], minutes: Math.max(3, Math.round((x.words || 400) / 170)), sections: (x.heads || []).map(h => [h.replace(/\s*\[Extended\]$/, ''), '', /\[Extended\]$/.test(h) ? 'supplement' : 'core']) };
    lessons.push(l); BY[id] = l;
    for (const o of x.from) if (BY[o] && !BY[o].into) BY[o].into = id;
    SEARCH.push({ href: '#' + id, b: 'Lesson ' + x.code, t: x.title, k: 0, l, hay: (x.code + ' ' + x.title + ' ' + (x.heads || []).join(' ')).toLowerCase() });
  }
  // a subtopic lesson starts as done when every lesson it takes in was done
  S = loadState(); let ch = false;
  for (const x of ix.subs) { const id = subId(x.code); if (!S.read[id] && x.from.length && x.from.every(o => S.read[o])) { S.read[id] = Date.now(); ch = true; } }
  if (ch) saveState(S);
}
function loadSub(t) {
  if (!SUBIX || !SUBIX.topics || !SUBIX.topics[t]) return Promise.resolve(null);
  return subLoads[t] || (subLoads[t] = Promise.all([fetch(`site/sub/${t}.json?v=${SUB_V}`).then(r => r.ok ? r.json() : null), loadAsks()]).then(([d]) => {
    if (!d || d.topic !== t) return null; SUBD[t] = d;
    // each part of each structured question is also a question of its own, for marking, saving and the mistakes notebook
    for (const q of d.questions || []) for (const p of sqParts(q, subId((q.subs || [])[0] || ''))) if (!SQP.has(p.id)) { SQP.set(p.id, p); questions.push(p); }
    return d;
  }).catch(() => { delete subLoads[t]; return null; }));
}
let ASKS = null, asksLoad = null;   // the question that ends each part of the notes: subtopic -> heading -> question id, or 'c:' and a flashcard's front
const loadAsks = () => asksLoad || (asksLoad = fetch('site/sub/asks.json?v=1').then(r => r.ok ? r.json() : null).then(d => { ASKS = d; }).catch(() => { asksLoad = null; }));
const loadSubs = ts => Promise.all((ts || topics.map(t => t.id)).map(loadSub));
const subCards = () => Object.values(SUBD).flatMap(d => (d.cards || []).map(c => ({ ...c, topicId: d.topic, id: cardKey(d.topic, c) })));
function cardKey(t, c) { let h = 5381; for (const ch of String(c.sub + '|' + c.front)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return 'k-' + t + '-' + h.toString(36); }
const sqOf = (d, code) => (d && d.questions || []).filter(q => (!code || (q.subs || []).includes(code)) && eligible(q));
const sqMeta = q => { const t = TOPIC[q.id.split('-')[1]]; return `${t ? 'Topic ' + t.n + ' · ' : ''}${(q.subs || []).map(c => esc(c + ' ' + ((SUBS()[c]) || ''))).join(', ')}${q.tier === 'supplement' ? ' · Extended' : ''}`; };
function sqBlock(qs, start) { return qs.map((q, i) => sqHtml(q, (start || 0) + i + 1, sqParts(q, subId(q.subs[0])).filter(p => SQP.has(p.id)).map(p => SQP.get(p.id)), p => qHtml(p), sqMeta(q))).join(''); }
const artGet = keys => import('./art/index.js?v=1').then(m => m.get(keys));
// a model an older lesson brings to a subtopic it is not about
const MODEL_NOT = { '3.3': ['sav'], '7.5': ['enzyme'], '12.2': ['heart'], '17.1': ['cross'], '19.3': ['energy'], '21.1': ['enzyme'], '21.3': ['enzyme'] };
// the words that say which section of the notes a live model belongs with (its name, where not listed)
const MODEL_WORDS = { enzyme: 'temperature optimum enzyme activity denatured', sav: 'surface area volume ratio cube', cross: 'cross ratio genetic diagram Punnett', heart: 'physical activity exercise rate', cardiac: 'how the heart works ventricles atria contract', breathing: 'ventilation lungs inhalation exhalation diaphragm', transpire: 'measuring transpiration potometer', immunity: 'vaccination active immunity', glucose: 'control blood glucose insulin glucagon', energy: 'energy transfer trophic level inefficient', population: 'sigmoid growth curve phase' };
/* A lesson opens one part at a time (site/parts.js): each section of the notes with its own diagrams, models and one
   question (site/sub/asks.json), then the summary tables, what earns the marks, the exam-style questions, the quick
   questions and Check yourself. "Show the whole lesson on one page" (bio.whole) puts every part on the page instead. */
let PARTS = null;   // the lesson on screen, when it is shown part by part: { id, show(n), stop() }
const pageId = () => { const h = decodeURIComponent(location.hash.slice(1)), p = readPart(h); return p ? p.id : h; };
// the question that ends a part: one of the lesson's own multiple-choice questions, or a flashcard to say from memory
function askOf(l, h, qs, cards) {
  const a = ((ASKS || {})[l.code] || {})[h]; if (!a) return null;
  if (a.startsWith('c:')) { const c = cards.find(x => x[0] === a.slice(2)); return c ? { c } : null; }
  const q = qs.find(x => x.id === a); return q ? { q } : null;
}
const askHtml = a => !a ? '' : a.q ? `<section class="part-ask"><h3>Quick question</h3><div class="quiz">${qHtml(a.q)}</div></section>`
  : `<section class="part-ask"><h3>Say it before you look</h3><div class="recall"><p>${esc(a.c[0])}</p><details><summary>Show the answer</summary><p>${esc(a.c[1])}</p></details></div></section>`;
function vSub(l, o = {}) {
  const t = TOPIC[l.topicId];
  document.title = `${l.code} ${l.title} · Fresh Biology`;
  if (!SUBD[t.id]) { view.innerHTML = `<div class="page"><p class="def-wait" style="padding:40px 0">Loading ${esc(l.code)} ${esc(l.title)}…</p></div>`; loadSub(t.id).then(d => { if (pageId() !== l.id) return; if (d) { vSub(l, o); enhance(view); } else view.innerHTML = `<div class="page"><p class="def-wait">This lesson could not be loaded. Check your connection and reload.</p></div>`; }); return; }
  const d = SUBD[t.id], x = (d.subtopics || []).find(s => s.code === l.code) || { notes: [], watch: [], marks: [] };
  S = loadState(); S.last = l.id; saveState(S);
  const ls = lessonsOf(t), k = ls.indexOf(l), prev = ls[k - 1] || null, next = ls[k + 1] || null, nextT = topics[topics.indexOf(t) + 1];
  const olds = l.from.map(id => BY[id]).filter(Boolean), whole = !!store.get('bio.whole', false);
  const secs = notesSections(x.notes, extended());
  const objs = SYLLABUS.filter(o => o.id.startsWith(l.code + '.') && tierOk(o));
  const replaced = new Set(olds.flatMap(o => ART_REPLACES[o.id] || []));
  const artKeys = [...new Set(olds.flatMap(o => ART_MAP[o.id] || []))].filter(a => isHere(l, 'art', a));
  const visuals = uniq(olds.map(visualOf).filter(Boolean).filter(v => isHere(l, 'vis', v) && !(v.startsWith('gis:') && v.slice(4).split('+').every(k2 => replaced.has(k2)))), v => v);
  const diags = uniq(olds.flatMap(diagramsOf).filter(dg => isHere(l, 'dia', dg.key || dg.title) && !(dg.kind === 'gis' && replaced.has(dg.key))), dg => dg.key || dg.title);
  const tables = uniq(olds.flatMap(tablesOf).filter(tb => isHere(l, 'tab', tb.title)), tb => tb.title);
  const first = ls[0] === l && filmOf(t), lfilms = uniq([...subFilmsOfLesson(l), ...filmsOfLesson(l)], f => f.title), mods = modelsFor(l);
  const films = [...lfilms, ...(first ? [first] : [])];
  const sqs = sqOf(d, l.code), qs = qsOf(l), cards = (d.cards || []).filter(c => c.sub === l.code && eligible(c)).map(c => [c.front, c.back]);
  const marks = (x.marks || []).filter(m => extended() || !/\[Extended\]\s*$/.test(m[0]));
  const watch = x.watch || [];
  const done = !!S.read[l.id];
  const vis = visuals.map(v => { try { return `<div class="bio-fig">${renderLessonVisual(v)}</div>`; } catch (e) { return ''; } });
  // each diagram and live model after the section of the notes it shows
  const at = placeFigs(secs, [...visuals.map(v => String(v).replace(/^gis:/, '').replace(/[-+_]/g, ' ')), ...diags.map(dg => `${dg.title} ${dg.caption || ''}`)]);
  const figsAt = i => vis.filter((_, j) => at[j] === i).join('') + diags.map((dg, j) => (at[vis.length + j] === i ? diagramHtml(dg, j) : '')).join('');
  const modAt = placeFigs(secs, mods.map(m => MODEL_WORDS[m] || Models.names[m] || m));
  const labs = k === 0 ? BioLab.list.filter(z => z.topic === t.id) : [];
  const askQs = questions.filter(q => l.from.includes(q.lessonId) && eligible(q)), asks = secs.map(z => (whole ? null : askOf(l, z.h, askQs, cards)));
  const filmsHtml = films.length ? `<div class="film-rows"><h3>${films.length > 1 ? 'Films' : 'Film'}</h3>${films.map((f, i) => `<details data-film="${i}"><summary><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></i><span>${esc(f.title)}</span><small>${BioFilms.length(f)}</small></summary><div></div></details>`).join('')}</div>` : '';
  const sylHtml = objs.length ? `<details class="syl-fold"><summary><span>What the syllabus says</span><small>${plural(objs.length, 'point')}</small></summary><div class="syl-box">${objs.map(o => `<div class="syl-obj"><span class="syl-id">${esc(o.id)}</span><span class="syl-tier ${o.tier}">${o.tier === 'core' ? 'Core' : 'Supplement'}</span><p>${esc(o.text)}</p></div>`).join('')}<p class="hm-note">From the Cambridge IGCSE Biology 0610 syllabus for 2026–2028. <a href="#coverage">See every objective</a>.</p></div></details>` : '';
  const steps = [
    ...secs.map((z, i) => ({ h: z.h || 'Notes', cls: 'notes sub-notes', i, html: `${z.tier === 'supplement' ? '<p class="sub-codes">Extended</p>' : ''}${z.html}${figsAt(i)}<div class="bio-art-slot" data-slot="${i}"></div>${mods.filter((_, j) => modAt[j] === i).map(m => `<div class="fig" data-fig="${m}"></div>`).join('')}${askHtml(asks[i])}${i === secs.length - 1 ? labs.map(q => `<a class="lab-link panel" href="#lab/${q.id}"><span class="live-dot">Practical</span><b>${esc(q.title)}</b><span>${esc(q.aim)}</span></a>`).join('') : ''}` })),
    tables.length && { h: 'Summary tables', cls: 'notes sub-notes', html: tables.length > 1 ? `<p class="sub">Tap a title to open its table.</p>${tables.map((tb, i) => `<details class="tb-fold"${!i || whole ? ' open' : ''}><summary>${esc(tb.title)}</summary>${tableHtml(tb)}</details>`).join('')}` : tables.map(tableHtml).join('') },
    (marks.length || watch.length) && { h: marks.length ? 'What earns the marks' : 'Watch out', cls: 'block', html: `${marks.length ? `<p class="sub">The wording mark schemes reward. The words in bold are the ones that score. <button type="button" class="chip" data-mstest aria-pressed="false">Test yourself</button></p><dl class="ms">${marks.map(m => `<div><dt>${inline(m[0].replace(/\s*\[Extended\]\s*$/, ''))}${/\[Extended\]\s*$/.test(m[0]) ? ' <span class="code-chip ext">Extended</span>' : ''}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl>` : ''}${watch.length ? `${marks.length ? '<h3 class="watch-h">Watch out</h3>' : ''}<div class="call warn">${watch.map(w => `<p>${inline(w)}</p>`).join('')}</div>` : ''}` },
    sqs.length && { h: 'Exam-style questions', cls: 'block', html: `<p class="sub">Set out like Paper ${extended() ? '4' : '3'}. Answer each part, then mark it against the mark scheme.</p><div class="quiz sq-list" id="lessonSQ"></div>` },
    qs.length && { h: 'Quick questions', cls: 'block', html: '<div class="quiz" id="lessonQs"></div>' },
    { h: 'Check yourself', cls: 'block', html: `${cards.length ? `<p class="sub">Say the answer out loud, then flip the card. Rate cards in <a href="#flashcards" data-fctopic="${t.id}">Flashcards</a> to track your progress.</p>${deckHtml(cards)}` : ''}<h3 class="watch-h">Your notes</h3><p class="sub">Private to this device.</p><textarea class="bio-notes" id="bioNotes" rows="4" aria-label="Your notes">${esc(S.notes[l.id] || olds.map(o => S.notes[o.id]).filter(Boolean).join('\n\n'))}</textarea>
      <div class="done-row"><p>${done ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${done ? ' ghost' : ''}" data-act="done">${done ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>` },
  ].filter(Boolean);
  const names = steps.map(z => z.h);
  // where to open: the part in the address, or where the student stopped (by its name, as Core and Extended have different parts)
  const kept = places(store)[l.id], keptAt = kept && kept.at > 1 ? names.indexOf(kept.h) + 1 || Math.min(kept.at, names.length) : 1, resumed = !whole && !o.part && !o.keep && keptAt > 1;
  const start = o.part && !o.keep ? Math.min(o.part, names.length) : keptAt;
  view.innerHTML = `<div class="lecture${whole ? '' : ' in-parts'}" style="${hueOf(t)}"><aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>Topic ${t.n}</h4>${ls.map(z => `<a href="#${z.id}" class="${z === l ? 'is-on' : ''}${S.read[z.id] ? ' is-done' : ''}"><b>${num(z)}</b><span>${esc(z.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${t.id}" style="grid-template-columns:1fr">Topic ${t.n} overview</a><a href="#biology" style="grid-template-columns:1fr">All topics</a></div></aside>
    <article class="sheet">${crumbs([['#biology', 'Biology'], ['#' + t.id, t.n + ' ' + t.name], ['', l.code]])}${pager(prev, next, nextT, t, k, ls.length)}
    <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">0610 ${esc(l.code)}</span>${l.tier === 'supplement' ? '<span class="code-chip ext">Extended</span>' : ''}<span>${l.minutes} min read</span>${sqs.length ? `<span>${plural(sqs.length, 'exam question')}</span>` : ''}${cards.length ? `<span>${plural(cards.length, 'flashcard')}</span>` : ''}${films.length ? `<span class="film-dot">${plural(films.length, 'film')}</span>` : ''}${mods.length ? '<span class="live-dot">Live</span>' : ''}</div><h1>${esc(l.title)}</h1><div class="first-look"><span class="lbl">First look</span>${inline(x.first || l.body)}</div></header>
    ${resumed ? `<p class="part-resume">This is where you stopped last time. <a href="#${l.id}/1">Start again from part 1</a></p>` : ''}
    ${whole ? `<div class="sec-chips" role="group" aria-label="Jump to a section"><button type="button" class="chip" data-whole="0">Show one part at a time</button>${names.map((z, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(z)}</button>`).join('')}</div>` : partBar(l.id, names)}
    ${steps.map((z, i) => `<section class="lpart ${z.cls}"${whole || i + 1 === start ? '' : ' hidden'}>${i ? '' : filmsHtml + sylHtml}<h2 id="sec-${i + 1}" data-secno="${i + 1}"><i>${i + 1}</i><span>${esc(z.h)}</span></h2>${z.html}${whole ? '' : partEnd(l.id, names, i)}</section>`).join('')}
    <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}" rel="prev"><small>Previous · ${num(prev)}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}" rel="next"><small>Next · ${num(next)}</small><b>${esc(next.title)}</b></a>` : nextT ? `<a href="#${nextT.id}"><small>Next topic · ${nextT.n}</small><b>${esc(nextT.name)}</b></a>` : '<span></span>'}</nav></article>
    <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${whole ? names.map((z, i) => `<a href="#${l.id}/${i + 1}" data-sec="${i + 1}"><span>${i + 1}. ${esc(z)}</span></a>`).join('') : partList(l.id, names)}<button type="button" class="chip" data-whole="${whole ? 0 : 1}">${whole ? 'Show one part at a time' : 'Show the whole lesson'}</button></div></aside></div>`;
  CUR = { l };
  requestAnimationFrame(() => { const on = $('.rail.side a.is-on', view), box = on && on.closest('.rail'); if (box && box.scrollHeight > box.clientHeight) box.scrollTop = Math.max(0, on.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - box.clientHeight / 3); });
  // a film's player is made the first time its row is opened
  $$('[data-film]', view).forEach(el => el.addEventListener('toggle', () => {
    if (!el.open) { const pp = $('.film-pp', el); if (pp && pp.textContent !== '▶') pp.click(); return; }
    if (el.dataset.on) return; el.dataset.on = '1'; const f = films[+el.dataset.film], v = f === first ? BioFilms.VOICED[t.id] : null;
    cleanups.push(BioFilms.mount($('div', el), f, v ? { voice: v, base: `audio/${t.id}/` } : {}));
  }));
  $$('[data-still]', view).forEach(cv => { cv._scene = diags[+cv.dataset.still]; });
  // what a part needs drawing or wiring is done the first time it is shown
  const open = (i, el) => {
    const done1 = PR(), z = steps[i];
    $$('[data-fig]', el).forEach(m => Models.mount(m.dataset.fig, m));
    $$('[data-still]', el).forEach(cv => cleanups.push(BioFilms.still(cv, cv._scene)));
    const ask = $('.part-ask .quiz', el); if (ask) wirePractice(ask, () => asks[z.i].q);
    const sqHost = $('#lessonSQ', el), qsHost = $('#lessonQs', el);
    if (sqHost) { sqHost.innerHTML = sqBlock(sqs); fillArt(sqHost, artGet).then(() => enhance(sqHost)).catch(() => { }); wirePractice(sqHost, id => SQP.get(id)); if (!whole) onePerTurn(sqHost, [...sqHost.children], j => sqParts(sqs[j], l.id).every(p => done1[p.id]), true); }
    if (qsHost) { qsHost.innerHTML = qs.map((q, j) => qHtml(q, j + 1)).join(''); wirePractice(qsHost, id => qs.find(q => q.id === id)); if (!whole) onePerTurn(qsHost, [...qsHost.children], j => done1[qs[j].id]); }
    deckWire(el, cards);
  };
  const p = mountParts($('.lecture', view), { id: l.id, names, store, start, open, whole });
  if (p) { PARTS = p; cleanups.push(() => { p.stop(); PARTS = null; }); if (o.part ? o.keep : start > 1) { try { history.replaceState(history.state, '', `#${l.id}${start > 1 ? '/' + start : ''}`); } catch (e) { } } }
  else if (o.part > 1 && !o.keep) requestAnimationFrame(() => { const h = $('#sec-' + o.part); if (h) h.scrollIntoView({ block: 'start', behavior: 'instant' }); });
  // (the slots are found now: if the student has moved on by the time the drawings arrive, they go nowhere)
  const slots = $$('[data-slot]', view);
  if (artKeys.length) import('./art/index.js?v=1').then(m => m.get(artKeys).then(list => { const where = placeFigs(secs, list.map(a => `${a.title} ${a.caption || ''}`)); list.forEach((a, j) => { const slot = slots[where[j]]; if (slot && slot.isConnected) slot.insertAdjacentHTML('beforeend', m.figure(a)); }); enhance(view); })).catch(() => { });
  const msb = $('[data-mstest]', view); if (msb) msb.addEventListener('click', () => { const on = msb.getAttribute('aria-pressed') !== 'true'; msb.setAttribute('aria-pressed', String(on)); $('.ms', view).classList.toggle('is-test', on); $$('.ms dd', view).forEach(dd => dd.classList.remove('is-shown')); });
  const ms = $('.ms', view); if (ms) ms.addEventListener('click', e => { const dt = e.target.closest('div'); if (dt && ms.classList.contains('is-test')) $('dd', dt).classList.toggle('is-shown'); });
  let nt = 0; $('#bioNotes').addEventListener('input', e => { clearTimeout(nt); nt = setTimeout(() => { S = loadState(); S.notes[l.id] = e.target.value; saveState(S); }, 400); });
  if (whole && window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: '-80px 0px -70% 0px' }); $$('.sheet h2[data-secno]').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
}
let filmKill = null;
function mountFilm(host, t) { const f = filmOf(t); if (!host || !f) { if (host) host.remove(); return; } const el = document.createElement('div'); host.append(el); const v = BioFilms.VOICED[t.id]; cleanups.push(BioFilms.mount(el, f, v ? { voice: v, base: `audio/${t.id}/` } : {})); }
const qsOf = l => questions.filter(q => !q.sq && (l.from ? l.from.includes(q.lessonId) && isHere(l, 'q', q.id) : q.lessonId === l.id) && eligible(q));
const home = l => l && l.into ? BY[l.into] : l;   // where an old lesson's content now lives
// the glossary terms a lesson uses: its "key words", shown as definitions the way Chemistry shows them
function keyWords(l) { const text = (l.body + ' ' + secsOf(l).map(x => x[1]).join(' ')).toLowerCase(); return GL.filter(g => g.topicId === l.topicId && eligible(g) && new RegExp(`\\b${g.term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text)).slice(0, 6); }

/* ---------- which live model belongs to which lesson ---------- */
const MODEL_BY_VISUAL = { 'enzyme-curves': 'enzyme', 'enzyme-action': 'enzyme', 'enzyme-practical': 'enzyme', 'gis:enzyme': 'enzyme', 'detail-06-limiting': 'photo', 'detail-03-water-potential': 'osmosis', 'detail-03-active': 'sav', 'detail-17-crosses': 'cross', 'detail-19-population': 'population', 'gis:growth-curve': 'population' };
function modelsFor(l) {
  if (l.from) return [...new Set(l.from.flatMap(id => BY[id] ? modelsFor(BY[id]) : []))].filter(m => !(MODEL_NOT[l.code] || []).includes(m));
  const out = new Set(); if (MODEL_BY_VISUAL[l.visual]) out.add(MODEL_BY_VISUAL[l.visual]);
  const tt = l.title.toLowerCase();
  if (/enzyme|denatur|optimum/.test(tt)) out.add('enzyme'); if (/limiting factor|rate of photosynthesis/.test(tt)) out.add('photo'); if (/osmosis|water potential/.test(tt)) out.add('osmosis');
  if (/surface area|diffusion/.test(tt) && l.topicId === 't03') out.add('sav'); if (/punnett|monohybrid|genetic cross|inheritance of|test cross/.test(tt)) out.add('cross'); if (/population|growth curve/.test(tt)) out.add('population');
  if (l.topicId === 't18' && /natural selection|adaptation|evolution|selective|resistance/.test(tt)) out.add('selection'); if (['t09', 't11', 't12'].includes(l.topicId) && /exercise|heart rate|pulse|breathing rate|coronary/.test(tt)) out.add('heart'); if (/energy|trophic|food chain|pyramid/.test(tt) && ['t19'].includes(l.topicId)) out.add('energy');
  // simulations added in site/models.js say which lessons they belong in (Models.lessons: name -> lesson ids)
  for (const [name, ids] of Object.entries((window.Models && Models.lessons) || {})) if (ids.includes(l.id)) out.add(name);
  return [...out];
}
const LAB = [['enzyme', 'Enzymes'], ['photo', 'Photosynthesis'], ['osmosis', 'Osmosis'], ['sav', 'Surface area'], ['heart', 'Heart rate'], ['cross', 'Genetic crosses'], ['selection', 'Natural selection'], ['population', 'Population growth'], ['energy', 'Food chains']];
// every simulation, in order: site/models.js can list more (Models.list: [name, short label])
if (window.Models && Array.isArray(Models.list)) for (const m of Models.list) if (!LAB.some(x => x[0] === m[0])) LAB.push(m);

/* ---------- glossary terms inside the notes: tap for the definition ---------- */
const GL = glossary.map((g, i) => ({ ...g, i }));
// apply fn to the text between tags only, never inside a button or an existing highlight
function onText(html, fn) { let depth = 0; return html.split(/(<[^>]+>)/).map(part => { if (part.startsWith('<')) { if (/^<(button|strong)\b/i.test(part)) depth++; else if (/^<\/(button|strong)>/i.test(part)) depth--; return part; } return depth > 0 ? part : fn(part); }).join(''); }
const reEsc = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let KW = [];   // the current lesson's key words, highlighted in every paragraph where they appear
function withTerms(text, topicId, used) {
  let html = esc(text);
  // glossary terms: this topic's first, then the rest of the course; each one becomes a tap-for-definition term once per lesson
  const pool = GL.filter(g => !used.has(g.term.toLowerCase()) && g.term.length > 3 && eligible(g)).sort((a, b) => (b.topicId === topicId) - (a.topicId === topicId) || b.term.length - a.term.length);
  for (const g of pool) {
    const re = new RegExp(`(^|[^\\w-])(${reEsc(g.term)}s?)(?=[^\\w-]|$)`, 'i'); let hit = false;
    html = onText(html, part => hit ? part : part.replace(re, (m, a, b) => { hit = true; return `${a}<button type="button" class="kt" data-gl="${g.i}">${b}</button>`; }));
    if (hit) used.add(g.term.toLowerCase());
  }
  // the lesson's key words: highlighted where they first appear in each paragraph, like Chemistry's notes
  for (const k of KW.slice().sort((a, b) => b.length - a.length)) {
    const re = new RegExp(`(^|[^\\w-])(${reEsc(k)})(?=[^\\w-]|$)`, 'i'); let hit = false;
    html = onText(html, part => hit ? part : part.replace(re, (m, a, b) => { hit = true; return `${a}<strong>${b}</strong>`; }));
  }
  return html;
}
let pop = null;
function showTerm(btn) {
  closeTerm(); const g = GL[+btn.dataset.gl]; if (!g) return;
  pop = document.createElement('div'); pop.className = 'kt-pop panel'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', g.term);
  pop.innerHTML = `<b>${esc(g.term)}</b><p>${esc(g.definition)}</p>${g.tier === 'supplement' ? '<p class="kt-tip"><span>Extended only</span>This term is for the Extended (Supplement) papers.</p>' : ''}<button type="button" class="kt-x" aria-label="Close">×</button>`;
  document.body.append(pop); const r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth, pw = Math.min(340, vw - 24), floor = innerHeight - bnavH(); pop.style.width = pw + 'px'; pop.style.maxHeight = Math.max(160, Math.min(420, Math.max(floor - r.bottom, r.top) - 16)) + 'px';
  pop.style.left = Math.max(12, Math.min(vw - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px'; const below = r.bottom + 8 + pop.offsetHeight < floor; pop.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)) + scrollY + 'px'; $('.kt-x', pop).focus({ preventScroll: true }); pop._from = btn;
}
function closeTerm(back) { if (pop) { const b = pop._from; pop.remove(); pop = null; if (back && b && document.body.contains(b)) b.focus({ preventScroll: true }); } }
const bnavH = () => { const b = $('#bnav'); if (!b || b.hidden) return 0; const r = b.getBoundingClientRect(); return getComputedStyle(b).display === 'none' ? 0 : Math.max(0, innerHeight - r.top); };
document.addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b) { e.preventDefault(); showTerm(b); return; } if (pop && (!e.target.closest('.kt-pop') || e.target.closest('.kt-x'))) closeTerm(!!e.target.closest('.kt-x')); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) closeTerm(true); });

/* ---------- practice: multiple choice marks itself; written answers are checked against the mark scheme ---------- */
const PR = () => store.get('bio.practice', {});
/* Two ways to mark a written answer, and the box is always open to write in:
   - Mark it myself: the mark scheme opens under the answer, and the student compares the two and ticks their points.
   - Mark with AI: Biology's own AI marker (../../own-ai/own-ai.js: on the student's own device, a download for Biology only)
     ticks them. The download (../../fresh-ai-gate.js) is offered by this button, and once a visit when the
     student starts a written answer without it. Neither is shown on a device that cannot run it. An empty answer or a copy of the question gets no marks (../local-marker.js). */
const MK = () => (window.OwnAI && window.LocalMarker ? window.OwnAI : null);
let gateOn = false, marking = Promise.resolve();
function markerGate() { const M = MK(); if (!M || gateOn) return; gateOn = true;
  const g = M.mount({ subject: 'Biology', lock: '[data-bmark]', intro: 'An AI that runs on your device can mark your written answers. You can also mark them yourself with the mark scheme, with no download.', waiting: 'You can hide this and carry on. “Mark with AI” works as soon as it finishes.' });
  const show = s => document.documentElement.classList.toggle('bio-no-ai', s.phase === 'blocked'); g.on(show); show(g.state());
}
const markerOn = () => !!(MK() && gateOn && MK().gate().ready());
const asWritten = q => ({ q: q.stem.replace(/\s*\[\d+\]\s*$/, ''), marks: q.max, markScheme: q.rubric || [], model: q.explanation || '' });
// no AI on this device yet: say so as the student starts their first written answer, not after they have written it.
// Once a visit. "Not now" goes straight back to the answer box, which is never locked
const offerAI = box => { markerGate(); return MK() ? MK().gate().offer(box) : Promise.resolve(); };
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('.wq:not([data-short]) textarea')) setTimeout(offerAI, 0, e.target); });   // after the browser has finished moving the focus; short answers are checked without the AI
// start the model while the student writes their first answer, so marking does not wait for it
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('.wq textarea') && markerOn()) MK().load().catch(() => { }); });
// one answer at a time: { score, via: 'ai' | 'rules' | 'keywords', reason, points: [{ hit }] }
function aiMark(card, q, answer) {
  const job = marking.then(async () => {
    if (!card.isConnected) throw new Error('left');
    // only an empty answer or a copy of the question is turned away; the AI reads everything else, short and oddly worded answers too
    const w = asWritten(q); if (['blank', 'copy'].includes(window.LocalMarker.flagOf(w, answer))) return window.LocalMarker.mark(w, answer, {});
    const hits = await MK().points({ stem: q.stem, rubric: q.rubric || [], answer });
    return { via: 'ai', score: Math.min(q.max, hits.filter(Boolean).length), reason: '', points: hits.map(hit => ({ hit })) };
  });
  marking = job.catch(() => { }); return job;
}
// the mark scheme under an answer, as ticks: hits are the points ticked, r the marker's result (none: the student marks it).
// "max 3" and "any two from" lines are notes, not points to tick.
const pointText = p => String(p).replace(/\s*;\s*$/, '');
function schemeHtml(q, hits, r) {
  const keys = r && r.via === 'keys', pts = (q.rubric || []).filter(p => !isNote(p)), missing = keys ? (q.rubric || []).filter((p, i) => !isNote(p) && !hits[i]) : [];
  const title = r && r.via === 'ai' ? 'Marked by the AI marker' : keys ? `Checked: ${Math.min(q.max, hits.filter(Boolean).length)} / ${plural(q.max, 'mark')}` : r && r.via === 'rules' ? 'No marks yet' : 'Compare your answer with the mark scheme';
  const say = r && r.via === 'ai' ? (hits.some(Boolean) ? 'The points you made are ticked. If one is wrong, change the tick and save.' : 'None of these points were found in your answer. If you did make one, tick it and save.')
    : keys ? (hits.filter(Boolean).length >= q.max ? 'Every mark is there. ' : missing.length ? `Still to make${pts.length > q.max ? ' (any of them)' : ''}: ${missing.slice(0, 3).map(p => `<q>${esc(pointText(p))}</q>`).join(', ')}. ` : '') + 'Your answer was checked for each point’s key words. If you made a point in other words, tick it and save.'
    : r && r.via === 'rules' ? esc(r.reason) : (r && r.reason ? 'The AI marker could not finish, so mark this one yourself. ' : '') + `Tick each point your answer makes, then save.${pts.length > q.max ? ` The most you can get is ${plural(q.max, 'mark')}.` : ''}`;
  const tag = i => !keys || isNote(q.rubric[i]) ? '' : hits[i] ? '<em class="rub-tag ok">Found</em>' : r.denied && r.denied[i] ? '<em class="rub-tag no">You said not</em>' : '<em class="rub-tag no">Missing</em>';
  return `<div class="wr"><div class="wr-sec"><h5>${q.levels ? (keys ? `Checked: ${plural(hits.filter(Boolean).length, 'point')} of the indicative content` : 'Compare your answer with the indicative content') : title}</h5><p class="hm-note" style="margin:0 0 8px">${q.levels ? 'This question is marked by levels: the points below are what a good answer may include. Tick the ones you made.' : say}</p><ul class="rub">${(q.rubric || []).map((p, i) => isNote(p) ? `<li class="rub-note">${esc(pointText(p))}</li>` : `<li><label><input type="checkbox" data-rp="${i}"${hits[i] ? ' checked' : ''}><span>${esc(pointText(p))} ${tag(i)}</span></label></li>`).join('')}</ul></div>${q.levels ? levelsHtml(q, keys ? r.level : null) : ''}<div class="wq-row"><button type="button" class="btn small" data-bsave>Save my mark</button><span class="rub-score"></span></div>${q.explanation ? `<details class="wr-model"><summary>Why</summary><p>${esc(q.explanation)}</p></details>` : ''}</div>`;
}
/* A question marked by levels: the level descriptions, the level the points found suggest (a guide, never the mark),
   and the student's own choice of mark, which is what is saved. */
function levelsHtml(q, g) {
  const lv = q.levels.slice().sort((a, b) => b.level - a.level), pick = g ? g.mark : null;
  const opts = [...Array(q.max + 1).keys()].reverse().map(m => { const L = lv.find(x => m >= x.marks[0] && m <= x.marks[1]); return `<option value="${m}"${m === pick ? ' selected' : ''}>${plural(m, 'mark')}${L ? ` · Level ${L.level}` : ''}</option>`; }).join('');
  return `<div class="wr-sec wr-levels"><h5>Levels</h5><ul class="rub">${lv.map(x => `<li class="rub-note"><b>Level ${x.level} (${x.marks[0]}–${x.marks[1]} marks)</b> ${esc(x.text || '')}</li>`).join('')}<li class="rub-note"><b>0 marks</b> No creditable content.</li></ul>
    <p class="hm-note" style="margin:8px 0">${g ? `A guide from the points found: <b>${g.level ? `Level ${g.level} (${g.lo}–${g.hi} marks)` : 'no level yet'}</b>, about ${plural(g.mark, 'mark')}. It is not your mark: read the levels, then choose it yourself.` : 'Read the levels, then choose your mark.'}</p>
    <label class="wr-lvpick">Your mark <select class="pr-select" data-lvmark>${pick == null ? '<option value="" selected>Choose…</option>' : ''}${opts}</select></label></div>`;
}
// draw the mark scheme under a card's answer, for the student to compare and tick
function selfMark(card, q, r) { $('.wq-result', card).innerHTML = schemeHtml(q, [], r); tally(card, q); }
// a written answer, marked at once by its points' key words (site/bmark.js) and saved; the ticks can be changed. A long
// answer is marked the same way up to its marks; one marked by levels gets a suggested level, and the student chooses
// and saves the mark. An answer that breaks a fair-play rule (blank, copied, off the topic) is sent back to be written
// again; in a mock it scores 0.
function keyCheck(card, q, mock) {
  const ta = $('textarea', card), st = $('.wq-status', card), r = keyMark(q, ta.value.trim());
  if (r.flag === 'none') { selfMark(card, q); return; }
  const zero = ['blank', 'short', 'copy', 'offtopic'].includes(r.flag);
  if (zero && !mock) { $('.wq-result', card).innerHTML = ''; st.textContent = r.reason; ta.focus(); return; }
  st.textContent = zero ? r.reason : '';
  $('.wq-result', card).innerHTML = schemeHtml(q, r.hits, { via: 'keys', denied: r.denied, level: r.level }); tally(card, q);
  if (!q.levels) $('[data-bsave]', card).click();
}
// mark a card's answer with the AI and save the mark; if the AI cannot, the student marks it. An answer that breaks a
// fair-play rule (off the topic, the question copied) is sent back to be written again; in a mock it scores 0.
async function autoMark(card, q, mock) {
  const ta = $('textarea', card), st = $('.wq-status', card), btns = $$('[data-bmark], [data-bself], [data-bkey]', card), answer = ta.value.trim();
  if (card.dataset.busy || !answer) return;
  card.dataset.busy = '1'; btns.forEach(b => { b.disabled = true; }); ta.readOnly = true; $('.wq-result', card).innerHTML = ''; st.innerHTML = '<i class="wq-spin" aria-hidden="true"></i>The AI marker is checking your answer against each mark-scheme point…';
  let r = null; try { r = await aiMark(card, q, answer); } catch (e) { r = { via: 'keywords', reason: 'failed' }; }
  delete card.dataset.busy; btns.forEach(b => { b.disabled = false; }); ta.readOnly = false; st.textContent = '';
  if (r.via === 'keywords') { if (card.isConnected) { if (canCheck(q)) keyCheck(card, q, mock); else selfMark(card, q, r); } return; }
  if (r.via === 'rules' && !mock) { st.textContent = r.reason; return; }
  $('.wq-result', card).innerHTML = schemeHtml(q, r.points.map(p => p.hit), r); tally(card, q);
  if (!q.levels) $('[data-bsave]', card).click();   // saved at once; a changed tick can be saved again (a mark by levels the student chooses)
}
function qHtml(q, n) {
  const prev = PR()[q.id], T = TOPIC[q.topicId];
  const head = q.label ? `<div class="q-top sq-part"><p class="has-n"><b>${esc(q.label)}</b> ${inline(q.stem)}</p><i>[${q.max}]</i></div>${prev && prev.score != null ? `<p class="hm-note" style="margin:-4px 0 8px">Last time: ${prev.score}/${q.max}</p>` : ''}` : `<div class="q-top"><p${n != null ? ' class="has-n"' : ''}>${n != null ? `<b>${n}.</b> ` : ''}${esc(q.stem)}</p><i>${plural(q.max, 'mark')}</i></div><p class="hm-note" style="margin:-4px 0 8px">${T ? `Topic ${T.n} · ${esc(T.name || T.title)}` : ''}${q.tier === 'supplement' ? ' · Extended' : ''}${prev && prev.score != null ? ` · Last time: ${prev.score}/${q.max}` : ''}</p>`;
  if (q.type === 'mcq') return `<div class="q bq" data-bq="${esc(q.id)}">${head}<div class="opts">${q.options.map(o => `<button type="button" data-bo="${esc(o.id)}">${esc(o.text)}</button>`).join('')}</div><div class="fb" hidden></div></div>`;
  if (q.type === 'numeric') return `<div class="q bq" data-bq="${esc(q.id)}">${head}<div class="wq-row"><input type="number" step="any" class="pr-select" aria-label="Your answer" data-bn><button type="button" class="btn small" data-bcheck>Check</button></div><div class="fb" hidden></div></div>`;
  markerGate();
  return `<div class="q bq wq panel" data-bq="${esc(q.id)}"${canCheck(q) && !isLong(q) ? ' data-short' : ''}>${head}<textarea rows="${q.max >= 4 ? 6 : 4}" placeholder="Write your answer here…" aria-label="Your answer">${esc(prev ? prev.answer || '' : '')}</textarea><div class="wq-row">${canCheck(q) ? '<button type="button" class="btn small" data-bkey>Check my answer</button>' : '<button type="button" class="btn small" data-bself>Mark it myself</button>'}<button type="button" class="btn small ghost" data-bmark>Mark with AI</button><span class="wq-status" aria-live="polite"></span></div><div class="wq-result"></div></div>`;
}
function record(q, score, answer) {
  const all = PR(); all[q.id] = { score, max: q.max, answer: answer || '', at: Date.now() }; store.set('bio.practice', all);
  // each answer is its own attempt with its own id, so a later right answer clears the mistake an earlier wrong one made
  S = loadState(); logMistakes(S, { id: 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), items: [q], marks: { [q.id]: score }, flags: [] }); saveState(S);   // wrong answers go to the Mistakes notebook
  if (score >= q.max) points(3, 'Correct practice answer', 'question:' + q.id);
}
const reviseLink = q => { const w = WHERE['q:' + q.id], l = (w && BY[subId(w[0])]) || home(BY[q.lessonId]); return l && pageId() !== l.id ? ` <a class="fb-revise" href="#${esc(l.id)}">Revise ${esc(num(l))} ${esc(l.title)} ${ARROW}</a>` : ''; };
function wirePractice(root, find) {
  root.addEventListener('click', e => {
    const card = e.target.closest('[data-bq]'); if (!card) return; const q = find(card.dataset.bq); if (!q) return; const fb = $('.fb', card);
    const o = e.target.closest('[data-bo]');
    if (o && !o.disabled) { const ok = o.dataset.bo === q.correct; $$('[data-bo]', card).forEach(b => { b.disabled = true; if (b.dataset.bo === q.correct) b.classList.add('is-right'); else if (b === o) b.classList.add('is-wrong'); }); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.explanation || '')}${ok ? '' : reviseLink(q)}`; record(q, ok ? q.max : 0); return; }
    if (e.target.closest('[data-bcheck]')) { const v = Number($('[data-bn]', card).value), ok = Number.isFinite(v) && Math.abs(v - q.correct) <= (q.tolerance || 0); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> The answer is ${esc(q.correct)}. ${esc(q.explanation || '')}${ok ? '' : reviseLink(q)}`; record(q, ok ? q.max : 0, String(v)); return; }
    const self = e.target.closest('[data-bself]'), keyed = e.target.closest('[data-bkey]');
    if (self || keyed || e.target.closest('[data-bmark]')) {
      const ta = $('textarea', card), answer = ta.value.trim(), st = $('.wq-status', card); if (!answer) { st.textContent = 'Write an answer first.'; ta.focus(); return; }
      st.textContent = '';
      if (keyed || (!self && !markerOn() && canCheck(q))) keyCheck(card, q); else if (!self && markerOn()) autoMark(card, q); else selfMark(card, q);
      return;
    }
    if (e.target.closest('[data-bsave]')) { const lvm = $('[data-lvmark]', card); if (lvm && lvm.value === '') { lvm.focus(); return; } const sc = tally(card, q); record(q, sc, $('textarea', card).value.trim()); const b = $('[data-bsave]', card); b.textContent = 'Saved ✓'; b.disabled = true; }
  });
  root.addEventListener('change', e => { const card = e.target.closest('[data-bq]'); if (card && e.target.matches('[data-rp], [data-lvmark]')) { tally(card, find(card.dataset.bq)); const b = $('[data-bsave]', card); if (b) { b.disabled = false; b.textContent = 'Save my mark'; } } });
}
// the mark: the ticked points up to the part's marks, or for a question marked by levels the mark the student chose
function tally(card, q) {
  const lv = $('[data-lvmark]', card), n = lv ? (lv.value === '' ? null : Math.min(q.max, +lv.value)) : Math.min(q.max, $$('[data-rp]:checked', card).length), el = $('.rub-score', card);
  if (el) el.innerHTML = n == null ? 'Choose your mark' : `<b>${n} / ${q.max}</b> marks`; return n == null ? 0 : n;
}

/* ---------- start screen ---------- */
let lv = null, lvTimer = 0, lvHold = 0;
function lvLabel(id, o) {
  $('#lvName').innerHTML = `<b>${esc(o.label)}</b>One big idea from the course, drawn live.`;
  $('#lvSay').textContent = o.say;
  $('#lvKey').innerHTML = o.key.map(k => `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>`).join('');
  $$('#lvChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
}
function lvCycle() { clearTimeout(lvTimer); if (!lv || lv.reduce) return; lvTimer = setTimeout(() => { if (startEl.hidden) return; if (Date.now() > lvHold) lv.next(); lvCycle(); }, 10000); }
function startShow() {
  startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; homeMore();
  if (!lv) { lv = new Life.View($('#life'), { onChange: lvLabel, light: true }); $('#lvChips').innerHTML = Life.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Life.IDEAS[k].label)}</button>`).join(''); $('#lvChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; lvHold = Date.now() + 40000; lv.set(b.dataset.v); }); lv.set('cell', true); }
  lv.start(); lvCycle();
}
function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (lv) lv.stop(); clearTimeout(lvTimer); }

/* ---------- home ---------- */
let homeBuilt = false, labAt = 0, hmQ = null;
function labMount() { const host = $('#hmFig'); if (!host) return; host.innerHTML = '<div></div>'; Models.mount(LAB[labAt][0], host.firstChild); $$('#hmLabTabs button').forEach((b, i) => b.classList.toggle('is-on', i === labAt)); }
function hmQuestion() { const pool = questions.filter(q => !q.sq && eligible(q)); hmQ = pool[Math.random() * pool.length | 0]; $('#hmQ').innerHTML = qHtml(hmQ); }
function hmTerm() { const g = GL[Math.random() * GL.length | 0], T = TOPIC[g.topicId]; $('#hmTerm').innerHTML = `<div class="call def"><span class="lbl">Definition</span><b>${esc(g.term)}</b><p>${esc(g.definition)}</p>${T ? `<p class="hm-note">Topic ${T.n} · ${esc(T.name)}</p>` : ''}</div>`; }
function homeMore() {
  const host = $('#homeMore'); if (homeBuilt) { labMount(); homeProgress(); return; } homeBuilt = true;
  host.innerHTML = `
    <section class="hm-strip" aria-label="The site in numbers">${[[topics.length, 'topics, numbered as the syllabus'], [allLessons().length, 'lessons'], [questions.length, 'practice questions'], [cardList().length, 'flashcards'], [glossary.length, 'definitions'], [LAB.length, 'simulations']].map(f => `<div><b>${Number(f[0]).toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
    <section class="hm-sec"><header><p class="kicker">Simulations</p><h2>Do not just read about it. Run the experiment.</h2><p>Change the temperature, the light or the parents' alleles and watch the result change.</p></header>
      <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a simulation">${LAB.map((l, i) => `<button type="button" data-lab="${i}">${l[1]}</button>`).join('')}</div><div id="hmFig"></div><div class="hm-row"><a class="chip" href="#simulations">All ${LAB.length} simulations ${ARROW}</a></div></section>
    <section class="hm-sec hm-two">
      <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button><a class="chip" href="#practice">All practice questions</a></div></div>
      <div class="hm-card panel"><header><p class="kicker">One definition</p><h2>Learn a key word.</h2></header><div id="hmTerm"></div><div class="hm-row"><button type="button" class="chip" data-hm="t">Another definition</button><a class="chip" href="#definitions">All definitions</a></div></div>
    </section>
    <section class="hm-sec"><header><p class="kicker">Twenty-one topics, one straight path</p><h2>Start where you are.</h2><p>Not sure where that is? <a href="#level-test">Take the Level Test</a>.</p></header><div id="hmResume"></div><div class="hm-stages" id="hmStages"></div></section>
    <footer class="hm-foot"><a href="#biology">All topics</a><a href="#films">Films</a><a href="#level-test">Level Test</a><a href="#practice">Practice</a><a href="#flashcards">Flashcards</a><a href="#simulations">Simulations</a><a href="#definitions">Definitions</a><a href="#lab">Biology Lab</a><a href="#exams">Exam centre</a><a href="#record">Your record</a><a href="../../">All Fresh subjects</a></footer>`;
  host.addEventListener('click', e => {
    const lab = e.target.closest('[data-lab]'); if (lab) { labAt = +lab.dataset.lab; Models.clear(); labMount(); return; }
    const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else hmTerm(); }
  });
  wirePractice($('#hmQ'), id => questions.find(q => q.id === id));
  labMount(); hmQuestion(); hmTerm(); homeProgress();
}
function homeProgress() {
  S = loadState(); const last = BY[S.last];
  $('#hmResume').innerHTML = last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${num(last)} · ${esc(last.title)}</b>${placeText(store, last.id) ? `<small>You are at ${placeText(store, last.id)}</small>` : ''}</div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
  $('#hmStages').innerHTML = topics.map(t => { const ls = lessonsOf(t), d = ls.filter(l => S.read[l.id]).length; return `<a class="hm-stage panel" href="#${t.id}" style="${hueOf(t)}"><b>Topic ${t.n}</b><span>${esc(t.name)}</span><div class="meter"><i style="--v:${Math.round(d / Math.max(1, ls.length) * 100)}%"></i></div><small>${plural(ls.length, 'lesson')} · ${d} done</small></a>`; }).join('');
}

/* ---------- views ---------- */
const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
function tierSwitch() { return `<span class="seg tier-seg" role="group" aria-label="Course"><button type="button" data-tier="core" class="${extended() ? '' : 'is-on'}">Core</button><button type="button" data-tier="extended" class="${extended() ? 'is-on' : ''}">Extended</button></span>`; }
// the course board, laid out like Chemistry's stage columns: the 21 topics, then practical skills and the exam papers
function vBoard() {
  document.title = 'Fresh Biology'; S = loadState();
  const done = l => S.read[l.id], half = Math.ceil(topics.length / 2);
  const col = (ts, title, sub, hue) => { const ls = ts.flatMap(lessonsOf), d = ls.filter(done).length; return `<section class="col panel" style="--hue:${hue}" aria-label="${title}"><div class="col-head"><h2>${title}</h2><p>${sub}</p></div><div class="meter"><i style="--v:${Math.round(d / Math.max(1, ls.length) * 100)}%"></i></div><div class="col-stat"><span>${plural(ts.length, 'topic')} · ${plural(ls.length, 'lesson')}</span><span>${d} done</span></div><ol>${ts.map(t => `<li><a href="#${t.id}"><b>${t.n}</b><span>${esc(t.name)}</span><i>${lessonsOf(t).length}</i></a></li>`).join('')}</ol></section>`; };
  const extra = (title, sub, hue, rows) => `<section class="col panel" style="--hue:${hue}" aria-label="${title}"><div class="col-head"><h2>${title}</h2><p>${sub}</p></div><div class="meter"><i style="--v:0%"></i></div><div class="col-stat"><span>${plural(rows.length, 'part')}</span><span></span></div><ol>${rows.map(([h, n, c], i) => `<li><a href="${h}"><b>${i + 1}</b><span>${esc(n)}</span><i>${c || ''}</i></a></li>`).join('')}</ol></section>`;
  view.innerHTML = `<div class="page"><header class="page-head"><p class="kicker">Fresh Biology</p><h1>One syllabus, one straight path.</h1><p>Pick a topic, then a lesson. Everything is numbered the way the Cambridge IGCSE Biology 0610 syllabus numbers it.</p></header>
    <div class="board">${col(topics.slice(0, half), 'Topics 1–' + half, 'Cambridge IGCSE 0610 · Core and Extended', 'var(--ch0)')}${col(topics.slice(half), 'Topics ' + (half + 1) + '–' + topics.length, 'Cambridge IGCSE 0610 · Core and Extended', 'var(--ch2)')}
      ${extra('Practical skills', 'Paper 5 practical test · Paper 6 alternative to practical', 'var(--ch3)', [...BioLab.list.map(x => ['#lab/' + x.id, x.title, 'Topic ' + TOPIC[x.topic].n]), ['#practicals', 'Paper 6 question bank', '']])}
      ${extra('Exam papers', 'The six Cambridge 0610 papers', 'var(--ch5)', papers.map(pp => ['#exams', pp.title, pp.marks + ' marks']))}</div>
    <section class="qr" id="quick" aria-label="Quick revision notes"><header class="qr-head"><div><p class="kicker">Quick revision notes</p><h2>Every subtopic, the facts you need.</h2><p>Short, exam-ready points for each of the ${Object.keys(SUBS()).length || 61} syllabus subtopics, in syllabus order. ${extended() ? 'Extended points are marked.' : 'Showing Core points: switch to Extended for the Supplement points.'}</p></div><div class="qr-tools"><input type="search" id="qrFind" placeholder="Find a fact or key word" aria-label="Search the quick revision notes"><button type="button" class="chip" data-qr="open">Open all</button><button type="button" class="chip" data-qr="close">Close all</button><button type="button" class="chip" data-qr="print">Print</button></div></header><div class="qr-list" id="qrList"><p class="qr-wait">Loading the notes…</p></div></section>
    <div class="toolrow"><a class="toolcard panel" href="#start"><b>Biology home</b><span>A simulation, a question and a definition, on one page.</span></a><a class="toolcard panel" href="#level-test"><b>Level Test</b><span>One question from each topic. Find out where to start.</span></a><a class="toolcard panel" href="#definitions"><b>Definitions</b><span>Every definition in the course, in one searchable list.</span></a><a class="toolcard panel" href="#lab"><b>Biology Lab</b><span>Virtual investigations for Papers 5 and 6.</span></a></div></div>`;
  quickFill();
  if (!store.get('bio.leveltold', false)) { store.set('bio.leveltold', true); levelPrompt(); }
}
/* ---------- quick revision notes: one card per syllabus subtopic (site/quick/tNN.json) ---------- */
const QUICK = {}; let quickLoad = null;
const SUBS = () => SUBTOPICS || {};
const TOPIC_N = sub => (topics.find(t => String(t.n) === sub.split('.')[0]) || {}).id;
function quickLessons(sub) { const out = []; for (const o of SYLLABUS.filter(o => o.id.startsWith(sub + '.'))) for (const id of ((EXTRA2[TOPIC_N(sub)] || {}).objectives || {})[o.id] || []) if (BY[id] && eligible(BY[id]) && !out.includes(id)) out.push(id); return out.slice(0, 3); }
function quickCard(sub, q, t) {
  const pts = (q.points || []).filter(p => extended() || p.tier !== 'supplement'); if (!pts.length) return '';
  const terms = (q.terms || []).slice().sort((x, y) => y.length - x.length), used = new Set();
  const mark = txt => { let h = esc(txt); for (const w of terms) { if (used.has(w.toLowerCase())) continue; const re = new RegExp(`(^|[^\\w>])(${reEsc(esc(w))})(?![\\w<])`, 'i'); if (re.test(h)) { h = h.replace(re, '$1<strong>$2</strong>'); used.add(w.toLowerCase()); } } return h; };
  const ls = quickLessons(sub);
  return `<article class="qr-card" data-qtext="${esc(((SUBS()[sub] || '') + ' ' + pts.map(p => p.t).join(' ') + ' ' + (q.terms || []).join(' ')).toLowerCase())}"><header><span class="qr-code">${esc(sub)}</span><h3>${esc(SUBS()[sub] || 'Subtopic ' + sub)}</h3></header><ul>${pts.map(p => `<li${p.tier === 'supplement' ? ' class="ext"' : ''}>${mark(p.t)}${p.tier === 'supplement' ? ' <span class="code-chip ext">Extended</span>' : ''}</li>`).join('')}</ul>${q.watch ? `<p class="qr-watch"><b>Watch out</b>${esc(q.watch)}</p>` : ''}<footer>${ls.map(id => `<a href="#${id}">${esc(BY[id].title)}</a>`).join('')}<a class="qr-go" href="#practice" data-prtopic="${t.id}">Practise ${ARROW}</a></footer></article>`;
}
function quickFill() {
  const host = $('#qrList'); if (!host) return;
  if (!quickLoad) quickLoad = Promise.all(topics.map(t => fetch(`site/quick/${t.id}.json?v=1`).then(r => r.ok ? r.json() : null).then(d => { if (d && d.topic === t.id) QUICK[t.id] = d; }).catch(() => { })));
  quickLoad.then(() => {
    if (!document.body.contains(host)) return;
    const open = store.get('bio.qr.open', []);
    host.innerHTML = topics.map(t => { const d = QUICK[t.id]; if (!d) return ''; const subs = Object.keys(SUBS()).filter(k => k.split('.')[0] === String(t.n)); const cards = subs.map(k => d.subtopics && d.subtopics[k] ? quickCard(k, d.subtopics[k], t) : '').filter(Boolean); if (!cards.length) return ''; const n = cards.join('').split('<li').length - 1;
      return `<details class="qr-topic" data-t="${t.id}" style="${hueOf(t)}"${open.includes(t.id) ? ' open' : ''}><summary><b>${t.n}</b><span>${esc(t.name)}</span><i>${plural(cards.length, 'subtopic')} · ${plural(n, 'point')}</i></summary><div class="qr-grid">${cards.join('')}</div></details>`; }).join('') || '<p class="qr-wait">The quick notes could not be loaded. Check your connection and reload.</p>';
    host.addEventListener('toggle', e => { if (!e.target.classList || !e.target.classList.contains('qr-topic')) return; store.set('bio.qr.open', $$('.qr-topic[open]', host).map(x => x.dataset.t)); }, true);
    const sec = $('#quick'), find = $('#qrFind');
    sec.addEventListener('click', e => { const b = e.target.closest('[data-qr]'); if (!b) return; const k = b.dataset.qr; if (k === 'print') { $$('.qr-topic', host).forEach(d => d.open = true); setTimeout(() => window.print(), 60); return; } $$('.qr-topic', host).forEach(d => d.open = k === 'open'); store.set('bio.qr.open', k === 'open' ? topics.map(t => t.id) : []); });
    find.addEventListener('input', () => { const q = find.value.trim().toLowerCase(); $$('.qr-topic', host).forEach(d => { let any = false; $$('.qr-card', d).forEach(c => { const hit = !q || c.dataset.qtext.includes(q); c.hidden = !hit; any = any || hit; }); d.hidden = !any; if (q && any) d.open = true; }); });
  });
}
function levelPrompt() {
  const d = document.createElement('div'); d.className = 'lvl-pop'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Find your level');
  d.innerHTML = `<div class="panel"><button type="button" class="kt-x" data-x aria-label="Close">×</button><p class="kicker">New here?</p><h2>Find your level in ${topics.length} questions.</h2><p>One question from each topic of the syllabus. It tells you which topics you know and which to start with.</p><div class="hm-row"><a class="btn" href="#level-test" data-x>Take the Level Test ${ARROW}</a><button type="button" class="btn ghost" data-x>Maybe later</button></div><p class="hm-note">You can find it any time on the home screen.</p></div>`;
  // a real dialog: Freshly's hello waits while it is open, Escape closes it, and it never follows the student to another page
  d.setAttribute('aria-modal', 'true');
  const back = document.activeElement, close = () => { if (!d.isConnected) return; d.remove(); removeEventListener('hashchange', close); document.removeEventListener('keydown', esc); if (back && back.focus && location.hash === '#biology') back.focus({ preventScroll: true }); };
  const esc = e => { if (e.key === 'Escape') close(); };
  document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) close(); });
  addEventListener('hashchange', close); document.addEventListener('keydown', esc);
  const first = d.querySelector('.btn'); if (first) first.focus({ preventScroll: true });
}
// a topic: its lessons as numbered cards, the way Chemistry shows a topic's lectures
function vTopic(t) {
  document.title = `${t.name} · Fresh Biology`; S = loadState(); const k = topics.indexOf(t), prev = topics[k - 1], next = topics[k + 1], ls = lessonsOf(t);
  const nConcepts = ls.reduce((a, l) => a + 1 + secsOf(l).length + moreOf(l).length, 0);
  view.innerHTML = `<div class="page" style="${hueOf(t)}">${crumbs([['#biology', 'Biology'], ['', 'Topic ' + t.n]])}<header class="page-head"><p class="kicker">0610 · Topic ${t.n}</p><h1>${esc(t.name)}</h1><p>${plural(ls.length, 'lesson')} and ${plural(nConcepts, 'concept')}. Work through them in order.</p></header>
    ${filmOf(t) ? '<div id="topicFilm" class="topic-film"></div>' : ''}
    <div class="cards">${ls.map(l => { const qn = qsOf(l).length, sc = secsOf(l); return `<a class="lcard panel" href="#${l.id}"><div class="lcard-top"><b>${num(l)}</b>${S.read[l.id] ? `<span class="tick is-done">${TICK}</span>` : modelsFor(l).length ? '<span class="live-dot">Live</span>' : l.tier === 'supplement' ? '<span class="code-chip ext">Extended</span>' : ''}</div><h3>${esc(l.title)}</h3><p>${esc(firstSentence(l.body))}</p>${sc.length ? `<ul>${sc.slice(0, 4).map(x => `<li>${esc(x[0])}</li>`).join('')}</ul>` : ''}<div class="lcard-foot">${!S.read[l.id] && placeText(store, l.id) ? `<span class="at-part">You are at ${placeText(store, l.id)}</span>` : ''}<span>${(l.minutes || 5) + moreOf(l).length * 2} min read</span><span>${plural(1 + sc.length + moreOf(l).length, 'concept')}</span><span>${plural(qn, 'question')}</span></div></a>`; }).join('')}</div>
    <div class="hm-row" style="margin-top:14px"><a class="chip" href="#practice" data-prtopic="${t.id}">Practise Topic ${t.n} ${ARROW}</a><a class="chip" href="#flashcards" data-fctopic="${t.id}">Topic ${t.n} flashcards</a></div>
    <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.id}"><small>Topic ${prev.n}</small><b>${esc(prev.name)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Topic ${next.n}</small><b>${esc(next.name)}</b></a>` : '<span></span>'}</nav></div>`;
  mountFilm($('#topicFilm'), t);
}

// films: one per topic
function vFilms() {
  document.title = 'Films · Fresh Biology';
  // a film shared by two lessons of a topic is listed once, under the first
  const lessonFilms = t => { const seen = new Set(); return lessonsOf(t).flatMap(l => filmsOfLesson(l).map((f, k) => ({ l, f, k }))).filter(x => !seen.has(x.f.title) && seen.add(x.f.title)); };
  const ts = topics.filter(t => filmOf(t) || subFilms(t).length || lessonFilms(t).length), nSub = ts.reduce((a, t) => a + subFilms(t).length, 0), subTs = ts.filter(t => subFilms(t).length).map(t => t.n);
  const tList = ns => ns.length > 1 ? `Topics ${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}` : `Topic ${ns[0]}`;
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Films']])}<header class="page-head"><h1>Films</h1><p>${(() => { const n = ts.reduce((a, t) => a + (filmOf(t) ? 1 : 0) + lessonFilms(t).length, 0); return n ? `${plural(n, 'short narrated film')} across the 21 syllabus topics${nSub ? `, and ${plural(nSub, 'subtopic video')}, ${subTs.length >= topics.length ? 'one for every syllabus subtopic' : `each on one syllabus subtopic (so far for ${tList(subTs)}; the other topics' subtopic videos are still being made)`}` : ''}. They are read aloud by your device's own voice (none is recorded yet), and the captions are real text with the full script underneath, so every film works without sound. Only one plays at a time.` : 'The films are on their way.'; })()}</p></header>${ts.length > 3 ? `<div class="filterbar film-jump"><select class="pr-select" id="filmJump" aria-label="Jump to a topic's films"><option value="">Jump to a topic…</option>${ts.map(t => `<option value="${t.id}">Topic ${t.n} · ${esc(t.name)}</option>`).join('')}</select></div>` : ''}${ts.map(t => `<section class="film-topic" id="films-${t.id}"><h2><a href="#${t.id}">Topic ${t.n} · ${esc(t.name)}</a></h2>${subFilms(t).length ? `<h3 class="film-sub-h">Subtopic videos</h3><div class="films-grid film-subs">${subFilms(t).map((f, k) => `<div><div data-sfilm="${t.id}|${k}"></div><p class="hm-note" style="margin-top:8px">${f.lessonId && BY[f.lessonId] ? `<a href="#${f.lessonId}">Lesson: ${esc(BY[f.lessonId].title)}</a>` : ''}</p></div>`).join('')}</div><h3 class="film-sub-h">More films</h3>` : ''}<div class="films-grid">${filmOf(t) ? `<div><div data-tfilm="${t.id}"></div><p class="hm-note" style="margin-top:8px">The whole topic</p></div>` : ''}${lessonFilms(t).map(({ l, k }) => `<div><div data-lfilm="${l.id}|${k}"></div><p class="hm-note" style="margin-top:8px"><a href="#${l.id}">${num(l)} ${esc(l.title)}</a></p></div>`).join('')}</div></section>`).join('')}</div>`;
  const mountOne = el => { if (el.dataset.on) return; el.dataset.on = '1';
    if (el.dataset.tfilm) { const t = TOPIC[el.dataset.tfilm], f = filmOf(t), v = BioFilms.VOICED[t.id]; cleanups.push(BioFilms.mount(el, f, v ? { voice: v, base: `audio/${t.id}/` } : {})); }
    else if (el.dataset.lfilm) { const [lid, k] = el.dataset.lfilm.split('|'); cleanups.push(BioFilms.mount(el, filmsOfLesson(BY[lid])[+k])); }
    else { const [tid, k] = el.dataset.sfilm.split('|'); cleanups.push(BioFilms.mount(el, subFilms(TOPIC[tid])[+k])); } };
  const all = $$('[data-tfilm], [data-lfilm], [data-sfilm]', view);
  if (window.IntersectionObserver) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); mountOne(e.target); } }), { rootMargin: '900px 0px' }); all.forEach(el => io.observe(el)); cleanups.push(() => io.disconnect()); } else all.forEach(mountOne);
  const pick = $('#filmJump'); if (pick) pick.addEventListener('change', () => { const sec = document.getElementById('films-' + pick.value); if (sec) { all.filter(el => sec.contains(el)).forEach(mountOne); requestAnimationFrame(() => sec.scrollIntoView({ block: 'start', behavior: 'instant' })); } });
}

// the Biology Lab: the 0610 practicals as interactive investigations
function vLab() {
  document.title = 'Biology Lab · Fresh Biology';
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Biology Lab']])}<header class="page-head"><p class="kicker">Virtual practicals · Papers 5 and 6</p><h1>Biology Lab</h1><p>The key Cambridge 0610 practicals. Sort the variables, follow the method, control the apparatus, take your own readings, then graph them and draw a conclusion. Results are simulated with realistic variation.</p></header>
    <div class="cards">${BioLab.list.map(x => { const t = TOPIC[x.topic], n = (() => { try { return JSON.parse(localStorage.getItem('bio.lab.' + x.id) || '[]').length; } catch (e) { return 0; } })(); return `<a class="lcard panel" href="#lab/${x.id}" style="${hueOf(t)}"><div class="lcard-top"><b>${t.n}</b><span class="live-dot">Lab</span></div><h3>${esc(x.title)}</h3><p>${esc(x.aim)}</p><ul><li>Topic ${t.n} · ${esc(t.name)}</li><li>${esc(x.paper)}</li></ul><div class="lcard-foot"><span>${x.method.length} steps</span><span>${plural(n, 'reading')} taken</span><span>${x.graph ? 'Graph' : 'Observation'}</span></div></a>`; }).join('')}</div>
    <div class="toolrow" style="margin-top:18px"><a class="toolcard panel" href="#practicals"><b>Practical revision hub</b><span>The full experiment library, practical skills, Paper 6 question bank and timed mocks.</span></a><a class="toolcard panel" href="#diagrams"><b>Biological drawing</b><span>Label the key diagrams, then check yourself.</span></a></div></div>`;
}
function vLabOne(id) {
  const x = BioLab.list.find(y => y.id === id); if (!x) return vLab(); const t = TOPIC[x.topic], k = BioLab.list.indexOf(x), prev = BioLab.list[k - 1], next = BioLab.list[k + 1];
  document.title = `${x.title} · Biology Lab`;
  view.innerHTML = `<div class="page" style="${hueOf(t)}">${crumbs([['#biology', 'Biology'], ['#lab', 'Biology Lab'], ['', x.title]])}<header class="page-head"><p class="kicker">Practical · Topic ${t.n} ${esc(t.name)} · ${esc(x.paper)}</p><h1>${esc(x.title)}</h1></header><div id="labHost"></div>
    <nav class="lect-nav" aria-label="Practicals">${prev ? `<a href="#lab/${prev.id}"><small>Previous practical</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#lab/${next.id}"><small>Next practical</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></div>`;
  BioLab.mount($('#labHost'), id, points);
}

// the Level Test: one question from each topic, then a list of what to start with
function vLevel() {
  document.title = 'Level Test · Fresh Biology';
  const Q = topics.map(t => { const pool = questions.filter(q => q.topicId === t.id && q.type === 'mcq' && q.tier !== 'supplement'); return pool[Math.random() * pool.length | 0]; }).filter(Boolean);
  const got = {};
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Level Test']])}<header class="page-head"><p class="kicker">Level Test</p><h1>Find your level.</h1><p>One question from each of the ${topics.length} topics. Answer them all, then see which topics to start with.</p></header><div class="quiz" id="lvlQs">${Q.map((q, i) => qHtml(q, i + 1)).join('')}</div><div id="lvlOut"></div></div>`;
  wirePractice($('#lvlQs'), id => Q.find(q => q.id === id));
  $('#lvlQs').addEventListener('click', e => { const o = e.target.closest('[data-bo]'); if (!o) return; const card = o.closest('[data-bq]'), q = Q.find(x => x.id === card.dataset.bq); got[q.topicId] = o.dataset.bo === q.correct; if (Object.keys(got).length === Q.length) result(); });
  function result() {
    const miss = topics.filter(t => got[t.id] === false), score = Object.values(got).filter(Boolean).length;
    $('#lvlOut').innerHTML = `<section class="block panel lvl-out"><h2>${score} / ${Q.length}</h2><p class="sub">${miss.length ? 'Start with these topics:' : 'Every topic answered correctly. Try the Extended questions in Practice.'}</p>${miss.length ? `<div class="hm-stages">${miss.map(t => `<a class="hm-stage panel" href="#${t.id}" style="${hueOf(t)}"><b>Topic ${t.n}</b><span>${esc(t.name)}</span></a>`).join('')}</div>` : ''}</section>`;
    $('#lvlOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

let CUR = null, cleanups = [];
function deckHtml(cards) { return cards.length ? `<div class="mini-deck" data-deck><button type="button" class="fc" data-flip><div class="fc-in"><div class="fc-face fc-front"><span class="fc-meta">Flashcard</span><b></b></div><div class="fc-face fc-back"><span class="fc-meta">Answer</span><span></span></div></div></button><div class="fc-ctl"><button type="button" class="chip" data-deckmove="-1">← Back</button><span class="fc-count"></span><button type="button" class="chip" data-deckmove="1">Next →</button></div></div>` : ''; }
function deckWire(root, cards) {
  const d = $('[data-deck]', root); if (!d) return; let at = 0;
  const show = () => { $('.fc', d).classList.remove('is-flip'); $('.fc-front b', d).textContent = cards[at][0]; setTimeout(() => { $('.fc-back span:last-child', d).textContent = cards[at][1]; }, 120); $('.fc-count', d).textContent = `${at + 1} of ${cards.length}`; };
  d.addEventListener('click', e => { if (e.target.closest('[data-flip]')) { $('.fc', d).classList.toggle('is-flip'); return; } const m = e.target.closest('[data-deckmove]'); if (m) { at = (at + +m.dataset.deckmove + cards.length) % cards.length; show(); } });
  show();
}
function tableHtml(tb) { return `<figure class="bio-table${tb.headers.length >= 3 ? ' is-wide' : ''}"><figcaption><b>${esc(tb.title)}</b>${tb.tier === 'supplement' ? ' <span class="code-chip ext">Extended</span>' : ''}</figcaption><div class="scroll"><table><thead><tr>${tb.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-th="${esc(tb.headers[i] || '')}">${withTerms(String(c), '', new Set())}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${tb.note ? `<p class="hm-note">${esc(tb.note)}</p>` : ''}</figure>`; }
// where each diagram goes in a lesson's notes: after the section that shares most of its words (a heading counts three
// times), and, when it shares none, spread evenly through the notes, so the drawings sit between the text they show
const FIG_STOP = new Set('with that this from they them their have which into over than then when what where these those also each other some such only more most very been being were your about between diagram drawn shows labelled label'.split(' '));
const figWords = s => (String(s).replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-z]{4,}/g) || []).map(w => w.replace(/(ies|es|s)$/, ''));
function placeFigs(secs, texts) {
  const S = secs.map(z => ({ h: new Set(figWords(z.h)), b: new Set(figWords(z.html)) })), out = [], loose = [];
  texts.forEach((tx, j) => {
    const ws = [...new Set(figWords(tx))].filter(w => !FIG_STOP.has(w));
    let best = -1, top = 0;
    S.forEach((z, i) => { const sc = ws.reduce((a, w) => a + (z.h.has(w) ? 3 : 0) + (z.b.has(w) ? 1 : 0), 0); if (sc > top) { top = sc; best = i; } });
    out[j] = best; if (best < 0) loose.push(j);
  });
  loose.forEach((j, k) => { out[j] = Math.min(secs.length - 1, Math.floor((k + 0.5) * secs.length / loose.length)); });
  return out;
}
function diagramHtml(dg, i) {
  const head = `<figcaption><b>${esc(dg.title)}</b>${dg.tier === 'supplement' ? ' <span class="code-chip ext">Extended</span>' : ''}<span>${esc(dg.caption || '')}</span></figcaption>`;
  if (dg.kind === 'gis') { let h = ''; try { h = renderLessonVisual('gis:' + dg.key); } catch (e) { } return h ? `<figure class="bio-fig gis-fig">${h}${head}</figure>` : ''; }
  if (dg.kind === 'parts') return `<figure class="bio-dgm parts-dgm">${head}<div class="parts">${(dg.items || []).map(([a, b], k) => `<div class="part" style="--k:${k}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></figure>`;
  return `<figure class="bio-dgm"><canvas data-still="${i}" role="img" aria-label="${esc(dg.title)}: ${esc(dg.caption || '')}"></canvas>${head}</figure>`;
}
// a lesson's place in its topic, with previous and next, at the top of the sheet
function pager(prev, next, nextT, t, k, n) {
  const chev = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const side = (x, rel, label) => x ? `<a class="lp-${rel}" href="#${x.id}" rel="${rel}">${rel === 'prev' ? chev('M15 6l-6 6 6 6') : ''}<span><small>${esc(label)}</small>${esc(x.topicId ? num(x) + ' ' + x.title : 'Topic ' + x.n + ' ' + x.name)}</span>${rel === 'next' ? chev('M9 6l6 6-6 6') : ''}</a>` : `<span class="lp-${rel} is-off" aria-hidden="true"></span>`;
  return `<nav class="lesson-pager" aria-label="Lessons in Topic ${t.n}">${side(prev, 'prev', 'Previous')}<a class="lp-mid" href="#${t.id}">${k >= 0 ? `Lesson ${k + 1} of ${n}` : 'Extended lesson'}<small>Topic ${t.n}</small></a>${side(next || nextT, 'next', next ? 'Next' : 'Next topic')}</nav>`;
}
function vLesson(l) {
  S = loadState(); S.last = l.id; saveState(S);
  const t = TOPIC[l.topicId], ls = lessonsOf(t), k = ls.indexOf(l), prev = ls[k - 1] || null, next = ls[k + 1] || null, nextT = topics[topics.indexOf(t) + 1];
  document.title = `${l.title} · Fresh Biology`;
  const secs = secsOf(l), qs = qsOf(l), kw = keyWords(l), lcards = bioCards.filter(c => c.lessonId === l.id && eligible(c)).map(c => [c.front, c.back]);
  const used = new Set(kw.map(g => g.term.toLowerCase()));
  const more = moreOf(l), first = ls[0] === l && filmOf(t), tables = tablesOf(l), diags = diagramsOf(l), objs = objsOf(l), lfilms = [...subFilmsOfLesson(l), ...filmsOfLesson(l)];
  KW = kwOf(l); const artKeys = ART_MAP[l.id] || [], lv = visualOf(l);
  const names = [objs.length && 'What the syllabus says', kw.length && 'The key words', secs.length || more.length ? 'The idea' : 'Notes', ...secs.map(x => x[0]), ...more.map(x => x.h), (lv || diags.length || artKeys.length) && 'Diagrams', tables.length && 'Summary tables'].filter(Boolean);
  let n = 0; const H = s => `<h2 id="sec-${++n}" data-secno="${n}"><i>${n}</i><span>${esc(s)}</span></h2>`;
  const done = !!S.read[l.id], mods = modelsFor(l);
  let visual = ''; try { visual = lv ? renderLessonVisual(lv) : ''; } catch (e) { visual = ''; }
  view.innerHTML = `<div class="lecture" style="${hueOf(t)}"><aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>Topic ${t.n}</h4>${ls.map(x => `<a href="#${x.id}" class="${x === l ? 'is-on' : ''}${S.read[x.id] ? ' is-done' : ''}"><b>${num(x)}</b><span>${esc(x.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${t.id}" style="grid-template-columns:1fr">Topic ${t.n} overview</a><a href="#biology" style="grid-template-columns:1fr">All topics</a></div></aside>
    <article class="sheet">${crumbs([['#biology', 'Biology'], ['#' + t.id, t.n + ' ' + t.name], ['', num(l)]])}${pager(prev, next, nextT, t, k, ls.length)}${eligible(l) ? '' : `<p class="tier-note" role="note"><b>Extended lesson.</b> You are on the Core course, so this lesson is not in your list. <button type="button" class="chip" data-tier="extended">Switch to Extended</button></p>`}
    <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">0610 ${num(l)}</span>${l.tier === 'supplement' ? '<span class="code-chip ext">Extended</span>' : ''}${(l.refs || []).map(r => `<span class="code-chip">${esc(r)}</span>`).join('')}<span>${l.minutes + more.length * 2 || 5} min read</span><span>${plural(1 + secs.length + more.length, 'concept')}</span><span>${plural(qs.length, 'question')}</span>${first || lfilms.length ? `<span class="film-dot">${plural((first ? 1 : 0) + lfilms.length, 'film')}</span>` : ''}${objs.length ? `<span>${plural(objs.length, 'syllabus point')}</span>` : ''}${mods.length ? '<span class="live-dot">Live</span>' : ''}</div><h1>${esc(l.title)}</h1><div class="first-look"><span class="lbl">First look</span>${esc(l.summary && l.summary.length ? l.summary.join(' ') : l.body)}</div></header>
    <div class="sec-chips" role="group" aria-label="Jump to a section">${names.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(s)}</button>`).join('')}</div>
    ${first || lfilms.length ? '<div id="lessonFilm" class="lesson-films"></div>' : ''}${mods.map(m => `<div class="fig" data-fig="${m}"></div>`).join('')}
    <div class="notes">
      ${objs.length ? `${H('What the syllabus says')}<div class="syl-box">${objs.map(o => `<div class="syl-obj"><span class="syl-id">${esc(o.id)}</span><span class="syl-tier ${o.tier}">${o.tier === 'core' ? 'Core' : 'Supplement'}</span><p>${esc(o.text)}</p></div>`).join('')}<p class="hm-note">From the Cambridge IGCSE Biology 0610 syllabus for 2026–2028. <a href="#coverage">See every objective</a>.</p></div>` : ''}
      ${kw.length ? `${H('The key words')}${kw.map(g => `<div class="call def"><span class="lbl">Definition</span><b>${esc(g.term)}</b><p>${esc(g.definition)}</p></div>`).join('')}` : ''}
      ${H(secs.length ? 'The idea' : 'Notes')}<p>${withTerms(l.body, t.id, used)}</p>
      ${secs.map(([title, body, tier]) => `${H(title)}${tier === 'supplement' ? '<p class="sub-codes">Extended</p>' : ''}<p>${withTerms(body, t.id, used)}</p>`).join('')}
      ${more.map(x => `${H(x.h)}${x.tier === 'supplement' ? '<p class="sub-codes">Extended</p>' : ''}${[].concat(x.p || []).map(pp => `<p>${withTerms(pp, t.id, used)}</p>`).join('')}`).join('')}
      ${visual || diags.length || artKeys.length ? `${H('Diagrams')}${artKeys.length ? `<div class="bio-art-host" data-art aria-busy="true"><p class="hm-note">Loading the diagrams…</p></div>` : ''}${visual ? `<div class="bio-fig">${visual}</div>` : ''}${diags.map((dg, i) => diagramHtml(dg, i)).join('')}` : ''}
      ${tables.length ? `${H('Summary tables')}${tables.map(tableHtml).join('')}` : ''}
    </div>
    ${BioLab.list.filter(x => x.topic === t.id).map(x => `<a class="lab-link panel" href="#lab/${x.id}"><span class="live-dot">Practical</span><b>${esc(x.title)}</b><span>${esc(x.aim)}</span></a>`).join('')}
    ${l.mistakes && l.mistakes.length ? `<section class="block"><h2>Watch out</h2><div class="call warn">${l.mistakes.map(x => `<p>${esc(x)}</p>`).join('')}</div></section>` : ''}
    <section class="block"><h2>What earns the marks <a class="chip" href="#practice" data-prtopic="${t.id}">Test yourself</a></h2>${l.tips && l.tips.length ? `<div class="call exam"><span class="lbl">${l.school ? 'What the mark scheme wants' : 'Exam focus'}</span><ul>${l.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '<p class="sub">Use precise biological vocabulary, and explain the mechanism when the question asks why or how.</p>'}
      ${qs.length ? `<div class="quiz" id="lessonQs">${qs.map((q, i) => qHtml(q, i + 1)).join('')}</div>` : `<p class="sub">This lesson has no questions of its own yet. <a href="#practice" data-prtopic="${t.id}">Practise Topic ${t.n}</a>.</p>`}</section>
    ${lcards.length ? `<section class="block"><h2>Check yourself</h2><p class="sub">Say the answer out loud, then flip the card. Rate cards in <a href="#flashcards">Flashcards</a> to track your progress.</p>${deckHtml(lcards)}</section>` : ''}
    <section class="block"><h2>Your notes</h2><p class="sub">Private to this device.</p><textarea class="bio-notes" id="bioNotes" rows="4" aria-label="Your notes">${esc(S.notes[l.id] || '')}</textarea></section>
    <div class="done-row"><p>${done ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${done ? ' ghost' : ''}" data-act="done">${done ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
    <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}" rel="prev"><small>Previous · ${num(prev)}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}" rel="next"><small>Next · ${num(next)}</small><b>${esc(next.title)}</b></a>` : nextT ? `<a href="#${nextT.id}"><small>Next topic · ${nextT.n}</small><b>${esc(nextT.name)}</b></a>` : '<span></span>'}</nav></article>
    <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${names.map((s, i) => `<a href="#${l.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(s)}</span></a>`).join('')}</div></aside></div>`;
  CUR = { l };
  // the lesson list scrolls itself to this lesson, so "where am I" is visible straight away
  requestAnimationFrame(() => { const on = $('.rail.side a.is-on', view), box = on && on.closest('.rail'); if (box && box.scrollHeight > box.clientHeight) box.scrollTop = Math.max(0, on.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - box.clientHeight / 3); });
  if (first) mountFilm($('#lessonFilm'), t);
  lfilms.forEach(f => { const el = document.createElement('div'); $('#lessonFilm').append(el); cleanups.push(BioFilms.mount(el, f)); });
  $$('[data-still]', view).forEach(cv => { cv._scene = diags[+cv.dataset.still]; cleanups.push(BioFilms.still(cv, cv._scene)); });
  deckWire(view, lcards);
  $$('[data-fig]', view).forEach(el => Models.mount(el.dataset.fig, el));
  if (artKeys.length) { const host = $('[data-art]', view); import('./art/index.js?v=1').then(m => m.fill(host, l.id)).then(() => host.removeAttribute('aria-busy'), () => { host.hidden = true; }); }
  if ($('#lessonQs')) wirePractice($('#lessonQs'), id => qs.find(q => q.id === id));
  let nt = 0; $('#bioNotes').addEventListener('input', e => { clearTimeout(nt); nt = setTimeout(() => { S = loadState(); S.notes[l.id] = e.target.value; saveState(S); }, 400); });
  if (window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: '-80px 0px -70% 0px' }); $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
}

function vPractice() {
  document.title = 'Exam practice · Fresh Biology';
  const P = Object.assign({ topic: '', type: 'sq' }, store.get('bio.pr', {}));
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Exam practice']])}<header class="page-head"><p class="kicker">Cambridge IGCSE Biology 0610</p><h1>Exam practice</h1><p>Every practice question, in one place. Multiple choice marks itself; for written answers, compare yours with the mark scheme and tick your points, or let an AI on your own device mark it. Anything you get wrong goes into your <a href="#mistakes">mistakes notebook</a>.</p></header>
    <div class="quiz-top pr-top"><select class="pr-select" id="prTopic" aria-label="Topic"><option value="">All topics</option>${topics.map(t => `<option value="${t.id}"${t.id === P.topic ? ' selected' : ''}>${t.n} · ${esc(t.name)}</option>`).join('')}</select><span class="seg" id="prType">${[['sq', 'Exam-style'], ['', 'All short'], ['mcq', 'Multiple choice'], ['written', 'Written']].map(([v, n]) => `<button type="button" data-v="${v}" class="${v === P.type ? 'is-on' : ''}">${n}</button>`).join('')}</span><span class="quiz-score" id="prCount"></span>${tierSwitch()}</div>
    <div class="quiz" id="prList"></div><div class="hm-row pr-more-row"><button type="button" class="btn ghost small" id="prMore" hidden>Show more questions</button></div><div class="hm-row"><a class="chip" href="#exams">Mini mock papers ${ARROW}</a><a class="chip" href="#practicals">Practical skills ${ARROW}</a></div></div>`;
  const draw = () => { store.set('bio.pr', P);
    if (P.type === 'sq') {   // structured questions, set out as on Papers 3 and 4
      const host = $('#prList'), ts = P.topic ? [P.topic] : topics.map(t => t.id); $('#prMore').hidden = true; prMore = () => { };
      host.innerHTML = '<p class="def-wait">Loading the questions…</p>';
      loadSubs(ts).then(() => { if (P.type !== 'sq' || !document.body.contains(host)) return; const list = ts.flatMap(t => sqOf(SUBD[t])), done = PR(), parts = list.flatMap(q => (q.parts || []).length), n = list.reduce((a, q) => a + sqMarks(q), 0);
        $('#prCount').innerHTML = `${plural(list.length, 'question')} · ${n} marks · <b>${[...SQP.keys()].filter(id => done[id] && ts.includes(id.split('-')[1])).length}</b> parts answered`;
        host.innerHTML = list.length ? '<div class="sq-list"></div>' : '<p class="def-wait">No questions match.</p>'; let shown = 0;
        // six at a time: each one has figures and several answer boxes
        prMore = () => { const box = $('.sq-list', host); if (!box) return; const next = list.slice(shown, shown + 6), tmp = document.createElement('div'); tmp.innerHTML = sqBlock(next, shown); fillArt(tmp, artGet).catch(() => { }); box.append(...tmp.children); shown += next.length; const b = $('#prMore'); b.hidden = shown >= list.length; b.textContent = `Show more questions (${list.length - shown} left)`; };
        prMore(); });
      return;
    }
    const list = questions.filter(q => !q.sq && eligible(q) && (!P.topic || q.topicId === P.topic) && (!P.type || (P.type === 'written' ? q.type !== 'mcq' : q.type === 'mcq'))), done = PR();
    $('#prCount').innerHTML = `${list.length} questions · <b>${list.filter(q => done[q.id]).length}</b> answered`; const host = $('#prList'); let shown = 0;
    const more = () => { const next = list.slice(shown, shown + 25); host.insertAdjacentHTML('beforeend', next.map((q, i) => qHtml(q, shown + i + 1)).join('')); shown += next.length; const b = $('#prMore'); if (b) { b.hidden = shown >= list.length; b.textContent = `Show more questions (${list.length - shown} left)`; } };
    host.innerHTML = list.length ? '' : '<p class="def-wait">No questions match.</p>'; more(); prMore = more; };
  let prMore = () => { };
  $('#prTopic').addEventListener('change', e => { P.topic = e.target.value; draw(); });
  $('#prType').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.type = b.dataset.v; $$('#prType button').forEach(x => x.classList.toggle('is-on', x === b)); draw(); });
  wirePractice($('#prList'), id => SQP.get(id) || questions.find(q => q.id === id));
  draw();
  $('#prMore').addEventListener('click', () => prMore());
  if (window.IntersectionObserver) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && !$('#prMore').hidden) prMore(); }, { rootMargin: '600px 0px' }); io.observe($('#prMore')); cleanups.push(() => io.disconnect()); }
}

const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// the course's own flashcards, then a card for every glossary definition (front: the term, back: its definition)
function cardList() {
  // the subtopic flashcards (site/sub/), then a card for every glossary definition not already on one
  if (SUBIX) {
    const out = subCards().filter(eligible).map(c => { const l = BY[subId(c.sub)]; return { id: c.id, front: c.front, back: c.back, deck: c.topicId, where: l ? l.code + ' ' + l.title : '', link: l ? '#' + l.id : '' }; });
    // a topic not loaded yet is counted from the index, so totals are right on every page
    for (const [t, x] of Object.entries(SUBIX.topics)) if (!SUBD[t]) for (const [id, tier] of x.cards || []) if (extended() || tier !== 'supplement') out.push({ id, front: '', back: '', deck: t, where: '', link: '' });
    for (const c of bioCards) if (!SUBIX.topics[c.topicId] && eligible(c)) { const l = home(BY[c.lessonId]); out.push({ id: c.id, front: c.front, back: c.back, deck: c.topicId, where: l ? num(l) + ' ' + l.title : '', link: l ? '#' + l.id : '' }); }
    const seen = new Set(out.map(c => c.front.toLowerCase()));
    GL.filter(eligible).forEach(g => { const t = TOPIC[g.topicId]; if (!t || seen.has(g.term.toLowerCase())) return; seen.add(g.term.toLowerCase()); out.push({ id: 'gl-' + slug(g.term), front: g.term, back: g.definition, deck: g.topicId, where: 'Topic ' + t.n + ' · definition', link: '#' + t.id }); });
    return out;
  }
  const out = bioCards.filter(eligible).map(c => { const t = TOPIC[c.topicId], l = BY[c.lessonId]; return { id: c.id, front: c.front, back: c.back, deck: c.topicId, where: l && eligible(l) ? num(l) + ' ' + l.title : t ? 'Topic ' + t.n : '', link: l ? '#' + l.id : '' }; });
  const seen = new Set(out.map(c => c.front.toLowerCase()));
  GL.filter(eligible).forEach(g => { const t = TOPIC[g.topicId]; if (!t || seen.has(g.term.toLowerCase())) return; seen.add(g.term.toLowerCase()); out.push({ id: 'gl-' + slug(g.term), front: g.term, back: g.definition, deck: g.topicId, where: 'Topic ' + t.n + ' · definition', link: '#' + t.id }); });
  // each topic's extra multiple-choice questions also become cards: the question on the front, the answer and why on the back
  for (const [tid, d] of Object.entries(EXTRA)) for (const q of d.questions || []) { if (q.type !== 'mcq' || !Array.isArray(q.options) || !BY[q.lessonId] || !eligible(q)) continue; const l = BY[q.lessonId]; out.push({ id: 'xc-' + q.id, front: q.stem, back: q.options[q.correct] + (q.explanation ? '. ' + q.explanation : ''), deck: tid, where: num(l) + ' ' + l.title, link: '#' + l.id }); }
  return out;
}
function vCards() {
  document.title = 'Flashcards · Fresh Biology';
  if (SUBIX && Object.keys(SUBIX.topics).some(t => !SUBD[t])) { view.innerHTML = '<div class="page"><p class="def-wait" style="padding:40px 0">Shuffling the cards…</p></div>'; loadSubs(Object.keys(SUBIX.topics)).then(() => { if (location.hash === '#flashcards') vCards(); }); return; }
  const start = store.get('bio.fcstart', ''); store.set('bio.fcstart', '');
  cleanups.push(FreshCards.mount(view, {
    session: true, dirKey: 'bio.cards.dir', sizeKey: 'bio.cards.size', shufKey: 'bio.cards.shuf',
    kicker: 'Cambridge IGCSE Biology 0610', crumbs: crumbs([['#biology', 'Biology'], ['', 'Flashcards']]), cards: cardList(), startDeck: start || 'all',
    decks: topics.filter(t => cardList().some(c => c.deck === t.id)).map(t => ({ key: t.id, label: t.name, short: 'Topic ' + t.n, hue: `var(--ch${(t.n - 1) % 6})` })),
    // ratings live in Biology's own saved state, so the Biology workspace and this page share them
    load: () => loadState().reviews,
    save: R => { const s = loadState(); for (const [id, r] of Object.entries(R)) { const old = s.reviews[id]; if (!old || old.due !== r.due) s.reviews[id] = { ...r, history: [...((old && old.history) || []), { rating: r.rating, at: r.last || Date.now() }] }; } saveState(s); },
    onRecall: c => points(2, 'Flashcard recalled', 'flashcard:' + c.id),
  }));
}
function vTerms() {
  document.title = 'Definitions · Fresh Biology';
  const rows = GL.filter(eligible).slice().sort((a, b) => a.term.localeCompare(b.term));
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Definitions']])}<header class="page-head"><h1>Definitions</h1><p>All ${rows.length} glossary terms. Prefer cards? Try the <a href="#flashcards">flashcards</a>.</p></header><div class="filterbar"><input id="tmFilter" type="search" placeholder="Filter terms" aria-label="Filter key terms" autocomplete="off"><select class="pr-select" id="tmTopic" aria-label="Topic"><option value="">All topics</option>${topics.map(t => `<option value="${t.id}">${t.n} · ${esc(t.name)}</option>`).join('')}</select><span class="hm-note" id="tmCount"></span></div><div class="def-list">${rows.map(g => { const t = TOPIC[g.topicId]; return `<a class="def-item panel" href="${t ? '#' + t.id : '#terms'}" data-tp="${esc(g.topicId)}" data-t="${esc((g.term + ' ' + g.definition).toLowerCase())}"><b>${esc(g.term)}</b><span>${esc(g.definition)}</span><i>${t ? 'Topic ' + t.n + ' · ' + esc(t.name) : ''}${g.year ? ' · ' + esc(g.year) : ''}${g.tier === 'supplement' ? ' · Extended' : ''}</i></a>`; }).join('')}</div></div>`;
  const f = $('#tmFilter'), tp = $('#tmTopic'), apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.def-item', view).forEach(a => { a.hidden = (!!q && !a.dataset.t.includes(q)) || (!!tp.value && a.dataset.tp !== tp.value); if (!a.hidden) n++; }); $('#tmCount').textContent = `${n} terms`; }; f.addEventListener('input', apply); tp.addEventListener('change', apply); apply();
}
function vModels() {
  document.title = 'Simulations · Fresh Biology';
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Simulations']])}<header class="page-head"><h1>Simulations</h1><p>All ${LAB.length} simulations on one page. Each one turns a Biology graph or experiment into something you can change.</p></header><nav class="lm-pick panel"><div class="lm-list">${LAB.map(m => `<button type="button" class="chip" data-jump="sim-${m[0]}">${esc(Models.names[m[0]])}</button>`).join('')}</div></nav>${LAB.map(m => { const ls = allLessons().filter(l => modelsFor(l).includes(m[0])).slice(0, 4); return `<div class="sim-item" id="sim-${m[0]}" data-m="${m[0]}"><div></div>${ls.length ? `<p class="hm-note">In the notes: ${ls.map(l => `<a href="#${l.id}">${esc(l.title)}</a>`).join(' · ')}</p>` : ''}</div>`; }).join('')}</div>`;
  Models.clear(); $$('.sim-item', view).forEach(el => Models.mount(el.dataset.m, el.firstChild));
}
function vRecord() {
  document.title = 'Your record · Fresh Biology'; S = loadState(); const pr = PR(), ans = Object.values(pr), right = ans.reduce((a, x) => a + (x.score || 0), 0), tot = ans.reduce((a, x) => a + (x.max || 0), 0);
  const ids = cardList().map(c => c.id), n = FreshCards.summary(() => S.reviews, ids), L = allLessons(), d = L.filter(l => S.read[l.id]).length;
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'Your record']])}<header class="page-head"><h1>Your record</h1><p>What you have done on this device. Mock results, practicals and your study plan are in <a href="#progress">Progress</a>.</p></header>
    <div class="rec-grid"><div class="rec-card panel" style="--hue:var(--ch0)"><span class="kicker">Lessons</span><b>${d} / ${L.length}</b><span>done</span><div class="meter"><i style="--v:${Math.round(d / Math.max(1, L.length) * 100)}%"></i></div></div><div class="rec-card panel" style="--hue:var(--ch1)"><span class="kicker">Practice</span><b>${right} / ${tot}</b><span>marks on ${ans.length} questions</span></div><a class="rec-card panel" href="#flashcards" style="--hue:var(--ch2)"><span class="kicker">Flashcards</span><b>${n.mastered} / ${ids.length}</b><span>mastered · ${n.learning} learning · ${n.due} due</span></a><a class="rec-card panel" href="#mistakes" style="--hue:var(--ch5)"><span class="kicker">Mistakes notebook</span><b>${Object.values(S.mistakes).filter(m => !m.resolved).length}</b><span>to review</span></a></div>
    <div class="hm-stages" style="margin-top:16px">${topics.map(t => { const ls = lessonsOf(t), dd = ls.filter(l => S.read[l.id]).length; return `<a class="hm-stage panel" href="#${t.id}" style="${hueOf(t)}"><b>Topic ${t.n}</b><span>${esc(t.name)}</span><div class="meter"><i style="--v:${Math.round(dd / Math.max(1, ls.length) * 100)}%"></i></div><small>${dd} / ${ls.length} lessons</small></a>`; }).join('')}</div></div>`;
}

/* ---------- the tools: exam centre, diagrams, mistakes, progress, planner, coverage, settings, practicals (all native) ---------- */
const TOOLBOX = [
  ['Practicals and exams', [['practicals', 'Practicals library', 'Every investigation: method, variables, risks, data and questions.', 1], ['lab', 'Biology Lab', 'Interactive practicals with your own readings and graphs.', 1], ['exams', 'Exam centre', 'Timed mini mocks for each of the six papers.', 1], ['diagrams', 'Diagrams', 'Label the key diagrams, then check yourself.', 1]]],
  ['Your progress', [['progress', 'Progress', 'Lessons, accuracy by topic, flashcards and mocks.', 1], ['mistakes', 'Mistakes notebook', 'Retry the questions you got wrong.', 1], ['planner', 'Study planner', 'A day-by-day plan up to your exam.', 0], ['coverage', 'Syllabus coverage', 'Every 0610 objective and the lessons that teach it.', 1]]],
  ['Settings', [['settings', 'Settings', 'Core or Extended, paper route, exam date, and your data.', 0]]],
];
const TOOLNAMES = ['exams', 'diagrams', 'mistakes', 'progress', 'planner', 'coverage', 'settings', 'practicals'];
let TOOLS = null;
function vTools() {
  document.title = 'More · Fresh Biology';
  view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'More']])}<header class="page-head"><h1>More tools</h1><p>Practicals, mock papers, diagrams, your mistakes notebook, progress, the study planner and the full syllabus. Everything is saved on this device.</p></header>${TOOLBOX.map(([g, ts]) => `<section class="tool-group"><h2>${esc(g)}</h2><div class="toolrow">${ts.map(t => `<a class="toolcard panel" href="#${t[0]}"><b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('')}</div></section>`).join('')}</div>`;
}
function vNative(name, arg) {
  if (!TOOLS || !TOOLS[name]) { view.innerHTML = `<div class="page">${crumbs([['#biology', 'Biology'], ['', 'More']])}<header class="page-head"><h1>Loading…</h1></header></div>`; return; }
  const c = TOOLS[name](arg); if (typeof c === 'function') cleanups.push(c);
}

/* ---------- clicks ---------- */
view.addEventListener('click', e => {
  const sec = e.target.closest('[data-sec]'); if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const wh = e.target.closest('[data-whole]'); if (wh) { store.set('bio.whole', wh.dataset.whole === '1'); route({ keep: true }); scrollTo({ top: 0, behavior: 'instant' }); view.focus({ preventScroll: true }); return; }
  const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const prt = e.target.closest('[data-prtopic]'); if (prt) store.set('bio.pr', { topic: prt.dataset.prtopic, type: '' });
  const fct = e.target.closest('[data-fctopic]'); if (fct) store.set('bio.fcstart', fct.dataset.fctopic);
  const tier = e.target.closest('[data-tier]'); if (tier) { setTier(tier.dataset.tier); return; }
  const act = e.target.closest('[data-act="done"]'); if (act && CUR) { S = loadState(); const id = CUR.l.id; if (S.read[id]) delete S.read[id]; else S.read[id] = Date.now(); saveState(S); const on = !!S.read[id]; if (on) { points(10, 'Revision lesson completed', 'lesson:' + id); placeReset(store, id); } act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'; $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); }
});
startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

/* ---------- router ---------- */
// which part of the site a page belongs to, for the "you are here" marks in the bar, the phone tab bar and the menu
function sectionOf(h) {
  const p = readPart(h); if (p) h = p.id;
  const k = h.split('/')[0];
  if (!h || h === 'start' || h === 'enter') return 'start';
  if (h === 'biology' || h === 'quick' || TOPIC[h] || BY[h]) return 'biology';
  if (k === 'lab' || k === 'practicals') return 'lab';
  return k === 'more' ? 'tools' : k;
}
const TAB_OF = { start: 'start', biology: 'biology', practice: 'practice', 'level-test': 'practice', flashcards: 'flashcards', lab: 'lab' };
function markHere(h) {
  const sec = sectionOf(h), tab = TAB_OF[sec] || 'menu';
  $$('.bar .tool[data-tool]').forEach(a => { const on = a.dataset.tool === sec; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $$('#bnav [data-tool]').forEach(a => { const on = a.dataset.tool === tab; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const mb = $('#bnav [data-menu]'); if (mb) mb.classList.toggle('is-on', tab === 'menu');
  $$('#tabs [data-tier]').forEach(b => { const on = b.dataset.tier === S.prefs.tier; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
}
// Core or Extended, switched where you are: the page redraws for the new course and keeps its place
function setTier(t) {
  S = loadState(); if (S.prefs.tier === t) { markHere(decodeURIComponent(location.hash.slice(1))); return; }
  S.prefs.tier = t; saveState(S); const y = scrollY; route({ keep: true }); window.scrollTo(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
  toast(t === 'extended' ? 'Extended course: Core and Supplement content.' : 'Core course: Supplement content is hidden.');
}
let toastT = 0;
function toast(msg) { let el = $('#bioToast'); if (!el) { el = document.createElement('div'); el.id = 'bioToast'; el.className = 'bio-toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = msg; el.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('is-on'), 2600); }
function route(o = {}) {
  let h = decodeURIComponent(location.hash.slice(1));
  // another part of the lesson on screen: turn to it, and leave the rest of the page (answers, films) as it is
  const pt = readPart(h); if (pt) h = pt.id;
  if (PARTS && PARTS.id === h && !o.keep) { closeSearch(); closeTerm(); closeMenu(); closeZoom(); PARTS.show(pt ? pt.n : 1); return; }
  Models.clear(); BioLab.clear(); cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); closeTerm(); closeMenu(); closeZoom();
  if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
  if (h.startsWith('tool/')) h = h.slice(5); if (h.startsWith('/')) h = h.slice(1);   // old Biology links such as #/practicals open the native pages
  if (h === 'models') h = 'simulations'; if (h === 'terms') h = 'definitions';
  markHere(h);
  if (!h || h === 'start' || h === 'enter') return startShow();
  startHide();
  // the mistakes notebook, mocks and progress can hold exam-style question parts: their topic files load first
  if (/^(mistakes|exams|progress|record)/.test(h) && SUBIX && Object.keys(SUBIX.topics).some(t => !SUBD[t])) { view.innerHTML = '<div class="page"><p class="def-wait" style="padding:40px 0">Loading…</p></div>'; loadSubs(Object.keys(SUBIX.topics)).then(() => { if (decodeURIComponent(location.hash.slice(1)).replace(/^\/|^tool\//, '') === h) route(o); }); return; }
  if (h === 'biology') vBoard(); else if (h === 'quick') { vBoard(); const go = () => { const q = $('#quick'); if (q && location.hash === '#quick') q.scrollIntoView({ block: 'start', behavior: 'instant' }); }; requestAnimationFrame(go); if (quickLoad) quickLoad.then(() => requestAnimationFrame(go)); } else if (h === 'practice') vPractice(); else if (h === 'flashcards') vCards(); else if (h === 'definitions') vTerms(); else if (h === 'simulations') vModels(); else if (h === 'record') vRecord(); else if (h === 'level-test') vLevel(); else if (h === 'films') vFilms(); else if (h === 'lab') vLab(); else if (h.startsWith('lab/')) vLabOne(h.slice(4)); else if (h === 'tools' || h === 'more') vTools(); else if (TOOLNAMES.includes(h.split('/')[0])) vNative(h.split('/')[0], h.split('/').slice(1).join('/'));
  else if (TOPIC[h]) vTopic(TOPIC[h]); else if (BY[h] && BY[h].into) { location.replace('#' + BY[h].into); return; } else if (BY[h]) (BY[h].from ? vSub(BY[h], { ...o, part: pt ? pt.n : 0 }) : vLesson(BY[h])); else vBoard();
  markHere(h); enhance(view);
  if (!o.keep) { window.scrollTo({ top: 0, behavior: 'instant' }); if (booted) view.focus({ preventScroll: true }); }
}
let booted = false;

/* ---------- the menu: everything in Biology, one tap away on every device ---------- */
const MENU = [
  ['Learn', [['#start', 'Biology home', 'start'], ['#biology', 'Topics and lessons', 'biology'], ['#quick', 'Quick revision notes', 'quick'], ['#films', 'Films and videos', 'films'], ['#simulations', 'Simulations', 'simulations'], ['#definitions', 'Definitions', 'definitions'], ['#level-test', 'Level Test', 'level-test']]],
  ['Practise', [['#practice', 'Practice questions', 'practice'], ['#flashcards', 'Flashcards', 'flashcards'], ['#exams', 'Exam centre and mocks', 'exams'], ['#diagrams', 'Label the diagrams', 'diagrams'], ['#mistakes', 'Mistakes notebook', 'mistakes']]],
  ['Practicals', [['#lab', 'Biology Lab', 'lab'], ['#practicals', 'Practicals library', 'practicals']]],
  ['You', [['#record', 'Your record', 'record'], ['#progress', 'Progress', 'progress'], ['#planner', 'Study planner', 'planner'], ['#coverage', 'Syllabus coverage', 'coverage'], ['#settings', 'Settings', 'settings'], ['#tools', 'All tools', 'tools']]],
];
const MENU_ICO = { biology: '<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4z"/><path d="M20 5.5h-6.5a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z"/>', practice: '<path d="M5 4.5h14v15H5z"/><path d="m8.5 12 2.2 2.2L15.5 9.5"/>', flashcards: '<rect x="6.5" y="4" width="13" height="10" rx="2"/><path d="M4.5 8v9a2 2 0 0 0 2 2h10"/>', films: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>', lab: '<ellipse cx="12" cy="15" rx="8" ry="3"/><path d="M4 15v1c0 1.7 3.6 3 8 3s8-1.3 8-3v-1"/><path d="M10 4h4M11 4v6M13 4v6"/>', record: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4v4h4M12 8v4l3 2"/>' };
let menuEl = null, menuFrom = null;
function menuHtml() {
  S = loadState(); const h = decodeURIComponent(location.hash.slice(1)), sec = sectionOf(h), last = BY[S.last], here = k => (k === sec || k === h.split('/')[0]) && !(k === 'biology' && h === 'quick') || (k === 'quick' && h === 'quick');
  const tiles = [['#biology', 'Topics', 'biology'], ['#practice', 'Practice', 'practice'], ['#flashcards', 'Flashcards', 'flashcards'], ['#films', 'Films', 'films'], ['#lab', 'Lab', 'lab'], ['#record', 'Record', 'record']];
  return `<div class="bmenu-scrim" data-mclose></div><div class="bmenu-panel" role="document"><header class="bmenu-head"><h2 id="bmenuTitle">Fresh Biology</h2><button type="button" class="bmenu-x" data-mclose aria-label="Close the menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
    <div class="bmenu-body"><div class="search bmenu-search" role="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="mq" type="search" placeholder="Search lessons and definitions" autocomplete="off" enterkeyhint="search" aria-label="Search lessons and definitions" aria-controls="mres"></div><div class="bmenu-res" id="mres" hidden></div>
    ${last ? `<a class="bmenu-cont" href="#${last.id}"><span class="kicker">Continue where you stopped${placeText(store, last.id) ? ' · ' + placeText(store, last.id) : ''}</span><b>${num(last)} · ${esc(last.title)}</b>${ARROW}</a>` : `<a class="bmenu-cont" href="#level-test"><span class="kicker">New here?</span><b>Take the Level Test to find where to start</b>${ARROW}</a>`}
    <div class="bmenu-tier"><span>Course</span><span class="seg" role="group" aria-label="Course: Core or Extended"><button type="button" data-tier="core" class="${extended() ? '' : 'is-on'}" aria-pressed="${!extended()}">Core</button><button type="button" data-tier="extended" class="${extended() ? 'is-on' : ''}" aria-pressed="${extended()}">Extended</button></span></div>
    <div class="bmenu-tiles">${tiles.map(([href, n, k]) => `<a href="${href}"${here(k) ? ' class="is-on" aria-current="page"' : ''}>${ico(MENU_ICO[k])}<span>${n}</span></a>`).join('')}</div>
    ${MENU.map(([g, items]) => `<section class="bmenu-group"><h3>${g}</h3><ul>${items.map(([href, n, k]) => `<li><a href="${href}"${here(k) ? ' class="is-on" aria-current="page"' : ''}>${esc(n)}</a></li>`).join('')}</ul></section>`).join('')}
    <p class="bmenu-foot"><a href="../../">All Fresh subjects</a></p></div></div>`;
}
function openMenu(from) {
  if (!menuEl) {
    menuEl = document.createElement('div'); menuEl.id = 'bioMenu'; menuEl.className = 'bmenu'; menuEl.setAttribute('role', 'dialog'); menuEl.setAttribute('aria-modal', 'true'); menuEl.setAttribute('aria-labelledby', 'bmenuTitle'); menuEl.hidden = true; document.body.append(menuEl);
    menuEl.addEventListener('click', e => {
      if (e.target.closest('[data-mclose]')) { closeMenu(true); return; }
      const t = e.target.closest('[data-tier]'); if (t) { setTier(t.dataset.tier); $$('.bmenu-tier [data-tier]', menuEl).forEach(b => { const on = b.dataset.tier === t.dataset.tier; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); return; }
      const a = e.target.closest('a[href]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); closeMenu(); if (a.getAttribute('href') === '#quick') { const q = $('#quick'); if (q) q.scrollIntoView({ block: 'start', behavior: 'instant' }); } }
    });
    menuEl.addEventListener('input', e => { if (e.target.id === 'mq') runSearch(e.target, $('#mres', menuEl)); });
    menuEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); return; }
      if (e.key === 'Enter' && e.target.id === 'mq') { const a = $('#mres a', menuEl); if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); } return; }
      if (e.key === 'Tab') { const f = $$('a[href], button, input', menuEl).filter(x => x.offsetParent !== null); if (!f.length) return; const first = f[0], lastF = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastF.focus(); } else if (!e.shiftKey && document.activeElement === lastF) { e.preventDefault(); first.focus(); } }
    });
  }
  menuFrom = from || document.activeElement; menuEl.innerHTML = menuHtml(); menuEl.hidden = false;
  document.documentElement.classList.add('menu-open'); $$('[data-menu], #menuBtn').forEach(b => b.setAttribute('aria-expanded', 'true'));
  requestAnimationFrame(() => { menuEl.classList.add('is-in'); const cur = $('.bmenu-panel [aria-current]', menuEl); (matchMedia('(pointer: fine)').matches ? $('#mq', menuEl) : $('.bmenu-x', menuEl)).focus({ preventScroll: true }); if (cur && cur.scrollIntoView && !matchMedia('(pointer: fine)').matches) cur.scrollIntoView({ block: 'nearest' }); });
}
function closeMenu(back) {
  if (!menuEl || menuEl.hidden) return; menuEl.classList.remove('is-in'); menuEl.hidden = true; document.documentElement.classList.remove('menu-open');
  $$('[data-menu], #menuBtn').forEach(b => b.setAttribute('aria-expanded', 'false'));
  if (back && menuFrom && document.body.contains(menuFrom)) menuFrom.focus({ preventScroll: true });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-menu], #menuBtn'); if (b) { e.preventDefault(); if (menuEl && !menuEl.hidden) closeMenu(true); else openMenu(b); } });
document.addEventListener('click', e => { const s = e.target.closest('[data-skip]'); if (s) { e.preventDefault(); const v = startEl.hidden ? view : startEl; if (v === startEl) startEl.setAttribute('tabindex', '-1'); v.focus(); } });

/* ---------- labelled diagrams: they fit the screen, and tap to enlarge (zoom and pan) ---------- */
let zoomEl = null, zoomStop = null;
function enhance(root) {
  for (const w of $$('.gis-diagram-wrap', root)) {
    if (w.closest('.bt-thumb, a, .zoom-in') || w.dataset.zoom) continue; w.dataset.zoom = '1';
    const fig = w.parentElement; fig.classList.add('has-zoom');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'zoom-btn'; b.dataset.zoomOpen = ''; b.innerHTML = `${ico('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5"/>')}<span>Enlarge</span>`;
    const svg = $('svg', w); b.setAttribute('aria-label', 'Enlarge the diagram' + (svg && svg.getAttribute('aria-label') ? ': ' + svg.getAttribute('aria-label').split('.')[0] : ''));
    w.before(b); b._target = w;
  }
  // the drawn diagrams: the button sits above the drawing, so it never covers a label
  for (const w of $$('.bio-art-svg, .sq-artbox', root)) {
    if (w.dataset.zoom || !$('svg', w)) continue; w.dataset.zoom = '1'; const b = document.createElement('button'), name = $('figcaption b', w.parentElement);
    b.type = 'button'; b.className = 'zoom-btn is-above'; b.dataset.zoomOpen = ''; b.innerHTML = `${ico('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5"/>')}<span>Enlarge</span>`;
    b.setAttribute('aria-label', 'Enlarge the diagram' + (name ? ': ' + name.textContent : '')); w.before(b); b._target = w; b._title = name ? name.textContent : '';
  }
  for (const cv of $$('canvas[data-still]', root)) {
    if (cv.dataset.zoom) continue; cv.dataset.zoom = '1'; const fig = cv.closest('figure'); if (!fig) continue; fig.classList.add('has-zoom');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'zoom-btn is-above'; b.dataset.zoomOpen = ''; b.innerHTML = `${ico('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5"/>')}<span>Enlarge</span>`;
    b.setAttribute('aria-label', 'Enlarge the diagram: ' + ((cv._scene && cv._scene.title) || '')); cv.before(b); b._target = cv;
  }
}
function openZoom(btn) {
  const src = btn._target; if (!src) return; closeZoom();
  const isCanvas = src.tagName === 'CANVAS', title = btn._title || (isCanvas ? ((src._scene && src._scene.title) || 'Diagram') : (($('svg', src) || src).getAttribute('aria-label') || 'Diagram').split('. ')[0]);
  zoomEl = document.createElement('div'); zoomEl.className = 'zoom-in'; zoomEl.setAttribute('role', 'dialog'); zoomEl.setAttribute('aria-modal', 'true'); zoomEl.setAttribute('aria-label', 'Enlarged diagram: ' + title);
  zoomEl.innerHTML = `<header><b>${esc(title)}</b><span class="zoom-ctl" role="group" aria-label="Zoom"><button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="0" class="zoom-pct" aria-label="Fit to the screen">Fit</button><button type="button" data-z="1" aria-label="Zoom in">+</button></span><button type="button" class="zoom-x" data-zclose aria-label="Close the enlarged diagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header><div class="zoom-stage" tabindex="0" aria-label="Diagram. Drag or scroll to move around; pinch, double-tap or use + and − to zoom."><div class="zoom-box"></div></div><p class="zoom-hint">Pinch or use + and − to zoom. Drag to move around. ${src.closest('.bt-dfig.is-quiz') ? 'Tap a label number to answer it.' : ''}</p>`;
  document.body.append(zoomEl); document.documentElement.classList.add('zoom-open');
  const stage = $('.zoom-stage', zoomEl), box = $('.zoom-box', zoomEl), fitW = () => stage.clientWidth - 24;
  let k = 1, clone = null, mo = null;
  const base = () => isCanvas ? Math.max(fitW(), 320) : Math.max(fitW(), 320);
  const apply = (keepCenter) => { const cx = (stage.scrollLeft + stage.clientWidth / 2) / Math.max(1, box.offsetWidth), cy = (stage.scrollTop + stage.clientHeight / 2) / Math.max(1, box.offsetHeight); box.style.width = Math.round(base() * k) + 'px'; $('.zoom-pct', zoomEl).textContent = k === 1 ? 'Fit' : Math.round(k * 100) + '%'; if (keepCenter) { stage.scrollLeft = cx * box.offsetWidth - stage.clientWidth / 2; stage.scrollTop = cy * box.offsetHeight - stage.clientHeight / 2; } };
  if (isCanvas) { const cv = document.createElement('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', src.getAttribute('aria-label') || title); box.append(cv); box.classList.add('is-canvas'); apply(); zoomStop = BioFilms.still(cv, src._scene); }
  else {
    const sync = () => { const c = src.cloneNode(true); c.removeAttribute('style'); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); if (clone) clone.replaceWith(c); else box.append(c); clone = c; };
    sync(); mo = new MutationObserver(sync); mo.observe(src, { subtree: true, childList: true, attributes: true, characterData: true }); apply();
    // a label tapped in the enlarged copy answers it in the real diagram
    box.addEventListener('click', e => { const g = e.target.closest('.bt-gl'); if (!g) return; const real = $$('.bt-gl', src)[+g.dataset.i]; if (!real) return; closeZoom(); real.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
  }
  const zoomBy = (d, keep = true) => { const steps = [1, 1.5, 2, 3, 4]; let i = steps.findIndex(s => s >= k - 0.01); i = d === 0 ? 0 : Math.max(0, Math.min(steps.length - 1, i + d)); k = steps[i]; apply(keep); };
  zoomEl.addEventListener('click', e => { if (e.target.closest('[data-zclose]')) { closeZoom(true); return; } const z = e.target.closest('[data-z]'); if (z) zoomBy(+z.dataset.z); });
  stage.addEventListener('dblclick', e => { e.preventDefault(); zoomBy(k >= 2 ? 0 : 1); });
  stage.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zoomBy(e.deltaY < 0 ? 1 : -1); }, { passive: false });
  // two-finger pinch inside the stage (the page itself is not zoomed)
  let pinch = null; const pts = new Map();
  stage.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), k }; } else if (e.pointerType === 'mouse') { pinch = null; stage._drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop }; } });
  stage.addEventListener('pointermove', e => { if (stage._drag && e.pointerType === 'mouse' && e.buttons) { stage.scrollLeft = stage._drag.l - (e.clientX - stage._drag.x); stage.scrollTop = stage._drag.t - (e.clientY - stage._drag.y); return; } if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e); if (pinch && pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); k = Math.max(1, Math.min(4, pinch.k * d / pinch.d)); apply(true); } });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; stage._drag = null; };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('pointerleave', up);
  zoomEl.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeZoom(true); } else if (e.key === '+' || e.key === '=') zoomBy(1); else if (e.key === '-') zoomBy(-1); else if (e.key === 'Tab') { const f = $$('button, [tabindex="0"]', zoomEl); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } });
  const onResize = () => apply(); addEventListener('resize', onResize);
  zoomEl._done = () => { if (mo) mo.disconnect(); removeEventListener('resize', onResize); if (zoomStop) { try { zoomStop(); } catch (e) { } zoomStop = null; } };
  // small screens open the copy big enough to read the labels (about 760px wide), centred
  const want = 760 / base(); if (want > 1.2) { k = [1.5, 2, 3].find(x => x >= want - 0.15) || 3; apply(); stage.scrollLeft = (box.offsetWidth - stage.clientWidth) / 2 + 12; }
  zoomEl._from = btn; $('.zoom-x', zoomEl).focus({ preventScroll: true });
}
function closeZoom(back) { if (!zoomEl) return; const from = zoomEl._from; zoomEl._done(); zoomEl.remove(); zoomEl = null; document.documentElement.classList.remove('zoom-open'); if (back && from && document.body.contains(from)) from.focus({ preventScroll: true }); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-zoom-open]'); if (b) { e.preventDefault(); openZoom(b); return; }
  // in a lesson, tapping the diagram itself on a small screen also enlarges it
  const f = e.target.closest('.sheet .has-zoom'); if (f && innerWidth < 700 && !e.target.closest('button, a, input, select')) { const z = $('[data-zoom-open]', f); if (z) openZoom(z); }
});

/* ---------- search: lessons, topics and key terms ---------- */
const SEARCH = [...topics.map(t => ({ href: '#' + t.id, b: 'Topic ' + t.n, t: t.name + ' ' + t.title, k: 0 })), ...lessons.map(l => ({ href: '#' + l.id, b: 'Lesson ' + TOPIC[l.topicId].n, t: l.title, k: 0, l })), ...[['#films', 'Films'], ['#lab', 'Biology Lab practicals'], ['#practice', 'Practice questions'], ['#flashcards', 'Flashcards'], ['#simulations', 'Simulations'], ['#exams', 'Exam centre mock papers'], ['#diagrams', 'Diagrams labelling'], ['#record', 'Your record progress'], ['#planner', 'Study planner'], ['#settings', 'Settings'], ['#quick', 'Quick revision notes'], ['#level-test', 'Level Test']].map(([href, t]) => ({ href, b: 'Page', t, k: 0 })), ...GL.map(g => ({ href: '#' + g.topicId, b: 'Term', t: g.term + ': ' + g.definition, k: 1, l: g }))].map(x => ({ ...x, hay: x.t.toLowerCase() }));
const qIn = $('#q'), resEl = $('#results');
function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
// lessons first, then topics, then definitions; a word at the start of a title ranks above one inside it
function runSearch(inp, res) { const toks = inp.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) { res.hidden = true; res.innerHTML = ''; return; } const score = x => x.k * 10 + (x.hay.startsWith(toks[0]) ? 0 : 2) + (x.l && x.l.topicId && !x.l.term ? 0 : 1); const out = SEARCH.filter(x => (!x.l || eligible(x.l)) && toks.every(t => x.hay.includes(t))).sort((a, b) => score(a) - score(b)).slice(0, 12); res.hidden = false; res.innerHTML = out.length ? out.map((x, i) => `<a href="${x.href}" class="${i ? '' : 'is-on'}"><b>${esc(x.b)}</b><span>${esc(x.t.length > 110 ? x.t.slice(0, 110) + '…' : x.t)}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “osmosis” or “enzyme”.</div>'; }
function search() { runSearch(qIn, resEl); }
qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); qIn.blur(); });
document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

/* ---------- behind every page: drifting cells ---------- */
(function air() {
  const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, M = []; let W = 0, H = 0, last = 0;
  function size() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); }
  size(); for (let i = 0; i < 22; i++) M.push({ x: Math.random() * W, y: Math.random() * H, vy: 5 + Math.random() * 8, r: 4 + Math.random() * 6, a: Math.random() * 6.28 });
  function draw() { g.clearRect(0, 0, W, H); for (const m of M) { g.strokeStyle = 'rgba(63,143,95,.22)'; g.fillStyle = 'rgba(63,143,95,.07)'; g.beginPath(); g.ellipse(m.x, m.y, m.r * 1.3, m.r, m.a * 0.2, 0, 6.283); g.fill(); g.stroke(); g.fillStyle = 'rgba(138,110,230,.18)'; g.beginPath(); g.arc(m.x + m.r * 0.2, m.y, m.r * 0.35, 0, 6.283); g.fill(); } }
  function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; for (const m of M) { m.y -= m.vy * dt; m.a += dt; if (m.y < -20) { m.y = H + 20; m.x = Math.random() * W; } } draw(); }
  addEventListener('resize', () => { size(); draw(); }); draw(); if (!still) requestAnimationFrame(frame);
})();

/* ---------- boot ---------- */
function stagePick() {
  const n = tier => lessons.filter(l => !l.into && (tier === 'core' ? l.tier !== 'supplement' : true)).length;
  $('#stagePick').innerHTML = [['core', 'Core', 'Papers 1 and 3 · grades C–G', `${n('core')} lessons`, 'var(--ch0)'], ['extended', 'Extended', 'Papers 2 and 4 · grades A*–G', `${n('extended')} lessons`, 'var(--ch2)'], ['lab', 'Practical', 'Papers 5 and 6', `${BioLab.list.length} virtual investigations`, 'var(--ch3)'], ['/exams', 'Exam centre', 'All six papers', 'mini mocks', 'var(--ch5)']]
    .map(([k, a, b, c, hue]) => `<a href="${k === 'lab' ? '#lab' : k.startsWith('/') ? '#' + k.slice(1) : '#biology'}" ${k === 'lab' || k.startsWith('/') ? '' : `data-tier="${k}"`} style="--hue:${hue}"><b>${a}</b><i>${b}</i><i>${c}</i></a>`).join('');
}
// the three lots of start-up data and the tools module are fetched together, not one lot after another
const bootExtra = Promise.all(topics.map(t => fetch(`site/extra/${t.id}.json?v=3`).then(r => r.ok ? r.json() : null).then(d => { if (d && d.topic === t.id) EXTRA[t.id] = d; }).catch(() => { })));
const bootTools = import('./tools.js?v=11'); bootTools.catch(() => { });
await Promise.all([bootExtra, fetch('site/extra/syllabus.json?v=2').then(r => r.ok ? r.json() : null).then(d => { if (d) { SYLLABUS = d.objectives || []; SUBTOPICS = d.subtopics || null; } }).catch(() => { }),
  fetch('site/films2/index.json?v=2').then(r => r.ok ? r.json() : { topics: [] }).then(ix => Promise.all((ix.topics || []).map(id => fetch(`site/films2/${id}.json?v=2`).then(r => r.ok ? r.json() : null).then(d => { if (d && d.topic === id) FILMS2[id] = d; }).catch(() => { })))).catch(() => { }),
  fetch('site/sub/where.json?v=1').then(r => r.ok ? r.json() : null).then(d => { if (d) WHERE = d; }).catch(() => { }),
  fetch(`site/sub/index.json?v=${SUB_V}`).then(r => r.ok ? r.json() : null).then(d => { SUBIX0 = d; }).catch(() => { }),
  ...topics.map(t => fetch(`site/extra2/${t.id}.json?v=1`).then(r => r.ok ? r.json() : null).then(d => { if (d && d.topic === t.id) EXTRA2[t.id] = d; }).catch(() => { }))]);
mergeExtra(); mergeSubs(SUBIX0);
try { const m = await bootTools; TOOLS = m.createTools({ view, $, $$, esc, crumbs, plural, ARROW, TICK, topics, lessons, questions, glossary, papers, TOPIC, BY, num, hueOf, eligible, extended, loadState, saveState, qHtml, wirePractice, selfMark, autoMark, keyCheck, canCheck, markerOn, offerAI, record, points, syllabus: SYLLABUS, subtopics: SUBTOPICS, cardList, coverage, BioLab,
    // exam-style structured questions for the Paper 3 and 4 mocks: whole questions, their parts, and their context and figures
    sqPool: () => Object.values(SUBD).flatMap(d => d.questions || []), sqPartsOf: q => (q.parts || []).map((p, i) => SQP.get(sqParts(q, '')[i].id)).filter(Boolean), sqMarks,
    sqContext: id => { const q = Object.values(SUBD).flatMap(d => d.questions || []).find(x => x.id === id); return q ? `<p class="sq-intro">${inline(q.intro)}</p>${(q.figs || []).map(figHtml).join('')}` : ''; },
    fillArt: root => fillArt(root, artGet).catch(() => { }),
    artAll: () => import('./art/index.js?v=1').then(m => m.all().then(list => { ART_FIG = m.figure; return list; })), artFigure: a => ART_FIG ? ART_FIG(a) : '' });
let ART_FIG = null; } catch (e) { console.warn('tools not loaded', e); }
stagePick();
$('#tabs').innerHTML = `<button type="button" data-tier="core" style="--hue:var(--ch0)" title="Core: Papers 1 and 3">Core</button><button type="button" data-tier="extended" style="--hue:var(--ch2)" title="Extended: Papers 2 and 4, with the Supplement">Extended</button>`;
document.addEventListener('click', e => { const t = e.target.closest('#tabs [data-tier]'); if (t) { setTier(t.dataset.tier); return; } const s = e.target.closest('#stagePick [data-tier]'); if (!s) return; S = loadState(); S.prefs.tier = s.dataset.tier; saveState(S); if (location.hash === '#biology') { e.preventDefault(); route(); } });
// sticky parts of the pages sit under the bar when it is sticky (tablets and computers) and at the top when it is not (phones)
const barSize = () => { const st = !bar.hidden && getComputedStyle(bar).position === 'sticky'; document.documentElement.style.setProperty('--bar', st ? Math.round(bar.getBoundingClientRect().height) + 'px' : '0px'); };
if (window.ResizeObserver) new ResizeObserver(barSize).observe(bar); addEventListener('resize', barSize);
$('#bnav').hidden = false;
addEventListener('hashchange', () => route()); route(); booted = true; barSize();
dispatchEvent(new Event('fresh-science-ready'));
window.BIO = { OFFICIAL, TOPIC, BY, num, modelsFor, cardList, papers };
