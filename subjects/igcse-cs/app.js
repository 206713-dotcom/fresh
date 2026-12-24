import {practiceSections, practiceView} from './exam/view.mjs?v=3';
import {PAPER1} from './content-p1.js?v=4';
import {PAPER2} from './content-p2.js?v=5';
import {TOOLS, mountTool} from './tools.js?v=cs-4';
import {buildTerms, termsPage, mountTerms} from './terms.js?v=5';
import {revisePage, mountRevise, dueCount} from './revise.js?v=7';
import {board, mount, show} from './wow-board.js?v=2';
import {SCENES, mountScene, unmountScene} from './scenes.js?v=4';
import {SIMS, mountSim} from './sims.js?v=cs-6';
import {diagramFor} from './diagrams.js?v=5';
import {guidedPage, mountGuided} from './guided.js?v=12';
import {figuresAt, hasFigures} from './figures.js?v=3';
import {testsPage, mountTests} from './tests.js?v=6';
import {modelParts, mountCode, onFill, questionParts, isCode} from './question-parts.js?v=1';

import {crumbs, ctaCard, esc, href, hue, ICON, neighbours, pageHead, plural, qa, tick} from './page.js?v=3';
import {band} from './band.js?v=1';
import {fieldOf, lessonArt} from './look-art.js?v=4';
import {filmIds, filmNames, hasMedia, mediaFor, mountMedia} from './media.js?v=cs-7';
import {go, mountNav} from './nav.js?v=3';

const TOPICS = [...PAPER1, ...PAPER2];
const ALLTOOLS = [...SIMS, ...TOOLS];
// which simulation or calculator fits each lesson
const TRY = {'1.1': ['convert', 'add', 'twos'], '1.2': ['filesize'], '1.3': ['filesize'], '2.1': [], '2.2': ['errors'], '2.3': ['encrypt'], '3.1': ['fde'], '7.3': ['sort'], '7.6': ['sort'], '10.1': ['gates'], '10.2': ['gates'], '10.3': ['logic'], '10.4': ['logic'], '10.5': ['logic']};
// simulations that name their own lessons (subs) are added to those lessons, first in the row
for (const x of SIMS) for (const id of x.subs || []) if (!(TRY[id] ||= []).includes(x.id)) TRY[id].unshift(x.id);
const SUBJECT = 'Computer Science';
const STORE_KEY = 'fresh:igcse-cs:v1';
const app = mountNav(document.getElementById('app'), {topics: TOPICS, tools: ALLTOOLS, exam: practiceSections, alevel: '#a-level', due: () => dueCount(TOPICS)});

