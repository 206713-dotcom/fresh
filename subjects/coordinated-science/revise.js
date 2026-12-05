// Revision: build a flashcard deck from chosen topics or your weak spots and test yourself.
// Every key term, multiple-choice question and written question on the site becomes a card.
// Cards you know come back later (spaced repetition); cards you miss come back soon.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const KEY = 'fresh:coordsci:rev', DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];
const RM = matchMedia('(prefers-reduced-motion: reduce)');

let mem = {};
try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { mem = {}; }
const saveMem = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* storage unavailable */ } };
const pref = mem._p || (mem._p = {mode: 'smart', topics: [], kinds: ['term', 'mcq', 'written'], size: 20});

let CARDS = null;
function build(TOPICS) {
  if (CARDS) return CARDS;
  CARDS = [];
  for (const t of TOPICS) {
    for (const s of t.subtopics) (s.keyTerms || []).forEach(([k, v], i) => CARDS.push({id: `k:${s.id}:${i}`, kind: 'term', t, sub: s.id, front: k, back: inline(v)}));
    t.questions.forEach((q, i) => CARDS.push({id: `q:${t.id}:${i}`, kind: 'mcq', t, sub: q.sub, front: q.q,
      back: `<p class="rc-ans">${inline(q.options[q.correct])}</p>${q.why ? `<p class="rc-why">${inline(q.why)}</p>` : ''}`}));
    t.written.forEach((w, i) => CARDS.push({id: `w:${t.id}:${i}`, kind: 'written', t, sub: w.sub, front: w.q, marks: w.marks,
      back: `<ul class="rc-ms">${(w.markScheme || []).map(m => `<li>${inline(m)}</li>`).join('')}</ul>`}));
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

let run = null;   // {deck, at, flipped, again: [], score: {again, hard, easy}}

function setup(TOPICS, all, weakTopics) {
  const c = counts(all), preview = makeDeck(all, weakTopics).length;
  const mode = (id, icon, title, sub) => `<button type="button" class="rv-mode ${pref.mode === id ? 'on' : ''}" data-mode="${id}"><span class="rv-ico" aria-hidden="true">${icon}</span><b>${title}</b><small>${sub}</small></button>`;
  const weakName = weakTopics.slice(0, 2).map(id => TOPICS.find(t => t.id === id)?.title).filter(Boolean).join(' & ');
  return `<section class="rv-wrap">
    <header class="rv-head">
      <div><p class="eyebrow">Revision</p><h1>Flashcards<span class="rv-dot">.</span></h1><p class="rv-lead">Pick what to revise, flip, be honest. Missed cards come back soon; known ones come back later.</p></div>
      <dl class="rv-stats"><div><dt>Due</dt><dd>${c.due}</dd></div><div><dt>Learning</dt><dd>${c.learning}</dd></div><div><dt>Mastered</dt><dd>${c.mastered}</dd></div></dl>
    </header>
    <div class="rv-modes" role="radiogroup" aria-label="What to revise">
      ${mode('smart', '⚡', 'Due &amp; weak spots', c.due ? `${c.due} due now` : weakName ? `starts with ${esc(weakName)}` : 'best place to start')}
      ${mode('topics', '◎', 'Choose topics', pref.topics.length ? `${pref.topics.length} selected` : 'pick one or more')}
      ${mode('all', '⟳', 'Everything', `${all.length} cards, shuffled`)}
    </div>
    <div class="rv-topics" ${pref.mode === 'topics' ? '' : 'hidden'}>${TOPICS.map(t => `<button type="button" class="rv-topic ${pref.topics.includes(t.id) ? 'on' : ''}" data-topic="${esc(t.id)}" aria-pressed="${pref.topics.includes(t.id)}"><span aria-hidden="true">${esc(t.emoji || '📘')}</span>${esc(t.id)}. ${esc(t.title)}</button>`).join('')}</div>
    <div class="rv-opts">
      <div class="rv-seg" aria-label="Card types">${[['term', 'Key terms'], ['mcq', 'Questions'], ['written', 'Mark schemes']].map(([k, l]) => `<button type="button" data-kind="${k}" class="${pref.kinds.includes(k) ? 'on' : ''}" aria-pressed="${pref.kinds.includes(k)}">${l}</button>`).join('')}</div>
      <div class="rv-seg" aria-label="Cards per round">${[10, 20, 40, 0].map(n => `<button type="button" data-size="${n}" class="${pref.size === n ? 'on' : ''}">${n || 'All'}</button>`).join('')}</div>
    </div>
    <button type="button" class="rv-start" data-start ${preview ? '' : 'disabled'}>${preview ? `Start · ${preview} cards <span aria-hidden="true">→</span>` : pref.mode === 'topics' && !pref.topics.length ? 'Choose a topic first' : 'Nothing due: try Everything'}</button>
  </section>`;
}

const KIND = {term: 'Key term', mcq: 'Question', written: 'Written'};
function card() {
  const d = run.deck, c = d[run.at], s = st(c);
  const tag = s ? (s[0] >= 4 ? 'mastered' : s[2] >= 2 ? 'tricky' : 'learning') : 'new';
  return `<section class="rv-wrap rv-play">
    <div class="rv-top"><button type="button" class="rv-x" data-quit aria-label="End this round">✕</button><div class="rv-bar"><i style="width:${run.at / d.length * 100}%"></i></div><span class="rv-n">${run.at + 1}/${d.length}</span></div>
    <button type="button" class="rv-card ${run.flipped ? 'flip' : ''} k-${c.kind}" data-flip aria-label="${run.flipped ? 'Card answer' : 'Flip to see the answer'}">
      <span class="rv-face rv-front"><span class="rv-meta"><b>${KIND[c.kind]}</b><span>${esc(c.sub)} · ${esc(c.t.title)}</span><i class="rv-tag t-${tag}">${tag}</i></span>
        <span class="rv-q ${c.kind === 'term' ? 'big' : ''}">${inline(c.front)}${c.marks ? ` <em>[${c.marks}]</em>` : ''}</span>
        <span class="rv-hint">${c.kind === 'term' ? 'Define it out loud' : c.kind === 'mcq' ? 'Answer before you flip' : 'List the mark-scheme points'} · tap or space</span></span>
      <span class="rv-face rv-back"><span class="rv-meta"><b>${c.kind === 'term' ? esc(c.front) : 'Answer'}</b></span><span class="rv-a">${c.back}</span></span>
    </button>
    <div class="rv-rate" ${run.flipped ? '' : 'hidden'}>
      <button type="button" data-rate="0" class="r-again"><b>Missed it</b><small>1 · back soon</small></button>
      <button type="button" data-rate="1" class="r-hard"><b>Shaky</b><small>2 · tomorrow</small></button>
      <button type="button" data-rate="2" class="r-easy"><b>Knew it</b><small>3 · ${(g => g + (g === 1 ? ' day' : ' days'))(GAPS[Math.min(5, (s ? s[0] : 0) + 1)])}</small></button>
    </div>
  </section>`;
}

function done() {
  const sc = run.score, total = sc.again + sc.hard + sc.easy, p = total ? Math.round((sc.easy + sc.hard * .5) / total * 100) : 0;
  return `<section class="rv-wrap rv-done">
    <div class="rv-ring" style="--p:${p}"><div><strong>${p}%</strong><small>this round</small></div></div>
    <h2>${p >= 85 ? 'Locked in.' : p >= 60 ? 'Solid round.' : 'Good start: keep going.'}</h2>
    <p class="rv-lead"><b class="c-easy">${sc.easy}</b> knew · <b class="c-hard">${sc.hard}</b> shaky · <b class="c-again">${sc.again}</b> missed</p>
    <div class="rv-end">${run.again.length ? `<button type="button" class="rv-start" data-retry>Retry the ${run.again.length} missed →</button>` : ''}<button type="button" class="rv-ghost" data-home>Back to Revision</button></div>
  </section>`;
}

export function revisePage() { return '<div id="rv-root"></div>'; }

export function mountRevise(root, TOPICS, weakTopics, earn) {
  const box = root.querySelector('#rv-root'); if (!box) return;
  const all = build(TOPICS);
  const paint = () => { box.innerHTML = !run ? setup(TOPICS, all, weakTopics()) : run.at >= run.deck.length ? done() : card(); };
  const start = deck => { if (!deck.length) return; run = {deck, at: 0, flipped: false, again: [], score: {again: 0, hard: 0, easy: 0}}; paint(); box.querySelector('.rv-card')?.focus({preventScroll: true}); };
  const flip = () => { if (!run || run.at >= run.deck.length) return; run.flipped = !run.flipped; const el = box.querySelector('.rv-card'); el.classList.toggle('flip', run.flipped); box.querySelector('.rv-rate').hidden = !run.flipped; };
  const rate = r => {
    if (!run || !run.flipped) return;
    const c = run.deck[run.at], s = mem[c.id] || [0, 0, 0];
    if (r === 0) { s[0] = 0; s[1] = Date.now() + 10 * 60e3; s[2]++; run.again.push(c); run.score.again++; }
    else if (r === 1) { s[0] = Math.max(1, Math.min(s[0], 2)); s[1] = Date.now() + DAY; run.score.hard++; }
    else { s[0] = Math.min(5, s[0] + 1); s[1] = Date.now() + GAPS[s[0]] * DAY; run.score.easy++; }
    mem[c.id] = s; saveMem();
    const el = box.querySelector('.rv-card');
    const next = () => { run.at++; run.flipped = false; paint(); if (run.at >= run.deck.length && run.score.easy >= 10) earn?.(run.score.easy, 'Revision round', 'rev-' + new Date().toISOString().slice(0, 10)); };
    if (el && !RM.matches) { el.classList.add(r === 0 ? 'out-l' : 'out-r'); setTimeout(next, 220); } else next();
  };
  box.addEventListener('click', e => {
    const x = s => e.target.closest(s); let b;
    if ((b = x('[data-mode]'))) { pref.mode = b.dataset.mode; saveMem(); paint(); }
    else if ((b = x('[data-topic]'))) { const id = b.dataset.topic, i = pref.topics.indexOf(id); if (i < 0) pref.topics.push(id); else pref.topics.splice(i, 1); saveMem(); paint(); }
    else if ((b = x('[data-kind]'))) { const k = b.dataset.kind, i = pref.kinds.indexOf(k); if (i < 0) pref.kinds.push(k); else if (pref.kinds.length > 1) pref.kinds.splice(i, 1); saveMem(); paint(); }
    else if ((b = x('[data-size]'))) { pref.size = Number(b.dataset.size); saveMem(); paint(); }
    else if (x('[data-start]')) start(makeDeck(all, weakTopics()));
    else if (x('[data-flip]')) flip();
    else if ((b = x('[data-rate]'))) rate(Number(b.dataset.rate));
    else if (x('[data-retry]')) start(shuffle([...run.again]));
    else if (x('[data-home]') || x('[data-quit]')) { run = null; paint(); }
  });
  const onKey = e => {
    if (!box.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (!run || e.target.closest('input,textarea,select')) return;
    if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest('button')) return; e.preventDefault(); flip(); }
    else if (['1', '2', '3'].includes(e.key)) rate(Number(e.key) - 1);
    else if (e.key === 'Escape') { run = null; paint(); }
  };
  document.addEventListener('keydown', onKey);
  paint();
}

export function dueCount(TOPICS) { return build(TOPICS).filter(isDue).length; }
