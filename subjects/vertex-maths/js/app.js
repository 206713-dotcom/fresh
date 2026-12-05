// Vertex Maths v2 app shell (MathQuest v2 engine): store, theme, chrome (sidebar drawer, topbar search, theme toggle, course
// chip, review badge), the router and per-route page modules (loaded on demand).
import {createStore} from './store.js';
import {createRouter, href, legacyHash} from './router.js';
import {h, iconSvg, toast, clear, openDialog} from './ui.js';
import {COURSES} from './catalog.js';
import {dueCards} from './review.js';
import {SITE, SUPPORT, VERSION} from './config.js';
import {mountSearch} from './components/search.js';
import {openCourseDialog, courseShort} from './components/course.js';
import {renderAvatar} from './avatar.js';

const params = new URLSearchParams(location.search);
const E2E = params.has('e2e');
// e2e only: ?roll=<0..9999> fixes every crate draw, so tests can open the same item twice.
const E2E_ROLL = E2E && /^\d{1,4}$/.test(params.get('roll') || '') ? Number(params.get('roll')) : null;
const store = createStore(E2E_ROLL === null ? {} : {randomInt: () => E2E_ROLL});
const root = document.documentElement;
const $ = id => document.getElementById(id);

// ------------------------------------------------------------------------------------------ theme & motion

const darkMq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
const THEMES = ['system', 'light', 'dark'];
const THEME_ICON = {system: 'monitor', light: 'sun', dark: 'moon'};
const THEME_NAME = {system: 'System', light: 'Light', dark: 'Dark'};