/* ---------------- helpers ---------------- */
const inline = t => esc(t)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
// notes use a light markdown; each kind of block gets its own look (styles.css): an opening definition,
// "**Limitation**: …" key ideas, "**Label:** text" lists, numbered steps and bold-only sub-headings
const prose = t => String(t ?? '').split(/\n{2,}/).map((block, bi) => {
  let html = '', para = [], items = [], steps = [];
  const flushP = () => {
    if (!para.length) return;
    const txt = para.map(inline).join('<br>');
    const def = bi === 0 && !html && /^\*\*[^*]+\*\*\s+(is|are|means)\b/.test(para[0]);
    const key = !def && para.length === 1 && /^\*\*[^*]{2,40}\*\*:\s/.test(para[0]);
    html += key ? `<p class="n-key">${txt.replace(/^<strong>([^<]+)<\/strong>:\s*(\w)?/, (m, l, c) => `<b class="lbl">${l}</b>${c ? c.toUpperCase() : ''}`)}</p>`
      : `<p${def ? ' class="n-def"' : ''}>${txt}</p>`;
    para = [];
  };
  const flushL = () => {
    if (!items.length) return;
    const lab = items.every(i => /^\*\*[^*]+(:\*\*|\*\*:)/.test(i));
    html += lab ? `<ul class="note-list n-labels">${items.map(i => { const m = i.match(/^\*\*([^*]+?):?\*\*:?\s*(.*)$/); return `<li><b>${inline(m[1])}</b><span>${inline(m[2].replace(/^[a-z]/, c => c.toUpperCase()))}</span></li>`; }).join('')}</ul>`
      : `<ul class="note-list">${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`;
    items = [];
  };
  const flushS = () => { if (steps.length) html += `<ol class="n-steps">${steps.map(i => `<li>${inline(i)}</li>`).join('')}</ol>`; steps = []; };
  for (const line of block.split('\n')) {
    const sub = line.match(/^\s*\*\*([^*]{2,60}?):?\*\*:?\s*$/);
    if (sub) { flushP(); flushL(); flushS(); html += `<h4 class="n-sub">${inline(sub[1])}</h4>`; continue; }
    const m = line.match(/^\s*[-•]\s+(.*)$/), n = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (m) { flushP(); flushS(); items.push(m[1]); } else if (n) { flushP(); flushL(); steps.push(n[1]); } else { flushL(); flushS(); if (line.trim()) para.push(line); }
  }
  flushP(); flushL(); flushS();
  return html;
}).join('');
const table = t => t && Array.isArray(t.head) ? `<div class="table-wrap"><table><thead><tr>${t.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
// code blocks look like an editor pane: line numbers, and keywords, strings and comments in colour
const KW_UP = new Set('IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL DECLARE CONSTANT INPUT OUTPUT PROCEDURE ENDPROCEDURE FUNCTION ENDFUNCTION RETURNS RETURN CALL AND OR NOT MOD DIV TRUE FALSE INTEGER REAL STRING CHAR BOOLEAN ARRAY OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE APPEND SELECT FROM WHERE ORDER BY ASC DESC SUM COUNT LENGTH LCASE UCASE SUBSTRING ROUND RANDOM'.split(' '));
const KW_PY = new Set('if elif else for while in range def return print input and or not True False None import from break continue int float str len'.split(' '));
function highlight(line, lang) {
  const py = lang === 'python', nums = /^(pseudocode|python|sql)$/.test(lang);
  const re = py ? /(#.*$)|("[^"\n]*"|'[^'\n]*')|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g : /(\/\/.*$)|("[^"\n]*"|'[^'\n]*')|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    const [all, cm, str, word, num] = m;
    out += esc(line.slice(last, m.index));
    if (cm) out += `<span class="tk-c">${esc(cm)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(str)}</span>`;
    else if (word) out += (py ? KW_PY : KW_UP).has(word) ? `<span class="tk-k">${word}</span>` : esc(word);
    else out += nums ? `<span class="tk-n">${num}</span>` : num;
    last = m.index + all.length;
  }
  return out + esc(line.slice(last));
}
const codeBlock = (code, lang) => {
  if (!code) return '';
  const l = String(lang || 'example').toLowerCase(), plain = l === 'text';
  const lines = String(code).replace(/\n+$/, '').split('\n');
  return `<figure class="code"${l === 'pseudocode' ? ' data-lang="pseudocode"' : ''}><figcaption><span class="code-lang">${esc(lang || 'example')}</span></figcaption><pre><code>${lines.map(x => `<span class="cl">${plain ? esc(x) : highlight(x, l)}</span>`).join('')}</code></pre></figure>`;
};
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

/* class activities (activities.js) load on first use; if the file is missing the site carries on without it */
const MOD = {activities: null}, MOD_STATE = {};
function need(name) {
  if (MOD_STATE[name]) return MOD[name];
  MOD_STATE[name] = 'loading';
  import(`./${name}.js?v=cs-8`).then(m => { MOD[name] = m; MOD_STATE[name] = 'ok'; }, () => { MOD_STATE[name] = 'failed'; }).finally(() => { if (route.page === name) render(); });
  return null;
}
const topicById = id => TOPICS.find(t => t.id === id);

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------------- progress (per browser) ---------------- */
const blank = () => ({mcq: {}, obj: {}, written: {}, cards: {}, last: null});
let store = blank();
try { store = {...blank(), ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}')}; } catch { /* storage unavailable */ }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage unavailable */ } }
function earn(amount, label, claim) {
  try { return window.FreshPoints?.earn(SUBJECT, amount, label, 'igcse-cs/' + claim) ?? Promise.resolve(false); } catch { return Promise.resolve(false); }
}

function topicStats(t) {
  const q = t.questions.length;
  const correct = t.questions.filter((_, i) => store.mcq[`${t.id}:${i}`]).length;
  const objs = t.subtopics.reduce((n, s) => n + s.objectives.length, 0);
  const ticked = t.subtopics.reduce((n, s) => n + s.objectives.filter((_, i) => store.obj[`${s.id}:${i}`]).length, 0);
  const wTotal = t.written.length;
  const wDone = t.written.filter((_, i) => store.written[`${t.id}:${i}`] != null).length;
  const mastery = Math.round((pct(correct, q) * .55) + (pct(ticked, objs) * .25) + (pct(wDone, wTotal) * .2));
  return {q, correct, objs, ticked, wTotal, wDone, mastery};
}

/* ---------------- routing ---------------- */
let route = {};
function parse() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch { return x; } });
  if (parts[0] === 'topic' && topicById(parts[1])) {
    const t = topicById(parts[1]);
    if (!parts[2]) return {page: 'topic', topic: t.id, tab: '', sub: ''};
    const tab = ['learn', 'practice', 'written', 'cards'].includes(parts[2]) ? parts[2] : 'learn';
    const sub = t.subtopics.find(s => s.id === parts[3])?.id || (tab === 'practice' || tab === 'written' ? 'all' : t.subtopics[0].id);
    return {page: 'topic', topic: t.id, tab, sub};
  }
  if (parts[0] === 'paper' && (parts[1] === '1' || parts[1] === '2')) return {page: 'home', paper: Number(parts[1])};
  if (parts[0] === 'exam') return {page: 'exam', section: Object.hasOwn(practiceSections, parts[1]) ? parts[1] : 'pseudocode'};
  if (['revise', 'test', 'guided', 'quick', 'progress'].includes(parts[0])) return {page: parts[0]};
  if (parts[0] === 'terms') return {page: 'terms', view: parts[1] || 'topic', f: parts[2] || ''};
  if (parts[0] === 'activities') return {page: 'activities', topic: topicById(parts[1])?.id, kind: topicById(parts[1]) ? parts[2] : undefined, rest: topicById(parts[1]) && parts[2] ? parts.slice(3) : []};
  if (parts[0] === 'tools') return parts[1] === 'live' && SCENES.some(x => x.id === parts[2]) ? {page: 'tools', scene: parts[2]} : {page: 'tools', tool: ALLTOOLS.find(x => x.id === parts[1])?.id};
  return {page: 'home'};
}

/* ---------------- lessons done ---------------- */
// a lesson is done when every objective is ticked, or when every one of its questions has been answered right first time
const ALL = TOPICS.flatMap(t => t.subtopics.map(s => ({t, s})));
const objDone = s => s.objectives.every((_, k) => store.obj[`${s.id}:${k}`]);
const quizDone = (t, s) => { const mine = t.questions.map((q, i) => [q, i]).filter(([q]) => q.sub === s.id); return mine.length > 0 && mine.every(([, i]) => store.mcq[`${t.id}:${i}`]); };
const lessonDone = (t, s) => objDone(s) || quizDone(t, s);
const doneIn = list => list.filter(x => lessonDone(x.t, x.s)).length;
const nextUp = list => list.find(x => !lessonDone(x.t, x.s));
const doneMeta = list => { const n = doneIn(list); return `<div class="stage-meta"><span>${n} of ${plural(list.length, 'lesson')} done</span><div class="meter" role="img" aria-label="${n} of ${list.length} lessons done"><i style="--v:${pct(n, list.length)}%"></i></div></div>`; };

/* ---------------- the course page: every topic and lesson in order ---------------- */
const PAPERS = {1: ['Computer systems', 'Paper 1 · 1 h 45 min · 75 marks'], 2: ['Algorithms, programming and logic', 'Paper 2 · 1 h 45 min · 75 marks, with a 15-mark scenario']};
// the course as a circuit board: every topic is a chip with gold pins, its lessons joined by a track that lights up as they are done
const topicBlock = (t, i) => { const n = doneIn(t.subtopics.map(s => ({t, s}))), all = t.subtopics.length;
  return `<section class="topic chipset panel${n === all ? ' is-lit' : ''}"${hue(t.id)}><i class="wire" style="--v:${pct(n, all)}%" aria-hidden="true"></i><a class="topic-pic" href="${href('topic', t.id)}" tabindex="-1" aria-hidden="true">${qa(t.id)}<b>${esc(t.id)}</b></a>
  <div class="topic-main"><h2><a href="${href('topic', t.id)}">${esc(t.title)}</a><small>${n ? `${n} of ${all} done` : plural(all, 'lesson')}</small></h2>
  <ol class="lect-list track">${t.subtopics.map(s => { const d = lessonDone(t, s); return `<li${d ? ' class="is-done"' : ''}><a href="${href('topic', t.id, 'learn', s.id)}">${tick(d)}<b>${esc(s.id)}</b><span>${esc(s.title)}</span></a></li>`; }).join('')}</ol></div></section>`; };
// where the student goes on: [address, name], or nothing on a first visit
function carryOn() {
  const t = store.last && topicById(store.last.topic); if (!t) return null;
  const s = t.subtopics.find(x => x.id === store.last.sub), tab = store.last.tab;
  return [tab ? href(...['topic', t.id, tab, store.last.sub].filter(Boolean)) : href('topic', t.id), s && tab !== 'cards' ? `${s.id} ${s.title}` : t.title];
}
// the opening picture: a city on a circuit board (wow-board.js), the way in and the papers
function opening() {
  const on = carryOn(), first = TOPICS[0].subtopics[0];
  return `<section class="wow cs-wow"><div class="wow-scene" aria-hidden="true">${board()}</div><div class="wow-copy"><p class="wow-label">Cambridge IGCSE 0478 and A Level 9618</p><h1>Computer Science</h1><p class="wow-line">How computers store, think and talk to each other, one lesson at a time.</p>
    <a class="wow-go" href="${on ? on[0] : href('topic', '1', 'learn', first.id)}"><span>${on ? `<b>Carry on</b> <i>${esc(on[1])}</i>` : 'Start learning'}</span>${ICON.arrow}</a>
    <nav class="wow-pick" aria-label="Papers and courses"><a href="${href('paper', '1')}">Paper 1</a><a href="${href('paper', '2')}">Paper 2</a><a href="#a-level">A Level</a></nav></div></section>
    <div class="cs-under">${doneMeta(ALL)}<nav aria-label="Also here"><a class="chip" href="../key-notes/#computer-science">Key notes ${ICON.arrow}</a>${on ? '' : `<a class="chip" href="${href('test')}">Level test ${ICON.arrow}</a>`}</nav></div>`;
}
function resumeRow() {
  const t = store.last && topicById(store.last.topic);
  if (!t) return `<div class="resume panel"><div><span class="kicker">New here?</span><b>Start with 1.1 ${esc(TOPICS[0].subtopics[0].title)}</b><small>Or take the <a href="${href('test')}">level test</a> to see which topic to open first.</small></div><a class="btn small" href="${href('topic', '1', 'learn', TOPICS[0].subtopics[0].id)}">Open lesson ${ICON.arrow}</a></div>`;
  const s = t.subtopics.find(x => x.id === store.last.sub), tab = store.last.tab, what = {practice: 'Practice questions', written: 'Written questions', cards: 'Flashcards'}[tab];
  const to = tab ? href(...['topic', t.id, tab, store.last.sub].filter(Boolean)) : href('topic', t.id);
  return `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${s && tab !== 'cards' ? `${esc(s.id)} ${esc(s.title)}` : `Topic ${esc(t.id)}: ${esc(t.title)}`}</b>${what ? `<small>${what}</small>` : ''}</div><a class="btn small" href="${to}">${tab === 'learn' ? 'Open lesson' : 'Carry on'} ${ICON.arrow}</a></div>`;
}
function home() {
  const p = route.paper, list = ALL.filter(x => !p || x.t.paper === p);
  const head = p && {kicker: PAPERS[p][1], title: PAPERS[p][0], lead: `Everything Paper ${p} can ask, topic by topic.`, pic: p === 1 ? '3' : '8'};
  const group = n => `${p ? '' : `<h2 class="paper-h"><span>Paper ${n}</span> ${PAPERS[n][0]}<small>${PAPERS[n][1].replace(/^Paper \d · /, '')}</small></h2>`}<div class="pcb" style="--v:${pct(doneIn(ALL.filter(x => x.t.paper === n)), ALL.filter(x => x.t.paper === n).length)}%">${TOPICS.filter(t => t.paper === n).map(topicBlock).join('')}</div>`;
  return `${p ? '' : opening()}<div class="page">${p ? `${crumbs(`Paper ${p}`)}
    ${pageHead({...head, bare: true, seed: p, extra: `<a class="chip" href="../key-notes/#computer-science">Key notes ${ICON.arrow}</a>`, foot: doneMeta(list)})}
    ${resumeRow()}` : ''}
    ${p ? group(p) : group(1) + group(2)}
    <div class="ps-cta">${ctaCard(href('exam'), 'exam', 'Exam practice desk', 'Pseudocode, 15-mark scenarios, trace tables, truth tables and SQL.')}${ctaCard('../pyquest/index.html#pseudo', 'runner', 'Pseudocode runner', 'Run your own pseudocode and step through it line by line.')}${ctaCard(href('tools'), 'tools', 'Simulations', 'Logic gates, sorts, packets and the CPU, worked by you.')}${ctaCard(href('test'), 'test', 'Tests', 'A level test, or a timed test on the topics you choose.')}</div>
    <p class="fine page-fine">Original practice material, not official Cambridge questions. Marks are a guide, not a predicted grade. Your progress is saved in this browser only.</p></div>`;
}

/* ---------------- a topic: its lessons as cards ---------------- */
const strip = s => String(s || '').replace(/`([^`]+)`/g, '$1').replace(/\*\*/g, '').replace(/^[-•\d.)\s]+/, '').trim();
function firstWords(s) {
  const line = strip((s.notes[0]?.body || '').split('\n').find(x => strip(x).length > 20) || s.objectives[0] || '').replace(/:$/, '.');
  const one = line.match(/^.{20,}?[.!?](?=\s|$)/)?.[0] || line;
  return one.length > 190 ? one.slice(0, 188).replace(/\s+\S*$/, '') + '…' : one;
}
const minutes = s => Math.max(1, Math.round((s.notes.reduce((n, x) => n + String(x.body || '').split(/\s+/).length, 0) + (s.worked || []).reduce((n, w) => n + w.steps.join(' ').split(/\s+/).length, 0)) / 180));
const PLAY = ICON.play;
// a film waits behind its own first picture (assets/films), and opens in place
const filmStrip = (html, title, small, pic) => html ? `<details class="film-strip"><summary><span class="film-pic" aria-hidden="true"><img src="assets/films/${pic}.webp" width="480" height="270" alt="" loading="lazy"><i>${PLAY}</i></span><span><b>${title}</b><small>${small}</small></span></summary><div>${html}</div></details>` : '';
function topicPage(t) {
  const list = t.subtopics.map(s => ({t, s})), idx = TOPICS.indexOf(t), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  const withFilm = t.subtopics.filter(s => hasMedia(s.id)), names = withFilm.flatMap(s => filmNames(s.id));
  const terms = t.subtopics.reduce((n, x) => n + (x.keyTerms || []).length, 0), up = {s: (nextUp(list) || list[0]).s, n: doneIn(list)};
  return `<div class="page"${hue(t.id)}>${crumbs([href('paper', String(t.paper)), `Paper ${t.paper}`], `Topic ${t.id}`)}
    ${pageHead({bare: true, kicker: `Topic ${t.id} · Paper ${t.paper}`, title: t.title, lead: esc(t.summary), pic: t.id, topic: t.id, extra: `<a class="btn small sun" href="${href('topic', t.id, 'learn', up.s.id)}">${up.n ? 'Carry on' : 'Start'} with ${esc(up.s.id)} ${ICON.arrow}</a><a class="chip" href="../key-notes/#computer-science/t${esc(t.id)}">Key notes ${ICON.arrow}</a>`, foot: doneMeta(list)})}
    ${names.length ? filmStrip(withFilm.map(s => mediaFor(s.id)).join(''), names.length > 1 ? 'Watch the topic films' : 'Watch the topic film', esc(names.join(' · ')), filmIds(withFilm[0].id)[0]) : ''}
    <div class="cards">${t.subtopics.map(s => { const n = t.questions.filter(q => q.sub === s.id).length;
      return `<a class="lcard panel" href="${href('topic', t.id, 'learn', s.id)}"><div class="lcard-pic">${qa(lessonArt(s.id), fieldOf(t.id))}<b>${esc(s.id)}</b>${lessonDone(t, s) ? tick(true) : hasMedia(s.id) ? '<span class="film-dot">Film</span>' : ''}</div><h3>${esc(s.title)}</h3><p>${esc(firstWords(s))}</p><div class="lcard-foot"><span>${minutes(s)} min read</span>${n ? `<span>${plural(n, 'question')}</span>` : ''}${(TRY[s.id] || []).length ? '<span>Simulation</span>' : ''}</div></a>`; }).join('')}</div>
    <div class="ps-cta">${ctaCard(href('topic', t.id, 'practice'), 'test', 'Practice questions', `${plural(t.questions.length, 'question')}, with a hint when you miss.`, t.id)}${ctaCard(href('topic', t.id, 'written'), 'notes', 'Written questions', `${plural(t.written.length, 'exam-style answer')} with mark schemes.`, t.id)}${terms ? ctaCard(href('topic', t.id, 'cards'), 'cards', 'Flashcards', `${plural(terms, 'key term')} to know word for word.`, t.id) : ''}</div>
    <p class="board-more"><a href="${href('activities', t.id, 'match')}">For teachers: set a class activity on this topic ${ICON.arrow}</a></p>
    ${neighbours('Topics', prev && [href('topic', prev.id), `Topic ${prev.id}`, prev.title], next && [href('topic', next.id), `Topic ${next.id}`, next.title])}</div>`;
}

