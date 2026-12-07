// Topics, laid out like an Elements course page: a big header with the level's progress, then a light grey band with
// the units down the side and each unit's topics as rows (search, tier and status filters above them).
import {h, icon, clear, fmtDur, STATUS, uiPrefs, plural} from '../ui.js';
import {COURSES, courseTopics, courseUnit, courseUnits, unitName, UNITS, UNIT_ORDER, tierLabel, TIERS} from '../catalog.js';
import {listedTopics} from '../topics.js';
import {toneOf} from '../components/search.js';
import {topicStatus, dueNow, checkable, nextTopic} from '../components/progress.js';
import {ART} from '../components/art.js';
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

/** A topic card (link). */
export function topicCard(meta, state, {due = false, courseId = null} = {}) {
  const rec = state.topics[meta.id];
  const st = topicStatus(state, meta.id);
  const p = rec?.p;
  const len = videoLength(meta);
  const tone = toneOf(courseId ? courseUnit(courseId, meta) : meta.unit);
  const stub = !!meta.stub;
  const badges = h('span', {class: 'tc-badges'},
    due ? h('span', {class: 'badge badge-due'}, icon('refresh', 12), 'Due') : null,
    NEW_TOPICS.has(meta.id) && !rec ? h('span', {class: 'badge badge-new'}, icon('sparkles', 12), 'New') : null);
  return h('a', {class: `tcard tone-${tone}${stub ? ' is-stub' : ''}`, href: href('topic', {id: meta.id}), dataset: {topic: meta.id}},
    h('span', {class: 'tcard-top'},
      h('span', {class: 'chip chip-sm chip-tier'}, tierLabel(meta.tier)),
      badges),
    h('strong', {class: 'tcard-title'}, meta.title),
    h('span', {class: 'tcard-sum', html: rich(meta.summary)}),
    h('span', {class: 'tcard-foot'},
      stub ? h('span', {class: 'tcard-soon'}, icon('clock', 14), 'Coming soon')
        : h('span', {class: 'tcard-len'}, icon('film', 14), len ? h('span', {class: 'tnum'}, len) : 'No video yet'),
      stub ? null : h('span', {class: `tcard-mastery ${STATUS[st].tone}`},
        h('span', {class: 'meter meter-xs', 'aria-hidden': 'true'}, h('span', {class: 'meter-fill', style: `width:${Math.round((p ?? 0) * 100)}%`})),
        h('span', {class: 'tcard-st'}, rec ? STATUS[st].label : 'Not started'))));
}

