// Revision: build a flashcard deck from chosen topics or your weak spots and test yourself.
// Every key term, multiple-choice question and written question on the site becomes a card.
// Cards you know come back later (spaced repetition); cards you miss come back soon.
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
    t.questions.forEach((q, i) => CARDS.push({id: `q:${t.id}:${i}`, kind: 'mcq', t, sub: q.sub, front: q.q, options: q.options || [], correct: q.correct, why: q.why}));
    t.written.forEach((w, i) => CARDS.push({id: `w:${t.id}:${i}`, kind: 'written', t, sub: w.sub, front: w.q, marks: w.marks, scheme: w.markScheme || []}));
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

// every topic as a deck you can tap: mastered and learning shares, and how many are due
function sidePanel(TOPICS, all) {
  const by = new Map();
  for (const c of all) { const r = by.get(c.t.id) || by.set(c.t.id, {n: 0, m: 0, l: 0, d: 0}).get(c.t.id); r.n++; const s = st(c); if (s) { if (s[0] >= 4) r.m++; else r.l++; if (s[1] <= Date.now()) r.d++; } }
  let last = null;
  const rows = TOPICS.map(t => {
    const r = by.get(t.id) || {n: 0, m: 0, l: 0, d: 0}, g = groupOf(t), on = pref.mode === 'topics' && pref.topics.includes(t.id);
    const head = g && g !== last ? `<p class="rv-grp">${esc(g)}</p>` : ''; last = g;
    return `${head}<button type="button" class="rv-row${on ? ' on' : ''}${t.strand ? ' s-' + esc(t.strand) : ''}" data-only="${esc(t.id)}" aria-pressed="${on}">
      <span class="rv-rid">${esc(t.id)}</span><span class="rv-rt">${esc(t.title)}</span>
      <span class="rv-rbar" aria-hidden="true"><i class="m" style="width:${r.n ? r.m / r.n * 100 : 0}%"></i><i class="l" style="width:${r.n ? r.l / r.n * 100 : 0}%"></i></span>
      <span class="rv-rn">${r.d ? `<b>${r.d} due</b>` : `${r.m}/${r.n}`}</span></button>`;
  }).join('');
  return `<aside class="rv-side" aria-label="Your decks"><div class="rv-side-h"><b>Your decks</b><small><i class="m"></i>mastered <i class="l"></i>learning</small></div><div class="rv-rows">${rows}</div></aside>`;
}