/* ---------------- a lesson: the lessons of its topic, the white sheet, and what is in it ---------------- */
// one picture in view under a section, any others one tap away
function pictures(html) {
  const all = html.split(/(?=<figure class="picture)/).filter(x => x.trim());
  return all.length < 2 ? html : `${all[0]}<details class="more"><summary>${plural(all.length - 1, 'more picture')}</summary><div>${all.slice(1).join('')}</div></details>`;
}
const tryCards = (list, all = false) => list.map(x => { const n = x.topic || {logic: '10'}[x.id] || '1'; return `<a class="toolcard panel" href="${x.scene ? href('tools', 'live', x.id) : href('tools', x.id)}"${hue(n)}><span class="tool-pic" aria-hidden="true">${qa('s-' + (x.scene && x.id === 'logic' ? 'gates' : x.id), fieldOf(n))}${x.scene ? `<i>${PLAY}</i>` : ''}</span><b>${esc(x.name)}</b><span>${esc(x.blurb || 'Shows the working, step by step.')}</span>${all ? `<small>Topic ${esc(n)}</small>` : ''}</a>`; }).join('');
const worked = (w, k, n) => `<div class="worked" data-worked><h3>${inline(w.q)}</h3>${codeBlock(w.code, 'given')}
  <ol class="steps">${w.steps.map((x, j) => `<li ${j ? 'hidden' : ''}>${inline(x)}</li>`).join('')}</ol>
  ${table(w.table) ? `<div class="worked-table" hidden>${table(w.table)}</div>` : ''}<p class="answer" hidden><strong>Answer:</strong> ${inline(w.answer)}</p>
  <div class="row"><button class="btn small" type="button" data-step>Show the next step</button><button class="btn small ghost" type="button" data-allsteps>Show all</button></div></div>`;
const doneRow = (t, s) => { const all = objDone(s), quiz = !all && quizDone(t, s); return `<div class="done-row" id="done"><p>${all ? 'You have finished this lesson.' : quiz ? 'You have answered every question on this lesson right.' : 'Read it, tried the questions, understood it?'}</p>${quiz ? '' : `<button type="button" class="btn small${all ? ' ghost' : ''}" data-done>${all ? 'Done ✓ (undo)' : 'Mark as done'}</button>`}</div>`; };
function lesson(t) {
  const s = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0], i = ALL.findIndex(x => x.s === s);
  const nq = t.questions.filter(q => q.sub === s.id).length, nw = t.written.filter(w => w.sub === s.id).length, names = filmNames(s.id);
  const sims = (TRY[s.id] || []).map(id => ALLTOOLS.find(x => x.id === id)).filter(Boolean);
  const parts = s.notes.map((n, k) => [`s${k + 1}`, `${k + 1}. ${n.h}`]);
  const add = (id, name) => { parts.push([id, name]); return id; };
  const block = (id, name, html, side = '') => `<section class="block" id="${add(id, name)}"><h2>${name}${side}</h2>${html}</section>`;
  const w = s.worked || [];
  const more = [
    w.length ? block('worked', w.length > 1 ? 'Worked examples' : 'Worked example', w.map((x, k) => k ? `<details class="more"><summary>Another one: ${inline(x.q.split('\n')[0])}</summary>${worked(x)}</details>` : worked(x)).join('')) : '',
    sims.length ? block('try', 'Try it', `<div class="toolrow">${tryCards(sims)}</div>`) : '',
    s.keyTerms?.length ? block('terms', 'Key terms', `<dl class="defs">${s.keyTerms.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}</dl>`, ` <a class="chip" href="${href('terms', 'lecture', s.id)}">Learn them ${ICON.arrow}</a>`) : '',
    (s.mistakes || []).length || (s.examTips || []).length ? `<div class="pair">${(s.mistakes || []).length ? `<section class="call warn" id="${add('watch', 'Watch out')}"><h2>Watch out</h2><ul>${s.mistakes.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}${(s.examTips || []).length ? `<section class="call exam" id="${add('marks', 'What earns the marks')}"><h2>What earns the marks</h2><ul>${s.examTips.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}</div>` : '',
    nq ? block('check', 'Check yourself', `<div id="quiz" class="quiz-box">${quizHtml(t, s.id)}</div>`) : '',
    nw ? block('write', 'Write it', `<p class="sub">${plural(nw, 'exam-style question')} on this lesson, each with its mark scheme.</p><div class="row"><a class="btn small" href="${href('topic', t.id, 'written', s.id)}">Written questions ${ICON.arrow}</a></div>`) : '',
  ].join('');
  return `<div class="lecture"${hue(t.id)}>
    <aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>Topic ${esc(t.id)}</h4>${t.subtopics.map(x => `<a href="${href('topic', t.id, 'learn', x.id)}" class="${x === s ? 'is-on' : ''}${lessonDone(t, x) ? ' is-done' : ''}"${x === s ? ' aria-current="page"' : ''} data-lesson="${esc(x.id)}"><b>${esc(x.id)}</b><span>${esc(x.title)}</span>${tick(lessonDone(t, x))}</a>`).join('')}
      <h4>Go to</h4><a class="one" href="${href('topic', t.id)}">Topic ${esc(t.id)} overview</a><a class="one" href="${href('topic', t.id, 'practice')}">Practice questions</a><a class="one" href="${href('topic', t.id, 'cards')}">Flashcards</a><a class="one" href="#/">All topics</a></div></aside>
    <article class="sheet"><header class="lect-head is-band">${band(lessonArt(s.id), fieldOf(t.id), i)}<div class="ph-words">${crumbs([href('topic', t.id), `Topic ${t.id}`], s.id)}<h1>${esc(s.title)}</h1>
        <div class="lect-tags"><span class="tag">0478 · ${esc(s.id)}</span><span>${minutes(s)} min read</span>${nq ? `<span>${plural(nq, 'question')}</span>` : ''}</div></div></header>
      <div class="first-look goals"><h2 class="lbl">You should be able to</h2><ul>${s.objectives.map((o, k) => { const key = `${s.id}:${k}`; return `<li><label><input type="checkbox" data-obj="${esc(key)}" ${store.obj[key] ? 'checked' : ''}><span>${inline(o)}</span></label></li>`; }).join('')}</ul></div>
      ${names.length ? filmStrip(mediaFor(s.id), names.length > 1 ? 'Watch the lesson films' : 'Watch the lesson film', esc(names.join(' · ')), filmIds(s.id)[0]) : ''}
      <div class="notes">${hasFigures(s.id) ? '' : diagramFor(s.id)}
      ${s.notes.map((n, k) => `<section class="note" id="s${k + 1}"><h2><i aria-hidden="true">${k + 1}</i>${esc(n.h)}</h2>${prose(n.body)}${codeBlock(n.code, n.lang)}${table(n.table)}${pictures(figuresAt(s.id, k))}</section>`).join('')}</div>
      ${more}
      ${doneRow(t, s)}
      <div data-fn-end></div>
    </article>
    <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${parts.map(([id, name], k) => `<a href="${href('topic', t.id, 'learn', s.id)}" data-sec="${id}"${k ? '' : ' class="is-on"'}><span>${esc(name)}</span></a>`).join('')}</div></aside></div>`;
}
// the shared bar, next lesson card and arrow keys (../nav.js): the next lesson runs on into the next topic
function tellNav() {
  if (!window.FreshNav) return;
  if (route.page !== 'topic' || route.tab !== 'learn') { window.FreshNav.page(); return; }
  const t = topicById(route.topic), i = ALL.findIndex(x => x.s.id === route.sub), go = x => x && {href: href('topic', x.t.id, 'learn', x.s.id), code: x.s.id, title: x.s.title, pic: `<span class="fn-qa"${hue(x.t.id)}>${qa(lessonArt(x.s.id), fieldOf(x.t.id))}</span>`};
  window.FreshNav.lesson({up: {href: href('topic', t.id), title: `Topic ${t.id}: ${t.title}`}, code: t.subtopics.find(x => x.id === route.sub).id, title: ALL[i].s.title, prev: go(ALL[i - 1]), next: go(ALL[i + 1]),
    list: t.subtopics.map(s => ({href: href('topic', t.id, 'learn', s.id), code: s.id, title: s.title, done: lessonDone(t, s), on: s.id === route.sub}))});
}
// the list on the right follows the student's place
let spy = null;
function follow() {
  spy?.disconnect(); spy = null;
  const links = [...app.querySelectorAll('.toc [data-sec]')]; if (!links.length || !('IntersectionObserver' in window)) return;
  spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === e.target.id)); }, {rootMargin: '-20% 0px -70% 0px'});
  links.forEach(a => { const x = document.getElementById(a.dataset.sec); if (x) spy.observe(x); });
}

