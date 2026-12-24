/* Language Studio: what its pages share (english-language.html, technique.html, desk.html, english-competitions.html), so that
   they are one site: the bar, the menu, search, the course (papers, question parts, lessons, tasks) and the course's cards.
   Loaded in the head after look-art.js. The page format is ../format.css; the site's own styles are studio.css.
   Studio.bar(base, here)   writes the bar where it is called; `base` leads to subjects/, `here` names the open tool
   Studio.mark(here)        lights another tool (the first page changes page without loading)
   Studio.fill(root)        puts the drawing in place of every <i data-art="name|word"> inside root (data-of names the part whose colour it takes)
   Studio.topicBlock(t)     a topic as a wide white block, as on Chemistry's stage page
   A question part is a topic (TOPICS); LESSONS and TASKS name what is in it. tests/english-site.test.mjs checks both lists
   against technique/*.json and desk-bank.mjs, so add a new lesson or task here too. */
(() => {
  'use strict';
  const A = window.EnglishArt, PRE = 'fresh-english-0500:';
  const PAPERS = {
    1: { name: 'Paper 1', title: 'Paper 1: Reading', art: ['clock', '1'], line: '2 hours, 80 marks. Three texts, and four questions of 20 marks each.' },
    2: { name: 'Paper 2', title: 'Paper 2: Writing', art: ['clock', '2'], line: '2 hours, 80 marks. Directed writing (40 marks), then one composition (40 marks).' },
    0: { name: 'Both papers', title: 'Accuracy', art: ['ink'], line: 'Spelling, punctuation and grammar: the marks you keep by being careful.' },
  };
  // id, paper, the question's name on the paper, topic, marks, drawing, lessons
  const TOPICS = [
    ['p1start', 1, 'Start', 'Paper 1 at a glance', '80 marks', ['clock', '1'], ['p1-overview']],
    ['p1q1', 1, 'Q1', 'Comprehension', '20 marks', ['mag'], ['p1-q1-retrieve', 'p1-q1-ownwords', 'p1-q1-explain']],
    ['p1q2a', 1, 'Q2(a)', 'Summary', '15 marks', ['scis'], ['p1-q2a-summary']],
    ['p1q2b', 1, 'Q2(b)', 'Writer’s attitude', '5 marks', ['specs'], ['p1-q2b-attitude']],
    ['p1q3abc', 1, 'Q3(a)–(c)', 'Short language questions', '10 marks', ['type'], ['p1-q3abc-short']],
    ['p1q3d', 1, 'Q3(d)', 'Writer’s use of language', '10 marks', ['high'], ['p1-q3d-effects']],
    ['p1q4', 1, 'Q4', 'Extended response', '20 marks', ['typewriter'], ['p1-q4-extended']],
    ['p2start', 2, 'Start', 'Paper 2 at a glance', '80 marks', ['clock', '2'], ['p2-overview']],
    ['p2q1a', 2, 'Q1(a)', 'The reading question', '5 marks', ['ab'], ['p2-q1a']],
    ['p2q1b', 2, 'Q1(b)', 'Directed writing', '35 marks', ['mic'], ['p2-q1b-evaluate', 'p2-q1b-letter-speech', 'p2-q1b-article-report']],
    ['p2desc', 2, 'Q2–3', 'Descriptive writing', '40 marks', ['window'], ['p2-descriptive', 'p2-descriptive-craft']],
    ['p2narr', 2, 'Q4–5', 'Narrative writing', '40 marks', ['book'], ['p2-narrative', 'p2-narrative-craft']],
    ['spag', 0, 'Both', 'Accuracy', 'In both papers', ['ink'], ['spag-punctuation', 'spag-sentences']],
  ].map(([id, paper, q, name, marks, art, lessons]) => ({ id, paper, q, name, marks, art, lessons }));
  // the title of each lesson; its own drawing where it differs from its topic's
  const LESSONS = {
    'p1-overview': ['Paper 1 at a glance'], 'p1-q1-retrieve': ['Give and Identify'], 'p1-q1-ownwords': ['In your own words', ['own']], 'p1-q1-explain': ['Explain how, explain why', ['why']],
    'p1-q2a-summary': ['Selective summary'], 'p1-q2b-attitude': ['The writer\'s attitude'], 'p1-q3abc-short': ['Short language questions'], 'p1-q3d-effects': ['Writer\'s use of language'], 'p1-q4-extended': ['Extended response to Text C'],
    'spag-punctuation': ['Punctuation for accuracy and effect'], 'spag-sentences': ['Sentences, vocabulary and proofreading', ['own']],
    'p2-overview': ['Paper 2 at a glance'], 'p2-q1a': ['The short reading question'], 'p2-q1b-evaluate': ['Evaluate and develop ideas'], 'p2-q1b-letter-speech': ['Letters and speeches', ['letter']], 'p2-q1b-article-report': ['Articles and reports', ['news']],
    'p2-descriptive': ['Descriptive composition'], 'p2-descriptive-craft': ['Building a description', ['own']], 'p2-narrative': ['Narrative composition'], 'p2-narrative-craft': ['Openings, tension and endings', ['typewriter', 'The door…']],
  };
  const TASKS = {
    p1q1: { comprehension: 'The repair day', 'comprehension-bakery': 'Before the town wakes', 'comprehension-trees': 'Counting the trees', 'comprehension-ferry': 'The slow boat north', 'comprehension-tuner': 'The piano tuner’s van', 'comprehension-sounds': 'The keeper of lost sounds' },
    p1q2a: { summary: 'A second front door', 'summary-walking': 'Leave the car at home', 'summary-cello': 'Never too late for scales', 'summary-garden': 'What the beans taught us', 'summary-station': 'The truth, not the postcard', 'summary-saturday': 'The worst job I ever loved' },
    p1q2b: { attitude: 'A second front door', 'attitude-walking': 'Leave the car at home', 'attitude-cello': 'Never too late for scales', 'attitude-garden': 'What the beans taught us', 'attitude-station': 'The truth, not the postcard', 'attitude-saturday': 'The worst job I ever loved' },
    p1q3abc: { 'short-language': 'The crossing', 'short-language-kitchen': 'The night the lights went out', 'short-language-glasshouse': 'After the hail', 'short-language-swarm': 'The swarm', 'short-language-dust': 'The wall', 'short-language-understudy': 'The understudy' },
    p1q3d: { language: 'The crossing', 'language-kitchen': 'The night the lights went out', 'language-glasshouse': 'After the hail', 'language-swarm': 'The swarm', 'language-dust': 'The wall', 'language-understudy': 'The understudy' },
    p1q4: { extended: 'The crossing', 'extended-kitchen': 'The night the lights went out', 'extended-glasshouse': 'After the hail', 'extended-swarm': 'The swarm', 'extended-dust': 'The wall', 'extended-understudy': 'The understudy' },
    p2q1a: { evaluation: 'Keep the market open later · Think of the neighbours', 'evaluation-start': 'A later start · Has anyone asked the families?', 'evaluation-park': 'Green Square · In love with a drawing', 'evaluation-trips': 'Bring your passport · The half that stayed', 'evaluation-cash': 'Why we have stopped taking cash · My money is no good here', 'evaluation-hours': 'Fifty hours · You can’t order a gift' },
    p2q1b: { directed: 'Keep the market open later · Think of the neighbours', 'directed-start': 'A later start · Has anyone asked the families?', 'directed-park': 'Green Square · In love with a drawing', 'directed-trips': 'Bring your passport · The half that stayed', 'directed-cash': 'Why we have stopped taking cash · My money is no good here', 'directed-hours': 'Fifty hours · You can’t order a gift', 'directed-workshop-speech': 'Warm-up: a short speech' },
    p2desc: { descriptive: 'The first train', 'descriptive-room': 'After the celebration', 'descriptive-market': 'Rain on the market', 'descriptive-day-night': 'Dawn and midnight', 'descriptive-empty-school': 'The empty school', 'descriptive-noodles': 'The noodle maker', 'descriptive-rooftop': 'The city from the roof', 'descriptive-low-tide': 'Low tide' },
    p2narr: { narrative: 'The Second Key', 'narrative-promise': 'A hard promise', 'narrative-wrong-stop': 'The wrong stop', 'narrative-discovery': 'A family discovery', 'narrative-footprints': 'The second set of footprints', 'narrative-lie': 'The lie that grew', 'narrative-coat': 'The Borrowed Coat', 'narrative-lift': 'The lift' },
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const get = (k) => { try { return localStorage.getItem(PRE + k); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(PRE + k, v); } catch { /* not saved */ } };
  const doneList = () => { try { return JSON.parse(get('technique') || '{}').done || {}; } catch { return {}; } };
  const topic = (id) => TOPICS.find((t) => t.id === id);
  const topicOf = (lesson) => TOPICS.find((t) => t.lessons.includes(lesson));
  const artOf = (lesson) => LESSONS[lesson]?.[1] || topicOf(lesson)?.art || ['clock'];
  const pic = (art) => A.pic(art[0], art[1]), band = (art) => A.band(art[0], art[1]);   // band: the picture side of a page's header
  const ofPaper = (p) => TOPICS.filter((t) => t.paper === p);
  const tasksOf = (id) => Object.entries(TASKS[id] || {});
  const marked = (id) => tasksOf(id).filter(([k]) => get('review:' + k) === '1').length;
  const ORDER = [1, 2, 0].flatMap((p) => ofPaper(p).flatMap((t) => t.lessons));

  /* ---- the bar, the menu and search ---- */
  let BASE = '', HERE = '';
  const H = 'english-language.html', T = 'english/technique.html', D = 'english/desk.html';
  // a link from this page: inside the first page only the part after # is needed
  const to = (h) => (/^https?:/.test(h) ? h : HERE === 'home' && h.startsWith(H + '#') ? h.slice(H.length) : BASE + h);
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M4 11 12 4.5 20 11"/><path d="M6 9.5V19.5h12V9.5"/><path d="M10 19.5v-5h4v5"/>', desk: '<path d="M14 5.5H6a1.5 1.5 0 0 0-1.5 1.5v11A1.5 1.5 0 0 0 6 19.5h11a1.5 1.5 0 0 0 1.5-1.5v-7"/><path d="m9.5 14.5.6-3L18 3.6l2.4 2.4-7.9 7.9z"/>',
    lab: '<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4z"/><path d="M20 5.5h-6.5a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z"/>', quiz: '<path d="M5 4.5h14v15H5z"/><path d="m8.5 12 2.2 2.2L15.5 9.5"/>',
    mock: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.8M9.5 3h5"/>', plan: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8.5 14l2 2 4-3.5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', tick: '<path d="m6 12.5 4 4 8-9"/>',
  };
  const TOOLS = [['desk', 'Practice Desk', D, 'desk'], ['reading-lab', 'Reading Lab', H + '#reading-lab', 'lab'], ['quizzes', 'Quizzes', H + '#quizzes', 'quiz'], ['paper-mocks', 'Mock exams', H + '#paper-mocks', 'mock'], ['', 'Planner', '../planner.html', 'plan']];
  const MENU = [
    ['Learn', [['All lessons', T], ['Paper 1', T + '#p/1'], ['Paper 2', T + '#p/2'], ['Accuracy', T + '#p/0'], ['Key notes', 'key-notes/#english-language'], ['Exam guide', H + '#course-guide'], ['Marking priorities', H + '#revision-library']]],
    ['Practise', [['Practice Desk', D], ['Reading Lab', H + '#reading-lab'], ['Skills Map', H + '#workshop'], ['Quizzes', H + '#quizzes'], ['Question bank', H + '#mcq-bank'], ['Mock exams', H + '#paper-mocks'], ['Past papers', H + '#past-papers']]],
    ['Your work', [['Mistake Notebook', H + '#notebook'], ['Checklist', H + '#syllabus-checklist'], ['Planner', '../planner.html'], ['Settings', H + '#history-settings']]],
    ['More English', [['Literature in English', 'english-literature.html'], ['Competitions', 'english-competitions.html']]],
  ];
  const tool = ([id, name, h, icon], cls = 'tool') => `<a class="${cls}" href="${to(h)}"${id ? ` data-tool="${id}"` : ''}>${svg(ICON[icon])}<span>${name}</span></a>`;

  function mark(here) {
    for (const a of document.querySelectorAll('.bar [data-tool], .bnav [data-tool]')) {
      const on = a.dataset.tool === here;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
  }
  function bar(base, here) {
    BASE = base; HERE = here;
    document.currentScript.insertAdjacentHTML('beforebegin', `<header class="bar">
      <nav class="tabs" aria-label="Papers">${[1, 2].map((p) => `<a href="${to(`${T}#p/${p}`)}" data-tool="paper-${p}">${PAPERS[p].name}</a>`).join('')}</nav>
      <div class="search" role="search">${svg(ICON.search)}<input id="q" type="search" placeholder="Search lessons and tasks" autocomplete="off" enterkeyhint="search" aria-label="Search lessons and tasks" aria-controls="results"><div class="results" id="results" hidden></div></div>
      <nav class="bar-links" aria-label="Language Studio">${TOOLS.map((x) => tool(x)).join('')}</nav>
      <button type="button" class="tool menu-btn" data-menu aria-expanded="false" aria-controls="menu">${svg(ICON.menu)}<span>Menu</span></button>
    </header>
    <nav class="bnav" aria-label="Language Studio, main pages">${[['home', 'Home', H + '#reading-room', 'home'], ['desk', 'Practise', D, 'desk'], ['reading-lab', 'Reading', H + '#reading-lab', 'lab'], ['quizzes', 'Quizzes', H + '#quizzes', 'quiz'], ['paper-mocks', 'Mocks', H + '#paper-mocks', 'mock']].map((x) => tool(x, '')).join('')}<button type="button" data-menu aria-expanded="false" aria-controls="menu">${svg(ICON.menu)}<span>Menu</span></button></nav>
    <nav class="menu" id="menu" aria-label="Every page" hidden>${MENU.map(([name, list]) => `<div><b>${name}</b>${list.map(([n, h]) => `<a href="${to(h)}">${n}</a>`).join('')}</div>`).join('')}</nav>`);
    mark(here);

    // the skip link moves to the page without touching the address, which names the page
    document.addEventListener('click', (e) => { if (e.target.closest('.skip')) { e.preventDefault(); document.querySelector('main').focus(); } });
    const menu = document.getElementById('menu'), buttons = [...document.querySelectorAll('[data-menu]')];
    const open = (on, by) => { menu.hidden = !on; if (on) menu.style.setProperty('--top', `${document.querySelector('.bar').getBoundingClientRect().bottom / (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1) + 8}px`); buttons.forEach((b) => b.setAttribute('aria-expanded', String(on))); if (on) menu.querySelector('a').focus({ preventScroll: true }); else by?.focus(); };
    buttons.forEach((b) => b.addEventListener('click', () => open(menu.hidden)));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) open(false); });
    document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target) && !e.target.closest('[data-menu]')) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) open(false, buttons.find((b) => b.offsetParent)); });

    const q = document.getElementById('q'), box = document.getElementById('results');
    const plain = (s) => s.toLowerCase().replace(/[‘’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const all = [
      ...TOPICS.filter((t) => t.lessons.length > 1).map((t) => ['Topic', t.q + ' ' + t.name, `${T}#q/${t.id}`, t]),
      ...ORDER.map((l) => { const t = topicOf(l); return ['Lesson', LESSONS[l][0], `${T}#l/${l}`, t]; }),
      ...MENU.slice(1).flatMap(([, list]) => list).concat(MENU[0][1].slice(4)).map(([n, h]) => ['Page', n, h]),
      ...TOPICS.flatMap((t) => tasksOf(t.id).map(([k, n]) => ['Task', n, `${D}#t/${k}`, t])),
    ].map((x) => [x[0], x[1], x[2], x[3], ' ' + plain([x[1], x[3] ? `${x[3].q} ${x[3].name} ${PAPERS[x[3].paper].name}` : ''].join(' '))]);
    const find = () => {
      const w = plain(q.value).split(' ').filter(Boolean);
      if (!w.length) { box.hidden = true; return; }
      const hits = all.filter((x) => w.every((k) => x[4].includes(' ' + k) || (k.length > 3 && x[4].includes(k)))).slice(0, 12);
      box.innerHTML = hits.length ? hits.map(([kind, name, h, t]) => `<a href="${to(h)}"${t ? ` data-part="${t.id}"` : ''}><b>${kind}</b><span>${esc(name)}${t && kind !== 'Topic' ? `<small>${esc(t.q === 'Both' || t.q === 'Start' ? PAPERS[t.paper].name : `${PAPERS[t.paper].name} ${t.q}`)}</small>` : ''}</span></a>`).join('') : '<p class="none">Nothing found. Try “summary”, “letter” or “Q3”.</p>';
      box.hidden = false;
    };
    q.addEventListener('input', find); q.addEventListener('focus', find);
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { box.hidden = true; q.blur(); }
      if (e.key === 'ArrowDown' && !box.hidden) { e.preventDefault(); box.querySelector('a')?.focus(); }
      if (e.key === 'Enter' && !box.hidden) box.querySelector('a')?.click();
    });
    box.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key], links = [...box.querySelectorAll('a')], i = links.indexOf(document.activeElement);
      if (e.key === 'Escape') { box.hidden = true; q.focus(); }
      if (step) { e.preventDefault(); (links[i + step] || q).focus(); }
    });
    box.addEventListener('click', (e) => { if (e.target.closest('a')) { box.hidden = true; q.value = ''; } });
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.search')) box.hidden = true; });
  }

  /* ---- pieces of the page format ---- */
  function fill(root) { root.querySelectorAll('[data-art]').forEach((n) => { if (n.parentElement.matches('.page-head')) { n.outerHTML = band(n.dataset.art.split('|')); return; } n.outerHTML = pic(n.dataset.art.split('|')).replace('<svg', n.dataset.of ? `<svg data-part="${n.dataset.of}"` : '<svg'); }); }
  const crumbs = (...list) => `<nav class="crumbs" aria-label="Where you are"><a href="${to(H + '#reading-room')}">English</a>${list.map(([n, h]) => (h ? `<span></span><a href="${h}">${esc(n)}</a>` : `<span></span>${esc(n)}`)).join('')}</nav>`;
  const tick = (on) => `<i class="tick${on ? ' is-done' : ''}">${svg(ICON.tick)}</i>`;
  const chip = (name, h) => `<a class="chip" href="${to(h)}">${name} ${svg(ICON.go)}</a>`;
  const meter = (n, of, word) => `<span>${n} of ${of} ${word}</span><span class="meter" aria-hidden="true"><i style="width:${of ? (n / of) * 100 : 0}%"></i></span>`;
  function topicBlock(t) {
    const done = doneList(), tasks = tasksOf(t.id);
    return `<article class="topic panel" data-part="${t.id}"><div class="topic-no">${pic(t.art)}<b>${t.q}</b></div><div class="topic-main">
      <h2><a href="${to(`${T}#q/${t.id}`)}">${t.name}</a><small>${t.marks}</small></h2>
      <ul class="lect-list">${t.lessons.map((l, i) => `<li><a href="${to(`${T}#l/${l}`)}">${tick(done[l])}<b>${i + 1}</b><span>${esc(LESSONS[l][0])}${done[l] ? '<em class="sr">, done</em>' : ''}</span></a></li>`).join('')}
        ${tasks.length ? `<li><a href="${to(`${D}#p/${t.id}`)}">${svg(ICON.desk)}<b></b><span>Practise on the desk</span><i>${marked(t.id)} of ${tasks.length} marked</i></a></li>` : ''}</ul></div></article>`;
  }

  // what to carry on with: the last lesson or task opened; a lesson that is done gives way to the next one not done
  function carry() {
    const done = doneList(), last = get('last-open') || (get('last-practice') ? 't/' + get('last-practice') : '');
    const [kind, id] = last.split('/');
    if (kind === 't') { const t = TOPICS.find((x) => TASKS[x.id]?.[id]); if (t && get('review:' + id) !== '1') return ['Carry on where you stopped', `${PAPERS[t.paper].name} ${t.q} · ${TASKS[t.id][id]}`, 'Open task', `${D}#t/${id}`]; }
    if (kind === 'l' && LESSONS[id] && !done[id]) { const t = topicOf(id); return ['Carry on where you stopped', `${t.name} · ${LESSONS[id][0]}`, 'Open lesson', `${T}#l/${id}`]; }
    const from = Math.max(0, ORDER.indexOf(id)), next = [...ORDER.slice(from), ...ORDER.slice(0, from)].find((l) => !done[l]);
    if (!next) return ['Every lesson is done', 'Sit a full paper against the clock', 'Open mock exams', H + '#paper-mocks'];
    const t = topicOf(next);
    return [last || Object.keys(done).length ? 'Your next lesson' : 'Start here', t.name === LESSONS[next][0] ? t.name : `${t.name} · ${LESSONS[next][0]}`, 'Open lesson', `${T}#l/${next}`];
  }
  const carryRow = () => { const [k, name, go, h] = carry(); return `<div class="resume panel"><div><p class="kicker">${k}</p><b>${esc(name)}</b></div><a class="btn" href="${to(h)}">${go} ${svg(ICON.go)}</a></div>`; };

  window.Studio = { PAPERS, TOPICS, LESSONS, TASKS, ORDER, bar, mark, fill, to, pic, band, artOf, topic, topicOf, ofPaper, tasksOf, marked, doneList, topicBlock, carry, carryRow, crumbs, tick, chip, meter, svg, ICON, get, put, esc };
})();