function setup(TOPICS, all, weakTopics) {
  const c = counts(all), preview = makeDeck(all, weakTopics).length;
  const mode = (id, icon, title, sub) => `<button type="button" class="rv-mode ${pref.mode === id ? 'on' : ''}" data-mode="${id}" aria-pressed="${pref.mode === id}"><span class="rv-ico" aria-hidden="true">${icon}</span><b>${title}</b><small>${sub}</small></button>`;
  const weakName = weakTopics.slice(0, 2).map(id => TOPICS.find(t => t.id === id)?.title).filter(Boolean).join(' & ');
  const chosen = pref.topics.map(id => TOPICS.find(t => t.id === id)).filter(Boolean);
  return `<section class="rv-wrap rv-setup"><div class="rv-main">
    <header class="rv-head">
      <div><p class="eyebrow">Revision</p><h1>Flashcards<span class="rv-dot">.</span></h1><p class="rv-lead">Pick what to revise, flip, be honest. Missed cards come back soon; known ones come back later.</p></div>
      <dl class="rv-stats"><div><dt>Due</dt><dd>${c.due}</dd></div><div><dt>Learning</dt><dd>${c.learning}</dd></div><div><dt>Mastered</dt><dd>${c.mastered}</dd></div></dl>
    </header>
    <div class="rv-modes" role="group" aria-label="What to revise">
      ${mode('smart', '⚡', 'Due &amp; weak spots', c.due ? `${c.due} due now` : weakName ? `starts with ${esc(weakName)}` : 'best place to start')}
      ${mode('topics', '◎', 'Choose topics', chosen.length ? chosen.slice(0, 3).map(t => esc(t.id)).join(', ') + (chosen.length > 3 ? ` +${chosen.length - 3}` : '') : 'tap decks in Your decks')}
      ${mode('all', '⟳', 'Everything', `${all.length} cards, shuffled`)}
    </div>
    <div class="rv-topics" ${pref.mode === 'topics' ? '' : 'hidden'}>${TOPICS.map(t => `<button type="button" class="rv-topic ${pref.topics.includes(t.id) ? 'on' : ''}" data-topic="${esc(t.id)}" aria-pressed="${pref.topics.includes(t.id)}">${esc(t.id)}. ${esc(t.title)}</button>`).join('')}</div>
    <div class="rv-opts">
      <div class="rv-opt"><span>Cards</span><div class="rv-seg" role="group" aria-label="Card types">${[['term', 'Key terms'], ['mcq', 'Questions'], ['written', 'Mark schemes']].map(([k, l]) => `<button type="button" data-kind="${k}" class="${pref.kinds.includes(k) ? 'on' : ''}" aria-pressed="${pref.kinds.includes(k)}">${l}</button>`).join('')}</div></div>
      ${pref.kinds.includes('term') ? `<div class="rv-opt"><span>Key terms show</span><div class="rv-seg" role="group" aria-label="Key terms show">${[['term', 'Term first'], ['def', 'Definition first']].map(([k, l]) => `<button type="button" data-dir="${k}" class="${pref.dir === k ? 'on' : ''}" aria-pressed="${pref.dir === k}">${l}</button>`).join('')}</div></div>` : ''}
      <div class="rv-opt"><span>Round</span><div class="rv-seg" role="group" aria-label="Cards per round">${[10, 20, 40, 0].map(n => `<button type="button" data-size="${n}" class="${pref.size === n ? 'on' : ''}" aria-pressed="${pref.size === n}">${n || 'All'}</button>`).join('')}</div></div>
    </div>
    <button type="button" class="rv-start" data-start ${preview ? '' : 'disabled'}>${preview ? `Start · ${preview} cards <span aria-hidden="true">→</span>` : pref.mode === 'topics' && !pref.topics.length ? 'Choose a topic first' : 'Nothing due: try Everything'}</button>
    <p class="rv-keys">Keys: <kbd>Space</kbd> flip · <kbd>1</kbd> missed · <kbd>2</kbd> shaky · <kbd>3</kbd> knew it · <kbd>A</kbd>–<kbd>D</kbd> pick an answer</p>
  </div>${sidePanel(TOPICS, all)}</section>`;
}

const KIND = {term: 'Key term', mcq: 'Question', written: 'Written'};
const L = 'ABCDEFGH';
function faces(c) {
  if (c.kind === 'term') {
    const defFirst = pref.dir === 'def';
    return {
      front: defFirst ? `<span class="rv-q">${inline(c.def)}</span><span class="rv-hint">Name the term · tap or space</span>` : `<span class="rv-q big">${inline(c.term)}</span><span class="rv-hint">Define it out loud · tap or space</span>`,
      label: defFirst ? 'The term' : esc(c.term),
      back: defFirst ? `<span class="rv-a"><span class="rv-term">${inline(c.term)}</span></span>` : `<span class="rv-a">${inline(c.def)}</span>`,
    };
  }
  if (c.kind === 'mcq') return {
    front: `<span class="rv-q">${inline(c.front)}</span><span class="rv-hint">Pick an answer below, or tap to reveal</span>`,
    label: 'Answer',
    back: `<span class="rv-a"><span class="rv-ans"><i aria-hidden="true">✓</i>${inline(c.options[c.correct])}</span>${c.why ? `<span class="rv-why"><b>Why</b>${inline(c.why)}</span>` : ''}</span>`,
  };
  return {
    front: `<span class="rv-q">${inline(c.front)} <em>[${c.marks}]</em></span><span class="rv-hint">List the mark-scheme points, then flip</span>`,
    label: `Mark scheme · ${c.marks} mark${c.marks === 1 ? '' : 's'}`,
    back: `<span class="rv-a"><ul class="rv-ms">${c.scheme.map(m => `<li>${inline(m)}</li>`).join('')}</ul></span>`,
  };
}
function card() {
  const d = run.deck, c = d[run.at], s = st(c), f = faces(c);
  const tag = s ? (s[0] >= 4 ? 'mastered' : s[2] >= 2 ? 'tricky' : 'learning') : 'new';
  const sug = c.kind === 'mcq' && run.picked != null ? (run.picked === c.correct ? 2 : 0) : -1;
  const choices = c.kind === 'mcq' ? `<div class="rv-choices" role="group" aria-label="Answer options">${c.options.map((o, i) => {
    const cls = run.picked == null ? '' : i === c.correct ? ' right' : i === run.picked ? ' wrong' : ' dim';
    return `<button type="button" class="rv-choice${cls}" data-pick="${i}" ${run.picked != null ? 'disabled' : ''}><b>${L[i]}</b><span>${inline(o)}</span>${cls === ' right' ? '<i aria-label="correct">✓</i>' : cls === ' wrong' ? '<i aria-label="your answer">✗</i>' : ''}</button>`;
  }).join('')}</div>` : '';
  return `<section class="rv-wrap rv-play">
    <div class="rv-top"><button type="button" class="rv-x" data-quit aria-label="End this round">✕</button><div class="rv-bar"><i style="width:${run.at / d.length * 100}%"></i></div><span class="rv-n">${run.at + 1}/${d.length}</span></div>
    <button type="button" class="rv-card ${run.flipped ? 'flip' : ''} k-${c.kind}" data-flip aria-label="${run.flipped ? 'Card answer' : 'Flip to see the answer'}">
      <span class="rv-face rv-front"><span class="rv-meta"><b>${KIND[c.kind]}</b><span>${esc(c.sub)} · ${esc(c.t.title)}</span><i class="rv-tag t-${tag}">${tag}</i></span>${f.front}</span>
      <span class="rv-face rv-back"><span class="rv-meta"><b>${f.label}</b></span>${f.back}</span>
    </button>
    ${choices}
    <div class="rv-rate" ${run.flipped ? '' : 'hidden'}>
      <button type="button" data-rate="0" class="r-again${sug === 0 ? ' sug' : ''}"><b>Missed it</b><small>1 · back soon</small></button>
      <button type="button" data-rate="1" class="r-hard"><b>Shaky</b><small>2 · tomorrow</small></button>
      <button type="button" data-rate="2" class="r-easy${sug === 2 ? ' sug' : ''}"><b>Knew it</b><small>3 · ${(g => g + (g === 1 ? ' day' : ' days'))(GAPS[Math.min(5, (s ? s[0] : 0) + 1)])}</small></button>
    </div>
  </section>`;
}