/* practice state lives outside render so it survives re-render */
let quiz = {key: '', order: [], at: 0, choice: null, wrong: [], solved: false, firstTry: 0, seen: 0};
function quizFor(t, sub) {
  const key = `${t.id}|${sub}`;
  if (quiz.key !== key) {
    const order = t.questions.map((q, i) => [q, i]).filter(([q]) => sub === 'all' || q.sub === sub).map(([, i]) => i);
    // unanswered first, so returning students meet new questions
    order.sort((a, b) => (store.mcq[`${t.id}:${a}`] ? 1 : 0) - (store.mcq[`${t.id}:${b}`] ? 1 : 0));
    quiz = {key, order, at: 0, choice: null, wrong: [], solved: false, firstTry: 0, seen: 0};
  }
  return quiz;
}

// the four parts of a topic, on its practice, written and flashcards pages
const topicTabs = (t, on) => `<nav class="seg" aria-label="Topic ${esc(t.id)}">${[['', 'Lessons'], ['practice', 'Practice'], ['written', 'Written'], ['cards', 'Flashcards']].map(([id, name]) => `<a href="${id ? href('topic', t.id, id) : href('topic', t.id)}"${on === id ? ' class="is-on" aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
const afterTab = t => { const n = {practice: ['written', 'Written questions'], written: ['cards', 'Flashcards']}[route.tab], nt = TOPICS[TOPICS.indexOf(t) + 1]; return neighbours('What next', [href('topic', t.id), `Topic ${t.id}`, 'All its lessons'], n ? [href('topic', t.id, n[0]), 'Next', n[1]] : nt ? [href('topic', nt.id), `Next · Topic ${nt.id}`, nt.title] : [href('exam'), 'Next', 'Exam practice desk']); };
const lessonChips = (t, tab) => `<div class="chips" role="group" aria-label="Choose a lesson"><a class="chip${route.sub === 'all' ? ' is-on' : ''}" href="${href('topic', t.id, tab, 'all')}">All lessons</a>${t.subtopics.filter(x => (tab === 'written' ? t.written : t.questions).some(q => q.sub === x.id)).map(x => `<a class="chip${route.sub === x.id ? ' is-on' : ''}" href="${href('topic', t.id, tab, x.id)}">${esc(x.id)} ${esc(x.title)}</a>`).join('')}</div>`;
const topicSub = (t, name, lead, pic, body) => `<div class="page"${hue(t.id)}>${crumbs([href('topic', t.id), `Topic ${t.id}`], name)}${pageHead({bare: true, kicker: `Topic ${t.id} · ${t.title}`, title: name, lead, pic, topic: t.id})}${topicTabs(t, route.tab)}${body}${afterTab(t)}</div>`;

// one question at a time: `sub` is a lesson, or 'all'. In a lesson it is drawn in its own box, so the page does not move
function quizHtml(t, sub) {
  const z = quizFor(t, sub), inLesson = route.tab === 'learn';
  if (!z.order.length) return '<p class="empty">No questions for this lesson yet.</p>';
  if (z.at >= z.order.length) return `<div class="quiz-end"><h3 tabindex="-1">${z.firstTry} of ${z.order.length} right first time</h3>
    <p>${z.firstTry === z.order.length ? 'Every one right. Now try the written questions, as the exam asks them.' : 'Read the explanations for the ones you missed, then go round again.'}</p>
    <div class="row"><button class="btn small" type="button" data-restart>Go again</button><a class="btn small ghost" href="${inLesson ? href('topic', t.id, 'written', sub) : href('topic', t.id, 'written')}">Written questions</a></div></div>`;
  const qi = z.order[z.at], q = t.questions[qi], got = store.mcq[`${t.id}:${qi}`];
  return `<div class="quiz-top"><span>Question ${z.at + 1} of ${z.order.length}</span>${inLesson ? '' : `<span>${esc(q.sub)} ${esc(t.subtopics.find(x => x.id === q.sub)?.title || '')}</span>`}${got && !z.solved ? '<span class="got">Answered right before</span>' : ''}</div>
    <h3 class="quiz-q" tabindex="-1">${inline(q.q).replace(/\n/g, '<br>')}</h3>${codeBlock(q.code, 'code')}
    <div class="options" role="radiogroup" aria-label="Answers">${q.options.map((o, k) => {
      const state = z.solved && k === q.correct ? 'right' : z.wrong.includes(k) ? 'wrong' : z.choice === k ? 'picked' : '';
      return `<button type="button" role="radio" aria-checked="${z.choice === k}" class="option ${state}" data-opt="${k}" ${z.solved || z.wrong.includes(k) ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`;
    }).join('')}</div>
    <div role="status">${z.solved ? `<div class="feedback good"><strong>${z.wrong.length ? 'Got there.' : 'Correct.'}</strong> ${inline(q.why)}</div>` : z.wrong.length ? `<div class="feedback hint"><strong>Not quite.</strong> ${inline(q.hint)}</div>` : ''}</div>
    <div class="row">${z.solved ? `<button class="btn small" type="button" data-next>${z.at + 1 < z.order.length ? 'Next question' : 'See your score'} ${ICON.arrow}</button>` : `<button class="btn small" type="button" data-check ${z.choice === null ? 'disabled' : ''}>Check answer</button><button class="btn small ghost" type="button" data-skip>Skip</button>`}</div>`;
}
function paintQuiz(focus) {
  const box = app.querySelector('#quiz'); if (!box) return;
  box.innerHTML = quizHtml(topicById(route.topic), route.sub);
  const el = focus && box.querySelector(focus); el?.focus({preventScroll: true});
  if (focus === 'h3') el?.scrollIntoView({block: 'nearest'});
}
const practice = t => topicSub(t, 'Practice questions', 'Choose an answer and check it. You get a hint when you miss and the reason when you get there.', 'test', `${lessonChips(t, 'practice')}<section class="panel ask" id="quiz">${quizHtml(t, route.sub)}</section>`);

// answers being written, kept in this browser so that a reload or a phone closing the page does not lose them
const DRAFT_KEY = 'fresh:igcse-cs:drafts:v1';
let drafts = {};
try { drafts = {...JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}')}; } catch { /* storage unavailable */ }
function draft(key, text) {
  if (text) drafts[key] = text; else delete drafts[key];
  clearTimeout(draft.t); draft.t = setTimeout(keepDrafts, 400);
}
function keepDrafts() { clearTimeout(draft.t); draft.t = 0; try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch { /* storage unavailable */ } }
window.addEventListener('pagehide', () => { if (draft.t) keepDrafts(); });
// Written answers are marked on the student's device by ../local-marker.js: key words at once, then the local AI
// (the one Chemistry uses) checks the points they missed, if the student has downloaded it.
const marker = window.LocalMarker || {mount() {}, note: () => '',   // if that script did not load, the mark scheme is still there to read
  block: ({points, model}) => `<details class="lm-scheme"><summary>Mark scheme</summary><ul class="lm-pts is-plain">${points.map(p => `<li><span class="lm-pt">${p}</span></li>`).join('')}</ul>${model}</details>`};
marker.mount({topics: TOPICS, name: 'Computer Science', reader: 'cs', aiAll: true, saved: async (key, r) => {
  const first = store.written[key] == null;
  store.written[key] = r.score; save();
  if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast(`Saved ${r.score}/${r.max} · +10 GIS Points`);
  else toast(`Saved ${r.score}/${r.max}`);
  if (!document.activeElement?.matches('textarea')) render();   // not while the next answer is being typed
}});
function written(t) {
  return topicSub(t, 'Written questions', 'Write your answer as you would in the exam, then mark it with the mark scheme or get a quick mark by key words.', 'notes', `${lessonChips(t, 'written')}${marker.note()}
  ${t.written.map((w, i) => {
    if (route.sub !== 'all' && w.sub !== route.sub) return '';
    const key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="panel ask written" id="w-${i}">
      <div class="quiz-top"><span>${esc(w.sub)} ${esc(t.subtopics.find(x => x.id === w.sub)?.title || '')}</span><span class="marks">[${plural(w.marks, 'mark')}]</span></div>
      <h2 class="quiz-q">${inline(w.q).replace(/\n/g, '<br>')}</h2>${questionParts(w, {table, codeBlock, draft: drafts[key]})}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}"${isCode(w) ? ' data-code' : ''} placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      ${marker.block({key, w, points: w.markScheme.map(inline), model: modelParts(w, codeBlock), saved: score})}
    </section>`;
  }).join('')}`);
}

// Flashcards: progress per lesson, one study card, then every card in a gallery (same layout as Coordinated Science)
let deck = {key: '', order: [], at: 0, flipped: false, sub: ''};
const deckTerms = t => t.subtopics.flatMap(s => (s.keyTerms || []).map(([k, v]) => ({k, v, s: s.id})));
function cards(t) {
  const terms = deckTerms(t);
  if (deck.key !== t.id) deck = {key: t.id, order: terms.map((_, i) => i), at: 0, flipped: false, sub: ''};
  if (!terms.length) return '<p class="empty">No key terms for this topic yet.</p>';
  const knows = x => !!store.cards[`${t.id}:${x.k}`];
  const known = terms.filter(knows).length, pct = Math.round(known / terms.length * 100);
  const subs = t.subtopics.filter(s => (s.keyTerms || []).length);
  const dot = x => `<i class="fcx-dot ${knows(x) ? 'known' : 'learning'}"></i>${knows(x) ? 'Known' : 'Still learning'}`;
  const ring = `<div class="fcx-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="52"/>${pct ? `<circle class="arc m" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${pct} 100"/>` : ''}</svg><div><b>${pct}%</b><span>known</span></div></div>`;
  const progress = `<section class="fcx-progress" aria-label="Your flashcard progress">
    <div class="fcx-side"><div class="fcx-sum">${ring}<div class="fcx-stats"><div><b>${known}</b><span><i class="fcx-dot known"></i>Known</span></div><div><b>${terms.length - known}</b><span><i class="fcx-dot learning"></i>Still learning</span></div></div></div>
      <p class="fcx-note">${known} of ${terms.length} key terms known in this topic. Pick a lesson to study only its terms.</p></div>
    <div class="fcx-decks">${subs.map(s => { const list = terms.filter(x => x.s === s.id), k = list.filter(knows).length;
      return `<button type="button" class="fcx-deck${deck.sub === s.id ? ' on' : ''}" data-deck="sub:${esc(s.id)}" aria-pressed="${deck.sub === s.id}"><span class="fcx-dn"><b>Lesson ${esc(s.id)}</b><small>${esc(s.title || '')}</small></span><span class="fcx-bar" aria-hidden="true"><i style="width:${k / list.length * 100}%"></i></span><span class="fcx-dc">${k}/${list.length}</span></button>`; }).join('')}</div>
  </section>`;
  let stage;
  if (deck.at >= deck.order.length) stage = `<div class="fcx-done">${ring}<h2>Deck finished.</h2><p>You know ${known} of ${terms.length} key terms in this topic.</p>
    <div class="fcx-rate"><button class="fcx-go" type="button" data-deck="again">Study unknown terms</button><button class="fcx-chip big" type="button" data-deck="all">Restart full deck</button></div></div>`;
  else {
    const c = terms[deck.order[deck.at]], n = `${deck.at + 1} of ${deck.order.length}`;
    stage = `<button type="button" class="fcx-big${deck.flipped ? ' is-back' : ''}" data-flip aria-label="${deck.flipped ? 'Definition shown: flip back' : 'Flip to see the definition'}">
      <span class="fcx-face fcx-front"><small class="fcx-kick">Key term · ${n}</small><span class="fcx-term">${esc(c.k)}</span><span class="fcx-meta">${dot(c)} · Lesson ${esc(c.s)}</span><small class="fcx-hint">Say the definition out loud, then flip</small></span>
      <span class="fcx-face fcx-back"><small class="fcx-kick">Definition · ${n}</small><span class="fcx-def">${inline(c.v)}</span><span class="fcx-meta">${esc(c.k)} · Lesson ${esc(c.s)}</span></span></button>
    <div class="fcx-rate" data-when="back"${deck.flipped ? '' : ' hidden'}><button class="fcx-r hard" type="button" data-deck="miss"><b>Still learning</b></button><button class="fcx-r good" type="button" data-deck="know"><b>I knew it</b></button></div>
    <div class="fcx-rate" data-when="front"${deck.flipped ? ' hidden' : ''}><button class="fcx-go" type="button" data-flip>Flip card</button></div>
    <p class="fcx-keys"><kbd>Space</kbd> flip <i>·</i> <kbd>←</kbd> still learning <i>·</i> <kbd>→</kbd> knew it</p>`;
  }
  return `<div class="fcx">${progress}
  <section class="fcx-study" aria-label="Study cards">
    <div class="fcx-row"><span class="fcx-count"><b>${deck.sub ? esc(deck.sub) + ' terms' : deck.order.length < terms.length ? 'Unknown terms' : 'All terms'}</b> · ${known}/${terms.length} known</span>${deck.sub || deck.order.length < terms.length ? '<button class="fcx-chip" type="button" data-deck="all">All terms</button>' : ''}<button class="fcx-chip" type="button" data-deck="shuffle">Shuffle</button></div>
    <div class="fcx-stage">${stage}</div>
  </section>
  <section class="fcx-gallery" aria-label="All cards"><h2>All cards</h2><p>Tap a card to see its definition.</p>
    <div class="fcx-grid">${terms.map(x => `<button type="button" class="fcx-tile ${knows(x) ? 'known' : 'learning'}" data-tile aria-expanded="false"><span class="fcx-tag">${dot(x)}</span><b>${esc(x.k)}</b><span class="fcx-back">${inline(x.v)}</span><small>Lesson ${esc(x.s)}</small></button>`).join('')}</div></section>
  </div>`;
}
const cardsPage = t => topicSub(t, 'Flashcards', 'Say the definition out loud, then flip the card.', 'cards', cards(t));

/* ---------------- simulations & tools ---------------- */
const SCENE_CARDS = SCENES.map(x => ({...x, scene: true, blurb: x.what.split('. ')[0] + '.'}));
function toolsPage() {
  const back = [href('tools'), 'Simulations'];
  if (route.scene) {
    const sc = SCENES.find(x => x.id === route.scene), t = topicById(sc.topic);
    return `<div class="page"${hue(sc.topic)}>${pageHead({path: [back, sc.name], kicker: `Topic ${t.id} · ${t.title}`, title: sc.name, lead: 'One big idea from the course, drawn live.', pic: 's-' + (sc.id === 'logic' ? 'gates' : sc.id), topic: sc.topic})}
      ${toolChips(sc.id, true)}<section class="panel tool live-scene"><div class="lp-scene-stage"><canvas aria-label="Live drawing: ${esc(sc.name)}" role="img"></canvas></div><p>${esc(sc.what)}</p><div class="row"><a class="btn small ghost" href="${href('topic', sc.topic)}">Learn it in Topic ${esc(sc.topic)}</a></div></section></div>`;
  }
  const x = ALLTOOLS.find(z => z.id === route.tool);
  if (!x) return `<div class="page">${pageHead({path: ['Simulations'], kicker: 'Try it', title: 'Simulations and calculators', lead: 'Run the ideas yourself, then check your working. Every calculator shows the method, not just the answer.', pic: 'tools'})}
    <h2 class="group-h">Simulations</h2><div class="toolrow">${tryCards(SIMS, true)}</div>
    <h2 class="group-h">Calculators</h2><div class="toolrow">${tryCards(TOOLS, true)}</div>
    <h2 class="group-h">Live pictures</h2><div class="toolrow">${tryCards(SCENE_CARDS, true)}</div></div>`;
  const n = x.topic || (x.id === 'logic' ? '10' : '1'), calc = TOOLS.includes(x), lessons = ALL.filter(l => (TRY[l.s.id] || []).includes(x.id));
  return `<div class="page"${hue(n)}>${pageHead({path: [back, x.name], kicker: `${calc ? 'Calculator' : 'Simulation'} · Topic ${n}`, title: x.name, lead: esc(x.blurb || ''), pic: 's-' + x.id, topic: n, extra: lessons.slice(0, 3).map(l => `<a class="chip" href="${href('topic', l.t.id, 'learn', l.s.id)}">Lesson ${esc(l.s.id)} ${ICON.arrow}</a>`).join('')})}
    ${toolChips(x.id)}<section class="panel tool" id="tool-root"></section></div>`;
}
const toolChips = (id, live) => `<nav class="chips" aria-label="Simulations and calculators">${[...(live ? SCENE_CARDS : []), ...ALLTOOLS, ...(live ? [] : SCENE_CARDS)].map(x => { const on = x.id === id && !!x.scene === !!live; return `<a class="chip${on ? ' is-on' : ''}" href="${x.scene ? href('tools', 'live', x.id) : href('tools', x.id)}"${on ? ' aria-current="page"' : ''}>${esc(x.name)}${x.scene ? ' (live)' : ''}</a>`; }).join('')}</nav>`;

/* ---------------- one quick question, and one key term ---------------- */
let oneQ = null, oneD = null;
function newOneQ() { const t = TOPICS[(Math.random() * TOPICS.length) | 0]; oneQ = {t: t.id, i: (Math.random() * t.questions.length) | 0, pick: null}; }
function newOneD() { const all = buildTerms(TOPICS); oneD = all[(Math.random() * all.length) | 0]; }
function oneQHtml() {
  const t = topicById(oneQ.t), q = t.questions[oneQ.i], done = oneQ.pick != null;
  return `<div class="quiz-top"><span>Topic ${esc(t.id)} · ${esc(t.title)}</span></div>
    <h2 class="quiz-q">${inline(q.q).replace(/\n/g, '<br>')}</h2>${codeBlock(q.code, 'code')}
    <div class="options">${q.options.map((o, k) => `<button type="button" class="option ${done && k === q.correct ? 'right' : done && k === oneQ.pick ? 'wrong' : ''}" data-oq="${k}" ${done ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`).join('')}</div>
    <div role="status">${done ? `<div class="feedback ${oneQ.pick === q.correct ? 'good' : 'hint'}"><strong>${oneQ.pick === q.correct ? 'Correct.' : `The answer is ${'ABCD'[q.correct]}.`}</strong> ${inline(q.why)}</div>` : ''}</div>
    <div class="row"><button class="btn small${done ? '' : ' ghost'}" type="button" data-oq-next>Another question</button></div>`;
}
function oneDHtml() {
  const d = oneD;
  return `<div class="quiz-top"><span>Key term · Topic ${esc(d.t.id)}</span></div><h2 class="quiz-q">${esc(d.term)}</h2><p class="one-def">${inline(d.def)}</p>
    <div class="row"><button class="btn small ghost" type="button" data-od-next>Another term</button><a class="chip" href="${href('topic', d.t.id, 'learn', d.s.id)}">Lesson ${esc(d.s.id)} ${ICON.arrow}</a></div>`;
}
function paintOne() {
  const a = app.querySelector('#lp-oq'), b = app.querySelector('#lp-od');
  if (a) a.innerHTML = oneQHtml();
  if (b) b.innerHTML = oneDHtml();
}
function quickPage() {
  if (!oneQ) newOneQ();
  if (!oneD) newOneD();
  return `<div class="page">${pageHead({path: ['One quick question'], kicker: 'Two minutes', title: 'One quick question', lead: 'A question from anywhere in the course, and a key term to learn while you are here.', pic: 'guided'})}
    <div class="duo"><section class="panel ask" id="lp-oq">${oneQHtml()}</section><section class="panel ask" id="lp-od">${oneDHtml()}</section></div></div>`;
}

/* ---------------- your progress ---------------- */
function progressPage() {
  const all = TOPICS.map(topicStats), sum = k => all.reduce((n, s) => n + s[k], 0), overall = Math.round(sum('mastery') / all.length);
  const weakest = TOPICS.map((t, i) => [t, all[i]]).filter(([, s]) => s.correct > 0 || s.ticked > 0).sort((a, b) => a[1].mastery - b[1].mastery)[0];
  const stat = (n, of, words) => `<li><b>${n}<small> / ${of}</small></b><span>${words}</span></li>`;
  return `<div class="page">${pageHead({path: ['Your progress'], kicker: 'Saved in this browser', title: 'Your progress', lead: weakest ? `${esc(weakest[0].title)} is your lowest topic so far. Practise it next.` : 'Tick objectives, answer questions and mark written answers to fill the rings.', pic: 'guided', extra: weakest ? `<a class="btn small" href="${href('topic', weakest[0].id, 'practice')}">Practise Topic ${esc(weakest[0].id)} ${ICON.arrow}</a>` : ''})}
    <section class="panel me"><div class="ring" style="--p:${overall}"><div><strong>${overall}%</strong><small>overall</small></div></div><ul>${stat(doneIn(ALL), ALL.length, 'lessons done')}${stat(sum('correct'), sum('q'), 'questions right')}${stat(sum('ticked'), sum('objs'), 'objectives ticked')}${stat(sum('wDone'), sum('wTotal'), 'written answers marked')}</ul></section>
    <section class="panel me-topics"><h2>Topic by topic</h2><ul>${TOPICS.map((t, i) => `<li${hue(t.id)}><a href="${href('topic', t.id)}"><b>${esc(t.id)}</b><span>${esc(t.title)}</span></a><div class="meter" aria-hidden="true"><i style="--v:${all[i].mastery}%"></i></div><small>${all[i].mastery}%</small></li>`).join('')}</ul></section></div>`;
}

/* ---------------- class activities (activities.js) ---------------- */
function activitiesView() {
  const m = need('activities');
  if (m) { try { return `<div class="page">${m.activitiesPage(TOPICS, route.topic, route.kind, href, route.rest)}</div>`; } catch { /* fall through to the message */ } }
  return `<div class="page">${pageHead({path: ['Class activities'], kicker: 'For teachers', title: 'Class activities', lead: MOD_STATE.activities === 'failed' ? 'Class activities could not load. Reload the page to try again.' : 'Loading class activities…', pic: 'class'})}</div>`;
}

/* ---------------- render & events ---------------- */
const page = html => `<div class="page">${html}</div>`;
const VIEW = {
  exam: () => page(practiceView(route.section)), activities: activitiesView, tools: toolsPage, quick: quickPage, progress: progressPage, home,
  terms: () => page(termsPage(TOPICS, route.view, route.f)), revise: () => page(revisePage()), test: () => page(testsPage()), guided: () => page(guidedPage()),
  topic: () => { const t = topicById(route.topic); return {learn: lesson, practice, written, cards: cardsPage}[route.tab]?.(t) ?? topicPage(t); },
};
const NAMES = {exam: 'Exam practice desk', tools: 'Simulations', test: 'Tests', guided: 'Guided practice', terms: 'Key terms', revise: 'Flashcards', quick: 'One quick question', progress: 'Your progress', activities: 'Class activities'};
function name() {
  const t = route.topic && topicById(route.topic);
  if (route.page === 'topic') return route.tab === 'learn' ? `${route.sub} ${t.subtopics.find(s => s.id === route.sub).title}` : `${{practice: 'Practice: ', written: 'Written questions: ', cards: 'Flashcards: '}[route.tab] || ''}${t.title}`;
  if (route.page === 'home') return route.paper ? `Paper ${route.paper}` : '';
  return [NAMES[route.page], t?.title || ALLTOOLS.find(x => x.id === route.tool)?.name || SCENES.find(x => x.id === route.scene)?.name].filter(Boolean).join(': ');
}
function render(focus = false) {
  route = parse();
  if (route.page === 'topic') { store.last = {topic: route.topic, tab: route.tab, sub: route.sub === 'all' ? '' : route.sub}; save(); }
  document.body.classList.toggle('ac-focus', route.page === 'activities' && route.kind === 'do');
  cleanMedia();
  app.innerHTML = VIEW[route.page]();
  go({home: route.paper ? '' : 'topics', topic: ''}[route.page] ?? route.page, route.page === 'home' ? route.paper : route.page === 'topic' ? topicById(route.topic).paper : 0);
  follow(); tellNav();
  if (route.page === 'activities' && MOD.activities) try { MOD.activities.mountActivities(app, TOPICS, route.topic, route.kind, route.rest); } catch { /* activities are optional */ }
  const wow = app.querySelector('.wow-scene'); if (wow) { mount(wow); window.WOW?.find(); }
  if (route.page === 'exam') {
    const work = document.getElementById('cs-practice-work');
    const section = route.section;
    import('./exam/practice.mjs?v=run-4').then(({mountPractice}) => {
      if (!work.isConnected) return;
      work.replaceChildren();
      mountPractice(work, section);
    }).catch(() => {
      if (work.isConnected) work.textContent = 'The questions could not load. Reload this page to try again.';
    }).finally(() => work.removeAttribute('aria-busy'));
  }
  if (app.querySelector('figure.code[data-lang="pseudocode"]')) import('./exam/run.mjs?v=2').then(m => m.markRunnable(app)).catch(() => {});
  if (route.page === 'topic' && route.tab === 'written') mountCode(app).catch(() => {});
  if (route.page === 'terms') mountTerms(app, () => render());
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim), {codeBlock, table});
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } });
  if (route.page === 'guided') mountGuided(app, TOPICS, {inline, codeBlock, table,
    onMcq: (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } },
    onWritten: async (key, r) => { const first = store.written[key] == null; store.written[key] = r.score; save(); if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast('+10 GIS Points'); }});
  if (route.scene) mountScene(app.querySelector('.live-scene'), route.scene); else unmountScene();
  if (route.tool) { const root = document.getElementById('tool-root'); if (SIMS.some(x => x.id === route.tool)) mountSim(route.tool, root); else mountTool(route.tool, root); }
  for (const strip of app.querySelectorAll('.chips, .cs-tabs')) { const on = strip.querySelector('.is-on, [aria-current]'); if (on && strip.scrollWidth > strip.clientWidth) { const a = on.getBoundingClientRect(), b = strip.getBoundingClientRect(); strip.scrollLeft += a.left - b.left - (b.width - a.width) / 2; } }   // on a phone these scroll sideways: keep the chosen one in view
  const n = name(); document.title = (n ? n + ' · ' : '') + 'Computer Science | Fresh';
  if (focus) { window.scrollTo({top: 0}); app.focus({preventScroll: true}); }
}
// films are drawn only once the strip they wait in is opened
const cleanMedia = () => mountMedia(document.createElement('div'));
app.addEventListener('toggle', e => { if (e.target.matches?.('.film-strip')) { if (e.target.open) mountMedia(e.target); else cleanMedia(); } }, true);
window.addEventListener('hashchange', () => render(true));
window.WOW?.on(show);   // the picture's lights stop while it is off the screen

