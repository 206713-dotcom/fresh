// Topics, laid out like a Quilio stage page (the Chemistry site): a light title with the level's progress beside it,
// the filters on one glass strip, then each unit as a card: its big number and picture on the left, its topics in two
// columns (status circle, number, title, video length or tag).
import {h, icon, clear, fmtDur, STATUS, uiPrefs, plural} from '../ui.js';
import {COURSES, courseTopics, courseUnit, courseUnits, unitName, unitStrand, UNIT_ORDER, tierLabel, TIERS} from '../catalog.js';
import {listedTopics} from '../topics.js';
import {toneOf} from '../components/search.js';
import {topicStatus, dueNow, checkable, nextTopic} from '../components/progress.js';
import {href} from '../router.js';
import {rich} from '../tex.js';

const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const STATUS_FILTERS = [
  {id: 'all', label: 'All'},
  {id: 'todo', label: 'To do', test: st => st === 'new' || st === 'developing'},
  {id: 'gaps', label: 'Gaps', test: st => st === 'gap'},
  {id: 'secure', label: 'Secure', test: st => st === 'secure'},
  {id: 'mastered', label: 'Mastered', test: st => st === 'mastered'},
  {id: 'due', label: 'Due', due: true}
];

/** Video length text for a topic meta. */
export const videoLength = meta => (meta?.video ? fmtDur(meta.video.dur || meta.video.est || 0) : null);

/** Topics added in Vertex Maths 2.1 (marked New until you start them). */
export const NEW_TOPICS = new Set(['nt-bases', 'nt-sequences', 'pr-logic', 'al-exponents', 'al-absolute', 'al-complex', 'co-recursion', 'co-graphs', 'co-games', 'ge-3d', 'ge-transform', 'ge-centres']);

