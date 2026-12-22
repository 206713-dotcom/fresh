// PE Training Ground: AQA GCSE Physical Education (8582). One page, hash routes:
//   #/  home · #/p1 #/p2 papers · #/t/<id>[/quiz|/exam] topic · #/terms[/cards] · #/formulas · #/mock[/run|/result] · #/guide · #/review
// Topic content is in data/topics/<id>.json; data/index.json holds what the lists, search and key terms need.
const V = '6';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');

// ------------------------------------------------------------ the course
const PAPERS = {
  1: { n: 1, cls: 'p1c', title: 'The human body and movement in physical activity and sport', short: 'Paper 1',
    blurb: 'How the body works in sport, how it moves, and how to train it.',
    sections: [['3.1.1', 'Applied anatomy and physiology'], ['3.1.2', 'Movement analysis'], ['3.1.3', 'Physical training'], ['3.1.4', 'Use of data']] },
  2: { n: 2, cls: 'p2c', title: 'Socio-cultural influences and well-being in physical activity and sport', short: 'Paper 2',
    blurb: 'How people learn skills, think and feel in sport, why they take part, and how sport, money and health connect.',
    sections: [['3.2.1', 'Sports psychology'], ['3.2.2', 'Socio-cultural influences'], ['3.2.3', 'Health, fitness and well-being'], ['3.2.4', 'Use of data']] },
};
// [id, number, paper, section, title]   'data' belongs to both papers
const TOPICS = [
  ['skeleton', '1.1', 1, '3.1.1', 'The skeletal system'],
  ['joints', '1.2', 1, '3.1.1', 'Joints and movement'],
  ['muscles', '1.3', 1, '3.1.1', 'The muscular system'],
  ['heart', '1.4', 1, '3.1.1', 'The cardiovascular system'],
  ['breathing', '1.5', 1, '3.1.1', 'The respiratory system'],
  ['energy', '1.6', 1, '3.1.1', 'Aerobic and anaerobic exercise'],
  ['effects', '1.7', 1, '3.1.1', 'Short- and long-term effects of exercise'],
  ['levers', '1.8', 1, '3.1.2', 'Lever systems'],
  ['planes', '1.9', 1, '3.1.2', 'Planes and axes of movement'],
  ['fitness', '1.10', 1, '3.1.3', 'Health, fitness and the components of fitness'],
  ['testing', '1.11', 1, '3.1.3', 'Fitness testing'],
  ['training', '1.12', 1, '3.1.3', 'Principles and methods of training'],
  ['injury', '1.13', 1, '3.1.3', 'Optimising training, injury, warm up and cool down'],
  ['skills', '2.1', 2, '3.2.1', 'Skill classification'],
  ['goals', '2.2', 2, '3.2.1', 'Goal setting and SMART targets'],
  ['info', '2.3', 2, '3.2.1', 'Information processing, guidance and feedback'],
  ['mental', '2.4', 2, '3.2.1', 'Mental preparation for performance'],
  ['engagement', '2.5', 2, '3.2.2', 'Engagement patterns of social groups'],
  ['commercial', '2.6', 2, '3.2.2', 'Commercialisation of sport'],
  ['ethics', '2.7', 2, '3.2.2', 'Ethical and socio-cultural issues'],
  ['health', '2.8', 2, '3.2.3', 'Physical, emotional and social health'],
  ['diet', '2.9', 2, '3.2.3', 'Diet, nutrition and hydration'],
  ['data', 'D', 0, 'data', 'Use of data'],
].map(([id, n, paper, sec, title], i) => ({ id, n, paper, sec, title, i }));
const T = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const inPaper = (p) => TOPICS.filter((t) => t.paper === p || t.paper === 0);
const hueOf = (t) => (t.paper === 2 ? 'p2c' : t.paper === 1 ? 'p1c' : 'neac');
const paperName = (t) => (t.paper ? 'Paper ' + t.paper : 'Both papers');
// labelled diagrams per topic: [how many, the first one's id]; figs.js holds the drawings
const FIGGED = { skeleton: [2, 'skeleton'], joints: [3, 'movements'], muscles: [3, 'muscles'], heart: [6, 'heart'], breathing: [4, 'lungs'], energy: [2, 'effort'], levers: [4, 'firstclass'],
  planes: [2, 'planes'], injury: [3, 'zones'], effects: [2, 'timescales'], fitness: [1, 'reaction'], testing: [2, 'illinois'], training: [2, 'intensity'], goals: [1, 'smart'],
  skills: [1, 'continua'], info: [2, 'ipmodel'], mental: [1, 'invertedu'], commercial: [1, 'golden'], engagement: [1, 'participation'], ethics: [1, 'doping'], health: [1, 'somato'],
  diet: [2, 'balance'], data: [1, 'charts'] };

// ------------------------------------------------------------ storage
const K = 'fresh:pe:aqa:';
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(K + k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} };
const done = () => new Set(load('done', []));
const setDone = (id, on) => { const s = done(); on ? s.add(id) : s.delete(id); save('done', [...s]); };
const missed = () => new Set(load('missed', []));
const setMissed = (key, on) => { const s = missed(); on ? s.add(key) : s.delete(key); save('missed', [...s]); };

// ------------------------------------------------------------ helpers
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rich = (s) => esc(s).replace(/&lt;(\/?)(b|i|sub|sup)&gt;/g, '<$1$2>');
const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
const slug = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const LETTERS = 'ABCD';
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const minutes = (t) => Math.max(3, Math.round(JSON.stringify(t.notes).split(/\s+/).length / 190));

let INDEX = null;
const cache = new Map();
const getIndex = async () => {
  if (INDEX) return INDEX;
  INDEX = await fetch('data/index.json?v=' + V).then((r) => r.json());
  // a topic without content is left out everywhere, so a missing file never breaks a page
  for (let i = TOPICS.length - 1; i >= 0; i--) if (!INDEX.topics[TOPICS[i].id]) { delete T[TOPICS[i].id]; TOPICS.splice(i, 1); }
  return INDEX;
};
const getTopic = (id) => { if (!cache.has(id)) cache.set(id, fetch(`data/topics/${id}.json?v=${V}`).then((r) => { if (!r.ok) throw new Error(id); return r.json(); })); return cache.get(id); };
const meta = (id) => INDEX.topics[id];