function paintDone(t, s) {
  const row = app.querySelector('#done'); if (row) row.outerHTML = doneRow(t, s);
  app.querySelector(`.rail [data-lesson="${CSS.escape(s.id)}"]`)?.classList.toggle('is-done', lessonDone(t, s)); const m = app.querySelector(`.rail [data-lesson="${CSS.escape(s.id)}"] .tick`); if (m) m.outerHTML = tick(lessonDone(t, s));
  tellNav();
}
app.addEventListener('change', e => {
  const o = e.target.closest('[data-obj]');
  if (o) {
    if (o.checked) store.obj[o.dataset.obj] = 1; else delete store.obj[o.dataset.obj];
    save();
    const t = topicById(route.topic); paintDone(t, t.subtopics.find(s => s.id === route.sub));
  }
});
app.addEventListener('input', e => {
  if (route.page === 'topic' && onFill(e, ta => { const [id, i] = ta.dataset.draft.split(':'); return topicById(id).written[i]; })) return;
  const d = e.target.closest('[data-draft]');
  if (d) draft(d.dataset.draft, d.value);
});
app.addEventListener('click', async e => {
  const t = route.topic && topicById(route.topic);
  const el = sel => e.target.closest(sel);
  let x;
  if ((x = el('[data-sec]'))) { e.preventDefault(); document.getElementById(x.dataset.sec)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); return; }
  if (el('[data-done]')) {
    const s = t.subtopics.find(z => z.id === route.sub), was = objDone(s);
    s.objectives.forEach((_, k) => { if (was) delete store.obj[`${s.id}:${k}`]; else store.obj[`${s.id}:${k}`] = 1; });
    save(); app.querySelectorAll('[data-obj]').forEach(b => { b.checked = !was; }); paintDone(t, s); app.querySelector('[data-done]')?.focus({preventScroll: true});
    return;
  }
  if ((x = el('[data-oq]'))) { if (oneQ.pick == null) { oneQ.pick = Number(x.dataset.oq); const q = topicById(oneQ.t).questions[oneQ.i]; if (oneQ.pick === q.correct) { const key = `${oneQ.t}:${oneQ.i}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); if (await earn(3, 'IGCSE question correct', 'mcq/' + key)) toast('+3 GIS Points'); } } paintOne(); app.querySelector('[data-oq-next]')?.focus({preventScroll: true}); } return; }
  if (el('[data-oq-next]')) { newOneQ(); paintOne(); return; }
  if (el('[data-od-next]')) { newOneD(); paintOne(); return; }
  if ((x = el('[data-step]'))) {
    const box = x.closest('[data-worked]'), hidden = box.querySelector('.steps li[hidden]');
    if (hidden) hidden.hidden = false;
    if (!box.querySelector('.steps li[hidden]')) { box.querySelectorAll('.answer,.worked-table').forEach(n => n.hidden = false); x.disabled = true; }
    return;
  }
  if ((x = el('[data-allsteps]'))) { x.closest('[data-worked]').querySelectorAll('[hidden]').forEach(n => n.hidden = false); return; }
  if (app.querySelector('#quiz')) {
    if ((x = el('[data-opt]'))) { quiz.choice = Number(x.dataset.opt); paintQuiz(`[data-opt="${quiz.choice}"]`); return; }
    if (el('[data-check]') && quiz.choice !== null) {
      const qi = quiz.order[quiz.at], q = t.questions[qi];
      let won = null;
      if (quiz.choice === q.correct) {
        quiz.solved = true;
        if (!quiz.wrong.length) quiz.firstTry++;
        const key = `${t.id}:${qi}`;
        if (!store.mcq[key] && !quiz.wrong.length) { store.mcq[key] = 1; save(); won = 'mcq/' + key; }
      } else quiz.wrong.push(quiz.choice);
      quiz.choice = null; paintQuiz(quiz.solved ? '[data-next]' : '.option:not(:disabled)');
      if (route.tab === 'learn') paintDone(t, t.subtopics.find(s => s.id === route.sub));
      if (won && await earn(3, 'IGCSE question correct', won)) toast('+3 GIS Points');
      return;
    }
    if (el('[data-next]') || el('[data-skip]')) { quiz.at++; quiz.choice = null; quiz.wrong = []; quiz.solved = false; paintQuiz('h3'); return; }
    if (el('[data-restart]')) { quiz.key = ''; paintQuiz('h3'); return; }
  }
  // flashcards on a topic's Flashcards page (the revise page flips its own cards in revise.js)
  if (route.page === 'topic' && route.tab === 'cards') {
    if ((x = el('[data-tile]'))) { x.setAttribute('aria-expanded', String(x.classList.toggle('is-flip'))); return; }
    if (el('[data-flip]')) { flipCard(); return; }
    if ((x = el('[data-deck]'))) { deckAction(t, x.dataset.deck); return; }
  }
});
function flipCard() {
  // both faces are already on the card, so a flip only swaps which one shows
  const el = app.querySelector('.fcx-big'); if (!el) return;
  deck.flipped = !deck.flipped;
  el.classList.toggle('is-back', deck.flipped); el.classList.remove('fcx-turn'); void el.offsetWidth; el.classList.add('fcx-turn');
  el.setAttribute('aria-label', deck.flipped ? 'Definition shown: flip back' : 'Flip to see the definition');
  app.querySelectorAll('.fcx-stage [data-when]').forEach(x => { x.hidden = (x.dataset.when === 'back') !== deck.flipped; });
  el.focus({preventScroll: true});
}
function deckAction(t, action) {
  const terms = deckTerms(t), all = () => terms.map((_, i) => i);
  if (action === 'know' || action === 'miss') {
    const term = terms[deck.order[deck.at]]?.k;
    if (term == null) return;
    if (action === 'know') store.cards[`${t.id}:${term}`] = 1; else delete store.cards[`${t.id}:${term}`];
    save(); deck.at++; deck.flipped = false;
  } else if (action === 'shuffle') {
    const rest = deck.order.slice(deck.at);
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    deck.order = [...deck.order.slice(0, deck.at), ...rest]; deck.flipped = false;
  } else if (action === 'again') {
    deck.order = all().filter(i => !store.cards[`${t.id}:${terms[i].k}`]); deck.at = 0; deck.flipped = false; deck.sub = '';
    if (!deck.order.length) { toast('You know every term in this topic.'); deck.order = all(); }
  } else if (action === 'all') { deck.order = all(); deck.at = 0; deck.flipped = false; deck.sub = ''; }
  else if (action.startsWith('sub:')) {
    // one lesson's own deck; picking it again goes back to the whole topic
    const id = action.slice(4);
    deck.sub = deck.sub === id ? '' : id; deck.order = all().filter(i => !deck.sub || terms[i].s === deck.sub); deck.at = 0; deck.flipped = false;
  }
  render();
  if (action !== 'shuffle') app.querySelector('.fcx-study')?.scrollIntoView({block: 'nearest'});
  if (action === 'know' || action === 'miss') app.querySelector('.fcx-big')?.focus({preventScroll: true});
}
document.addEventListener('keydown', e => {
  if (route.page !== 'topic' || route.tab !== 'cards' || e.target.closest('input,textarea,select')) return;
  const t = topicById(route.topic);
  // Space on a focused control presses that control; anywhere else it flips the card
  if (e.key === ' ') { if (e.target.closest('button:not(.fcx-big),a')) return; e.preventDefault(); if (deck.at < deck.order.length) flipCard(); }
  else if (deck.flipped && e.key === 'ArrowRight') deckAction(t, 'know');
  else if (deck.flipped && e.key === 'ArrowLeft') deckAction(t, 'miss');
});

render(true);
