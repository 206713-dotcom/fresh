// Home, laid out like Elements' home page: a big centred title, the four levels as tiles, the student's day,
// "How Vertex Maths works", then sections that pair a short text with a picture (the animated board, the problem
// of the day) and one clear next step at the end. First visit (no level yet) asks for a level instead.
import {h, icon, ring, plural, fmtDate, fmtDur, uiPrefs, relDay} from '../ui.js';
import {VERSION} from '../config.js';
import {COURSES, COURSE_ORDER, courseTopics} from '../catalog.js';
import {compileVideo, createStage} from '../video/engine.js';
import {courseShort} from '../components/course.js';
import {ART} from '../components/art.js';
import {nextTopic, unitSummary, dueNow, continueWatching, watchNext, latestReport, reasonText, authoredCourseTopics, checkable} from '../components/progress.js';
import {href} from '../router.js';
import {GOAL} from '../store.js';
// The contest problem bank (and the simulator, which uses it) is big, so it loads after the page shows:
// the sections that need it fill in their slots then.
let bankP = null;
const bank = () => (bankP ??= Promise.all([import('../../data/problems.js'), import('../contest-progress.js'), import('./mock.js')])
  .then(([d, cp, mock]) => ({PROBLEMS: d.PROBLEMS, CONTESTS: d.CONTESTS, cp, dailyCard: mock.dailyCard}))
  .catch(e => { bankP = null; throw e; }));
/** A placeholder replaced by build(bank) once the bank loads (or removed if build returns nothing). */
function later(build) {
  const slot = h('span', {hidden: true});
  bank().then(b => slot.replaceWith(build(b) || '')).catch(() => slot.remove());
  return slot;
}
const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };

/** Today's featured contest problem: an unsolved one, the same all day. */
function featured({PROBLEMS, cp}) {
  const open = PROBLEMS.filter(p => p.format !== 'proof' && !cp.statusOf(p.id));
  const list = open.length ? open : PROBLEMS.filter(p => p.format !== 'proof');
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  return list[day % list.length];
}

const PEOPLE = Array.from({length: 5}, (_, i) => [Math.round(Math.cos(Math.PI / 2 + 2 * Math.PI * i / 5) * 1000) / 1000, Math.round(Math.sin(Math.PI / 2 + 2 * Math.PI * i / 5) * 1000) / 1000]);
const PAIRS = [];
for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) PAIRS.push([a, b]);

/** Unit cells of the n-th odd layer (the L-shape that turns an (n−1)² square into n²). */
function layer(n, color) {
  const cells = [];
  for (let y = 0; y < n; y++) cells.push([n - 1, y]);
  for (let x = n - 2; x >= 0; x--) cells.push([x, n - 1]);
  return cells.map(([x, y], i) => ({rect: [[x + 0.07, y + 0.07], 0.86, 0.86], color, fill: true, id: `c${n}-${i}`}));
}

