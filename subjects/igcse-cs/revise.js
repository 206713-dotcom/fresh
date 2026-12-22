// Revision: build a flashcard deck from chosen topics or your weak spots and test yourself.
// Every key term, multiple-choice question and written question on the site becomes a card.
// Cards you know come back later (spaced repetition); cards you miss come back soon.
import {shownParts} from './question-parts.js?v=1';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const KEY = 'fresh:igcse-cs:rev', DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const GROUP = {bio: 'Biology', chem: 'Chemistry', phys: 'Physics'};
const groupOf = t => t.strand ? GROUP[t.strand] || t.strand : t.paper ? `Paper ${t.paper}` : '';

let mem = {};
try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { mem = {}; }
const saveMem = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* storage unavailable */ } };
const pref = mem._p || (mem._p = {mode: 'smart', topics: [], kinds: ['term', 'mcq', 'written'], size: 20});
if (!pref.dir) pref.dir = 'term';   // key terms: show the term first, or the definition first

let CARDS = null;
function build(TOPICS) {
  if (CARDS) return CARDS;
  CARDS = [];
  for (const t of TOPICS) {
    for (const s of t.subtopics) (s.keyTerms || []).forEach(([k, v], i) => CARDS.push({id: `k:${s.id}:${i}`, kind: 'term', t, sub: s.id, term: k, def: v}));
    t.questions.forEach((q, i) => CARDS.push({id: `q:${t.id}:${i}`, kind: 'mcq', t, sub: q.sub, front: q.q, options: q.options || [], correct: q.correct, why: q.why, show: q}));
    t.written.forEach((w, i) => CARDS.push({id: `w:${t.id}:${i}`, kind: 'written', t, sub: w.sub, front: w.q, marks: w.marks, scheme: w.markScheme || [], show: w}));
  }
  return CARDS;
}
const st = c => mem[c.id];           // [box, due, lapses]
const isDue = c => st(c) && st(c)[1] <= Date.now();
const isWeak = c => st(c) && (st(c)[0] <= 1 || st(c)[2] >= 2);
const counts = all => ({due: all.filter(isDue).length, learning: all.filter(c => st(c) && st(c)[0] < 4).length, mastered: all.filter(c => st(c) && st(c)[0] >= 4).length});

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }

// the deck for the chosen mode
function makeDeck(all, weakTopics) {
  const ok = all.filter(c => pref.kinds.includes(c.kind));
  const n = pref.size === 0 ? 9999 : pref.size;
  if (pref.mode === 'topics') {
    const pool = ok.filter(c => pref.topics.includes(c.t.id));
    // due and weak cards first, then ones not seen yet, then the rest
    const rank = c => isDue(c) || isWeak(c) ? 0 : !st(c) ? 1 : 2;
    return shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, n);
  }
  if (pref.mode === 'all') return shuffle([...ok]).slice(0, n);
  // smart: due cards, then weak ones, then new cards from your lowest-scoring topics
  const due = shuffle(ok.filter(isDue)).sort((a, b) => st(a)[0] - st(b)[0]);
  const weak = shuffle(ok.filter(c => isWeak(c) && !isDue(c)));
  const fresh = weakTopics.flatMap(id => shuffle(ok.filter(c => c.t.id === id && !st(c))));
  return [...new Set([...due, ...weak, ...fresh])].slice(0, n);
}

let run = null;   // {deck, at, flipped, picked, again: [], score: {again, hard, easy}}

const num = n => Number(n).toLocaleString('en-GB');
const plural = (n, w) => `${num(n)} ${w}${n === 1 ? '' : 's'}`;
const isNum = t => /^\d+$/.test(String(t.id));
const topicLabel = t => isNum(t) ? `Topic ${t.id}` : String(t.id);
const hue = t => t.strand ? ` s-${esc(t.strand)}` : ` t-${esc(t.id)}`;   // the class that gives a topic its own colour
const siteName = () => (document.querySelector('.fresh-subject-title')?.textContent || '').trim() || 'IGCSE revision';

// progress ring: m% in green, then l% more in amber
const arc = (cls, v) => v > 0 ? `<circle class="arc ${cls}" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${Math.min(100, v).toFixed(1)} 100"/>` : '';
const ring = (m, l, big, label) => `<div class="fcx-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="52"/>${arc('l', m + l)}${arc('m', m)}</svg><div><b>${big}</b><span>${label}</span></div></div>`;
const stat = (n, cls, label) => `<div><b>${num(n)}</b><span><i class="fcx-dot ${cls}"></i>${label}</span></div>`;