/** A topic as a row of a unit's list (Elements' lesson rows): number, status circle, title and summary, tags. */
const DOT = {new: '', gap: ' begun', developing: ' begun', secure: ' begun', mastered: ' qed'};
export function topicRow(meta, state, n, {due = false, next = false} = {}) {
  const rec = state.topics[meta.id];
  const st = topicStatus(state, meta.id);
  const len = videoLength(meta);
  return h('li', null, h('a', {class: `lr${next ? ' next' : ''}${meta.stub ? ' is-stub' : ''}`, href: href('topic', {id: meta.id}), dataset: {topic: meta.id}},
    h('span', {class: 'lr-n tnum'}, n),
    h('span', {class: `sd${DOT[st] ?? ''}`, role: 'img', 'aria-label': rec ? STATUS[st].label : 'Not started'}),
    h('span', {class: 'lr-b'}, h('span', {class: 'lr-t'}, meta.title), h('span', {class: 'lr-s', html: rich(meta.summary)})),
    h('span', {class: 'lr-tags'},
      meta.stub ? h('span', {class: 'tag'}, 'Coming soon') : len ? h('span', {class: 'tag lec'}, '▶ ', h('span', {class: 'tnum'}, len)) : null,
      due ? h('span', {class: 'tag due'}, 'Due') : null,
      NEW_TOPICS.has(meta.id) && !rec ? h('span', {class: 'tag new'}, 'New') : null,
      next ? h('span', {class: 'tag up'}, 'Up next') : null,
      h('span', {class: 'tag'}, tierLabel(meta.tier))),
    icon('chevron', 16)));
}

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
  const results = h('div', {class: 'tgroups units-col'});
  const tocList = h('ol');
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
    tocList.replaceChildren(...present.map(u => {
      const ts = all.filter(t => unitOf(t) === u);
      const m = ts.filter(t => s.topics[t.id]?.mastered).length;
      return h('li', null, h('button', {type: 'button', dataset: {u}, on: {click: () => document.getElementById(`u-${u}`)?.scrollIntoView({behavior: document.documentElement.classList.contains('reduce-motion') ? 'auto' : 'smooth', block: 'start'})}},
        h('span', {class: `swatch tone-${toneOf(u)}`, 'aria-hidden': 'true'}), h('span', {class: 'toc-t'}, unitName(course, u)), h('span', {class: 'toc-c tnum'}, `${m}/${ts.length}`)));
    }));
    present.forEach((u, i) => {
      const list = shown.filter(t => unitOf(t) === u);
      const id = `u-${u}`;
      const ts = all.filter(t => unitOf(t) === u);
      const m = ts.filter(t => s.topics[t.id]?.mastered).length;
      const canCheck = all.some(t => unitOf(t) === u && checkable(t));
      results.append(h('section', {class: 'tgroup unit', id, 'aria-labelledby': `${id}-h`},
        h('header', {class: 'unit-h'},
          h('p', {class: 'unit-k'}, `Unit ${units.indexOf(u) + 1}`),
          h('h2', {class: 'tgroup-head', id: `${id}-h`}, unitName(course, u)),
          h('p', {class: 'unit-c'}, `${plural(ts.length, 'topic')} · ${m} mastered`,
            canCheck ? h('a', {class: 'tgroup-check', href: href('unit-check', {unit: u}), 'aria-label': `Check this unit: ${unitName(course, u)}`}, 'Check this unit ', icon('chevron', 14)) : null)),
        h('ol', {class: 'lessons'}, list.map(t => topicRow(t, s, `${units.indexOf(u) + 1}.${ts.indexOf(t) + 1}`, {due: due.has(t.id), next: t.id === nxt})))));
    });
    // the unit being read is marked in the list of units
    io?.disconnect();
    if (typeof IntersectionObserver === 'function') {
      io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) for (const b of tocList.querySelectorAll('button')) b.classList.toggle('on', `u-${b.dataset.u}` === e.target.id); }), {rootMargin: '-30% 0px -60% 0px'});
      results.querySelectorAll('.unit').forEach(x => io.observe(x));
    }
  }
  let io = null;
  ctx.onCleanup(() => io?.disconnect());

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
  view.append(
    h('header', {class: 'cpg'},
      course ? h('span', {class: 'cpg-art', html: ART[course.id] || ''}) : null,
      h('p', {class: 'cpg-k'}, course ? course.tier : 'Every level'),
      h('h1', {class: 'cpg-t'}, course ? `${course.label} topics.` : 'Every topic.'),
      h('p', {class: 'cpg-sub'}, course ? `${plural(all.length, 'topic')} for ${course.label} level, in order, each with a narrated video, notes and practice.` : 'Every topic on Vertex Maths. Choose a level to see just yours, in order.'),
      h('div', {class: 'cpg-row'},
        course && nx ? h('a', {class: 'btn btn-primary', href: href('topic', {id: nx.id})}, begun ? 'Continue: ' : 'Start: ', nx.meta?.title ?? nx.id) : null,
        course ? h('div', {class: 'cpg-prog'}, h('span', {class: 'lv-bar', 'aria-hidden': 'true'}, h('i', {style: `width:${all.length ? (mastered / all.length * 100).toFixed(1) : 0}%`})), h('span', null, `${mastered} of ${all.length} topics mastered`)) : null,
        h('button', {type: 'button', class: `btn ${course ? 'btn-secondary' : 'btn-primary'}`, on: {click: () => ctx.openCourse()}}, course ? 'Change level' : 'Choose a level'))),
    h('div', {class: 'cb'},
      h('div', {class: 'cb-in'},
        h('nav', {class: 'toc', 'aria-label': 'Units'}, h('p', {class: 'toc-h'}, 'Units'), tocList),
        h('div', {class: 'cb-main'},
          h('div', {class: 'filters'},
            h('div', {class: 'filters-row'}, h('div', {class: 'input-icon'}, icon('search', 18), q), unitSel),
            tiers.length > 1 ? h('div', {class: 'filters-row'}, h('span', {class: 'filters-label'}, 'Tier'), tierRow) : null,
            h('div', {class: 'filters-row'}, h('span', {class: 'filters-label'}, 'Status'), statusRow, count)),
          results))));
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