/** The hero's silent loop: odd numbers stack into squares, 1 + 3 + 5 + 7 = 4². */
export const HERO = {
  scenes: [{
    chapter: 'Odd numbers make squares',
    layout: 'split',
    figure: {view: [-0.6, 4.6, -0.6, 4.6], equal: true},
    beats: [
      {say: 'Start with one square.', do: [
        {title: 'Odd numbers make squares'},
        {draw: layer(1, 'blue')},
        {math: '1 = 1^2', id: 'eq'}]},
      {say: 'Wrap three more around it.', do: [
        {draw: layer(2, 'yellow')},
        {replace: 'eq', math: '1 + 3 = 2^2'}]},
      {say: 'Then five.', do: [
        {draw: layer(3, 'pink')},
        {replace: 'eq', math: '1 + 3 + 5 = 3^2'}]},
      {say: 'Then seven.', do: [
        {draw: layer(4, 'green')},
        {replace: 'eq', math: '1 + 3 + 5 + 7 = 4^2'}]},
      {say: 'A picture is a proof.', do: [{box: 'eq'},
        {text: 'The first $n$ odd numbers add up to $n^2$.', tone: 'accent'}]}
    ]
  }, {
    chapter: 'Handshakes',
    layout: 'split',
    figure: {view: [-1.4, 1.4, -1.35, 1.35], equal: true},
    beats: [
      {say: 'Five people shake hands.', do: [{title: 'Counting handshakes'}, {draw: PEOPLE.map((p, i) => ({point: p, color: 'yellow', id: `h${i}`}))}, {math: '5 \\text{ people}', id: 'hp'}]},
      {say: 'Everyone meets everyone once.', do: [{draw: PAIRS.map(([a, b], k) => ({seg: [PEOPLE[a], PEOPLE[b]], color: 'blue', id: `s${k}`}))}, {math: '\\frac{5 \\times 4}{2} = 10', id: 'hc'}]},
      {say: 'Ten handshakes.', do: [{box: 'hc'}, {text: 'Each handshake has two people, so halve $5 \\times 4$.', tone: 'accent'}]}
    ]
  }, {
    chapter: 'Three, four, five',
    layout: 'split',
    figure: {view: [-4.6, 7.6, -4.4, 7.8], equal: true},
    beats: [
      {say: 'A right-angled triangle.', do: [{title: 'Squares on the sides'}, {draw: {poly: [[0, 0], [4, 0], [0, 3]], color: 'white', id: 't'}}]},
      {say: 'Squares on its sides.', do: [{draw: [{poly: [[0, 0], [4, 0], [4, -4], [0, -4]], color: 'blue', fill: true, id: 'q4'}, {poly: [[0, 0], [0, 3], [-3, 3], [-3, 0]], color: 'yellow', fill: true, id: 'q3'}, {poly: [[4, 0], [0, 3], [3, 7], [7, 4]], color: 'pink', fill: true, id: 'q5'}]}, {math: '9 + 16 = 25', id: 'py'}]},
      {say: 'The two small squares fill the big one.', do: [{box: 'py'}, {text: '$3^2 + 4^2 = 5^2$', tone: 'accent'}]}
    ]
  }]
};

function heroBoard(ctx) {
  const box = h('div', {class: 'hero-board', 'aria-hidden': 'true'});
  const toggle = h('button', {type: 'button', class: 'hero-pause', 'aria-label': 'Pause the animation', title: 'Pause the animation'}, icon('pause', 16));
  const wrap = h('figure', {class: 'hero-figure'}, box, toggle, h('figcaption', {class: 'sr-only'}, 'A silent animation in three parts: square tiles added in L-shaped layers show that 1 + 3 + 5 + 7 = 4 squared; five dots joined in every way make 10 lines; squares drawn on the sides of a 3-4-5 triangle show 9 + 16 = 25.'));
  let stage = null, raf = 0, io = null, visible = true, userPaused = false, t0 = 0, phase = 0;
  const reduce = document.documentElement.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  queueMicrotask(() => {
    try {
      const tl = compileVideo(HERO, null);
      stage = createStage(box, HERO, tl, {reduceMotion: reduce});
      const total = tl.total, cycle = total + 2.6;
      if (reduce) { stage.render(total); toggle.hidden = true; return; }
      const loop = now => {
        phase = ((now - t0) / 1000) % cycle;
        stage.render(Math.min(phase, total));
        raf = requestAnimationFrame(loop);
      };
      const play = () => { if (raf || userPaused || !visible || document.hidden) return; t0 = performance.now() - phase * 1000; raf = requestAnimationFrame(loop); };
      const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
      stage.render(0.01);
      io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); visible ? play() : stop(); }) : null;
      io?.observe(box);
      const vis = () => (document.hidden ? stop() : play());
      document.addEventListener('visibilitychange', vis);
      toggle.addEventListener('click', () => {
        userPaused = !userPaused;
        toggle.replaceChildren(icon(userPaused ? 'play' : 'pause', 16));
        toggle.setAttribute('aria-label', userPaused ? 'Play the animation' : 'Pause the animation');
        toggle.title = toggle.getAttribute('aria-label');
        userPaused ? stop() : play();
      });
      play();
      ctx.onCleanup(() => { stop(); io?.disconnect(); document.removeEventListener('visibilitychange', vis); stage?.destroy(); });
    } catch (e) { console.warn('Hero animation failed', e); }
  });
  return wrap;
}

