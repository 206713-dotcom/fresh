// Home: hero with a live chalkboard, today card, level-test summary, continue watching, the "Watch next"
// video spotlight, units grid (with unit checks) and "How MathQuest works". First visit (no course) shows a
// friendly course chooser instead.
import {h, icon, ring, plural, fmtDate, fmtDur, uiPrefs, relDay} from '../ui.js';
import {VERSION} from '../config.js';
import {COURSES, courseLabel, courseTopics, courseUnit, unitName} from '../catalog.js';
import {compileVideo, createStage} from '../video/engine.js';
import {coursePicker, courseShort} from '../components/course.js';
import {nextTopic, unitSummary, dueNow, continueWatching, watchNext, latestReport, reasonText, authoredCourseTopics, checkable} from '../components/progress.js';
import {toneOf} from '../components/search.js';
import {loadTopic} from '../topics.js';
import {href} from '../router.js';
import {GOAL} from '../store.js';
import {rich} from '../tex.js';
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

/** Contest problems: the featured problem, the competitions, IMO prep. */
function contestSection(s) { return later(b => contestSectionNow(s, b)); }
function contestSectionNow(s, {PROBLEMS, CONTESTS, cp}) {
  const p = featured({PROBLEMS, cp});
  const c = CONTESTS.find(x => x.id === p.contest);
  const done = PROBLEMS.filter(x => cp.statusOf(x.id)).length;
  return h('section', {class: 'section', 'aria-labelledby': 'cp-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'cp-h'}, 'Contest problems'), h('span', {class: 'muted small tnum'}, `${done} of ${PROBLEMS.length} done`),
      h('a', {class: 'section-link', href: '#/problems'}, 'All problems', icon('chevron', 16))),
    h('div', {class: 'home-row home-contests'},
      h('a', {class: 'card card-pad feat', href: href('problem', {id: p.id})},
        h('p', {class: 'eyebrow'}, 'Problem of the day · ', p.track || c?.name),
        h('h3', null, p.title),
        h('p', {class: 'feat-prompt', html: p.prompt}),
        h('span', {class: 'btn btn-primary btn-sm'}, icon('medal', 16), 'Try this problem')),
      h('div', {class: 'card card-pad feat-side'},
        h('h3', null, 'Pick a competition'),
        h('ul', {class: 'chip-list'}, CONTESTS.map(x => h('li', null, h('a', {class: 'chip chip-outline', href: href('contest', {id: x.id})}, x.name)))),
        h('div', {class: 'feat-imo'},
          h('div', null, h('strong', null, 'IMO prep'), h('p', {class: 'muted small'}, 'Learn to write a proof, then take on official papers.')),
          h('a', {class: 'btn btn-secondary btn-sm', href: '#/imo'}, icon('pen', 16), 'Open')),
        h('div', {class: 'feat-imo'},
          h('div', null, h('strong', null, 'Speed drill'), h('p', {class: 'muted small'}, '60 seconds of squares, powers, primes, remainders and more.')),
          h('a', {class: 'btn btn-secondary btn-sm', href: '#/drill'}, icon('bolt', 16), 'Play')),
        h('div', {class: 'feat-imo'},
          h('div', null, h('strong', null, 'Contest simulator'), h('p', {class: 'muted small'}, 'Timed AMC, UKMT and AIME-style papers, scored with real rules.')),
          h('a', {class: 'btn btn-secondary btn-sm', href: '#/mock'}, icon('clock', 16), 'Sit a paper')))));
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

/**
 * Paint a video's poster into `box` (Watch next and Continue watching): a static stage at the end of the
 * first scene, which is what the player shows before Play. The topic module loads in the background; until
 * then (or if it fails) the box keeps its plain chalkboard look. The frame is re-rendered on resize.
 */
function paintPoster(box, id, ctx) {
  let stage = null, ro = null, dead = false;
  ctx.onCleanup(() => { dead = true; ro?.disconnect(); stage?.destroy(); stage = null; });
  loadTopic(id).then(topic => {
    if (dead || !ctx.isCurrent() || !topic?.video?.scenes?.length) return;
    const tl = compileVideo(topic.video, null);
    const at = Math.max(0, (tl.scenes[0]?.e ?? 0) - 1e-3);
    stage = createStage(box, topic.video, tl, {reduceMotion: true});
    stage.render(at);
    box.classList.add('has-frame');
    ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => stage?.render(at)) : null;
    ro?.observe(box);
  }).catch(() => { /* offline or still being written: the plain poster stays */ });
}

