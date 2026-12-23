// The one light bar on every page, the bottom bar on phones, the menu that holds everything else, and the search.
// They are drawn once; go() only says which place is open, so the search box and the menu never lose the student's place.
import {esc, href, ICON, plural} from './page.js?v=2';

const MAIN = [   // the bar on computers; the first `phone` places are also the phone's bottom bar
  ['topics', '#/', 'Topics', 'topics', 'All ten topics and their lessons'],
  ['alevel', '', 'A Level', 'alevel', 'A Level Computer Science, Cambridge 9618'],
  ['exam', '#/exam', 'Exam desk', 'exam', 'Pseudocode, scenarios, trace tables, truth tables and SQL'],
  ['tools', '#/tools', 'Simulations', 'sims', 'Simulations and calculators'],
  ['revise', '#/revise', 'Flashcards', 'cards', 'Flashcards that come back when they are due'],
  ['terms', '#/terms', 'Key terms', 'terms', 'Every definition on the site'],
  ['planner', '../../planner.html', 'Planner', 'planner', 'Your mock revision timetable'],
];
const PHONE = ['topics', 'exam', 'tools', 'revise'];
const SHORT = {revise: 'Cards'};
const GROUPS = [
  ['Learn', [['topics', '#/', 'All topics'], ['terms', '#/terms', 'Key terms'], ['', '../key-notes/#computer-science', 'Key notes'], ['alevel', '', 'A Level 9618'], ['tools', '#/tools', 'Simulations and calculators'], ['', '../pyquest/', 'Learn Python']]],
  ['Practise', [['quick', '#/quick', 'One quick question'], ['guided', '#/guided', 'Guided practice'], ['revise', '#/revise', 'Flashcards'], ['test', '#/test', 'Level test and timed tests'], ['exam', '#/exam', 'Exam practice desk'], ['', '../pyquest/index.html#pseudo', 'Pseudocode runner']]],
  ['You', [['planner', '../../planner.html', 'Planner'], ['progress', '#/progress', 'Your progress']]],
  ['More', [['activities', '#/activities', 'Class activities for teachers'], ['', 'https://www.cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf', 'Official 0478 syllabus'], ['', '../../', 'All Fresh subjects']]],
];
const phone = matchMedia('(max-width: 699px), (max-height: 520px) and (pointer: coarse)');

let menu = null, last = null, opts = null;