/* behind the home title: a complete graph on seven points, and squares wrapped in a Fibonacci spiral (faint, still) */
const K7 = (() => {
  const pts = Array.from({length: 7}, (_, i) => [130 + 110 * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / 7), 160 + 110 * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / 7)].map(v => Math.round(v * 10) / 10));
  let d = '';
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) d += `M${pts[i]}L${pts[j]}`;
  return `<circle cx="130" cy="160" r="110"/><path d="${d}"/>${pts.map(p => `<circle class="d" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`).join('')}`;
})();
const FIB = '<path d="M760 70h220v220H760zM980 70h136v136H980zM1032 206h84v84h-84zM980 238h52v52h-52zM980 206h32v32h-32z"/><path class="a" d="M760 290A220 220 0 0 1 980 70A136 136 0 0 1 1116 206A84 84 0 0 1 1032 290A52 52 0 0 1 980 238A32 32 0 0 1 1012 206"/>';
const heroArt = () => h('div', {class: 'hm-art', 'aria-hidden': 'true', html: `<svg viewBox="0 0 1200 330" preserveAspectRatio="xMidYMid slice">${K7}${FIB}</svg>`});

const STEPS = [
  ['Watch', 'A narrated video writes each idea and contest problem out step by step, with captions.'],
  ['Learn', 'Key facts, worked examples that explain every step, and the traps contests set.'],
  ['Practise', 'Type your answers, from integers to expressions, and get real feedback. Reviews come back before you forget.'],
  ['Compete', 'Contest problems in the style of AMC, UKMT, AIME and the IMO, with hints and full solutions.']
];
function howItWorks() {
  return h('section', {class: 'hm-how', 'aria-labelledby': 'how-h'},
    h('h2', {class: 'ax-h2 ax-c', id: 'how-h'}, 'How Vertex Maths works.'),
    h('ol', {class: 'flow'}, STEPS.map(([t, x]) => h('li', null, h('b', null, t), h('span', null, x)))));
}

/** The four levels, as tiles: the student's own first. A tile opens its topics, choosing that level. */
function levelTiles(s, store, go) {
  const order = s.courseId ? [s.courseId, ...COURSE_ORDER.filter(id => id !== s.courseId)] : COURSE_ORDER;
  return h('div', {class: 'lv-tiles'}, order.map(id => {
    const c = COURSES[id], list = courseTopics(id);
    const mastered = list.filter(t => s.topics?.[t.id]?.mastered).length;
    const mine = id === s.courseId;
    const next = mine ? nextTopic(s, id) : null;
    const open = () => { if (!mine) store.setCourse(id); go('#/topics'); };
    return h('button', {type: 'button', class: `lv${mine ? ' is-mine' : ''}`, dataset: {course: id}, on: {click: open}},
      h('span', {class: 'lv-art', html: ART[id] || ''}),
      h('span', {class: 'lv-k'}, c.tier),
      h('span', {class: 'lv-t'}, c.label),
      h('span', {class: 'lv-u'}, `${list.length} topics${mastered ? ` · ${mastered} mastered` : ''}`),
      h('span', {class: 'lv-bar', 'aria-hidden': 'true'}, h('i', {style: `width:${list.length ? (mastered / list.length * 100).toFixed(1) : 0}%`})),
      h('span', {class: 'lv-go'}, mine ? (next ? `Continue with ${next.meta?.title ?? 'your next topic'}` : 'Open your topics') : 'Choose this level', icon('chevron', 15)));
  }));
}