/** The "Watch next" spotlight card for a watchNext() pick. */
function spotlight(pick, courseId, ctx) {
  const meta = pick.meta;
  const len = meta.video?.dur || meta.video?.est || 0;
  const chapters = meta.video?.chapters?.length || 0;
  const unit = courseUnit(courseId, meta);
  const watch = href('topic', {id: meta.id, tab: 'watch'});
  const frame = h('span', {class: 'spot-frame'});
  paintPoster(frame, meta.id, ctx);
  const why = pick.reason === 'path' && pick.entry ? reasonText(pick.entry) : 'A topic at your level you have not watched yet.';
  return h('section', {class: 'section', 'aria-labelledby': 'wn-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'wn-h'}, 'Watch next'),
      h('span', {class: 'muted small'}, pick.reason === 'path' ? 'The next video on your study path' : 'Something new to watch')),
    h('article', {class: `card spot tone-${toneOf(unit)}`, dataset: {topic: meta.id}},
      h('a', {class: 'spot-poster', href: watch, tabindex: '-1', 'aria-hidden': 'true'},
        frame,
        h('span', {class: 'spot-play'}, icon('play', 26)),
        len ? h('span', {class: 'spot-len tnum'}, fmtDur(len)) : null),
      h('div', {class: 'spot-body'},
        h('p', {class: 'spot-unit'}, h('span', {class: 'swatch', 'aria-hidden': 'true'}), unitName(courseId, unit)),
        h('h3', {class: 'spot-title'}, h('a', {href: watch}, meta.title)),
        meta.summary ? h('p', {class: 'spot-sum', html: rich(meta.summary)}) : null,
        h('ul', {class: 'spot-facts'},
          h('li', null, icon('film', 16), len ? h('span', {class: 'tnum'}, `${fmtDur(len)} video`) : 'Video'),
          chapters ? h('li', null, icon('list', 16), plural(chapters, 'chapter')) : null,
          h('li', null, icon('route', 16), why)),
        h('div', {class: 'btn-row'},
          h('a', {class: 'btn btn-primary', href: watch, 'data-action': 'play-spotlight', 'aria-label': `Play the video: ${meta.title}`}, icon('play', 18), h('span', null, 'Play')),
          h('a', {class: 'btn btn-ghost', href: href('topic', {id: meta.id, tab: 'learn'})}, icon('book', 18), 'Read the notes')))));
}

const STEPS = [
  {icon: 'film', title: 'Watch', text: 'A narrated animated video writes each idea and contest problem out step by step, with captions.'},
  {icon: 'book', title: 'Learn', text: 'Key facts, worked examples that explain every step, and the traps contests set.'},
  {icon: 'target', title: 'Practise', text: 'Type your answers — integers, fractions, expressions — and get real feedback, then review before you forget.'},
  {icon: 'medal', title: 'Compete', text: 'Take on contest problems in the style of AMC, UKMT, AIME and the IMO, with hints and full solutions.'}
];