/** A small picture for each strand of maths, as Quilio's topic cards have one for each topic. */
const STRAND_ART = {
  number: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3.5 15h16"/>',
  algebra: '<path d="M4 7l7 10M11 7l-7 10"/><path d="M14 9.5c0-1.6 3.6-2 3.6.4 0 1.6-3.6 3.6-3.6 3.6h4"/>',
  combinatorics: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  geometry: '<path d="M4 19 12 5l8 14z"/><circle cx="12" cy="14.3" r="3.4"/>',
  proof: '<circle cx="12" cy="6.5" r="1.4" fill="currentColor"/><circle cx="7" cy="16" r="1.4" fill="currentColor"/><circle cx="17" cy="16" r="1.4" fill="currentColor"/><path d="M5 21h14" opacity=".5"/>'
};
export const strandArt = u => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STRAND_ART[unitStrand(u)] || STRAND_ART.number}</svg>`;

/** A topic as a row of its unit's two-column list (Quilio's lecture rows): status circle, number, title, tag. */
const DOT = {new: '', gap: ' begun', developing: ' begun', secure: ' begun', mastered: ' qed'};
function lectRow(meta, state, n, {due = false, next = false} = {}) {
  const rec = state.topics[meta.id];
  const st = topicStatus(state, meta.id);
  const len = videoLength(meta);
  const tag = meta.stub ? h('i', null, 'Soon') : next ? h('i', {class: 'qt-up'}, 'Up next') : due ? h('i', {class: 'qt-due'}, 'Due')
    : NEW_TOPICS.has(meta.id) && !rec ? h('i', {class: 'qt-new'}, 'New') : len ? h('i', {class: 'qt-film'}, '▶ ', h('span', {class: 'tnum'}, len)) : null;
  return h('li', null, h('a', {class: `qt-row${next ? ' is-next' : ''}${meta.stub ? ' is-stub' : ''}`, href: href('topic', {id: meta.id}), dataset: {topic: meta.id}, title: plainSummary(meta.summary)},
    h('span', {class: `sd${DOT[st] ?? ''}`, role: 'img', 'aria-label': rec ? STATUS[st].label : 'Not started'}),
    h('b', {class: 'tnum'}, n),
    h('span', {class: 'qt-t'}, meta.title),
    tag));
}
const plainSummary = x => String(x || '').replace(/<[^>]+>/g, '').replace(/\$/g, '').slice(0, 220);

export async function render(view, ctx) {
  const {store} = ctx;
  const s0 = store.get();
  const course = COURSES[s0.courseId];
  ctx.setTitle('Topics');
  const all = course ? courseTopics(course) : listedTopics();
  const unitOf = t => (course ? courseUnit(course, t) : t.unit);
  const units = course ? courseUnits(course) : UNIT_ORDER.filter(u => all.some(t => t.unit === u));
  const tiers = [...new Set(all.map(t => t.tier))].sort((a, b) => (TIERS[a]?.order ?? 0) - (TIERS[b]?.order ?? 0) || Object.keys(TIERS).indexOf(a) - Object.keys(TIERS).indexOf(b));
  const ready = all.filter(t => !t.stub).length;

  const state = {q: '', unit: ctx.params.unit && units.includes(ctx.params.unit) ? ctx.params.unit : '', tier: uiPrefs.get('topicsTier', ''), status: uiPrefs.get('topicsStatus', 'all')};
  if (!tiers.includes(state.tier)) state.tier = '';
  if (!STATUS_FILTERS.some(f => f.id === state.status)) state.status = 'all';

  const q = h('input', {type: 'search', class: 'input', placeholder: 'Search by topic or formula', 'aria-label': 'Search topics', autocomplete: 'off'});
  const unitSel = h('select', {class: 'input select', 'aria-label': 'Unit'},
    h('option', {value: ''}, 'All units'), units.map(u => h('option', {value: u}, unitName(course, u))));
  unitSel.value = state.unit;
  const tierRow = h('div', {class: 'chips', role: 'group', 'aria-label': 'Tier'});
  const statusRow = h('div', {class: 'chips', role: 'group', 'aria-label': 'Status'});
  // Only the short count line is a live region: re-announcing the whole grid on every keystroke is noise.
  const results = h('div', {class: 'tgroups qt-units'});
  const count = h('p', {class: 'muted small tnum', 'aria-live': 'polite'});

  // Chips are built once and updated in place, so the one being pressed keeps keyboard focus.
  const chip = (label, isOn, fn) => {
    const b = h('button', {type: 'button', class: 'fchip', 'aria-pressed': 'false', on: {click: fn}}, label);
    b.isOn = isOn;
    return b;
  };
  const tierChips = [chip('All tiers', () => !state.tier, () => { state.tier = ''; uiPrefs.set('topicsTier', ''); draw(); }),
    ...tiers.map(t => chip(tierLabel(t), () => state.tier === t, () => { state.tier = t; uiPrefs.set('topicsTier', t); draw(); }))];
  const statusChips = STATUS_FILTERS.map(f => chip(f.label, () => state.status === f.id, () => { state.status = f.id; uiPrefs.set('topicsStatus', f.id); draw(); }));
  tierRow.append(...tierChips);
  statusRow.append(...statusChips);

  function drawChips() {
    for (const b of [...tierChips, ...statusChips]) {
      const on = b.isOn();
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    }
  }

  function draw() {
    drawChips();
    const s = store.get();
    const due = new Set(dueNow(s).topics);
    const words = norm(state.q).split(' ').filter(Boolean);
    const f = STATUS_FILTERS.find(x => x.id === state.status);
    const shown = all.filter(t => {
      if (state.unit && unitOf(t) !== state.unit) return false;
      if (state.tier && t.tier !== state.tier) return false;
      if (f.test && (t.stub || !f.test(topicStatus(s, t.id)))) return false;
      if (f.due && !due.has(t.id)) return false;
      if (words.length) {
        const hay = norm(`${t.title} ${t.summary} ${(t.keyFacts || []).map(k => k.label).join(' ')}`);
        if (!words.every(w => hay.includes(w))) return false;
      }
      return true;
    });
    count.textContent = shown.length === all.length ? plural(all.length, 'topic') : `${shown.length} of ${plural(all.length, 'topic')}`;
    clear(results);
    if (!shown.length) {
      results.append(h('div', {class: 'empty-state'}, icon('search', 28), h('h2', null, 'No topics match'), h('p', {class: 'muted'}, 'Try a different word or clear the filters.'),
        h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => { reset(); q.focus(); }}}, 'Clear filters')));
      return;
    }
    const nxt = course ? nextTopic(s, course.id)?.id : null;
    const present = units.filter(u => shown.some(t => unitOf(t) === u));
    for (const u of present) {
      const list = shown.filter(t => unitOf(t) === u);
      const id = `u-${u}`;
      const ts = all.filter(t => unitOf(t) === u);
      const m = ts.filter(t => s.topics[t.id]?.mastered).length;
      const n = units.indexOf(u) + 1;
      const canCheck = all.some(t => unitOf(t) === u && checkable(t));
      results.append(h('section', {class: `tgroup qt-unit panel tone-${toneOf(u)}`, id, 'aria-labelledby': `${id}-h`},
        h('div', {class: 'qt-no', 'aria-hidden': 'true'}, h('b', {class: 'tnum'}, String(n)), h('span', {html: strandArt(u)})),
        h('div', {class: 'qt-main'},
          h('h2', {class: 'tgroup-head', id: `${id}-h`}, h('span', {class: 'sr-only'}, `Unit ${n}: `), unitName(course, u),
            h('small', {class: 'tnum'}, `${plural(ts.length, 'topic')}${m ? ` · ${m} mastered` : ''}`)),
          h('ol', {class: 'qt-list'}, list.map(t => lectRow(t, s, `${n}.${ts.indexOf(t) + 1}`, {due: due.has(t.id), next: t.id === nxt}))),
          canCheck ? h('a', {class: 'tgroup-check qt-check', href: href('unit-check', {unit: u}), 'aria-label': `Check this unit: ${unitName(course, u)}`}, 'Check this unit ', icon('chevron', 14)) : null)));
    }
  }

  function reset() {
    state.q = ''; q.value = ''; state.unit = ''; unitSel.value = ''; state.tier = ''; state.status = 'all';
    uiPrefs.set('topicsTier', ''); uiPrefs.set('topicsStatus', 'all');
    syncHash();
    draw();
  }
  function syncHash() {
    const want = href('topics', {unit: state.unit || null});
    if (location.hash !== want) history.replaceState(history.state, '', location.pathname + location.search + want);
  }
  q.addEventListener('input', () => { state.q = q.value; draw(); });
  unitSel.addEventListener('change', () => { state.unit = unitSel.value; syncHash(); draw(); });

  const s1 = store.get();
  const mastered = all.filter(t => s1.topics[t.id]?.mastered).length;
  const nx = course ? nextTopic(s1, course.id) : null;
  const begun = all.some(t => s1.topics[t.id]);
  const videos = all.filter(t => t.video).length;
  view.append(
    h('header', {class: 'qt-head'},
      h('div', {class: 'page-head'},
        h('p', {class: 'crumbs'}, h('a', {href: '#/'}, 'Vertex Maths'), h('span', null, course ? course.label : 'Every level')),
        h('p', {class: 'kicker'}, course ? course.tier : 'Junior to Olympiad'),
        h('h1', null, course ? `${course.label} topics` : 'Every topic'),
        h('p', null, course ? `${course.description || `${plural(all.length, 'topic')} for ${course.label} level.`} Topic numbers follow the order to learn them in.` : 'Every topic on Vertex Maths. Choose a level in the bar to see just yours, in order.')),
      h('div', {class: 'qt-meta'},
        course ? h('span', null, `${mastered} of ${plural(all.length, 'topic')} mastered`) : h('span', null, 'No level chosen yet'),
        h('span', {class: 'meter', 'aria-hidden': 'true'}, h('i', {style: `--v:${all.length ? (mastered / all.length * 100).toFixed(1) : 0}%`})),
        h('span', {class: 'qt-sub'}, `${plural(units.length, 'unit')} · ${plural(ready, 'topic')} ready · ${plural(videos, 'video')}`),
        h('div', {class: 'qt-btns'},
          course && nx ? h('a', {class: 'btn btn-primary btn-sm', href: href('topic', {id: nx.id})}, begun ? 'Continue: ' : 'Start: ', nx.meta?.title ?? nx.id) : null,
          h('button', {type: 'button', class: `btn ${course ? 'btn-secondary' : 'btn-primary'} btn-sm`, on: {click: () => ctx.openCourse()}}, course ? 'Change level' : 'Choose a level')))),
    h('div', {class: 'filters qt-filters panel'},
      h('div', {class: 'filters-row'}, h('div', {class: 'input-icon'}, icon('search', 18), q), unitSel),
      h('div', {class: 'filters-row'},
        tiers.length > 1 ? h('span', {class: 'filters-label'}, 'Tier') : null, tiers.length > 1 ? tierRow : null,
        h('span', {class: 'filters-label'}, 'Status'), statusRow, count)),
    results);
  draw();
  const unsub = store.subscribe(() => draw());
  ctx.onCleanup(unsub);

  return {
    update(route) {
      const u = route.params.unit && units.includes(route.params.unit) ? route.params.unit : '';
      state.unit = u; unitSel.value = u;
      draw();
      return true;
    }
  };
}