/** "Videos that write every step": the animated board, with Continue watching and Watch next beside it. */
function videoSplit(s, ctx) {
  const links = [];
  const cw = s.courseId ? continueWatching(s, uiPrefs.get('lastVideo')) : null;
  if (cw) {
    const total = cw.meta?.video?.dur || cw.meta?.video?.est || 0;
    links.push(h('li', null, h('a', {href: href('topic', {id: cw.id, tab: 'watch'})},
      h('span', {class: 'll-t'}, cw.meta?.title ?? cw.id, ' ', icon('chevron', 15)),
      h('span', {class: 'll-k'}, `Continue watching · from ${fmtDur(cw.t)}${total ? ` of ${fmtDur(total)}` : ''}`))));
  }
  const wn = s.courseId ? watchNext(s, s.courseId, {exclude: cw?.id ?? null}) : null;
  if (wn) {
    const len = wn.meta.video?.dur || wn.meta.video?.est || 0;
    links.push(h('li', null, h('a', {href: href('topic', {id: wn.meta.id, tab: 'watch'})},
      h('span', {class: 'll-t'}, wn.meta.title, ' ', icon('chevron', 15)),
      h('span', {class: 'll-k'}, `Watch next${len ? ` · ${fmtDur(len)}` : ''}`))));
  }
  links.push(h('li', null, h('a', {href: '#/topics'}, h('span', {class: 'll-t'}, 'Every topic ', icon('chevron', 15)), h('span', {class: 'll-k'}, 'Number theory, algebra, counting, geometry'))));
  return h('section', {class: 'ax-sec', 'aria-labelledby': 'vid-h'},
    h('div', {class: 'ax-split'},
      h('div', {class: 'ax-copy'},
        h('h2', {class: 'ax-h2', id: 'vid-h'}, 'Videos that', h('br'), 'write every step.'),
        h('p', {class: 'ax-p'}, 'Each idea is drawn and written out as it is explained, then the video stops so you can try the next step first.'),
        h('ul', {class: 'lect-links'}, links)),
      heroBoard(ctx)));
}

/** Contest problems: the problem of the day on a light card, with the competitions beside it. */
function contestSection(s) { return later(b => contestSectionNow(s, b)); }
function contestSectionNow(s, {PROBLEMS, CONTESTS, cp}) {
  const p = featured({PROBLEMS, cp});
  const c = CONTESTS.find(x => x.id === p.contest);
  const done = PROBLEMS.filter(x => cp.statusOf(x.id)).length;
  return h('section', {class: 'ax-sec', 'aria-labelledby': 'cp-h'},
    h('div', {class: 'ax-split is-flip'},
      h('div', {class: 'ax-copy'},
        h('h2', {class: 'ax-h2', id: 'cp-h'}, 'Contest problems,', h('br'), 'with hints.'),
        h('p', {class: 'ax-p'}, `${Math.floor(PROBLEMS.length / 10) * 10}+ original problems in the style of real papers, each with hints and a full solution. You have done ${done}.`),
        h('ul', {class: 'chip-list ax-chips'}, CONTESTS.map(x => h('li', null, h('a', {class: 'fchip', href: href('contest', {id: x.id})}, x.name)))),
        h('ul', {class: 'lect-links'},
          h('li', null, h('a', {href: '#/problems'}, h('span', {class: 'll-t'}, 'All problems ', icon('chevron', 15)), h('span', {class: 'll-k'}, `${done} of ${PROBLEMS.length} done`))),
          h('li', null, h('a', {href: '#/mock'}, h('span', {class: 'll-t'}, 'Contest simulator ', icon('chevron', 15)), h('span', {class: 'll-k'}, 'Timed papers, scored with the real rules'))),
          h('li', null, h('a', {href: '#/imo'}, h('span', {class: 'll-t'}, 'IMO prep ', icon('chevron', 15)), h('span', {class: 'll-k'}, 'Learn to write a proof'))))),
      h('a', {class: 'demo-card feat', href: href('problem', {id: p.id})},
        h('p', {class: 'demo-k'}, 'Problem of the day · ', p.track || c?.name),
        h('h3', {class: 'demo-t'}, p.title),
        h('p', {class: 'feat-prompt demo-q', html: p.prompt}),
        h('span', {class: 'btn btn-primary'}, 'Try this problem'))));
}