/* ---------- search: lessons first, then key terms, simulations and the exam desk ---------- */
let index = null;
const low = s => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9.+ ]+/g, ' ').replace(/\s+/g, ' ').trim();
function build() {
  const {topics, tools, exam} = opts, out = [];
  const add = (rank, tag, name, small, to, topic, extra = '') => out.push({rank, tag, name, small, to, topic, key: low(`${tag} ${name}`), more: low(`${small} ${extra}`)});
  for (const t of topics) {
    add(0, `Topic ${t.id}`, t.title, `Paper ${t.paper}`, href('topic', t.id), t.id, t.subtitle);
    for (const s of t.subtopics) add(1, s.id, s.title, t.title, href('topic', t.id, 'learn', s.id), t.id, s.notes.map(n => n.h).join(' '));
  }
  for (const [id, [name, words]] of Object.entries(exam)) add(2, 'Exam desk', name, words, href('exam', id), '');
  for (const x of tools) add(2, 'Try it', x.name, x.blurb || '', href('tools', x.id), x.topic);
  for (const t of topics) for (const s of t.subtopics) for (const [k, v] of s.keyTerms || []) add(3, 'Term', k, v.replace(/[*`]/g, ''), href('topic', t.id, 'learn', s.id), t.id);
  return out;
}
function find(q) {
  index ||= build();
  const words = low(q).split(' ').filter(Boolean);
  if (!words.length) return [];
  const score = x => { let n = 0; for (const w of words) { if (x.key.split(' ').some(p => p.startsWith(w))) n += 4; else if (x.key.includes(w)) n += 2; else if (x.more.includes(w)) n += 1; else return 0; } return n * 10 - x.rank + (x.key.endsWith(low(q)) ? 8 : 0); };
  return index.map(x => [score(x), x]).filter(p => p[0]).sort((a, b) => b[0] - a[0]).slice(0, 12).map(p => p[1]);
}
function wire(input, list) {
  let at = -1, timer = 0;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); at = -1; };
  const draw = () => {
    const q = input.value.trim(); at = -1;
    if (!q) return close();
    const found = find(q);
    list.innerHTML = found.length ? found.map(x => `<a href="${x.to}"><b>${esc(x.tag)}</b><span>${esc(x.name)}${x.small ? `<em>${esc(x.small.length > 84 ? x.small.slice(0, 82).replace(/\s+\S*$/, '') + '…' : x.small)}</em>` : ''}</span></a>`).join('') : '<p class="none">Nothing found. Try one word, such as "binary".</p>';
    list.hidden = false; input.setAttribute('aria-expanded', 'true');
  };
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(draw, 70); });
  input.addEventListener('focus', () => { if (input.value.trim()) draw(); });
  input.addEventListener('keydown', e => {
    const links = [...list.querySelectorAll('a')];
    if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); close(); return; }
    if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); if (list.hidden) draw(); (list.querySelectorAll('a')[Math.max(0, at)])?.click(); return; }
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && links.length) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach((a, i) => a.classList.toggle('is-on', i === at)); links[at].scrollIntoView({block: 'nearest'}); }
  });
  list.addEventListener('click', e => { if (e.target.closest('a')) { input.value = ''; close(); input.blur(); } });
  document.addEventListener('pointerdown', e => { if (!list.hidden && !e.target.closest('.search, .menu-found')) close(); });
}
const box = (id, list) => `${ICON.search}<input id="${id}" type="search" placeholder="${id === 'q' ? 'Search' : 'Search lessons and key terms'}" autocomplete="off" enterkeyhint="search" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-label="Search lessons and key terms" aria-controls="${list}">`;

/* ---------- the menu: a drawer on computers and tablets, a sheet on phones ---------- */
function buttons(open) { document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', String(open))); }
function openMenu() {
  last = document.activeElement;
  if (!menu) {
    menu = document.createElement('div'); menu.id = 'csMenu'; menu.className = 'menu'; menu.hidden = true;
    menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-modal', 'true'); menu.setAttribute('aria-labelledby', 'csMenuT');
    menu.innerHTML = `<div class="menu-scrim" data-close></div><div class="menu-panel"><header class="menu-head"><h2 id="csMenuT">Computer Science</h2><button type="button" class="menu-x" data-close aria-label="Close the menu">${ICON.close}</button></header>
      <div class="menu-body"><div class="search menu-search" role="search">${box('mq', 'mres')}</div><div class="results menu-found" id="mres" hidden></div><div class="menu-lists"></div></div></div>`;
    document.body.append(menu);
    wire(menu.querySelector('#mq'), menu.querySelector('#mres'));
    menu.addEventListener('click', e => { if (e.target.closest('[data-close], a')) closeMenu(!e.target.closest('a')); });
    menu.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = [...menu.querySelectorAll('a, button, input')].filter(x => x.offsetParent), a = f[0], z = f.at(-1);
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }
  const due = opts.due();
  menu.querySelector('.menu-lists').innerHTML = GROUPS.map(([name, items]) => `<section class="menu-group"><h3>${name}</h3><ul>${items.map(([id, to, label]) => `<li><a href="${to || opts.alevel}"${id && id === place ? ' class="is-on" aria-current="page"' : ''}${/^https/.test(to) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}${id === 'revise' && due ? `<small>${due} due</small>` : ''}</a></li>`).join('')}</ul></section>`).join('');
  menu.hidden = false; document.documentElement.classList.add('menu-open'); buttons(true);
  requestAnimationFrame(() => { menu.classList.add('is-in'); menu.querySelector(matchMedia('(pointer: fine)').matches ? '#mq' : '.menu-x').focus({preventScroll: true}); });
}
function closeMenu(back = true) {
  if (!menu || menu.hidden) return;
  menu.classList.remove('is-in'); menu.hidden = true; document.documentElement.classList.remove('menu-open'); buttons(false);
  if (back) last?.focus?.({preventScroll: true});
}

/* ---------- drawing ---------- */
let place = '';
const at = (id, k) => MAIN.find(x => x[0] === id)[k];
export function mountNav(root, o) {
  opts = o;
  root.innerHTML = `<header class="bar" id="bar">
      <div class="tabs" role="group" aria-label="Papers"><a href="#/paper/1" data-paper="1"><i></i>Paper 1</a><a href="#/paper/2" data-paper="2"><i></i>Paper 2</a></div>
      <div class="search" role="search">${box('q', 'results')}<div class="results" id="results" hidden></div></div>
      <nav class="bar-links" aria-label="Computer Science">${MAIN.map(([id, to, label, ico, title]) => `<a class="tool" href="${to || opts.alevel}" data-place="${id}" title="${title}">${ICON[ico]}<span>${label}</span></a>`).join('')}</nav>
      <button type="button" class="tool menu-btn" data-menu aria-haspopup="dialog" aria-expanded="false" aria-controls="csMenu">${ICON.menu}<span>Menu</span></button>
    </header>
    <main id="view" tabindex="-1"></main>
    <nav class="bnav" aria-label="Places">${PHONE.map(id => `<a href="${at(id, 1)}" data-place="${id}">${ICON[at(id, 3)]}<span>${SHORT[id] || at(id, 2)}</span></a>`).join('')}<button type="button" data-menu aria-haspopup="dialog" aria-expanded="false" aria-controls="csMenu">${ICON.menu}<span>Menu</span></button></nav>`;
  wire(root.querySelector('#q'), root.querySelector('#results'));
  root.addEventListener('click', e => { if (e.target.closest('[data-menu]')) menu && !menu.hidden ? closeMenu() : openMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.querySelector('.skip')?.addEventListener('click', e => { e.preventDefault(); root.querySelector('#view').focus(); });
  phone.addEventListener?.('change', () => closeMenu(false));
  return root.querySelector('#view');
}
// which place is open: the name of a tool in the bar ('' for none), and the paper when the page belongs to one
export function go(name, paper) {
  place = name; closeMenu(false);
  for (const a of document.querySelectorAll('.bar [data-place], .bnav [data-place]')) { const on = a.dataset.place === name; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }
  for (const a of document.querySelectorAll('.bar [data-paper]')) { const on = Number(a.dataset.paper) === paper; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }
  const n = opts.due(), cards = document.querySelector('.bar [data-place="revise"]');
  if (cards) { cards.querySelector('.due')?.remove(); if (n) cards.insertAdjacentHTML('beforeend', `<b class="due" aria-label="${plural(n, 'card')} due">${n > 99 ? '99+' : n}</b>`); }
}