const ICON = {
  smart: '<path d="M13 3 5 13.5h6L10 21l9-11.5h-6z"/>',
  topics: '<path d="M4 6.5h9M4 12h9M4 17.5h6"/><path d="m15.5 16.5 2 2 3.5-4.5"/>',
  all: '<path d="M3.5 7H7c5 0 5 10 10 10h3.5M3.5 17H7c1.5 0 2.6-.9 3.5-2.2M20.5 7H17c-1.5 0-2.6.9-3.5 2.2"/><path d="m18 4.5 2.5 2.5L18 9.5M18 14.5l2.5 2.5L18 19.5"/>',
};

// every topic as a deck you can pick: mastered and learning shares, and how many are due
function decks(TOPICS, all) {
  const by = new Map();
  for (const c of all) { const r = by.get(c.t.id) || by.set(c.t.id, {n: 0, m: 0, l: 0, d: 0}).get(c.t.id); r.n++; const s = st(c); if (s) { if (s[0] >= 4) r.m++; else r.l++; if (s[1] <= Date.now()) r.d++; } }
  const groups = [];
  for (const t of TOPICS) { const g = groupOf(t); let G = groups.find(x => x.name === g); if (!G) groups.push(G = {name: g, strand: t.strand, rows: []}); G.rows.push(t); }
  const many = TOPICS.length > 14 ? ' many' : '';
  return groups.map(G => {
    let gm = 0, gn = 0;
    const rows = G.rows.map(t => {
      const r = by.get(t.id) || {n: 0, m: 0, l: 0, d: 0}, on = pref.mode === 'topics' && pref.topics.includes(t.id);
      gm += r.m; gn += r.n;
      return `<button type="button" class="fcx-deck pick${on ? ' on' : ''}${hue(t)}" data-only="${esc(t.id)}" aria-pressed="${on}">
        <span class="fcx-tick" aria-hidden="true"></span>
        <span class="fcx-dn"><b>${esc(topicLabel(t))}</b><small>${esc(t.title)}</small></span>
        <span class="fcx-bar" aria-hidden="true"><i class="m" style="width:${r.n ? r.m / r.n * 100 : 0}%"></i><i class="l" style="width:${r.n ? r.l / r.n * 100 : 0}%"></i></span>
        <span class="fcx-dc">${r.d ? `<em>${r.d} due</em>` : ''}<span>${r.m}/${r.n}</span></span></button>`;
    }).join('');
    return `<section class="rvx-grp${hue(G.rows[0])}"${G.name ? ` aria-label="${esc(G.name)}"` : ''}>${G.name ? `<h3><i aria-hidden="true"></i>${esc(G.name)}<small>${num(gm)} of ${num(gn)} mastered</small></h3>` : ''}<div class="fcx-decks${many}">${rows}</div></section>`;
  }).join('');
}