function done() {
  const sc = run.score, total = sc.again + sc.hard + sc.easy, p = total ? Math.round((sc.easy + sc.hard * .5) / total * 100) : 0;
  const seen = new Set(), missed = run.again.filter(c => !seen.has(c.id) && seen.add(c.id));
  const short = s => { const t = String(s).replace(/[`*]/g, ''); return t.length > 90 ? t.slice(0, 88).replace(/\s+\S*$/, '') + '…' : t; };
  return `<section class="rv-wrap rv-done">
    <div class="rv-ring" style="--p:${p}"><div><strong>${p}%</strong><small>this round</small></div></div>
    <h2>${p >= 85 ? 'Locked in.' : p >= 60 ? 'Solid round.' : 'Good start: keep going.'}</h2>
    <p class="rv-lead"><b class="c-easy">${sc.easy}</b> knew · <b class="c-hard">${sc.hard}</b> shaky · <b class="c-again">${sc.again}</b> missed</p>
    ${missed.length ? `<div class="rv-missed"><p>Read these lessons again</p><ul>${missed.slice(0, 6).map(c => `<li><a href="#/topic/${encodeURIComponent(c.t.id)}/learn/${encodeURIComponent(c.sub)}"><b>${esc(c.sub)}</b><span>${esc(short(c.kind === 'term' ? c.term : c.front))}</span><i aria-hidden="true">→</i></a></li>`).join('')}</ul>${missed.length > 6 ? `<small>and ${missed.length - 6} more in the retry round</small>` : ''}</div>` : ''}
    <div class="rv-end">${run.again.length ? `<button type="button" class="rv-start" data-retry>Retry the ${missed.length} missed →</button>` : ''}<button type="button" class="rv-ghost" data-home>Back to Flashcards</button></div>
  </section>`;
}

export function revisePage() { return '<div id="rv-root"></div>'; }

let hashHooked = false;
export function mountRevise(root, TOPICS, weakTopics, earn) {
  const box = root.querySelector('#rv-root'); if (!box) return;
  const all = build(TOPICS);
  const playing = () => !!run && run.at < run.deck.length;
  // while a round is on, the floating buttons step aside on phones so they don't cover the answer buttons
  const paint = () => { box.innerHTML = !run ? setup(TOPICS, all, weakTopics()) : run.at >= run.deck.length ? done() : card(); document.body.classList.toggle('rv-playing', playing()); };
  if (!hashHooked) { hashHooked = true; addEventListener('hashchange', () => document.body.classList.remove('rv-playing')); }
  const start = deck => { if (!deck.length) return; run = {deck, at: 0, flipped: false, picked: null, again: [], score: {again: 0, hard: 0, easy: 0}}; paint(); box.querySelector('.rv-card')?.focus({preventScroll: true}); box.scrollIntoView?.({block: 'start'}); };
  const flip = () => {
    if (!playing()) return;
    run.flipped = !run.flipped;
    box.querySelector('.rv-card').classList.toggle('flip', run.flipped); box.querySelector('.rv-rate').hidden = !run.flipped;
  };
  const pick = i => {
    const c = playing() && run.deck[run.at];
    if (!c || c.kind !== 'mcq' || run.picked != null || !(i >= 0 && i < c.options.length)) return;
    run.picked = i; run.flipped = true; paint();
    box.querySelector('.rv-rate .sug')?.focus({preventScroll: true});
  };
  const rate = r => {
    if (!run || !run.flipped) return;
    const c = run.deck[run.at], s = mem[c.id] || [0, 0, 0];
    if (r === 0) { s[0] = 0; s[1] = Date.now() + 10 * 60e3; s[2]++; run.again.push(c); run.score.again++; }
    else if (r === 1) { s[0] = Math.max(1, Math.min(s[0], 2)); s[1] = Date.now() + DAY; run.score.hard++; }
    else { s[0] = Math.min(5, s[0] + 1); s[1] = Date.now() + GAPS[s[0]] * DAY; run.score.easy++; }
    mem[c.id] = s; saveMem();
    const el = box.querySelector('.rv-card');
    const next = () => { run.at++; run.flipped = false; run.picked = null; paint(); if (run.at >= run.deck.length && run.score.easy >= 10) earn?.(run.score.easy, 'Revision round', 'rev-' + new Date().toISOString().slice(0, 10)); };
    if (el && !RM.matches) { el.classList.add(r === 0 ? 'out-l' : 'out-r'); setTimeout(next, 220); } else next();
  };
  box.addEventListener('click', e => {
    const x = s => e.target.closest(s); let b;
    if ((b = x('[data-mode]'))) { pref.mode = b.dataset.mode; saveMem(); paint(); }
    else if ((b = x('[data-topic]')) || (b = x('[data-only]'))) {
      const id = b.dataset.topic || b.dataset.only;
      if (b.dataset.only && pref.mode !== 'topics') { pref.mode = 'topics'; pref.topics = [id]; }
      else { const i = pref.topics.indexOf(id); if (i < 0) pref.topics.push(id); else pref.topics.splice(i, 1); pref.mode = 'topics'; }
      saveMem(); paint();
    }
    else if ((b = x('[data-kind]'))) { const k = b.dataset.kind, i = pref.kinds.indexOf(k); if (i < 0) pref.kinds.push(k); else if (pref.kinds.length > 1) pref.kinds.splice(i, 1); saveMem(); paint(); }
    else if ((b = x('[data-dir]'))) { pref.dir = b.dataset.dir; saveMem(); paint(); }
    else if ((b = x('[data-size]'))) { pref.size = Number(b.dataset.size); saveMem(); paint(); }
    else if (x('[data-start]')) start(makeDeck(all, weakTopics()));
    else if ((b = x('[data-pick]'))) pick(Number(b.dataset.pick));
    else if (x('[data-flip]')) flip();
    else if ((b = x('[data-rate]'))) rate(Number(b.dataset.rate));
    else if (x('[data-retry]')) { const seen = new Set(); start(shuffle(run.again.filter(c => !seen.has(c.id) && seen.add(c.id)))); }
    else if (x('[data-home]') || x('[data-quit]')) { run = null; paint(); }
  });
  const onKey = e => {
    if (!box.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (!run || e.target.closest('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest('button')) return; e.preventDefault(); flip(); }
    else if (['1', '2', '3'].includes(e.key)) rate(Number(e.key) - 1);
    else if (/^[a-h]$/i.test(e.key)) pick(L.indexOf(e.key.toUpperCase()));
    else if (e.key === 'Escape') { run = null; paint(); }
  };
  document.addEventListener('keydown', onKey);
  paint();
}

export function dueCount(TOPICS) { return build(TOPICS).filter(isDue).length; }