function applyTheme() {
  const pref = store.get().settings.theme;
  const dark = pref === 'dark' || (pref === 'system' && !!darkMq?.matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  root.dataset.themePref = pref;
  root.style.colorScheme = dark ? 'dark' : 'light';
  const btn = $('theme-btn');
  if (btn) {
    const next = THEMES[(THEMES.indexOf(pref) + 1) % THEMES.length];
    btn.innerHTML = iconSvg(THEME_ICON[pref], 20);
    btn.setAttribute('aria-label', `Theme: ${THEME_NAME[pref]}. Switch to ${THEME_NAME[next].toLowerCase()}`);
    btn.title = `Theme: ${THEME_NAME[pref]}`;
  }
}
function applyMotion() {
  root.classList.toggle('reduce-motion', !!store.get().settings.reduceMotion);
}
darkMq?.addEventListener?.('change', applyTheme);

// ------------------------------------------------------------------------------------------ chrome

function fillIcons(scope = document) {
  for (const s of scope.querySelectorAll('svg[data-icon]')) {
    const size = Number(s.getAttribute('width')) || 20;
    s.outerHTML = iconSvg(s.dataset.icon, size);
  }
}

const NAV_OF = {home: 'home', topics: 'topics', topic: 'topics', 'unit-check': 'topics', test: 'test', 'test-run': 'test', 'test-result': 'test', path: 'path', review: 'review', formulas: 'formulas', gear: 'gear', me: 'me',
  problems: 'problems', problem: 'problems', mock: 'mock', 'mock-run': 'mock', 'mock-result': 'mock', 'mock-print': 'mock', 'mock-challenge': 'mock', drill: 'drill', cards: 'formulas', competitions: 'competitions', contest: 'competitions', imo: 'imo', lab: 'lab'};

function markNav(name) {
  const key = NAV_OF[name] || 'home';
  for (const a of document.querySelectorAll('.sb-nav a')) {
    if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

function dueCount(s = store.get()) {
  const now = Date.now();
  const topics = dueCards(s.review, now).length;
  const mistakes = Object.values(s.mistakes || {}).filter(m => m.due <= now).length;
  return topics + mistakes + contestDue(now);
}
// Contest problems answered wrong a day or more ago and still unsolved. Read straight from storage, so the
// app shell does not have to load the whole problem bank (contest-progress.js imports it) on every page.
let contestCleaned = false;
function contestDue(now) {
  const n = rawContestDue(now);
  // Stale ids (a renamed problem, an old backup) would inflate the count: once there is anything to count,
  // let contest-progress.js clean the record in idle time, then redraw the badge.
  if (n && !contestCleaned) {
    contestCleaned = true;
    (globalThis.requestIdleCallback || setTimeout)(() => import('./contest-progress.js').then(cp => { cp.update(() => {}); refreshChrome(); }).catch(() => {}));
  }
  return n;
}
function rawContestDue(now) {
  try {
    const p = JSON.parse(localStorage.getItem('vertex-maths-progress-v1') || 'null');
    const done = p?.completed || {};
    return Object.entries(p?.misses || {}).filter(([id, t]) => !done[id] && Number.isSafeInteger(t) && t >= 0 && now - t >= 864e5).length;
  } catch { return 0; }
}

function refreshChrome() {
  const s = store.get();
  const n = dueCount(s);
  const badge = $('review-badge');
  if (badge) {
    badge.hidden = n === 0;
    badge.textContent = n > 99 ? '99+' : String(n);
    badge.setAttribute('aria-label', `${n} due`);
  }
  const cn = $('course-name');
  if (cn) cn.textContent = s.courseId ? courseShort(s.courseId) : 'Choose a level';
  const cl = $('course-label');
  if (cl) cl.textContent = s.courseId ? 'Your level' : 'No level yet';
  // The sidebar's "Me" link shows the avatar's head once any gear is worn.
  const av = $('nav-avatar');
  const look = JSON.stringify(s.gear?.equipped || {});
  if (av && av.dataset.look !== look) {
    av.dataset.look = look;
    const worn = Object.keys(s.gear?.equipped || {}).length > 0;
    av.classList.toggle('is-avatar', worn);
    av.innerHTML = worn ? renderAvatar(s.gear, {id: 'nav-av', crop: 'head', decorative: true}) : iconSvg('user', 20);
  }
}

// Drawer (< 960px): scrim, Esc, focus trap; the rest of the page is inert while it is open.
const narrow = typeof matchMedia === 'function' ? matchMedia('(max-width: 959.98px)') : {matches: false};
let drawerOpen = false;
function setDrawer(open, {focus = true} = {}) {
  const sb = $('sidebar'), scrim = $('scrim'), btn = $('menu-btn'), col = $('main-col');
  drawerOpen = open && narrow.matches;
  root.classList.toggle('drawer-open', drawerOpen);
  scrim.hidden = !drawerOpen;
  btn.setAttribute('aria-expanded', String(drawerOpen));
  col.inert = drawerOpen;
  sb.inert = narrow.matches && !drawerOpen;
  if (drawerOpen && focus) setTimeout(() => (sb.querySelector('[aria-current="page"]') || sb.querySelector('a'))?.focus(), 30);
  else if (!drawerOpen && focus && open === false && narrow.matches) btn.focus();
}
narrow.addEventListener?.('change', () => setDrawer(false, {focus: false}));

function trapFocus(e) {
  if (!drawerOpen || e.key !== 'Tab') return;
  const items = [...$('sidebar').querySelectorAll('a[href], button:not([disabled])')].filter(x => x.offsetParent !== null);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

let search = null;
function setupChrome() {
  fillIcons();
  $('menu-btn').addEventListener('click', () => setDrawer(!drawerOpen));
  $('sb-close').addEventListener('click', () => setDrawer(false));
  $('scrim').addEventListener('click', () => setDrawer(false));
  $('sidebar').addEventListener('click', e => { if (e.target.closest('.sb-nav a') && drawerOpen) setDrawer(false, {focus: false}); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawerOpen) { e.preventDefault(); setDrawer(false); return; }
    trapFocus(e);
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault();
      openSearch();
    }
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault();
      showShortcuts();
    }
  });
  setDrawer(false, {focus: false});

  $('course-chip').addEventListener('click', () => {
    setDrawer(false, {focus: false});
    // On a phone the chip sits in the (now inert) drawer, so the dialog cannot hand focus back to it.
    openCourseDialog(store).then(() => setTimeout(() => {
      const a = document.activeElement;
      if (narrow.matches && (!a || a === document.body)) $('menu-btn').focus();
    }, 0));
  });
  $('theme-btn').addEventListener('click', () => {
    const pref = store.get().settings.theme;
    store.setSetting('theme', THEMES[(THEMES.indexOf(pref) + 1) % THEMES.length]);
  });

  search = mountSearch({onOpen: id => { closeSearch(); router.go(href('topic', {id})); }, getCourse: () => store.get().courseId});
  $('tb-search').append(search.el);
  $('search-btn').addEventListener('click', () => (root.classList.contains('search-open') ? closeSearch() : openSearch()));
  search.el.addEventListener('search-dismiss', closeSearch);
  search.input.addEventListener('blur', () => setTimeout(() => { if (!search.el.contains(document.activeElement)) root.classList.remove('search-open'); }, 150));

  const off = $('offline');
  const net = () => { off.hidden = navigator.onLine !== false; };
  addEventListener('online', net);
  addEventListener('offline', net);
  net();

  const foot = $('footer-support');
  if (foot && (SUPPORT.name || SUPPORT.email)) {
    foot.append(' Need help? ', SUPPORT.email ? h('a', {href: `mailto:${SUPPORT.email}`}, SUPPORT.name || SUPPORT.email) : SUPPORT.name, '.');
  }
  const ver = $('footer-version');
  if (ver) ver.textContent = `${SITE.name} v${VERSION}`;
  refreshChrome();
  setInterval(refreshChrome, 60000);
}
/** The keyboard shortcuts, in a dialog ("?"). */
const SHORTCUTS = [
  ['/', 'Search topics, pages and contest problems'], ['?', 'Show these shortcuts'],
  ['Space or K', 'Video: play and pause'], ['← →', 'Video: back or forward 5 seconds · Simulator: previous or next question'],
  ['A – E', 'Choose an answer (contest problems and simulator papers)'], ['Enter', 'Check an answer, or go to the next question'],
  ['Space', 'Flashcards: flip the card'], ['← / →', 'Flashcards: didn’t know it / knew it']
];
function showShortcuts() {
  openDialog({title: 'Keyboard shortcuts', body: h('dl', {class: 'kb-list'}, SHORTCUTS.map(([k, x]) => h('div', null, h('dt', null, h('kbd', null, k)), h('dd', null, x)))),
    actions: [{label: 'Close', kind: 'primary', value: null}]});
}
/**
 * Wide maths (formulas, key facts, solutions) scrolls sideways inside its box. A box that really
 * overflows gets a tab stop, so keyboard users can scroll it too (WCAG: scrollable region focusable).
 */
const SCROLLERS = '.fs-fact, .kf, .formula, .tex-display, .ex-step-body, .mistake p, .solution, .ans-prompt, .mini-facts li, .fc-back';
function markScrollable() {
  for (const el of document.querySelectorAll(`#main :is(${SCROLLERS})`)) {
    const over = el.scrollWidth > el.clientWidth;
    if (over && !el.hasAttribute('tabindex')) el.tabIndex = 0;
    else if (!over && el.getAttribute('tabindex') === '0') el.removeAttribute('tabindex');
  }
}
let scrollTimer = 0;
const queueMark = () => { clearTimeout(scrollTimer); scrollTimer = setTimeout(markScrollable, 250); };
if (typeof MutationObserver === 'function') new MutationObserver(queueMark).observe(document.getElementById('main'), {childList: true, subtree: true});
addEventListener('resize', queueMark);

function openSearch() {
  root.classList.add('search-open');
  search.focus();
}
function closeSearch() {
  root.classList.remove('search-open');
  search.close();
}

// ------------------------------------------------------------------------------------------ pages

const LOADERS = {
  home: () => import('./pages/home.js'),
  topics: () => import('./pages/topics.js'),
  topic: () => import('./pages/topic.js'),
  'unit-check': () => import('./pages/check.js'),
  test: () => import('./pages/test.js'),
  'test-run': () => import('./pages/test.js'),
  'test-result': () => import('./pages/test.js'),
  path: () => import('./pages/path.js'),
  review: () => import('./pages/review.js'),
  formulas: () => import('./pages/formulas.js'),
  gear: () => import('./pages/gear.js'),
  me: () => import('./pages/me.js'),
  problems: () => import('./pages/problems.js'),
  problem: () => import('./pages/problems.js'),
  competitions: () => import('./pages/competitions.js'),
  contest: () => import('./pages/competitions.js'),
  imo: () => import('./pages/imo.js'),
  lab: () => import('./pages/lab.js'),
  mock: () => import('./pages/mock.js'),
  'mock-run': () => import('./pages/mock.js'),
  'mock-result': () => import('./pages/mock.js'),
  'mock-print': () => import('./pages/mock.js'),
  'mock-challenge': () => import('./pages/mock.js'),
  drill: () => import('./pages/drill.js'),
  cards: () => import('./pages/cards.js')
};

let current = null;     // {route, page, cleanups}
let token = 0;
let router = null;

function setTitle(title, crumbs = []) {
  document.title = title && title !== 'Home' ? `${title} · ${SITE.name}` : 'Vertex Maths · Competition maths practice';
  const make = label => {
    const list = h('ol', {class: 'crumbs'});
    for (const c of crumbs) list.append(h('li', null, c.href ? h('a', {href: c.href}, c.label) : h('span', null, c.label)));
    list.append(h('li', {'aria-current': 'page'}, h('span', null, title || 'Home')));
    return h('nav', {'aria-label': label}, list);
  };
  clear($('tb-title')).append(make('Breadcrumb'));
  clear($('subbar')).append(make('You are here'));
}

function cleanup() {
  if (!current) return;
  for (const fn of current.cleanups.splice(0)) { try { fn(); } catch (e) { console.warn(e); } }
}

async function show(route, {first}) {
  setDrawer(false, {focus: false});
  closeSearch();
  if (current && current.route.name === route.name && current.page?.update) {
    let handled = false;
    try { handled = current.page.update(route) === true; } catch (e) { console.warn(e); }
    if (handled) { current.route = route; markNav(route.name); return; }
  }
  const my = ++token;
  const bar = $('route-progress');
  const slow = setTimeout(() => bar.classList.add('is-on'), 120);
  let mod;
  try {
    mod = await LOADERS[route.name]();
  } catch (e) {
    if (swUpdated) { location.reload(); return; }          // a new version took over this tab: load it whole
    console.error(e);
    clearTimeout(slow); bar.classList.remove('is-on');
    if (my === token) renderError("This page couldn't be loaded. Check your connection and try again.");
    return;
  }
  clearTimeout(slow);
  bar.classList.remove('is-on');
  if (my !== token) return;
  cleanup();
  const main = $('main');
  const view = h('div', {class: `page page-${route.name}`});
  main.replaceChildren(view);
  main.dataset.view = route.name;
  delete main.dataset.ready;
  markNav(route.name);
  if (!first) window.scrollTo(0, 0);
  const cleanups = [];
  current = {route, page: null, cleanups};
  const ctx = {
    store, route, params: route.params, e2e: E2E, router,
    go: (hash, opts) => router.go(hash, opts),
    setTitle,
    onCleanup: fn => cleanups.push(fn),
    isCurrent: () => my === token,
    openCourse: () => openCourseDialog(store),
    refreshChrome
  };
  try {
    current.page = (await mod.render(view, ctx)) || null;
  } catch (e) {
    console.error(e);
    if (my === token) renderError('Something went wrong showing this page.', view);
  }
  if (my !== token) return;
  main.dataset.ready = '1';
  if (!first) {
    const h1 = view.querySelector('h1');
    if (h1) { h1.tabIndex = -1; h1.focus({preventScroll: true}); } else main.focus({preventScroll: true});
  }
}

function renderError(msg, view) {
  const main = $('main');
  const box = h('div', {class: 'page'}, h('div', {class: 'empty-state'}, h('h1', null, 'Sorry'), h('p', null, msg),
    h('p', null, h('a', {class: 'btn btn-primary', href: '#/'}, 'Go home'))));
  if (view) view.replaceChildren(...box.childNodes); else main.replaceChildren(box);
  main.dataset.ready = '1';
}

// Re-render the current page when the course changes (most pages depend on it). A level test in
// progress is paused instead: its draft stays with the course it was started for.
let lastCourse = store.get().courseId;
let lastSettings = JSON.stringify(store.get().settings);
let storageWasOk = store.get().storageOk;
const STORAGE_WARNING = ["Progress can't be saved in this browser", {tone: 'warn', detail: 'Your browser is blocking site storage, or it is full. You can still practise, but progress made now is lost when you close the page.', timeout: 8000}];
store.subscribe(s => {
  const st = JSON.stringify(s.settings);
  if (st !== lastSettings) { lastSettings = st; applyTheme(); applyMotion(); }
  refreshChrome();
  if (storageWasOk && !s.storageOk) toast(...STORAGE_WARNING);     // a write failed (quota full, storage blocked)
  storageWasOk = s.storageOk;
  if (s.courseId !== lastCourse) {
    const was = lastCourse;
    lastCourse = s.courseId;
    if (current?.route.name === 'test-run') {
      if (COURSES[was]) toast('Level test paused', {detail: `Switch back to ${courseShort(was)} to finish it.`});
      router.go('#/test', {replace: true});
    } else if (current) show(current.route, {first: false});
  }
});

// ------------------------------------------------------------------------------------------ boot

applyTheme();
applyMotion();
setupChrome();
if (E2E) window.__mq = {store, e2e: true};
// Vertex Maths v1 links (#practice/…, #learn/…, #lab/…) open the matching v2 page.
const translate = () => { const next = legacyHash(location.hash); if (next) history.replaceState(history.state, '', location.pathname + location.search + next); };
translate();
addEventListener('hashchange', translate, {capture: true});
router = createRouter((route, info) => { show(route, info); });

// Service worker updates: a new version installs in the background and waits (sw.js never skips waiting on
// its own), so this tab keeps running one consistent version. "Reload" asks the new worker to take over, then
// reloads once it controls the page. Another tab taking the update marks this one as updated: if a page module
// then fails to load (old and new modules cannot be mixed), show() reloads instead of showing an error.
let swUpdated = false;
if ('serviceWorker' in navigator && !['127.0.0.1', 'localhost', ''].includes(location.hostname) && !params.has('nosw') && !E2E) {
  let reloadOnTakeover = false;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadOnTakeover) { location.reload(); return; }
    if (hadController) {
      swUpdated = true;
      toast('Vertex Maths has been updated', {detail: 'Reload to use the new version.', timeout: 15000, action: {label: 'Reload', onClick: () => location.reload()}});
    }
  });
  const offer = w => toast('A new version of Vertex Maths is ready', {detail: 'Reload to start using it.', timeout: 20000,
    action: {label: 'Reload', onClick: () => { reloadOnTakeover = true; w.postMessage({type: 'SKIP_WAITING'}); }}});
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w?.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w);
        });
      });
    }).catch(() => {});
  });
}

if (!store.get().storageOk) setTimeout(() => toast(...STORAGE_WARNING), 800);