function setup(TOPICS, all, weakTopics) {
  const c = counts(all), fresh = all.length - c.learning - c.mastered, preview = makeDeck(all, weakTopics).length;
  const pc = n => all.length ? n / all.length * 100 : 0, seen = c.learning + c.mastered;
  const mode = (id, title, sub) => `<button type="button" class="rvx-mode${pref.mode === id ? ' on' : ''}" data-mode="${id}" aria-pressed="${pref.mode === id}"><span class="rvx-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON[id]}</svg></span><span class="rvx-mt"><b>${title}</b><small>${sub}</small></span><i class="rvx-radio" aria-hidden="true"></i></button>`;
  const weakName = weakTopics.slice(0, 2).map(id => TOPICS.find(t => t.id === id)?.title).filter(Boolean).join(' and ');
  const chosen = pref.topics.map(id => TOPICS.find(t => t.id === id)).filter(Boolean);
  const chosenText = chosen.length ? (chosen.every(isNum) ? `Topic${chosen.length > 1 ? 's' : ''} ` : '') + chosen.slice(0, 4).map(t => esc(t.id)).join(', ') + (chosen.length > 4 ? ` and ${chosen.length - 4} more` : '') : 'Pick decks from the list';
  const seg = (label, attr, list, isOn, multi) => `<div class="rvx-opt"><span>${label}</span><div class="rvx-seg${multi ? ' multi' : ''}" role="group" aria-label="${label}">${list.map(([k, l]) => `<button type="button" data-${attr}="${k}" class="${isOn(k) ? 'on' : ''}" aria-pressed="${isOn(k)}">${l}</button>`).join('')}</div></div>`;
  const startLabel = preview ? `Start ${plural(preview, 'card')} <span aria-hidden="true">→</span>` : pref.mode === 'topics' && !chosen.length ? 'Choose a deck first' : pref.mode === 'topics' ? 'No cards of these types' : 'Nothing due yet: try Everything';
  const start = `<button type="button" class="fcx-go rvx-start" data-start ${preview ? '' : 'disabled'}>${startLabel}</button>`;
  const site = siteName();
  return `<section class="fcx fcx-page rvx-setup">
    <nav class="fcx-crumbs" aria-label="Breadcrumb"><a href="#/">${esc(site.replace(/^IGCSE\s+/, ''))}</a><span aria-hidden="true">›</span><span aria-current="page">Flashcards</span></nav>
    <header class="fcx-head"><p class="fcx-kicker">Cambridge ${esc(site)}</p><h1>Flashcards</h1>
      <p class="fcx-lead">Recall first, then flip and rate yourself honestly. Cards you miss come back soon; cards you know come back later.</p></header>
    <div class="fcx-progress">
      <div class="fcx-side">
        <div class="fcx-sum">${ring(pc(c.mastered), pc(c.learning), Math.round(pc(c.mastered)) + '%', 'mastered')}
          <div class="fcx-stats">${stat(c.mastered, 'mastered', 'Mastered')}${stat(c.learning, 'learning', 'Learning')}${stat(fresh, 'new', 'New')}${stat(c.due, 'due', 'Due now')}</div></div>
        <p class="fcx-note">${Math.round(pc(seen))}% of all ${num(all.length)} cards studied at least once.</p>
        <div class="rvx-build">
          <h2>Start a round</h2>
          <div class="rvx-modes" role="group" aria-label="What to revise">
            ${mode('smart', 'Due and weak cards', c.due ? `${num(c.due)} due now` : weakName ? `Starts with ${esc(weakName)}` : 'The best place to start')}
            ${mode('topics', 'Chosen topics', chosenText)}
            ${mode('all', 'Everything', `${num(all.length)} cards, shuffled`)}
          </div>
          <div class="rvx-opts">
            ${seg('Card types', 'kind', [['term', 'Key terms'], ['mcq', 'Questions'], ['written', 'Mark schemes']], k => pref.kinds.includes(k), true)}
            ${pref.kinds.includes('term') ? seg('Key terms show', 'dir', [['term', 'Term first'], ['def', 'Definition first']], k => pref.dir === k) : ''}
            ${seg('Cards per round', 'size', [[10, '10'], [20, '20'], [40, '40'], [0, 'All']], k => pref.size === k)}
          </div>
          ${start}
          <p class="fcx-keys"><kbd>Space</kbd> flip <i>·</i> <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> rate <i>·</i> <kbd>A</kbd>–<kbd>D</kbd> answer <i>·</i> <kbd>Esc</kbd> end</p>
        </div>
      </div>
      <div class="rvx-col">
        <div class="rvx-col-h"><div><h2>Your decks</h2><p>Pick one or more decks to revise just those topics.</p></div><p class="rvx-key"><span><i class="fcx-dot mastered"></i>Mastered</span><span><i class="fcx-dot learning"></i>Learning</span></p></div>
        ${decks(TOPICS, all)}
        <div class="rvx-foot">${start}</div>
      </div>
    </div>
  </section>`;
}