function howItWorks() {
  return h('section', {class: 'section', 'aria-labelledby': 'how-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'how-h'}, 'How Vertex Maths works')),
    h('ol', {class: 'how'}, STEPS.map((s, i) => h('li', {class: 'how-step'},
      h('span', {class: 'how-icon'}, icon(s.icon, 22)),
      h('span', {class: 'how-num', 'aria-hidden': 'true'}, String(i + 1)),
      h('h3', null, s.title), h('p', null, s.text)))));
}

export async function render(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  ctx.setTitle('Home');
  const course = COURSES[s.courseId];

  // ---- hero
  const rep = course ? latestReport(s, s.courseId) : null;
  const next = course ? nextTopic(s, s.courseId) : null;
  const ctas = h('div', {class: 'hero-ctas'});
  if (course) {
    if (!rep) ctas.append(h('a', {class: 'btn btn-primary btn-lg', href: '#/test'}, icon('target', 20), 'Find your level'));
    else if (next) ctas.append(h('a', {class: 'btn btn-primary btn-lg', href: href('topic', {id: next.id})}, icon('play', 20), h('span', null, 'Continue: ', h('span', {class: 'cta-topic'}, next.meta?.title ?? next.id))));
    else ctas.append(h('a', {class: 'btn btn-primary btn-lg', href: '#/path'}, icon('route', 20), 'See my path'));
    ctas.append(h('a', {class: 'btn btn-secondary btn-lg', href: '#/topics'}, icon('book', 20), 'Browse topics'));
  }
  const hero = h('section', {class: 'hero', 'aria-labelledby': 'hero-h'},
    h('div', {class: 'hero-copy'},
      h('p', {class: 'eyebrow'}, course ? h('button', {type: 'button', class: 'eyebrow-btn', on: {click: () => ctx.openCourse()}}, courseLabel(course), icon('chevron-down', 14)) : 'Competition maths · AMC, UKMT, AIME, olympiads'),
      h('h1', {id: 'hero-h'}, 'Think like a ', h('span', {class: 'hero-accent'}, 'problem solver.')),
      h('p', {class: 'hero-lead'}, 'Train for AMC, UKMT, AIME, Kangaroo and the olympiads. Narrated videos write every step out, practice checks the answers you type, contest problems come with hints and worked solutions, and an adaptive level test shows you where to start.'),
      course ? ctas : null),
    heroBoard(ctx));
  view.append(hero);
  const news = whatsNew();
  if (news) view.append(news);

  if (!course) {
    view.append(h('section', {class: 'card card-pad onboard', 'aria-labelledby': 'choose-h'},
      h('div', {class: 'onboard-head'},
        h('span', {class: 'onboard-icon'}, icon('sparkles', 24)),
        h('div', null, h('h2', {id: 'choose-h'}, 'Choose your level to get started'), h('p', {class: 'muted'}, 'It picks your topics, your level test and your toolkit. You can change it any time.'))),
      coursePicker({onPick: id => store.setCourse(id)})));
    view.append(contestSection(s));
    view.append(howItWorks());
    return;
  }

  // ---- today + level test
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
      h('span', {class: 'tc-icon'}, icon('target', 26)),
      h('h2', {id: 'tc-h'}, 'Find your level'),
      h('p', {class: 'muted'}, 'A 15–20 minute adaptive test. It recommends a level, estimates your award band and builds your study path.'),
      h('a', {class: 'btn btn-primary', href: '#/test'}, 'Start the level test', icon('arrow', 18)));
  view.append(h('div', {class: 'home-row'}, today, testCard));
  view.append(later(b => b.dailyCard(ctx)));
  const ck = startChecklist(s);
  if (ck) view.append(ck);

  // ---- continue watching: the store's video.at picks the latest; the old per-viewer 'lastVideo' hint
  // (written by earlier versions) only matters for progress saved before video.at existed
  const cw = continueWatching(s, uiPrefs.get('lastVideo'));
  if (cw) {
    const total = cw.meta?.video?.dur || cw.meta?.video?.est || 0;
    const cwFrame = h('span', {class: 'cw-frame'});
    paintPoster(cwFrame, cw.id, ctx);
    view.append(h('section', {class: 'section', 'aria-labelledby': 'cw-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'cw-h'}, 'Continue watching')),
      h('a', {class: 'card cw', href: href('topic', {id: cw.id, tab: 'watch'})},
        h('span', {class: 'cw-poster', 'aria-hidden': 'true'}, cwFrame, h('span', {class: 'cw-play'}, icon('play', 22))),
        h('span', {class: 'cw-body'},
          h('strong', null, cw.meta?.title ?? cw.id),
          h('span', {class: 'muted small'}, `Resume from ${fmtDur(cw.t)}${total ? ` of ${fmtDur(total)}` : ''}`),
          h('span', {class: 'meter meter-sm', 'aria-hidden': 'true'}, h('span', {class: 'meter-fill', style: `width:${Math.round((total ? cw.t / total : cw.pct) * 100)}%`}))))));
  }

  // ---- video spotlight: the best next video (next on the path, else something unwatched)
  const wn = watchNext(s, s.courseId, {exclude: cw?.id ?? null});
  if (wn) view.append(spotlight(wn, s.courseId, ctx));

  // ---- units
  const units = unitSummary(s, s.courseId);
  const total = courseTopics(s.courseId).length;
  view.append(h('section', {class: 'section', 'aria-labelledby': 'units-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'units-h'}, 'Your units'), h('span', {class: 'muted small'}, `${courseShort(s.courseId)} · ${plural(total, 'topic')}`),
      h('a', {class: 'section-link', href: '#/topics'}, 'All topics', icon('chevron', 16))),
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

  view.append(contestSection(s));
  view.append(howItWorks());
  if (rep) view.append(h('p', {class: 'muted small home-foot'}, `Last level test: ${fmtDate(rep.at)} · ${plural(rep.n, 'question')}.`));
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