export async function render(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  ctx.setTitle('Home');
  const course = COURSES[s.courseId];
  const rep = course ? latestReport(s, s.courseId) : null;
  const next = course ? nextTopic(s, s.courseId) : null;

  // ---- the title, then the student's day, then the four levels
  const hero = h('section', {class: 'hm', 'aria-labelledby': 'hero-h'}, heroArt(),
    h('div', {class: 'hm-in'},
      h('h1', {class: 'ax-word', id: 'hero-h'}, 'Vertex Maths'),
      h('p', {class: 'ax-tag'}, 'Think like a problem solver.'),
      h('p', {class: 'hm-sub'}, 'Train for AMC, UKMT, AIME, Kangaroo and the olympiads. Narrated videos, practice that checks what you type, contest problems with hints, and a level test that shows you where to start.')));
  const inner = hero.lastChild;
  if (!course) {
    inner.append(h('div', {class: 'choose'},
      h('p', {class: 'choose-t'}, 'Start by choosing your level.'),
      h('p', {class: 'choose-s'}, 'Junior, Intermediate, Senior or Olympiad. It picks your topics, level test and toolkit, and you can change it any time.'),
      h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => ctx.openCourse()}}, 'Choose my level')));
  } else {
    const ctas = h('div', {class: 'quick'});
    if (!rep) ctas.append(h('a', {class: 'btn btn-primary', href: '#/test'}, 'Find your level'));
    else if (next) ctas.append(h('a', {class: 'btn btn-primary', href: href('topic', {id: next.id})}, 'Continue: ', next.meta?.title ?? next.id));
    else ctas.append(h('a', {class: 'btn btn-primary', href: '#/path'}, 'See my path'));
    ctas.append(h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Browse topics'), h('a', {class: 'btn btn-secondary', href: '#/problems'}, 'Contest problems'));
    inner.append(ctas);
  }
  inner.append(levelTiles(s, store, ctx.go));
  view.append(hero);

  const news = whatsNew();
  if (news) view.append(h('div', {class: 'hm-band'}, news));

  if (course) {
    // ---- today: goal, streak, reviews, the next step and the level test, as one row of tiles
    const st = store.streak();
    const due = dueNow(s);
    const dueN = due.topics.length + due.mistakes.length;
    const goalPct = Math.min(1, st.todayXp / GOAL);
    const today = h('section', {class: 'card card-pad today', 'aria-labelledby': 'today-h'},
      h('div', {class: 'card-head'}, h('h2', {id: 'today-h'}, 'Today'), h('span', {class: 'muted small'}, new Date().toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'}))),
      h('div', {class: 'today-grid'},
        h('div', {class: 'today-stat'},
          ring(goalPct, {size: 52, stroke: 6, label: `Daily goal: ${st.todayXp} of ${GOAL} XP`, text: goalPct >= 1 ? '✓' : `${Math.round(goalPct * 100)}%`, tone: goalPct >= 1 ? 'ring-good' : ''}),
          h('div', null, h('strong', {class: 'tnum'}, goalPct >= 1 ? `${st.todayXp} XP` : `${st.todayXp} / ${GOAL} XP`), h('span', {class: 'muted small'}, goalPct >= 1 ? 'Goal met' : 'Daily goal'))),
        h('div', {class: 'today-stat'},
          h('span', {class: `flame${st.days ? ' is-lit' : ''}`}, icon('flame', 26)),
          h('div', null, h('strong', {class: 'tnum'}, plural(st.days, 'day')), h('span', {class: 'muted small'}, st.days && !st.today ? 'Keep it going' : 'Streak'))),
        h('a', {class: 'today-stat today-link', href: '#/review'},
          h('span', {class: `due-dot${dueN ? ' is-due' : ''}`}, icon('refresh', 22)),
          h('div', null, h('strong', {class: 'tnum'}, `${dueN} due`), h('span', {class: 'muted small'}, dueN ? 'Review now' : 'Reviews')))),
      next ? h('a', {class: 'today-next', href: href('topic', {id: next.id})},
        h('span', {class: 'today-next-label'}, 'Next step'),
        h('span', {class: 'today-next-title'}, next.meta?.title ?? next.id),
        h('span', {class: 'today-next-reason muted small'}, reasonText(next)),
        icon('arrow', 18)) : h('a', {class: 'today-next', href: '#/topics'},
        h('span', {class: 'today-next-label'}, 'Next step'),
        h('span', {class: 'today-next-title'}, authoredCourseTopics(s.courseId).length ? 'Pick a topic to start' : 'Browse your topics'),
        h('span', {class: 'today-next-reason muted small'}, 'New topics are being added all the time.'), icon('arrow', 18)));
    const testCard = rep
      ? h('section', {class: 'card card-pad testcard', 'aria-labelledby': 'tc-h'},
        h('div', {class: 'card-head'}, h('h2', {id: 'tc-h'}, 'Your level'), h('span', {class: 'muted small'}, `Tested ${relDay(rep.at)}`)),
        h('div', {class: 'tc-grade'}, h('span', {class: 'tc-big'}, rep.grade?.best?.startsWith('Working') ? '—' : rep.grade?.best),
          h('div', null, h('strong', null, rep.grade?.best?.startsWith('Working') ? rep.grade.best : `About ${rep.grade?.best} standard`),
            h('span', {class: 'muted small'}, rep.grade?.low === rep.grade?.high ? 'A rough estimate' : `Likely between ${rep.grade?.low} and ${rep.grade?.high} · rough estimate`))),
        h('div', {class: 'btn-row'}, h('a', {class: 'btn btn-secondary btn-sm', href: '#/test/result/0'}, 'See results'), h('a', {class: 'btn btn-ghost btn-sm', href: '#/test'}, icon('refresh', 16), 'Retake')))
      : h('section', {class: 'card card-pad testcard is-invite', 'aria-labelledby': 'tc-h'},
        h('h2', {id: 'tc-h'}, 'Find your level'),
        h('p', {class: 'muted'}, 'A 15–20 minute adaptive test. It recommends a level, estimates your award band and builds your study path.'),
        h('a', {class: 'btn btn-primary', href: '#/test'}, 'Start the level test'));
    const band = h('section', {class: 'hm-band', 'aria-label': 'Your day'},
      h('div', {class: 'home-row'}, today, testCard),
      later(b => b.dailyCard(ctx)));
    const ck = startChecklist(s);
    if (ck) band.append(ck);
    view.append(band);
  }

  view.append(howItWorks());
  view.append(videoSplit(s, ctx));

  if (course) {
    // ---- the units of this level, each with its mastery
    const units = unitSummary(s, s.courseId);
    const total = courseTopics(s.courseId).length;
    view.append(h('section', {class: 'ax-sec hm-units', 'aria-labelledby': 'units-h'},
      h('div', {class: 'ax-head'}, h('h2', {class: 'ax-h2', id: 'units-h'}, 'Your units.'),
        h('p', {class: 'ax-p'}, `${courseShort(s.courseId)} · ${plural(total, 'topic')}. `, h('a', {href: '#/topics'}, 'All topics ', icon('chevron', 15)))),
      h('ul', {class: 'units'}, units.map(u => h('li', null,
        h('div', {class: `unit-card tone-${u.tone}`},
          h('span', {class: 'unit-band', 'aria-hidden': 'true'}),
          h('span', {class: 'unit-main'},
            h('a', {class: 'unit-link', href: href('topics', {unit: u.unit})}, h('strong', {class: 'unit-name'}, u.name)),
            h('span', {class: 'muted small'}, plural(u.topics.length, 'topic'), u.authored < u.topics.length ? ` · ${u.authored} ready` : ''),
            u.topics.some(checkable) ? h('a', {class: 'unit-check', href: href('unit-check', {unit: u.unit}), 'aria-label': `Check this unit: ${u.name}`}, icon('clipboard', 14), h('span', null, 'Check this unit')) : null),
          h('span', {class: 'unit-side'},
            ring(u.avg, {size: 44, stroke: 5, label: `${u.name}: ${Math.round(u.avg * 100)}% average mastery`, tone: 'ring-tone', text: `${Math.round(u.avg * 100)}%`}),
            h('span', {class: 'unit-mastered small muted tnum', title: 'Topics mastered'}, `${u.mastered}/${u.topics.length} ★`))))))));
  }

  view.append(contestSection(s));

  // ---- the end: one clear next step
  view.append(h('section', {class: 'ax-end'},
    h('h2', {class: 'ax-h2 ax-c'}, next ? 'Pick up where you left off.' : course ? 'Find your level.' : 'Start with a level.'),
    h('div', {class: 'ax-cta'},
      next ? h('a', {class: 'btn btn-primary btn-lg', href: href('topic', {id: next.id})}, next.meta?.title ?? 'Next topic')
        : course ? h('a', {class: 'btn btn-primary btn-lg', href: '#/test'}, 'Start the level test')
          : h('button', {type: 'button', class: 'btn btn-primary btn-lg', on: {click: () => ctx.openCourse()}}, 'Choose my level'),
      h('a', {class: 'ax-link', href: '#/drill'}, 'Speed drill ', icon('chevron', 15)),
      h('a', {class: 'ax-link', href: '#/lab'}, 'Maths Lab ', icon('chevron', 15)),
      h('a', {class: 'ax-link', href: '#/competitions'}, 'Competitions ', icon('chevron', 15))),
    rep ? h('p', {class: 'ax-local'}, `Last level test: ${fmtDate(rep.at)} · ${plural(rep.n, 'question')}.`) : null,
    h('p', {class: 'ax-local'}, 'No account and no sign-in. Your progress stays in this browser.')));
}


/** First steps for a new student; hidden once every step is done. */
function startChecklist(s) {
  const recs = Object.values(s.topics || {});
  const steps = [
    ['Choose your level', !!s.courseId, null],
    ['Take the level test', Object.values(s.tests || {}).some(l => l.length), '#/test'],
    ['Watch a topic video to the end', recs.some(r => (r.video?.pct ?? 0) >= 0.9), '#/topics'],
    ['Master a topic', recs.some(r => r.mastered), '#/path'],
    ['Do a Daily five or sit a mock paper', (readJSON('vertex.v2.mocks', []) || []).length > 0, '#/mock'],
    ['Solve a contest problem', Object.keys(readJSON('vertex-maths-progress-v1', {})?.completed || {}).length > 0, '#/problems']
  ];
  const done = steps.filter(x => x[1]).length;
  if (done === steps.length) return null;
  return h('section', {class: 'card card-pad start-list', 'aria-labelledby': 'st-h'},
    h('div', {class: 'card-head'}, h('h2', {id: 'st-h'}, 'Start here'), h('span', {class: 'muted small tnum'}, `${done} of ${steps.length} done`)),
    h('ol', {class: 'st-steps'}, steps.map(([label, ok, link]) => h('li', {class: ok ? 'is-done' : ''},
      h('span', {class: 'st-tick', 'aria-hidden': 'true'}, ok ? icon('check', 14) : null),
      ok || !link ? h('span', null, label) : h('a', {href: link}, label),
      h('span', {class: 'sr-only'}, ok ? ' (done)' : ' (to do)')))));
}

/** What's new in this release, until dismissed. */
function whatsNew() {
  if (uiPrefs.get('seenNews') === VERSION) return null;
  const items = [
    ['clock', 'Contest simulator', 'Timed AMC, AIME and UKMT-style papers, scored with the real rules.', '#/mock'],
    ['flame', 'Daily five', 'Five questions a day, the same for everyone at your level.', '#/mock'],
    ['bolt', 'Speed drill', '60-second rounds of squares, powers, primes, remainders and more.', '#/drill'],
    ['book', '12 new topics', 'Bases, logs, complex numbers, graphs, games, 3D, transformations, centres and more.', '#/topics'],
    ['medal', later(({PROBLEMS}) => document.createTextNode(`${Math.floor(PROBLEMS.length / 10) * 10}+ contest problems`)), 'Hand-written problems with hints, solutions and an IMO-style proof rubric.', '#/problems'],
    ['flask', '19 new Lab visuals', 'Bases, complex powers, Fibonacci tilings, the unit circle, the painted cube and more.', '#/lab']
  ];
  const box = h('section', {class: 'card card-pad news', 'aria-labelledby': 'news-h'},
    h('div', {class: 'card-head'}, h('h2', {id: 'news-h'}, icon('sparkles', 18), ` New in Vertex Maths ${VERSION}`),
      h('button', {type: 'button', class: 'btn btn-ghost btn-sm', on: {click: () => { uiPrefs.set('seenNews', VERSION); box.remove(); }}}, icon('x', 16), 'Dismiss')),
    h('ul', {class: 'news-list'}, items.map(([ic, t, x, link]) => h('li', null, h('a', {href: link},
      h('span', {class: 'news-ic'}, icon(ic, 18)), h('span', null, h('strong', null, t), h('span', {class: 'muted small'}, x)))))));
  return box;
}