const KIND = {term: 'Key term', mcq: 'Question', written: 'Written question'};
const L = 'ABCDEFGH';
const marks = n => `${n} mark${n === 1 ? '' : 's'}`;
function faces(c) {
  if (c.kind === 'term') {
    const defFirst = pref.dir === 'def';
    return defFirst ? {
      kick: 'Definition', front: `<span class="fcx-def">${inline(c.def)}</span>`, hint: 'Name the term, then flip',
      label: 'The term', back: `<span class="fcx-term">${inline(c.term)}</span>`,
    } : {
      kick: KIND.term, front: `<span class="fcx-term">${inline(c.term)}</span>`, hint: 'Say the definition out loud, then flip',
      label: 'Definition', back: `<span class="fcx-def">${inline(c.def)}</span>`, foot: esc(c.term),
    };
  }
  if (c.kind === 'mcq') return {
    kick: KIND.mcq, front: `<span class="fcx-q">${inline(c.front)}</span>`, hint: 'Pick an answer below, or flip to see it',
    label: 'Answer', back: `<span class="rvx-ans"><i aria-hidden="true"></i><span>${inline(c.options[c.correct])}</span></span>${c.why ? `<span class="rvx-why"><b>Why</b>${inline(c.why)}</span>` : ''}`,
  };
  return {
    kick: `${KIND.written} · ${marks(c.marks)}`, front: `<span class="fcx-q">${inline(c.front)}</span>`, hint: 'List the mark-scheme points, then flip',
    label: `Mark scheme · ${marks(c.marks)}`, back: `<span class="rvx-ms">${c.scheme.map(m => `<span>${inline(m)}</span>`).join('')}</span>`,
  };
}
const TAG = {new: 'New', learning: 'Learning', tricky: 'Tricky', mastered: 'Mastered'};
// the code, circuit or table a question is about, under its card
let draw = null;
const given = c => { const html = draw && c.show ? shownParts(c.show, draw) : ''; return html ? `<div class="rvx-given">${html}</div>` : ''; };
function card() {
  const d = run.deck, c = d[run.at], s = st(c), f = faces(c);
  const tag = s ? (s[0] >= 4 ? 'mastered' : s[2] >= 2 ? 'tricky' : 'learning') : 'new';
  const sug = c.kind === 'mcq' && run.picked != null ? (run.picked === c.correct ? 2 : 0) : -1;
  const where = `${esc(c.sub)} · ${esc(c.t.title)}`;
  const choices = c.kind === 'mcq' ? `<div class="rvx-choices" role="group" aria-label="Answer options">${c.options.map((o, i) => {
    const cls = run.picked == null ? '' : i === c.correct ? ' right' : i === run.picked ? ' wrong' : ' dim';
    return `<button type="button" class="rvx-choice${cls}" data-pick="${i}" ${run.picked != null ? 'disabled' : ''}><b>${L[i]}</b><span>${inline(o)}</span>${cls === ' right' ? '<i role="img" aria-label="correct">✓</i>' : cls === ' wrong' ? '<i role="img" aria-label="your answer, wrong">✗</i>' : ''}</button>`;
  }).join('')}</div>` : '';
  const gap = GAPS[Math.min(5, (s ? s[0] : 0) + 1)];
  return `<section class="fcx fcx-page rvx-play">
    <div class="fcx-study${hue(c.t)}">
      <div class="rvx-top"><button type="button" class="fcx-chip" data-quit><span aria-hidden="true">✕</span> End round</button><div class="rvx-bar" role="progressbar" aria-label="Round progress" aria-valuemin="0" aria-valuemax="${d.length}" aria-valuenow="${run.at}"><i style="width:${run.at / d.length * 100}%"></i></div><span class="rvx-n">${run.at + 1} / ${d.length}</span></div>
      <div class="fcx-stage">
        <button type="button" class="fcx-big k-${c.kind}${run.flipped ? ' is-back fcx-turn' : ''}" data-flip aria-label="${run.flipped ? 'Answer shown. Flip back to the question' : 'Flip to see the answer'}">
          <span class="fcx-face fcx-front"><small class="fcx-kick">${f.kick}</small>${f.front}<span class="fcx-meta"><i class="fcx-dot ${tag}"></i>${TAG[tag]} · ${where}</span><small class="fcx-hint">${f.hint}</small></span>
          <span class="fcx-face fcx-back"><small class="fcx-kick">${f.label}</small>${f.back}<span class="fcx-meta">${f.foot ? f.foot + ' · ' : ''}${where}</span></span>
        </button>
        ${given(c)}${choices}
        <div class="fcx-rate" data-when="back" ${run.flipped ? '' : 'hidden'}>
          <button type="button" data-rate="0" class="fcx-r again${sug === 0 ? ' sug' : ''}"><b>Missed it</b><small>back soon</small></button>
          <button type="button" data-rate="1" class="fcx-r hard"><b>Shaky</b><small>tomorrow</small></button>
          <button type="button" data-rate="2" class="fcx-r good${sug === 2 ? ' sug' : ''}"><b>Knew it</b><small>in ${gap} day${gap === 1 ? '' : 's'}</small></button>
        </div>
        <div class="fcx-rate" data-when="front" ${run.flipped ? 'hidden' : ''}><button type="button" class="${c.kind === 'mcq' ? 'fcx-chip' : 'fcx-go'}" data-flip>${c.kind === 'mcq' ? 'Show the answer' : 'Flip card'}</button></div>
        <p class="fcx-keys"><kbd>Space</kbd> flip <i>·</i> <kbd>1</kbd> missed <i>·</i> <kbd>2</kbd> shaky <i>·</i> <kbd>3</kbd> knew it${c.kind === 'mcq' ? ` <i>·</i> <kbd>A</kbd>–<kbd>${L[Math.max(0, c.options.length - 1)]}</kbd> answer` : ''} <i>·</i> <kbd>Esc</kbd> end</p>
      </div>
    </div>
  </section>`;
}