// ------------------------------------------------------------ router
const routes = [
  [/^$/, home], [/^p([12])$/, paperPage], [/^t\/([a-z]+)(?:\/(quiz|exam))?$/, topicPage], [/^terms(?:\/(cards))?$/, termsPage],
  [/^formulas$/, formulasPage], [/^mock$/, mockPick], [/^mock\/run$/, mockRun], [/^mock\/result$/, mockResult], [/^guide$/, guidePage], [/^review$/, reviewPage],
];
let leaving = null;
async function route() {
  if (leaving) { leaving(); leaving = null; }
  // the route is what comes before an in-page anchor (#/t/heart#terms) or options (#/terms/cards?topic=heart)
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split(/[#?]/)[0].replace(/\/$/, '');
  await getIndex();
  const [, fn, m] = routes.map(([re, f]) => [re, f, h.match(re)]).find(([, , m]) => m) || [null, null, null];
  if (!fn) { location.replace('#/'); return; }
  const paper = h.startsWith('p') ? +h[1] : h.startsWith('t/') && T[h.split('/')[1]] ? T[h.split('/')[1]].paper : 0;
  $$('.bar-tab').forEach((a) => a.classList.toggle('is-on', +a.dataset.paper === paper));
  $$('.tool').forEach((a) => a.classList.toggle('is-on', h.startsWith(a.dataset.route)));
  try { await fn(...m.slice(1)); } catch (e) { console.error(e); view.innerHTML = `<div class="wrap panel empty">That page could not load. <a href="#/">Back to the start</a></div>`; }
  if (!(h.startsWith('t/') && location.hash.includes('#', 1))) window.scrollTo(0, 0);
  document.title = (document.querySelector('#view h1')?.textContent || 'Home') + ' · PE Training Ground | Fresh';
}
window.addEventListener('hashchange', route);
// Old 0413 links (learn.html#lesson-1-1 and friends) land here as ?from=...; send them to the nearest AQA topic.
const OLD = { '1-1': 'skeleton', '1-2': 'muscles', '1-3': 'breathing', '1-4': 'heart', '1-5': 'energy', '1-6': 'levers', '2-1': 'health', '2-2': 'diet', '2-3': 'fitness', '2-4': 'testing',
  '2-5': 'training', '2-6': 'training', '2-7': 'injury', '3-1': 'skills', '3-2': 'info', '3-3': 'info', '3-4': 'goals', '3-5': 'mental', '3-6': 'mental', '4-1': 'engagement', '4-2': 'commercial',
  '4-3': 'commercial', '4-4': 'engagement', '4-5': 'ethics', '4-6': 'ethics', '4-7': 'injury' };
const OLDN = { 1: '1-1', 2: '1-6', 3: '1-4', 4: '2-2', 5: '2-3', 6: '2-6', 7: '3-1', 8: '3-3', 9: '3-5', 10: '4-4', 11: '4-2', 12: '4-6' };
{
  const q = new URLSearchParams(location.search), old = q.get('lesson');
  if (old) { const k = /^\d+$/.test(old) ? OLDN[old] : old.replace(/^lesson-/, ''); const id = OLD[k] || OLD[OLDN[k]]; history.replaceState(null, '', location.pathname + (id ? `#/t/${id}` : '#/')); }
}
route();

// ------------------------------------------------------------ search
{
  const input = $('#search'), list = $('#search-list');
  let items = [], sel = -1;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); sel = -1; };
  const show = () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2 || !INDEX) return close();
    const res = [];
    for (const t of TOPICS) if ((t.title + ' ' + (meta(t.id)?.heads || []).join(' ')).toLowerCase().includes(q)) res.push({ href: `#/t/${t.id}`, a: `${t.n} ${t.title}`, b: paperName(t) });
    for (const t of TOPICS) for (const [term, def] of meta(t.id)?.terms || []) if (term.toLowerCase().includes(q)) res.push({ href: `#/t/${t.id}#terms`, a: term, b: plain(def).slice(0, 90) + (def.length > 90 ? '…' : '') });
    items = res.slice(0, 12);
    list.innerHTML = items.length ? items.map((r, i) => `<a role="option" id="sr-${i}" href="${r.href}"><span>${esc(r.a)}</span><small>${esc(r.b)}</small></a>`).join('') : '<p>Nothing found. Try another word.</p>';
    list.hidden = false; input.setAttribute('aria-expanded', 'true'); sel = -1;
  };
  input.addEventListener('input', show);
  input.addEventListener('focus', show);
  input.addEventListener('keydown', (e) => {
    const opts = $$('a', list);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!opts.length) return; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; opts.forEach((o, i) => o.setAttribute('aria-selected', i === sel)); input.setAttribute('aria-activedescendant', 'sr-' + sel); }
    else if (e.key === 'Enter') { const o = opts[sel] || opts[0]; if (o) { e.preventDefault(); location.hash = o.getAttribute('href'); input.value = ''; close(); input.blur(); } }
    else if (e.key === 'Escape') { close(); }
  });
  list.addEventListener('click', () => { input.value = ''; close(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.bar-search')) close(); });
}

// ------------------------------------------------------------ home
function lapSvg() {
  // A 400 m track: Paper 1 topics on the outer lane, Paper 2 (and Use of data) on the inner lane, each topic one segment.
  const d = done();
  const W = 520, H = 280, cx = W / 2, cy = H / 2;
  const lane = (r, list, cls) => {
    // stadium shape: straights of length L, bends of radius r
    const L = 200, per = 2 * L + 2 * Math.PI * r, gap = 3;
    const pt = (s) => {
      s = ((s % per) + per) % per;
      if (s < L) return [cx - L / 2 + s, cy + r];
      s -= L; if (s < Math.PI * r) { const a = Math.PI / 2 - s / r; return [cx + L / 2 + r * Math.cos(a), cy + r * Math.sin(a)]; }
      s -= Math.PI * r; if (s < L) return [cx + L / 2 - s, cy - r];
      s -= L; const a = -Math.PI / 2 - s / r; return [cx - L / 2 + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    const seg = per / list.length;
    return list.map((t, i) => {
      const a = i * seg + gap / 2, b = (i + 1) * seg - gap / 2, steps = 14;
      let p = 'M' + pt(a).map((v) => v.toFixed(1)).join(' ');
      for (let k = 1; k <= steps; k++) p += 'L' + pt(a + (b - a) * k / steps).map((v) => v.toFixed(1)).join(' ');
      return `<a href="#/t/${t.id}" aria-label="${esc(t.n + ' ' + t.title + (d.has(t.id) ? ', done' : ''))}"><path class="seg ${cls}${d.has(t.id) ? ' done' : ''}" d="${p}"><title>${esc(t.n + ' ' + t.title)}</title></path></a>`;
    }).join('');
  };
  const p1 = TOPICS.filter((t) => t.paper === 1), p2 = TOPICS.filter((t) => t.paper !== 1);
  return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Your lap: one segment per topic">
    <rect class="infield" x="${cx - 100 - 92}" y="${cy - 92}" width="384" height="184" rx="92"/>
    <rect class="lane" x="${cx - 100 - 122}" y="${cy - 122}" width="444" height="244" rx="122"/>
    <rect class="lane" x="${cx - 100 - 92}" y="${cy - 92}" width="384" height="184" rx="92"/>
    ${lane(113, p1, 'p1')}${lane(101, p2, 'p2')}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" style="font:300 40px var(--display);fill:var(--ink)">${d.size}<tspan style="font-size:20px;fill:var(--muted)"> / ${TOPICS.length}</tspan></text>
    <text x="${cx}" y="${cy + 20}" text-anchor="middle" style="font:500 12px var(--display);letter-spacing:.14em;fill:var(--muted)">TOPICS DONE</text>
  </svg>`;
}
async function home() {
  const d = done(), m = missed(), last = load('last', null);
  const counts = TOPICS.reduce((a, t) => { const x = meta(t.id); if (x) { a.mcq += x.nMcq; a.exam += x.nExam; a.terms += x.terms.length; } return a; }, { mcq: 0, exam: 0, terms: 0 });
  const paperCard = (p) => {
    const P = PAPERS[p], list = inPaper(p), n = list.filter((t) => d.has(t.id)).length, sp = load('spec', {});
    const specAll = list.reduce((a, t) => a + (meta(t.id).nSpec || 0), 0), specGot = list.reduce((a, t) => a + (sp[t.id] || []).length, 0);
    return `<section class="panel paper ${P.cls}">
      <span class="kicker">${P.short} · 1 hour 15 minutes · 78 marks · 30%</span>
      <h3><a href="#/p${p}" style="color:inherit">${esc(P.title)}</a></h3>
      <p class="meta">${esc(P.blurb)}</p>
      <ol>${list.map((t) => `<li class="${d.has(t.id) ? 'done' : ''}"><a href="#/t/${t.id}"><span class="n">${t.n}</span><span>${esc(t.title)}</span></a></li>`).join('')}</ol>
      <div class="bar-prog"><i style="width:${(100 * n / list.length).toFixed(1)}%"></i></div>
      <div class="foot-row"><span>${n} of ${list.length} topics done${specAll ? ` · ${specGot} of ${specAll} AQA points ticked` : ''}</span><a class="btn small" href="#/p${p}">Open ${P.short}</a></div>
    </section>`;
  };
  const tool = (href, icon, h, p) => `<a class="panel tcard-tool" href="${href}"><span class="ic">${icon}</span><h3>${h}</h3><p>${p}</p></a>`;
  const resume = last && T[last] ? `<a class="btn main" href="#/t/${last}">Carry on: ${esc(T[last].title)}</a><a class="btn" href="#/p1">All topics</a>` : `<a class="btn main" href="#/t/skeleton">Start with 1.1</a><a class="btn" href="#/mock">Try a mock paper</a>`;
  view.innerHTML = `<div class="wrap">
    <section class="hero">
      <div>
        <span class="kicker">AQA GCSE Physical Education · 8582</span>
        <h1>Train the theory like you train the body.</h1>
        <p class="lead">Both theory papers, topic by topic: clear notes with labelled diagrams, key terms, quick quizzes and exam questions with full mark schemes. Every lap of the track is one topic.</p>
        <div class="hero-actions">${resume}</div>
      </div>
      <div class="panel lap"><div class="lap-head"><h2>Your lap</h2><span>Tap a lane to open a topic</span></div>${lapSvg()}
        <div class="lap-key"><span><i class="dot p1"></i>Paper 1 (outer lane)</span><span><i class="dot p2"></i>Paper 2 and Use of data (inner lane)</span></div></div>
    </section>
    <div class="panel stats"><div><b>${TOPICS.length}</b><span>topics on the AQA specification</span></div><div><b>${counts.terms}</b><span>key terms with definitions</span></div><div><b>${counts.mcq}</b><span>quiz questions with reasons</span></div><div><b>${counts.exam}</b><span>exam questions with mark schemes</span></div></div>
    <div class="sec-head"><h2>Two papers, one coursework</h2><p>Numbered the way the AQA specification orders them.</p></div>
    <div class="papers">${paperCard(1)}${paperCard(2)}</div>
    <a class="panel nea-card neac" href="#/guide#nea" style="color:inherit"><span class="big">40%</span><div><span class="kicker">Non-exam assessment</span><h3>Practical performance and analysis</h3><p>Three activities and a written analysis and evaluation of performance. See how it is marked.</p></div><span class="btn small">Read the guide</span></a>
    <div class="sec-head"><h2>Tools</h2></div>
    <div class="tools-grid">
      ${tool('../key-notes/#physical-education', '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>', 'Key notes', 'Every topic on short cards: the facts, the words to use and the mistake to avoid.')}
      ${tool('#/terms', '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/></svg>', 'Key terms', `All ${counts.terms} definitions, searchable, or as flashcards.`)}
      ${tool('#/formulas', '<svg viewBox="0 0 24 24"><path d="M4 12h3l2-6 4 12 2-6h5"/></svg>', 'Formulas and data', 'Cardiac output, training zones, levers, with calculators and drills.')}
      ${tool('#/mock', '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>', 'Mock exams', 'A fresh 78-mark paper each time, timed, marked with the mark scheme.')}
      ${tool('#/guide', '<svg viewBox="0 0 24 24"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>', 'Exam guide', 'Command words, how 6 and 9 mark answers are levelled, and the NEA.')}
    </div>
    <div class="sec-head"><h2>Warm up</h2></div>
    <div class="two"><section class="panel oneq" id="oneq"><span class="kicker">One question</span><p class="qz-q">Loading…</p></section>
      <section class="panel review-card"><span class="kicker">Your review list</span><b>${m.size}</b><p>${m.size ? 'Quiz questions you got wrong. Get each one right to clear it.' : 'Questions you get wrong in a quiz land here, so you can come back to them.'}</p>${m.size ? '<a class="btn main" href="#/review">Review them</a>' : ''}</section></div>
  </div>`;
  oneQuestion($('#oneq'));
}
async function oneQuestion(box) {
  const t = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  const data = await getTopic(t.id);
  const k = Math.floor(Math.random() * data.mcq.length), q = data.mcq[k];
  box.innerHTML = `<span class="kicker">One question · <a href="#/t/${t.id}">${t.n} ${esc(t.title)}</a></span><div class="qz-q" style="margin-top:8px">${rich(q.q)}</div><div class="opts"></div><div class="why" hidden></div>
    <div class="qz-next" hidden><button class="btn small" type="button" data-another>Another question</button><a class="btn small main" href="#/t/${t.id}/quiz">Quiz on this topic</a></div>`;
  mcq(box, q, (ok) => { $('.qz-next', box).hidden = false; if (!ok) setMissed(`${t.id}|${k}`, true); });
  $('[data-another]', box).addEventListener('click', () => oneQuestion(box));
}

// one multiple-choice question in a box: options, then the reason
function mcq(box, q, after, order) {
  const opts = $('.opts', box), why = $('.why', box);
  const idx = order || shuffle([0, 1, 2, 3]);
  opts.innerHTML = idx.map((o, i) => `<button class="opt" type="button" data-o="${o}"><span class="k">${LETTERS[i]}</span><span>${rich(q.o[o])}</span></button>`).join('');
  opts.addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const ok = +b.dataset.o === q.a;
    $$('.opt', opts).forEach((x) => { x.disabled = true; if (+x.dataset.o === q.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    why.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${rich(q.why)}`; why.hidden = false;
    after(ok);
  }, { once: false });
}

// ------------------------------------------------------------ paper page
async function paperPage(p) {
  p = +p; const P = PAPERS[p], d = done();
  const card = (t) => { const x = meta(t.id); return `<a class="panel tcard ${hueOf(t)}" href="#/t/${t.id}">${d.has(t.id) ? '<span class="badge">Done</span>' : ''}
    <span class="num">${t.n}</span><h3>${esc(t.title)}</h3><p>${esc(x.look.split(/(?<=\.)\s/)[0])}</p>
    <ul>${x.heads.slice(0, 4).map((h) => `<li>${esc(h)}</li>`).join('')}${x.heads.length > 4 ? `<li>and ${x.heads.length - 4} more</li>` : ''}</ul>
    <span class="tmeta">${x.minutes} min read · ${x.terms.length} key terms · ${x.nMcq + x.nExam} questions</span></a>`; };
  const n = inPaper(p).filter((t) => d.has(t.id)).length;
  view.innerHTML = `<div class="wrap">
    <header class="page-head"><nav class="crumbs" aria-label="Breadcrumbs"><a href="#/">PE</a><span>${P.short}</span></nav>
      <p class="kicker">AQA GCSE PE · ${P.short}</p><h1>${esc(P.title)}</h1><p>${esc(P.blurb)} Work through the topics in order, or jump to the one you need.</p>
      <div class="facts"><span>Written exam: 1 hour 15 minutes</span><span>78 marks</span><span>30% of the GCSE</span><span>${n} of ${inPaper(p).length} topics done</span></div></header>
    ${P.sections.map(([code, name]) => { const list = inPaper(p).filter((t) => t.sec === code || (code.endsWith('.4') && t.paper === 0)); return list.length ? `<div class="sect-title"><h2>${esc(name)}</h2><span>AQA ${code}</span></div><div class="tcards">${list.map(card).join('')}</div>` : ''; }).join('')}
    <div class="pn" style="margin-top:34px"><a class="panel" href="#/mock"><small>Test yourself</small>A full ${P.short} mock</a><a class="panel next" href="#/p${p === 1 ? 2 : 1}"><small>Other paper</small>${PAPERS[p === 1 ? 2 : 1].short}: ${esc(PAPERS[p === 1 ? 2 : 1].title)}</a></div>
  </div>`;
}

// ------------------------------------------------------------ topic page
async function topicPage(id, tab = 'learn') {
  const t = T[id]; if (!t) { location.replace('#/'); return; }
  const data = await getTopic(id), x = meta(id), d = done();
  save('last', id);
  const P = t.paper || (load('paperctx', 1));
  const list = inPaper(P), pos = list.findIndex((y) => y.id === id), prev = list[pos - 1], next = list[pos + 1];
  const marks = load('marks', {}), got = data.exam.reduce((a, q, k) => a + (marks[`${id}|${k}`] ?? 0), 0), tot = data.exam.reduce((a, q) => a + q.m, 0);
  const best = load('quiz', {})[id];
  const tabs = [['learn', 'Learn', ''], ['quiz', 'Quick quiz', data.mcq.length], ['exam', 'Exam questions', data.exam.length]];
  view.innerHTML = `<div class="wrap lec ${hueOf(t)}">
    <nav class="panel rail" aria-label="${esc(PAPERS[P].short)} topics"><p class="kicker">${PAPERS[P].short}</p>
      ${list.map((y) => `<a href="#/t/${y.id}" class="${d.has(y.id) ? 'done' : ''}"${y.id === id ? ' aria-current="page"' : ''}><span class="n">${y.n}</span><span>${esc(y.title)}</span></a>`).join('')}
      <hr><div class="rail-extra"><a href="#/p${P}">${PAPERS[P].short} overview</a><a href="#/terms">All key terms</a></div></nav>
    <article class="panel sheet on-${tab}">
      <nav class="crumbs" aria-label="Breadcrumbs"><a href="#/">PE</a>${t.paper ? `<a href="#/p${t.paper}">Paper ${t.paper}</a>` : '<span>Both papers</span>'}<span>${t.n}</span></nav>
      <div class="chips"><span class="chip hue">AQA ${t.sec === 'data' ? '3.1.4 and 3.2.4' : t.sec}</span><span class="chip">${x.minutes} min read</span><span class="chip">${data.terms.length} key terms</span><span class="chip">${data.mcq.length + data.exam.length} questions</span>${FIGGED[id] ? `<a class="chip" href="#/t/${id}#fig-${FIGGED[id][1]}">${FIGGED[id][0]} labelled diagram${FIGGED[id][0] > 1 ? 's' : ''}</a>` : ''}${data.spec?.length ? `<a class="chip" href="#/t/${id}#spec">AQA checklist ${(load('spec', {})[id] || []).length}/${data.spec.length}</a>` : ''}${d.has(id) ? '<span class="chip" style="background:var(--ok-soft);color:var(--ok)">✓ Done</span>' : ''}</div>
      <h1>${esc(t.title)}</h1>
      ${tab === 'learn' ? `<div class="first-look"><span class="kicker">First look</span><p>${rich(data.look)}</p></div>` : ''}
      <nav class="tabs" aria-label="Sections">${tabs.map(([k, label, n]) => `<a href="#/t/${id}${k === 'learn' ? '' : '/' + k}"${k === tab ? ' aria-current="page"' : ''}>${label}${n ? ` <small>${n}</small>` : ''}</a>`).join('')}</nav>
      <div id="tab"></div>
      <div class="end-row"><button class="btn done-btn" type="button" aria-pressed="${d.has(id)}">${d.has(id) ? '✓ Done' : 'Mark this topic done'}</button>
        <span style="color:var(--muted);font-size:14px">${best ? `Best quiz score ${best.best}/${data.mcq.length}` : 'No quiz yet'} · ${Object.keys(marks).some((k) => k.startsWith(id + '|')) ? `Exam questions ${got}/${tot}` : 'Exam questions not marked yet'}</span></div>
    </article>
    <aside class="panel aside" aria-label="In this topic"><p class="kicker">In this topic</p>
      ${data.spec?.length ? `<a href="#/t/${id}#spec">AQA checklist</a>` : ''}${data.notes.map((s, i) => `<a href="#/t/${id}#s-${i + 1}">${esc(plain(s.h))}</a>`).join('')}<a href="#/t/${id}#terms">Key terms</a>
      <div class="mini"><b>${data.mcq.length}</b> quiz questions<br><b>${data.exam.length}</b> exam questions, ${tot} marks</div></aside>
  </div>
  <div class="wrap pn">${prev ? `<a class="panel" href="#/t/${prev.id}"><small>Previous</small>${prev.n} ${esc(prev.title)}</a>` : `<a class="panel" href="#/p${P}"><small>Back to</small>${PAPERS[P].short} overview</a>`}
    ${next ? `<a class="panel next" href="#/t/${next.id}"><small>Next</small>${next.n} ${esc(next.title)}</a>` : `<a class="panel next" href="#/mock"><small>Finished the paper?</small>Take a ${PAPERS[P].short} mock</a>`}</div>`;
  if (t.paper) save('paperctx', t.paper);
  { const rail = $('.rail'), cur = $('.rail [aria-current]'); if (rail && cur && rail.scrollWidth > rail.clientWidth) rail.scrollLeft = cur.offsetLeft - (rail.clientWidth - cur.offsetWidth) / 2; }
  $('.done-btn').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; setDone(id, on); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? '✓ Done' : 'Mark this topic done'; toast(on ? 'Topic marked done. One more lap segment.' : 'Marked as not done.'); });
  const box = $('#tab');
  if (tab === 'learn') learnTab(box, data, t);
  else if (tab === 'quiz') quizTab(box, data, t);
  else examTab(box, data, t);
  const anchor = location.hash.split('#')[2];
  if (anchor) { if (tab !== 'learn') { location.replace(`#/t/${id}#${anchor}`); return; } requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView()); }
  // anchors inside a route: #/t/id#s-2
  $$('.aside a, .jump a').forEach((a) => a.addEventListener('click', (e) => { const target = a.getAttribute('href').split('#')[2]; if (tab === 'learn' && target) { e.preventDefault(); document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', a.getAttribute('href')); } }));
}

function specBlock(data, t) {
  if (!data.spec?.length) return '';
  const got = new Set(load('spec', {})[t.id] || []);
  // on a phone the list would push the notes a screen and a half down, so it starts closed there
  const open = location.hash.endsWith('#spec') || (got.size < data.spec.length && !matchMedia('(max-width: 820px)').matches);
  return `<details class="spec" id="spec"${open ? ' open' : ''}><summary><span class="kicker">AQA checklist</span><span class="spec-count">${got.size} of ${data.spec.length} ticked</span></summary>
    <p class="spec-intro">What the AQA 8582 specification says you need to know for this topic. Tick each point when you can explain it without notes.</p>
    <ul>${data.spec.map((p, i) => `<li><label><input type="checkbox" data-spec="${i}"${got.has(i) ? ' checked' : ''}><span>${rich(p)}</span></label></li>`).join('')}</ul></details>`;
}
function wireSpec(box, data, t) {
  box.querySelector('.spec')?.addEventListener('change', (e) => {
    const on = $$('[data-spec]:checked', box).map((c) => +c.dataset.spec), all = load('spec', {}); all[t.id] = on; save('spec', all);
    $('.spec-count', box).textContent = `${on.length} of ${data.spec.length} ticked`;
    const chip = $(`a.chip[href="#/t/${t.id}#spec"]`); if (chip) chip.textContent = `AQA checklist ${on.length}/${data.spec.length}`;
    if (on.length === data.spec.length) toast('Every AQA point ticked for this topic.');
  });
}
// a question from the topic's quiz after some notes (ck in the note is its number): think first, then open the choices
const quickCheck = (q, k) => `<details class="qc" data-k="${k}"><summary><span class="kicker">Quick check</span><span class="qc-q">${rich(q.q)}</span><span class="qc-go">Show the choices</span></summary><div class="opts"></div><div class="why" role="status" hidden></div></details>`;
function learnTab(box, data, t) {
  box.innerHTML = specBlock(data, t) + `<nav class="jump" aria-label="Jump to">${data.notes.map((s, i) => `<a href="#/t/${t.id}#s-${i + 1}">${i + 1}. ${esc(plain(s.h))}</a>`).join('')}<a href="#/t/${t.id}#terms">Key terms</a></nav>
    ${data.notes.map((s, i) => `<section class="note" id="s-${i + 1}"><h2><span class="n">${t.n === 'D' ? 'D' : t.n}.${i + 1}</span>${rich(s.h)}</h2><p>${rich(s.p)}</p>
      ${s.list ? `<ul>${s.list.map((l) => `<li>${rich(l)}</li>`).join('')}</ul>` : ''}
      ${s.eg ? `<div class="box eg"><b class="l">In sport</b><span>${rich(s.eg)}</span></div>` : ''}
      ${s.tip ? `<div class="box tip"><b class="l">Exam tip</b><span>${rich(s.tip)}</span></div>` : ''}${s.ck != null ? quickCheck(data.mcq[s.ck], s.ck) : ''}</section>`).join('')}
    <section class="terms-block" id="terms"><h2>Key terms</h2><dl class="terms">${data.terms.map(([a, b]) => `<dt id="term-${slug(a)}">${rich(a)}</dt><dd>${rich(b)}</dd>`).join('')}</dl>
      <p style="margin-top:14px"><a class="btn small" href="#/terms/cards?topic=${t.id}">Flashcards for this topic</a> <a class="btn small main" href="#/t/${t.id}/quiz">Quick quiz</a></p></section>`;
  wireSpec(box, data, t);
  $$('.qc', box).forEach((d) => { const k = +d.dataset.k; mcq(d, data.mcq[k], (ok) => setMissed(`${t.id}|${k}`, !ok)); });
  addFigs(box, data, t);
}
// labelled diagrams (figs.js, loaded only when a topic has one), each under the note it belongs to
async function addFigs(box, data, t) {
  if (!FIGGED[t.id]) return;
  let F; try { F = await import('./figs.js?v=4'); } catch { return; }
  if (!box.isConnected) return;
  for (const f of F.figsFor(t.id)) {
    const k = data.notes.findIndex((n) => plain(n.h) === f.note), sec = k >= 0 && box.querySelector(`#s-${k + 1}`);
    if (!sec) continue;
    const at = sec.querySelector('.box');
    at ? at.insertAdjacentHTML('beforebegin', F.figHtml(f)) : sec.insertAdjacentHTML('beforeend', F.figHtml(f));
  }
  F.wireFigs(box);
  const anchor = location.hash.split('#')[2];
  if (anchor) document.getElementById(anchor)?.scrollIntoView();
}

function quizTab(box, data, t, only) {
  // only: indexes to ask (a retry of the ones missed)
  const QN = 12, order = only ? shuffle(only) : shuffle(data.mcq.map((_, k) => k)).slice(0, QN);
  let i = 0, right = 0; const wrong = [];
  const step = () => {
    if (i >= order.length) return end();
    const k = order[i], q = data.mcq[k];
    box.innerHTML = `<div class="qz"><div class="qz-top"><span>Question ${i + 1} of ${order.length}${only ? ' · retry' : ` · a new set from ${data.mcq.length} each go`}</span><span>${right} right so far</span></div><div class="qz-track"><i style="width:${100 * i / order.length}%"></i></div>
      <div class="qz-q">${rich(q.q)}</div><div class="opts"></div><div class="why" hidden></div><div class="qz-next" hidden><button class="btn main" type="button">${i + 1 < order.length ? 'Next question' : 'See my score'}</button></div></div>`;
    mcq(box, q, (ok) => { if (ok) { right++; setMissed(`${t.id}|${k}`, false); } else { wrong.push(k); setMissed(`${t.id}|${k}`, true); } const nx = $('.qz-next', box); nx.hidden = false; $('button', nx).focus(); });
    $('.qz-next button', box).addEventListener('click', () => { i++; step(); });
  };
  const end = () => {
    if (!only) { const all = load('quiz', {}); const prev = all[t.id] || { best: 0, tries: 0 }; all[t.id] = { best: Math.max(prev.best, right), tries: prev.tries + 1, last: right }; save('quiz', all); }
    const pct = right / order.length;
    box.innerHTML = `<div class="qz-end"><div class="score">${right}/${order.length}</div><p>${pct === 1 ? 'Full marks. Try the exam questions next.' : pct >= .75 ? 'Strong. Retry the ones you missed to lock them in.' : pct >= .5 ? 'Getting there. Reread the notes for the ones you missed, then retry.' : 'Read the notes once more, then have another go.'}</p>
      <div class="row">${wrong.length ? '<button class="btn main" type="button" data-retry>Retry the ones I missed</button>' : ''}<button class="btn" type="button" data-again>A new set of ${QN}</button><a class="btn" href="#/t/${t.id}/exam">Exam questions</a></div></div>`;
    $('[data-retry]', box)?.addEventListener('click', () => quizTab(box, data, t, wrong));
    $('[data-again]', box).addEventListener('click', () => quizTab(box, data, t));
  };
  step();
}

// ------------------------------------------------------------ exam questions and self-marking
const LEVELS = {
  9: [['Level 3', '7–9', 'Accurate, detailed knowledge, well applied to the context. Clear analysis and evaluation reach a justified conclusion. The answer is clear, coherent and focused, with terms used precisely.'],
    ['Level 2', '4–6', 'Mostly accurate knowledge with some application. Some analysis and/or evaluation, but not developed throughout. Some correct terms.'],
    ['Level 1', '1–3', 'Limited knowledge with little application. Little or no analysis or evaluation. Few correct terms.'], ['0 marks', '', 'No relevant content.']],
  6: [['Level 3', '5–6', 'Accurate knowledge, clearly applied to the context, with clear analysis or evaluation. Terms used precisely.'],
    ['Level 2', '3–4', 'Mostly accurate knowledge with some application, and some analysis or evaluation.'],
    ['Level 1', '1–2', 'Limited knowledge with little application, analysis or evaluation.'], ['0 marks', '', 'No relevant content.']],
};
function examQuestion(q, key, n, opts = {}) {
  const ans = load('ans', {}), marks = load('marks', {});
  return `<div class="xq" data-key="${key}"><div class="xq-head"><span class="qn">${n}</span><span class="chip">${esc(q.cmd)}</span>${q.ext ? '<span class="chip hue">Extended answer</span>' : ''}${opts.topic ? `<span class="chip">${esc(opts.topic)}</span>` : ''}<span class="marks">[${q.m} mark${q.m > 1 ? 's' : ''}]</span></div>
    <div class="xq-q">${rich(q.q)}</div>
    <label class="sr" for="a-${key}">Your answer</label><textarea id="a-${key}" class="${q.ext ? 'long' : ''}" placeholder="${q.ext ? 'Plan first: knowledge, apply it to the example, then analyse or evaluate. Finish with a conclusion.' : 'Write your answer, then check it against the mark scheme.'}">${esc(ans[key] || '')}</textarea>
    <div class="xq-row"><span class="wc">${wc(ans[key])}</span>${opts.noReveal ? '' : `<button class="btn small" type="button" data-reveal>${marks[key] != null ? 'Mark scheme (marked ' + marks[key] + '/' + q.m + ')' : 'Show the mark scheme'}</button>`}</div>
    <div class="ms" hidden></div></div>`;
}
const wc = (s) => { const n = String(s || '').trim().split(/\s+/).filter(Boolean).length; return n ? `${n} word${n > 1 ? 's' : ''}` : ''; };
function markScheme(q, key, onMark) {
  const marks = load('marks', {}), cur = marks[key];
  const set = (v) => { const m = load('marks', {}); m[key] = v; save('marks', m); onMark?.(v); };
  if (!q.ext) {
    const ticks = load('ticks', {})[key] || [];
    const html = `<h4>Mark scheme · tick each point you made</h4><ul>${q.ms.map((p, i) => `<li><label><input type="checkbox" data-i="${i}"${ticks.includes(i) ? ' checked' : ''}><span>${rich(p)}</span></label></li>`).join('')}</ul>
      <p style="margin-top:6px;color:var(--muted);font-size:14px">One mark for each point, up to ${q.m}.</p><div class="mk">Your mark <output>${cur ?? 0}/${q.m}</output></div>
      <div class="model"><b>Model answer</b>${rich(q.ans)}</div>`;
    return { html, wire(el) {
      el.addEventListener('change', () => { const on = $$('input:checked', el).map((c) => +c.dataset.i); const all = load('ticks', {}); all[key] = on; save('ticks', all); const v = Math.min(q.m, on.length); $('output', el).textContent = `${v}/${q.m}`; set(v); });
      if (cur == null) set(Math.min(q.m, ticks.length));
    } };
  }
  const html = `<h4>How it is marked · levels of response</h4><table class="levels"><tbody>${LEVELS[q.m].map(([l, r, dsc]) => `<tr><th>${l}${r ? `<br><span style="font-weight:400;color:var(--muted)">${r} marks</span>` : ''}</th><td>${dsc}</td></tr>`).join('')}</tbody></table>
    <h4 style="margin-top:14px">Indicative content</h4><ul class="plain">${q.ms.map((p) => `<li>${rich(p)}</li>`).join('')}</ul>
    <div class="model"><b>Top-band model answer</b>${rich(q.ans)}</div>
    <div class="mk" role="group" aria-label="Your mark">Your mark ${Array.from({ length: q.m + 1 }, (_, v) => `<button type="button" aria-pressed="${cur === v}" data-v="${v}">${v}</button>`).join('')}<output>${cur != null ? cur + '/' + q.m : ''}</output></div>`;
  return { html, wire(el) { el.addEventListener('click', (e) => { const b = e.target.closest('.mk button'); if (!b) return; $$('.mk button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); $('.mk output', el).textContent = `${b.dataset.v}/${q.m}`; set(+b.dataset.v); }); } };
}
function wireExam(root, lookup) {
  root.addEventListener('input', (e) => {
    if (e.target.tagName !== 'TEXTAREA') return;
    const key = e.target.closest('.xq').dataset.key, a = load('ans', {});
    a[key] = e.target.value; save('ans', a); $('.wc', e.target.closest('.xq')).textContent = wc(e.target.value);
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-reveal]'); if (!b) return;
    const card = b.closest('.xq'), key = card.dataset.key, box = $('.ms', card);
    if (!box.hidden) { box.hidden = true; b.textContent = 'Show the mark scheme'; return; }
    const q = lookup(key), ms = markScheme(q, key, (v) => { b.textContent = `Hide the mark scheme (marked ${v}/${q.m})`; });
    box.innerHTML = ms.html; ms.wire(box); box.hidden = false; b.textContent = 'Hide the mark scheme';
  });
}
function examTab(box, data, t) {
  const tot = data.exam.reduce((a, q) => a + q.m, 0), ext = data.exam.filter((q) => q.ext).length;
  box.innerHTML = `<p style="margin-top:16px;color:var(--ink-2);font:400 16px/1.55 var(--body)">${data.exam.length} questions in the AQA style, ${tot} marks. Answer first, then open the mark scheme and mark yourself honestly. Your answers stay on this device.</p>
    <div class="seg-ctl" role="group" aria-label="Show" style="margin-top:14px"><button type="button" data-x="all" aria-pressed="true">All ${data.exam.length}</button><button type="button" data-x="short" aria-pressed="false">Short answers ${data.exam.length - ext}</button><button type="button" data-x="ext" aria-pressed="false">6 and 9 markers ${ext}</button></div>
    ${data.exam.map((q, k) => examQuestion(q, `${t.id}|${k}`, `${k + 1}`).replace('<div class="xq"', `<div class="xq" data-ext="${q.ext ? 1 : 0}"`)).join('')}`;
  $$('[data-x]', box).forEach((b) => b.addEventListener('click', () => { $$('[data-x]', box).forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.xq', box).forEach((c) => { c.hidden = b.dataset.x !== 'all' && (b.dataset.x === 'ext') !== (c.dataset.ext === '1'); }); }));
  wireExam(box, (key) => data.exam[+key.split('|')[1]]);
}

// ------------------------------------------------------------ key terms
async function termsPage(cards) {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const only = params.get('topic');
  let filter = load('termfilter', 'all');
  const groups = () => TOPICS.filter((t) => !only || t.id === only).filter((t) => filter === 'all' || String(t.paper) === filter || t.paper === 0);
  const total = TOPICS.reduce((a, t) => a + meta(t.id).terms.length, 0);
  view.innerHTML = `<div class="wrap"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><span>Key terms</span></nav><p class="kicker">Definitions for every topic</p><h1>Key terms</h1>
    <p>${total} terms, in AQA's wording where the specification gives one. Learn them word for word: 1-mark "define" questions need the exact meaning.</p></header>
    <div class="panel prose"><div class="tools-row">${cards ? '' : '<input type="search" id="tf" placeholder="Filter the terms" aria-label="Filter the terms">'}
      <div class="seg-ctl" role="group" aria-label="Which paper">${[['all', 'Both papers'], ['1', 'Paper 1'], ['2', 'Paper 2']].map(([v, l]) => `<button type="button" data-f="${v}" aria-pressed="${filter === v}">${l}</button>`).join('')}</div>
      <div class="seg-ctl" role="group" aria-label="View"><a class="btn small" href="#/terms${only ? '' : ''}" style="${cards ? '' : 'display:none'}">List</a><a class="btn small" href="#/terms/cards${only ? '?topic=' + only : ''}" style="${cards ? 'display:none' : ''}">Flashcards</a></div>
      ${only ? `<span class="chip">${esc(T[only].n + ' ' + T[only].title)} · <a href="#/terms${cards ? '/cards' : ''}">show all</a></span>` : ''}</div><div id="terms-out"></div></div></div>`;
  const out = $('#terms-out');
  const draw = () => {
    if (cards) return flashcards(out, groups().flatMap((t) => meta(t.id).terms.map(([a, b]) => ({ a, b, t }))));
    const q = ($('#tf')?.value || '').trim().toLowerCase();
    const html = groups().map((t) => { const rows = meta(t.id).terms.filter(([a, b]) => !q || (a + ' ' + b).toLowerCase().includes(q)); return rows.length ? `<section class="term-group ${hueOf(t)}"><h3><span class="n">${t.n}</span><a href="#/t/${t.id}">${esc(t.title)}</a></h3><dl class="terms">${rows.map(([a, b]) => `<dt>${rich(a)}</dt><dd>${rich(b)}</dd>`).join('')}</dl></section>` : ''; }).join('');
    out.innerHTML = html || '<p class="empty">No terms match that.</p>';
  };
  $$('.seg-ctl [data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; save('termfilter', filter); $$('.seg-ctl [data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }));
  $('#tf')?.addEventListener('input', draw);
  draw();
}
function flashcards(out, deck) {
  if (!deck.length) { out.innerHTML = '<p class="empty">No terms here.</p>'; return; }
  let order = shuffle(deck), i = 0, known = 0;
  const draw = () => {
    if (i >= order.length) { out.innerHTML = `<div class="qz-end"><div class="score">${known}/${order.length}</div><p>known first time</p><div class="row"><button class="btn main" type="button" data-again>Shuffle and go again</button></div></div>`; $('[data-again]', out).addEventListener('click', () => { order = shuffle(deck); i = 0; known = 0; draw(); }); return; }
    const c = order[i];
    out.innerHTML = `<div class="fc-wrap ${hueOf(c.t)}"><p style="color:var(--muted);font-size:14px">Card ${i + 1} of ${order.length} · tap the card to turn it</p>
      <button class="fc" type="button" aria-label="Flashcard: ${esc(plain(c.a))}. Press to turn."><span class="fc-in"><span class="fc-face"><small>${esc(c.t.n + ' ' + c.t.title)}</small><strong>${rich(c.a)}</strong></span><span class="fc-face back"><small>${esc(plain(c.a))}</small><span>${rich(c.b)}</span></span></span></button>
      <div class="fc-row"><button class="btn" type="button" data-r="again">Again later</button><button class="btn main" type="button" data-r="knew">I knew it</button></div></div>`;
    const fc = $('.fc', out); fc.addEventListener('click', () => fc.classList.toggle('flipped'));
    $$('[data-r]', out).forEach((b) => b.addEventListener('click', () => { if (b.dataset.r === 'knew') known++; else order.push(c); i++; draw(); }));
  };
  draw();
}

// ------------------------------------------------------------ formulas and data
function formulasPage() {
  view.innerHTML = `<div class="wrap"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><span>Formulas and data</span></nav><p class="kicker">Calculations on the papers</p><h1>Formulas and data</h1>
    <p>The sums AQA can ask you to do, with a calculator for each and a drill to practise them. Always show your working and give the unit.</p></header>
    <div class="cols-2">
      <section class="panel fm p1c"><span class="kicker">1.4 The cardiovascular system</span><h3>Cardiac output</h3><div class="eq">Cardiac output (Q) = stroke volume (SV) × heart rate (HR)</div>
        <p>Stroke volume is the volume of blood pumped out of the heart by each ventricle during one contraction (ml). Heart rate is beats per minute (bpm). Cardiac output is the volume pumped out per minute: ml/min, or divide by 1,000 for litres per minute.</p>
        <form class="calc" data-calc="co"><label>Stroke volume (ml)<input type="number" name="sv" value="70" min="1" inputmode="decimal"></label><label>Heart rate (bpm)<input type="number" name="hr" value="72" min="1" inputmode="decimal"></label><output></output></form></section>
      <section class="panel fm p1c"><span class="kicker">1.13 Optimising training</span><h3>Maximum heart rate and training zones</h3><div class="eq">Maximum heart rate = 220 − age</div>
        <p>Aerobic training zone: 60–80% of maximum heart rate. Anaerobic training zone: 80–90% of maximum heart rate. Training in the right zone matches the session to its purpose: aerobic or anaerobic fitness.</p>
        <form class="calc" data-calc="zone"><label>Age (years)<input type="number" name="age" value="16" min="5" max="100" inputmode="numeric"></label><output></output></form></section>
      <section class="panel fm p1c"><span class="kicker">1.8 Lever systems</span><h3>Mechanical advantage</h3><div class="eq">Mechanical advantage = effort arm ÷ load (resistance) arm</div>
        <p>The effort arm is the distance from the fulcrum to the effort; the load arm is the distance from the fulcrum to the load. Above 1 (second class levers): a large load moved with little effort. Below 1 (third class levers): less force, but a wider range of movement and more speed.</p>
        <form class="calc" data-calc="ma"><label>Effort arm (cm)<input type="number" name="e" value="12" min="0.1" step="any" inputmode="decimal"></label><label>Load arm (cm)<input type="number" name="l" value="4" min="0.1" step="any" inputmode="decimal"></label><output></output></form></section>
      <section class="panel fm neac"><span class="kicker">Use of data · fitness tests</span><h3>Percentage change</h3><div class="eq">% change = (new − old) ÷ old × 100</div>
        <p>Use it to compare test results before and after training. For timed tests (a sprint, the Illinois agility run) a lower time is better, so a negative change is an improvement.</p>
        <form class="calc" data-calc="pc"><label>Before<input type="number" name="a" value="38" step="any" inputmode="decimal"></label><label>After<input type="number" name="b" value="44" step="any" inputmode="decimal"></label><output></output></form></section>
      <section class="panel fm p1c"><span class="kicker">1.6 Aerobic and anaerobic exercise</span><h3>Word equations</h3>
        <div class="eq">Aerobic: glucose + oxygen → energy + carbon dioxide + water</div><div class="eq">Anaerobic: glucose → energy + lactic acid</div>
        <p>Aerobic: with enough oxygen, long and steady (a marathon). Anaerobic: without enough oxygen, short and intense (a 100 m sprint), and lactic acid builds up.</p></section>
      <section class="panel fm p2c"><span class="kicker">2.9 Diet and energy</span><h3>Energy balance</h3><div class="eq">Energy in (food) compared with energy out (exercise and living)</div>
        <p>More in than out: weight is gained. More out than in: weight is lost. Equal: weight stays the same. A typical guide is about 2,500 kcal a day for men and 2,000 kcal for women, but age, height, gender and activity level all change what a person needs.</p></section>
    </div>
    <section class="panel drill p1c" id="drill"><span class="kicker">Drill · new numbers each time</span><div class="qz-q"></div><form><label class="sr" for="dr-in">Your answer</label><input id="dr-in" inputmode="decimal" autocomplete="off"><span class="unit" style="color:var(--muted)"></span><button class="btn main" type="submit">Check</button><button class="btn" type="button" data-skip>New question</button></form><div class="why" hidden></div></section>
  </div>`;
  const calcs = {
    co: (f) => { const sv = +f.sv.value, hr = +f.hr.value; if (!(sv > 0 && hr > 0)) return 'Enter both numbers.'; const q = sv * hr; return `Q = ${sv} × ${hr} = <b>${q.toLocaleString()} ml/min</b> (${(q / 1000).toFixed(2).replace(/\.?0+$/, '')} litres per minute)`; },
    zone: (f) => { const a = +f.age.value; if (!(a > 0 && a < 120)) return 'Enter an age.'; const m = 220 - a, r = (p) => Math.round(m * p); return `Maximum heart rate = 220 − ${a} = <b>${m} bpm</b>. Aerobic zone: <b>${r(.6)}–${r(.8)} bpm</b>. Anaerobic zone: <b>${r(.8)}–${r(.9)} bpm</b>.`; },
    ma: (f) => { const e = +f.e.value, l = +f.l.value; if (!(e > 0 && l > 0)) return 'Enter both lengths.'; const v = e / l; return `Mechanical advantage = ${e} ÷ ${l} = <b>${(+v.toFixed(2))}</b>. ${v > 1 ? 'Above 1: a high mechanical advantage, like a second class lever.' : v < 1 ? 'Below 1: a low mechanical advantage, like a third class lever.' : 'Exactly 1: effort and load arms are equal.'}`; },
    pc: (f) => { const a = +f.a.value, b = +f.b.value; if (!a || isNaN(b)) return 'Enter both results.'; const v = (b - a) / a * 100; return `(${b} − ${a}) ÷ ${a} × 100 = <b>${v > 0 ? '+' : ''}${v.toFixed(1)}%</b>`; },
  };
  $$('form.calc').forEach((f) => { const run = () => { $('output', f).innerHTML = calcs[f.dataset.calc](f.elements); }; f.addEventListener('input', run); f.addEventListener('submit', (e) => e.preventDefault()); run(); });
  drill($('#drill'));
}
function drill(box) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const kinds = [
    () => { const sv = ri(6, 12) * 10, hr = ri(55, 180); const v = sv * hr / 1000; return { q: `A performer has a stroke volume of ${sv} ml and a heart rate of ${hr} bpm. Calculate their cardiac output in litres per minute.`, unit: 'L/min', a: v, tol: .051, why: `Q = SV × HR = ${sv} × ${hr} = ${(sv * hr).toLocaleString()} ml/min. Divide by 1,000: ${+v.toFixed(2)} L/min.` }; },
    () => { const age = ri(14, 45), m = 220 - age, lo = ri(0, 1); const p = lo ? .6 : .8; const v = Math.round(m * p); return { q: `A ${age}-year-old wants to train in the ${lo ? 'aerobic' : 'anaerobic'} zone. Calculate the lower limit of the zone, in bpm, to the nearest whole number.`, unit: 'bpm', a: v, tol: 1.01, why: `Maximum heart rate = 220 − ${age} = ${m} bpm. The ${lo ? 'aerobic zone starts at 60%' : 'anaerobic zone starts at 80%'}: ${m} × ${p} = ${(m * p).toFixed(1)}, so about ${v} bpm.` }; },
    () => { const e = ri(2, 30), l = ri(2, 30); const v = e / l; return { q: `In a lever, the effort arm is ${e} cm and the load arm is ${l} cm. Calculate the mechanical advantage to 2 decimal places.`, unit: '', a: v, tol: .011, why: `Mechanical advantage = effort arm ÷ load arm = ${e} ÷ ${l} = ${v.toFixed(2)}. ${v > 1 ? 'Above 1, so a high mechanical advantage.' : v < 1 ? 'Below 1, so a low mechanical advantage.' : ''}` }; },
    () => { const a = ri(20, 60), b = a + ri(-8, 12) || a + 3; const v = (b - a) / a * 100; return { q: `A performer scored ${a} sit-ups in the sit-up bleep test before a training programme and ${b} after it. Calculate the percentage change, to 1 decimal place.`, unit: '%', a: v, tol: .051, why: `(${b} − ${a}) ÷ ${a} × 100 = ${v.toFixed(1)}%.` }; },
  ];
  let cur;
  const next = () => { cur = kinds[Math.floor(Math.random() * kinds.length)](); $('.qz-q', box).textContent = cur.q; $('.unit', box).textContent = cur.unit; $('input', box).value = ''; $('.why', box).hidden = true; };
  $('form', box).addEventListener('submit', (e) => {
    e.preventDefault();
    const v = parseFloat($('input', box).value.replace(/[−–]/g, '-').replace(/[^\d.\-]/g, ''));
    const ok = Math.abs(v - cur.a) <= cur.tol;
    const why = $('.why', box); why.innerHTML = `<b>${ok ? 'Correct.' : isNaN(v) ? 'Type a number.' : 'Not quite.'}</b> ${isNaN(v) ? '' : esc(cur.why)}`; why.hidden = false;
  });
  $('[data-skip]', box).addEventListener('click', next);
  next();
}

// ------------------------------------------------------------ mock exams
const MOCK_MARKS = 78, MOCK_MIN = 75;
async function buildMock(p, seed) {
  const r = rng(seed), pool = inPaper(p);
  const datas = Object.fromEntries(await Promise.all(pool.map(async (t) => [t.id, await getTopic(t.id)])));
  const all = pool.flatMap((t) => datas[t.id].exam.map((q, k) => ({ t: t.id, k, q })));
  const ext9 = shuffle(all.filter((x) => x.q.ext && x.q.m === 9), r), ext6 = shuffle(all.filter((x) => x.q.ext && x.q.m === 6), r);
  const picked = [];
  if (ext9[0]) picked.push(ext9[0]);
  const six = ext6.find((x) => !picked.some((y) => y.t === x.t)); if (six) picked.push(six);
  const mcqs = shuffle(pool.flatMap((t) => datas[t.id].mcq.map((q, k) => ({ t: t.id, k, mc: true }))), r);
  const used = new Set();
  const mc = []; for (const x of mcqs) { if (mc.length >= 10) break; if (!used.has(x.t) || used.size >= pool.length) { mc.push(x); used.add(x.t); } }
  let total = picked.reduce((a, x) => a + x.q.m, 0) + mc.length;
  const shorts = shuffle(all.filter((x) => !x.q.ext), r), perTopic = {};
  for (const x of shorts) { if (total >= MOCK_MARKS) break; if (total + x.q.m > MOCK_MARKS || (perTopic[x.t] || 0) >= 3) continue; picked.push(x); perTopic[x.t] = (perTopic[x.t] || 0) + 1; total += x.q.m; }
  for (const x of mcqs) { if (total >= MOCK_MARKS) break; if (!mc.includes(x)) { mc.push(x); total++; } }
  const order = (x) => TOPICS.findIndex((t) => t.id === x.t) * 100 + (x.mc ? 0 : x.q.ext ? 50 : 10);
  const items = [...mc, ...picked].sort((a, b) => order(a) - order(b)).map((x) => (x.mc ? { t: x.t, k: x.k, mc: 1, order: shuffle([0, 1, 2, 3], r) } : { t: x.t, k: x.k }));
  return { p, seed, items, started: Date.now(), answers: {}, marks: {}, finished: false };
}
function mockPick() {
  const hist = load('mocks', []);
  const card = (p) => { const P = PAPERS[p], mine = hist.filter((h) => h.p === p); const lastOne = mine[mine.length - 1];
    return `<section class="panel ${P.cls}"><span class="kicker">${P.short}</span><h3>${esc(P.title)}</h3><p>78 marks · 1 hour 15 minutes. Multiple-choice and written questions from every ${P.short} topic, including a 9-mark and a 6-mark extended answer.</p>
      <div class="row"><button class="btn main" type="button" data-new="${p}">Start a new ${P.short} mock</button></div>${lastOne ? `<p class="last">Last time: ${lastOne.score}/${lastOne.of} (${Math.round(100 * lastOne.score / lastOne.of)}%) · ${mine.length} mock${mine.length > 1 ? 's' : ''} taken</p>` : ''}</section>`; };
  const run = load('mockrun', null);
  view.innerHTML = `<div class="wrap"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><span>Mock exams</span></nav><p class="kicker">Exam practice</p><h1>Mock exams</h1>
    <p>A new paper every time, built from the question bank. Work through it in one sitting if you can, then mark it with the mark scheme. Multiple-choice questions mark themselves.</p></header>
    ${run && !run.finished ? `<div class="panel" style="padding:18px 22px;margin-bottom:18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><span>You have a ${PAPERS[run.p].short} mock in progress.</span><span style="display:flex;gap:10px"><a class="btn main" href="#/mock/run">Carry on</a><button class="btn" type="button" data-drop>Throw it away</button></span></div>` : ''}
    <div class="mock-pick">${card(1)}${card(2)}</div>
    ${hist.length ? `<section class="panel prose" style="margin-top:18px"><h2>Your mocks</h2><div class="scroll-x"><table class="tbl"><thead><tr><th>Paper</th><th>Date</th><th>Mark</th><th>Percentage</th></tr></thead><tbody>${hist.slice(-10).reverse().map((h) => `<tr><td>${PAPERS[h.p].short}</td><td>${new Date(h.at).toLocaleDateString()}</td><td>${h.score}/${h.of}</td><td>${Math.round(100 * h.score / h.of)}%</td></tr>`).join('')}</tbody></table></div></section>` : ''}</div>`;
  $$('[data-new]').forEach((b) => b.addEventListener('click', async () => {
    const cur = load('mockrun', null);
    if (cur && !cur.finished && !confirm('Start a new mock? The one in progress will be thrown away.')) return;
    b.disabled = true; b.textContent = 'Building your paper…';
    save('mockrun', await buildMock(+b.dataset.new, (Math.random() * 2 ** 31) | 0)); location.hash = '#/mock/run';
  }));
  $('[data-drop]')?.addEventListener('click', () => { save('mockrun', null); mockPick(); });
}
async function mockQuestions(run) {
  const datas = Object.fromEntries(await Promise.all([...new Set(run.items.map((x) => x.t))].map(async (id) => [id, await getTopic(id)])));
  return run.items.map((x, i) => ({ ...x, n: i + 1, key: `mock|${i}`, data: datas[x.t], q: x.mc ? datas[x.t].mcq[x.k] : datas[x.t].exam[x.k] }));
}
async function mockRun() {
  const run = load('mockrun', null);
  if (!run || run.finished) { location.replace('#/mock'); return; }
  const qs = await mockQuestions(run), P = PAPERS[run.p];
  // the mock keeps its own answers: stored in run.answers, not in the topic answers
  view.innerHTML = `<div class="wrap ${P.cls}"><h1 class="sr">${P.short} mock</h1><div class="panel mock-head"><span><b>${P.short} mock</b> · ${MOCK_MARKS} marks</span><span class="time" aria-live="off"></span><button class="btn main small" type="button" data-finish>Finish and mark</button></div>
    <div class="panel prose" id="mock-paper"><p style="color:var(--ink-2)">Answer every question. For multiple-choice questions pick one answer. The clock is a guide: it does not stop you.</p>
    ${qs.map((x) => x.mc ? `<div class="xq mock-q" data-i="${x.n - 1}"><div class="xq-head"><span class="qn">${x.n}</span><span class="chip">Multiple choice</span><span class="marks">[1 mark]</span></div><div class="xq-q">${rich(x.q.q)}</div>
        <div class="opts">${x.order.map((o, j) => `<button class="opt${run.answers[x.n - 1] === o ? ' picked' : ''}" type="button" data-o="${o}" aria-pressed="${run.answers[x.n - 1] === o}"><span class="k">${LETTERS[j]}</span><span>${rich(x.q.o[o])}</span></button>`).join('')}</div></div>`
      : `<div class="xq" data-i="${x.n - 1}"><div class="xq-head"><span class="qn">${x.n}</span><span class="chip">${esc(x.q.cmd)}</span>${x.q.ext ? '<span class="chip hue">Extended answer</span>' : ''}<span class="marks">[${x.q.m} mark${x.q.m > 1 ? 's' : ''}]</span></div><div class="xq-q">${rich(x.q.q)}</div>
        <label class="sr" for="m-${x.n}">Answer to question ${x.n}</label><textarea id="m-${x.n}" class="${x.q.ext ? 'long' : ''}">${esc(run.answers[x.n - 1] || '')}</textarea><div class="xq-row"><span class="wc">${wc(run.answers[x.n - 1])}</span></div></div>`).join('')}
    <div style="display:flex;justify-content:flex-end;margin-top:20px"><button class="btn main" type="button" data-finish>Finish and mark</button></div></div></div>`;
  const paper = $('#mock-paper');
  const store = (i, v) => { const r = load('mockrun', null); if (!r) return; r.answers[i] = v; save('mockrun', r); };
  paper.addEventListener('click', (e) => { const b = e.target.closest('.opt'); if (!b) return; const card = b.closest('.xq'); $$('.opt', card).forEach((o) => { o.classList.toggle('picked', o === b); o.setAttribute('aria-pressed', o === b); }); store(+card.dataset.i, +b.dataset.o); });
  paper.addEventListener('input', (e) => { if (e.target.tagName !== 'TEXTAREA') return; const card = e.target.closest('.xq'); store(+card.dataset.i, e.target.value); $('.wc', card).textContent = wc(e.target.value); });
  $$('[data-finish]').forEach((b) => b.addEventListener('click', () => {
    const r = load('mockrun', null), left = qs.filter((x) => r.answers[x.n - 1] == null || r.answers[x.n - 1] === '').length;
    if (left && !confirm(`${left} question${left > 1 ? 's are' : ' is'} still blank. Finish anyway?`)) return;
    r.finished = true; r.ended = Date.now(); save('mockrun', r); location.hash = '#/mock/result';
  }));
  const clock = $('.time'), end = run.started + MOCK_MIN * 60000;
  const tick = () => { const s = Math.round((end - Date.now()) / 1000), a = Math.abs(s); clock.textContent = `${s < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}${s < 0 ? ' over' : ' left'}`; clock.classList.toggle('low', s < 300); };
  tick(); const timer = setInterval(tick, 1000); leaving = () => clearInterval(timer);
}
async function mockResult() {
  const run = load('mockrun', null);
  if (!run || !run.finished) { location.replace('#/mock'); return; }
  const qs = await mockQuestions(run), P = PAPERS[run.p];
  const score = () => qs.reduce((a, x) => a + (x.mc ? (run.answers[x.n - 1] === x.q.a ? 1 : 0) : (run.marks[x.n - 1] ?? 0)), 0);
  const unmarked = () => qs.filter((x) => !x.mc && run.marks[x.n - 1] == null).length;
  view.innerHTML = `<div class="wrap ${P.cls}"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><a href="#/mock">Mock exams</a><span>Results</span></nav><p class="kicker">${P.short} mock</p><h1>Mark your paper</h1>
    <p>Multiple-choice questions are marked. For each written answer, open the mark scheme and give yourself the marks you earned. Be strict: examiners are.</p></header>
    <section class="panel res-top"><div class="score" id="r-score"></div><div><p id="r-note"></p><div class="res-bars" id="r-bars"></div></div></section>
    <div class="panel prose" style="margin-top:18px" id="r-paper">${qs.map((x) => {
      const mine = run.answers[x.n - 1];
      if (x.mc) { const ok = mine === x.q.a; return `<div class="xq mock-q"><div class="xq-head"><span class="qn">${x.n}</span><span class="chip">Multiple choice</span><span class="chip">${esc(T[x.t].n + ' ' + T[x.t].title)}</span><span class="marks">${ok ? 1 : 0}/1</span></div><div class="xq-q">${rich(x.q.q)}</div>
        <div class="opts">${x.order.map((o, j) => `<div class="opt${o === x.q.a ? ' right' : o === mine ? ' wrong' : ''}"><span class="k">${LETTERS[j]}</span><span>${rich(x.q.o[o])}</span></div>`).join('')}</div><div class="why"><b>${ok ? 'Correct.' : mine == null ? 'Not answered.' : 'Not quite.'}</b> ${rich(x.q.why)}</div></div>`; }
      return `<div class="xq" data-i="${x.n - 1}"><div class="xq-head"><span class="qn">${x.n}</span><span class="chip">${esc(x.q.cmd)}</span><span class="chip">${esc(T[x.t].n + ' ' + T[x.t].title)}</span><span class="marks" data-got>${run.marks[x.n - 1] != null ? run.marks[x.n - 1] + '/' + x.q.m : 'not marked · ' + x.q.m + ' marks'}</span></div><div class="xq-q">${rich(x.q.q)}</div>
        <div class="why" style="background:#fff;border:1px solid var(--line);white-space:pre-line"><b>Your answer.</b> ${mine ? esc(mine) : '<i>Blank</i>'}</div><div class="ms"></div></div>`;
    }).join('')}</div>
    <div class="pn"><a class="panel" href="#/mock"><small>Back to</small>Mock exams</a><a class="panel next" href="#/p${run.p}"><small>Revise</small>${P.short} topics</a></div></div>`;
  const refresh = () => {
    const s = score(), left = unmarked();
    $('#r-score').textContent = `${s}/${MOCK_MARKS}`;
    $('#r-note').textContent = left ? `${left} written answer${left > 1 ? 's' : ''} still to mark. Your total will go up as you mark them.` : `${Math.round(100 * s / MOCK_MARKS)}% overall. Revise the topics with the shortest bars first.`;
    const by = {}; qs.forEach((x) => { const b = by[x.t] || (by[x.t] = { got: 0, of: 0 }); b.of += x.mc ? 1 : x.q.m; b.got += x.mc ? (run.answers[x.n - 1] === x.q.a ? 1 : 0) : (run.marks[x.n - 1] ?? 0); });
    $('#r-bars').innerHTML = Object.entries(by).sort((a, b) => a[1].got / a[1].of - b[1].got / b[1].of).map(([id, b]) => `<div><a href="#/t/${id}">${esc(T[id].n + ' ' + T[id].title)}</a><i><b style="width:${100 * b.got / b.of}%"></b></i><span>${b.got}/${b.of}</span></div>`).join('');
    if (!left) { const hist = load('mocks', []); const me = hist.findIndex((h) => h.seed === run.seed); const rec = { p: run.p, seed: run.seed, at: run.ended || Date.now(), score: s, of: MOCK_MARKS }; me >= 0 ? (hist[me] = rec) : hist.push(rec); save('mocks', hist.slice(-30)); }
  };
  $$('#r-paper .xq[data-i]').forEach((card) => {
    const i = +card.dataset.i, x = qs[i];
    const ms = markScheme(x.q, `mock-${run.seed}|${i}`, (v) => { const r = load('mockrun', null); r.marks[i] = v; save('mockrun', r); run.marks[i] = v; $('[data-got]', card).textContent = `${v}/${x.q.m}`; refresh(); });
    const box = $('.ms', card); box.innerHTML = ms.html; ms.wire(box);
  });
  refresh();
}

// ------------------------------------------------------------ review list
async function reviewPage() {
  const list = [...missed()].map((k) => k.split('|')).filter(([id]) => T[id]);
  view.innerHTML = `<div class="wrap"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><span>Review</span></nav><p class="kicker">Your review list</p><h1>Questions to come back to</h1>
    <p>Every quiz question you got wrong. Get one right and it leaves the list.</p></header><div class="panel prose" id="rv"></div></div>`;
  const box = $('#rv');
  if (!list.length) { box.innerHTML = '<p class="empty">Nothing to review. Wrong answers from the quizzes land here.</p>'; return; }
  const items = await Promise.all(list.map(async ([id, k]) => ({ id, k: +k, q: (await getTopic(id)).mcq[+k] })));
  let i = 0;
  const step = () => {
    const live = items.filter((x) => x.q);
    if (i >= live.length) { const left = missed().size; box.innerHTML = `<div class="qz-end"><div class="score">${left}</div><p>${left ? 'still on your list. Read the notes for those topics and come back.' : 'Your review list is clear.'}</p><div class="row"><a class="btn main" href="#/">Home</a></div></div>`; return; }
    const x = live[i], t = T[x.id];
    box.innerHTML = `<div class="qz ${hueOf(t)}"><div class="qz-top"><span>${i + 1} of ${live.length} · <a href="#/t/${t.id}">${t.n} ${esc(t.title)}</a></span></div><div class="qz-track"><i style="width:${100 * i / live.length}%"></i></div>
      <div class="qz-q">${rich(x.q.q)}</div><div class="opts"></div><div class="why" hidden></div><div class="qz-next" hidden><button class="btn main" type="button">Next</button></div></div>`;
    mcq(box, x.q, (ok) => { setMissed(`${x.id}|${x.k}`, !ok); $('.qz-next', box).hidden = false; $('.qz-next button', box).focus(); });
    $('.qz-next button', box).addEventListener('click', () => { i++; step(); });
  };
  step();
}

// ------------------------------------------------------------ exam guide
function guidePage() {
  const cmd = [['State / Identify / Name / Give', 'A short answer: a word, a phrase or a fact. No explanation needed.'], ['Define', 'Give the exact meaning of a term. Learn the key terms word for word.'], ['Describe', 'Say what something is like or what happens. Facts and features, not reasons.'],
    ['Explain', 'Say why or how. Use "because", "so" and "which means".'], ['Use examples / Using an example', 'Your answer must name a specific sport, skill or situation, not "in a game".'], ['Analyse', 'Break the topic into parts and show how they link, with the effect on performance.'],
    ['Evaluate', 'Judge from the evidence: weigh up both sides and reach a justified judgement.'], ['Discuss', 'Present the key points on different sides, such as strengths and weaknesses. A conclusion helps but is not required.'], ['Justify', 'Give reasons and evidence for your choice or conclusion.'], ['Compare', 'Similarities and differences between two things. Use "whereas" and "both".'],
    ['Calculate', 'Work out a value. Show the working and give the unit.'], ['Use / Using the data', 'Base your answer on the information given: quote numbers from the table or graph.']];
  view.innerHTML = `<div class="wrap"><header class="page-head"><nav class="crumbs"><a href="#/">PE</a><span>Exam guide</span></nav><p class="kicker">How AQA GCSE PE is assessed</p><h1>Exam guide</h1>
    <p>What is on each paper, what the command words want, how the longer answers are marked, and how the practical part works.</p></header>
    <div class="panel prose">
      <h2>The three parts</h2><div class="scroll-x"><table class="tbl"><thead><tr><th>Part</th><th>What it covers</th><th>How</th><th>Weight</th></tr></thead><tbody>
        <tr><td>Paper 1</td><td>The human body and movement in physical activity and sport: applied anatomy and physiology, movement analysis, physical training, use of data</td><td>Written exam, 1 hour 15 minutes, 78 marks</td><td>30%</td></tr>
        <tr><td>Paper 2</td><td>Socio-cultural influences and well-being in physical activity and sport: sports psychology, socio-cultural influences, health, fitness and well-being, use of data</td><td>Written exam, 1 hour 15 minutes, 78 marks</td><td>30%</td></tr>
        <tr><td>NEA</td><td>Practical performance in three activities, and the analysis and evaluation of performance</td><td>Assessed by your teachers, moderated by AQA, 100 marks</td><td>40%</td></tr></tbody></table></div>
      <p style="margin-top:12px">Both papers mix multiple-choice, short-answer and extended-answer questions. Each paper is worth 78 marks.</p>
      <h2>The assessment objectives</h2><ul><li><b>AO1 (25%)</b> Demonstrate knowledge and understanding of the factors that underpin performance and involvement in physical activity and sport.</li><li><b>AO2 (20%)</b> Apply knowledge and understanding of the factors that underpin performance and involvement in physical activity and sport.</li><li><b>AO3 (15%)</b> Analyse and evaluate the factors that underpin performance and involvement in physical activity and sport.</li><li><b>AO4 (40%)</b> Demonstrate and apply relevant skills and techniques in physical activity and sport. Analyse and evaluate performance. (This is the NEA.)</li></ul>
      <h2>Command words</h2><div class="scroll-x"><table class="tbl"><tbody>${cmd.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
      <h2>Answering 6 and 9 mark questions</h2>
      <p>These are marked by levels, not by counting points. The examiner reads the whole answer, decides which level it fits best, then picks a mark in that level. 9-mark questions always test all three skills below; 6-mark questions usually test two of them, so check what the question asks for:</p>
      <ul><li><b>Knowledge (AO1):</b> accurate facts and correct terms.</li><li><b>Application (AO2):</b> linked to the sport or performer in the question, every time.</li><li><b>Analysis and evaluation (AO3):</b> the effect on performance, both sides where asked, and a conclusion that answers the question.</li></ul>
      <p>A quick plan helps: list three or four points, add a sporting example to each, then say how much each one matters. 9-mark questions need more developed evaluation than 6-mark ones.</p>
      <h2 id="nea">The non-exam assessment (NEA)</h2>
      <p>The NEA is 40% of the GCSE. It has two parts:</p>
      <ul><li><b>Practical performance in three activities</b> (75 marks). One must be a team activity, one an individual activity, and the third either. You are assessed as a player or performer, once in any activity. Each activity is marked out of 25: 10 marks for skills in progressive drills (Part 1) and 15 marks for performance in the full context, such as a competitive match (Part 2).</li>
        <li><b>Analysis and evaluation of performance</b> (25 marks: analysis 15, evaluation 10). Written, or verbal with a recording. You analyse your own or another performer's performance in one activity from the AQA list: two strengths and two weaknesses, one of each a component of fitness and the other a skill, tactic or strategy (or aspect of choreography). Then you write an action plan for the two weaknesses: for the fitness weakness a type of training, one full example session and how using it long term would help; for the skill or tactic weakness, another part of the theory (not a training type) and how it would help.</li></ul>
      <p>The activities have to come from AQA's approved list, which your PE teacher has. Use the theory topics on this site for the analysis part: components of fitness, skill classification, guidance and feedback, principles of training and so on.</p>
    </div></div>`;
  const a = location.hash.split('#')[2]; if (a) requestAnimationFrame(() => document.getElementById(a)?.scrollIntoView());
}