function done() {
  const sc = run.score, total = sc.again + sc.hard + sc.easy, p = total ? Math.round((sc.easy + sc.hard * .5) / total * 100) : 0;
  const seen = new Set(), missed = run.again.filter(c => !seen.has(c.id) && seen.add(c.id));
  const short = s => { const t = String(s).replace(/[`*]/g, ''); return t.length > 90 ? t.slice(0, 88).replace(/\s+\S*$/, '') + '…' : t; };
  return `<section class="fcx fcx-page rvx-done">
    <div class="fcx-study"><div class="fcx-done">
      ${ring(p, 0, p + '%', 'this round')}
      <h2>${p >= 85 ? 'Locked in.' : p >= 60 ? 'Solid round.' : 'Good start: keep going.'}</h2>
      <p>You rated ${plural(total, 'card')}. Missed cards come back first next time.</p>
      <div class="fcx-stats rvx-score">${stat(sc.easy, 'mastered', 'Knew it')}${stat(sc.hard, 'learning', 'Shaky')}${stat(sc.again, 'due', 'Missed')}</div>
      ${missed.length ? `<div class="rvx-missed"><h3>Read these lessons again</h3><ul>${missed.slice(0, 6).map(c => `<li><a href="#/topic/${encodeURIComponent(c.t.id)}/learn/${encodeURIComponent(c.sub)}"><b>${esc(c.sub)}</b><span>${esc(short(c.kind === 'term' ? c.term : c.front))}</span><i aria-hidden="true">→</i></a></li>`).join('')}</ul>${missed.length > 6 ? `<small>and ${missed.length - 6} more in the retry round</small>` : ''}</div>` : ''}
      <div class="fcx-rate">${run.again.length ? `<button type="button" class="fcx-go" data-retry>Retry the ${missed.length} missed <span aria-hidden="true">→</span></button>` : ''}<button type="button" class="${run.again.length ? 'fcx-chip big' : 'fcx-go'}" data-home>Back to Flashcards</button></div>
    </div></div>
  </section>`;
}

export function revisePage() { return '<div id="rv-root"></div>'; }

let hashHooked = false;
export function mountRevise(root, TOPICS, weakTopics, earn, H) {
  draw = H;
  const box = root.querySelector('#rv-root'); if (!box) return;
  const all = build(TOPICS);
  const playing = () => !!run && run.at < run.deck.length;
  const focus = sel => box.querySelector(sel)?.focus({preventScroll: true});
  // while a round is on, the floating buttons step aside on phones so they don't cover the answer buttons
  let sideRO = null;
  const paint = keep => {
    box.innerHTML = !run ? setup(TOPICS, all, weakTopics()) : run.at >= run.deck.length ? done() : card();
    document.body.classList.toggle('rv-playing', playing());
    // the round builder stays in view beside a long deck list: CSS needs its height to pin it by its bottom edge on short screens
    sideRO?.disconnect(); sideRO = null;
    const side = box.querySelector('.rvx-setup .fcx-side');
    if (side && 'ResizeObserver' in window) { sideRO = new ResizeObserver(() => side.style.setProperty('--side-h', side.offsetHeight + 'px')); sideRO.observe(side); }
    if (keep) focus(keep);
  };
  if (!hashHooked) { hashHooked = true; addEventListener('hashchange', () => document.body.classList.remove('rv-playing')); }
  const start = deck => { if (!deck.length) return; run = {deck, at: 0, flipped: false, picked: null, again: [], score: {again: 0, hard: 0, easy: 0}}; paint('.fcx-big'); box.scrollIntoView?.({block: 'start'}); };
  const flip = () => {
    if (!playing()) return;
    const el = box.querySelector('.fcx-big'); if (!el) return;
    run.flipped = !run.flipped;
    el.classList.toggle('is-back', run.flipped); el.classList.remove('fcx-turn'); void el.offsetWidth; el.classList.add('fcx-turn');
    el.setAttribute('aria-label', run.flipped ? 'Answer shown. Flip back to the question' : 'Flip to see the answer');
    box.querySelectorAll('[data-when]').forEach(x => { x.hidden = (x.dataset.when === 'back') !== run.flipped; });
    el.focus({preventScroll: true});
  };
  const pick = i => {
    const c = playing() && run.deck[run.at];
    if (!c || c.kind !== 'mcq' || run.picked != null || !(i >= 0 && i < c.options.length)) return;
    run.picked = i; run.flipped = true; paint('.fcx-rate .sug');
  };
  let busy = false;   // a card is sliding away: ignore a second rating until the next card is up
  const rate = r => {
    if (!run || !run.flipped || busy || !playing()) return;
    const c = run.deck[run.at], s = mem[c.id] || [0, 0, 0];
    if (r === 0) { s[0] = 0; s[1] = Date.now() + 10 * 60e3; s[2]++; run.again.push(c); run.score.again++; }
    else if (r === 1) { s[0] = Math.max(1, Math.min(s[0], 2)); s[1] = Date.now() + DAY; run.score.hard++; }
    else { s[0] = Math.min(5, s[0] + 1); s[1] = Date.now() + GAPS[s[0]] * DAY; run.score.easy++; }
    mem[c.id] = s; saveMem();
    const el = box.querySelector('.fcx-big');
    const next = () => { busy = false; if (!run) return; run.at++; run.flipped = false; run.picked = null; paint(playing() ? '.fcx-big' : '[data-retry], [data-home]'); if (run.at >= run.deck.length && run.score.easy >= 10) earn?.(run.score.easy, 'Revision round', 'rev-' + new Date().toISOString().slice(0, 10)); };
    if (el && !RM.matches) { busy = true; el.classList.add(r === 0 ? 'out-l' : 'out-r'); setTimeout(next, 220); } else next();
  };
  box.addEventListener('click', e => {
    const x = s => e.target.closest(s); let b;
    if ((b = x('[data-mode]'))) { pref.mode = b.dataset.mode; saveMem(); paint(`[data-mode="${pref.mode}"]`); }
    else if ((b = x('[data-only]'))) {
      const id = b.dataset.only;
      if (pref.mode !== 'topics') { pref.mode = 'topics'; pref.topics = [id]; }
      else { const i = pref.topics.indexOf(id); if (i < 0) pref.topics.push(id); else pref.topics.splice(i, 1); }
      saveMem(); paint(); [...box.querySelectorAll('[data-only]')].find(el => el.dataset.only === id)?.focus({preventScroll: true});
    }
    else if ((b = x('[data-kind]'))) { const k = b.dataset.kind, i = pref.kinds.indexOf(k); if (i < 0) pref.kinds.push(k); else if (pref.kinds.length > 1) pref.kinds.splice(i, 1); saveMem(); paint(`[data-kind="${k}"]`); }
    else if ((b = x('[data-dir]'))) { pref.dir = b.dataset.dir; saveMem(); paint(`[data-dir="${pref.dir}"]`); }
    else if ((b = x('[data-size]'))) { pref.size = Number(b.dataset.size); saveMem(); paint(`[data-size="${pref.size}"]`); }
    else if (x('[data-start]')) start(makeDeck(all, weakTopics()));
    else if ((b = x('[data-pick]'))) pick(Number(b.dataset.pick));
    else if (x('[data-flip]')) flip();
    else if ((b = x('[data-rate]'))) rate(Number(b.dataset.rate));
    else if (x('[data-retry]')) { const seen = new Set(); start(shuffle(run.again.filter(c => !seen.has(c.id) && seen.add(c.id)))); }
    else if (x('[data-home]') || x('[data-quit]')) { run = null; paint('[data-start]'); }
  });
  const onKey = e => {
    if (!box.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (!run || e.target.closest('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ' || e.key === 'Enter') { if (!playing() || e.target.closest('button,a')) return; e.preventDefault(); flip(); }
    else if (['1', '2', '3'].includes(e.key)) rate(Number(e.key) - 1);
    else if (/^[a-h]$/i.test(e.key)) pick(L.indexOf(e.key.toUpperCase()));
    else if (e.key === 'Escape') { run = null; paint('[data-start]'); }
  };
  document.addEventListener('keydown', onKey);
  paint();
}

export function dueCount(TOPICS) { return build(TOPICS).filter(isDue).length; }
