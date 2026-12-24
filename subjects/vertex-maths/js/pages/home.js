// Home, laid out like Quilio's (the Chemistry site): a light title on the sky with the four levels and Start learning,
// a still dot picture of a famous pattern beside it (pick another with the chips), a strip of numbers, the student's
// day, the board, a problem and a formula to try, the olympiad, how a topic works and the four levels again.
import {h, icon, ring, plural, fmtDate, fmtDur, uiPrefs, relDay} from '../ui.js';
import {VERSION} from '../config.js';
import {COURSES, COURSE_ORDER, courseTopics} from '../catalog.js';
import {compileVideo, createStage} from '../video/engine.js';
import {courseShort} from '../components/course.js';
import {listedTopics} from '../topics.js';
import {texBlock, rich} from '../tex.js';
import {nextTopic, dueNow, continueWatching, watchNext, latestReport, reasonText, authoredCourseTopics} from '../components/progress.js';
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

/* ---- the picture beside the title: a famous pattern drawn as a cloud of dots (still; drawn again only on resize or a
   new choice), as Quilio draws an orbital */
const MODELS = [
  {id: 'golden', chip: 'Golden angle', name: 'The golden angle', text: '1,500 seeds, each turned 137.5° from the last. Count the spirals: 21 one way, 34 the other. Fibonacci numbers.'},
  {id: 'primes', chip: 'Primes', name: 'The Ulam spiral', text: 'Write 1, 2, 3, … in a square spiral and mark the primes. They gather on diagonals that nobody has fully explained. Red primes are one more than a multiple of 4.'},
  {id: 'pascal', chip: 'Pascal', name: 'Pascal’s triangle, mod 2', text: 'Mark the odd numbers in 128 rows of Pascal’s triangle and Sierpiński’s triangle appears.'},
  {id: 'cardioid', chip: '×2', name: 'Times two on a circle', text: 'Join each of 200 points round a circle to the point at twice its number. The lines wrap a cardioid.'}
];
// the two dot colours, indigo and crimson, read well on the sunset sky (js/intro.js uses the same two)
const BLUE = '55, 48, 163', ORANGE = '190, 30, 70';
function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; }
/** The dots of a pattern in a W × H box: [x, y, radius, blue?, alpha]. The entrance film lands its dots on these. */
function modelDots(id, W, H) {
  const out = [], cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46;
  const dot = (x, y, rad, col, a) => out.push([x, y, rad, col === BLUE ? 1 : 0, a]);
  if (id === 'golden') {
    const N = 1500, step = R / Math.sqrt(N);
    for (let n = 1; n <= N; n++) {
      const rr = step * Math.sqrt(n), th = n * 2.39996323;
      dot(cx + rr * Math.cos(th), cy + rr * Math.sin(th), (1.1 + 2.1 * rr / R) * Math.min(1, Math.max(0.5, R / 230)), n % 13 < 5 ? ORANGE : BLUE, 0.5 + 0.4 * rr / R);
    }
  } else if (id === 'primes') {
    const S = 81, cell = (2 * R) / S;
    let x = 0, y = 0, dx = 1, dy = 0, len = 1, run = 0, turns = 0;
    for (let n = 1; n <= S * S; n++) {
      if (isPrime(n)) dot(cx + x * cell, cy + y * cell, Math.max(1.1, cell * 0.46), n % 4 === 1 ? ORANGE : BLUE, 0.85);
      x += dx; y += dy;
      if (++run === len) { run = 0; [dx, dy] = [dy, -dx]; if (++turns % 2 === 0) len++; }
    }
  } else if (id === 'pascal') {
    const rows = 128, s = (2 * R) / rows, top = cy - rows * s * 0.433;
    for (let n = 0; n < rows; n++) for (let k = 0; k <= n; k++) {
      if ((k & (n - k)) === 0) dot(cx + (k - n / 2) * s, top + n * s * 0.866, Math.max(0.9, s * 0.42), n % 32 > 15 ? ORANGE : BLUE, 0.78);
    }
  } else {
    for (let i = 0; i < 200; i++) dot(cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / 200), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / 200), 1.8, i % 25 === 0 ? ORANGE : BLUE, 0.85);
  }
  return out;
}
function drawModel(cv, id) {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  const W = Math.max(1, Math.round(r.width)), H = Math.max(1, Math.round(r.height));
  cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  if (id === 'cardioid') {
    const N = 200, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46, P = i => [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / N), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / N)];
    g.strokeStyle = `rgba(${BLUE}, 0.32)`; g.lineWidth = 0.8; g.beginPath();
    for (let i = 0; i < N; i++) { const [x1, y1] = P(i), [x2, y2] = P((2 * i) % N); g.moveTo(x1, y1); g.lineTo(x2, y2); }
    g.stroke();
  }
  for (const [x, y, rad, blue, a] of modelDots(id, W, H)) { g.fillStyle = `rgba(${blue ? BLUE : ORANGE}, ${a})`; g.beginPath(); g.arc(x, y, rad, 0, 6.2832); g.fill(); }
}
function heroModel(ctx) {
  const cv = h('canvas', {class: 'qh-cv', role: 'img'});
  const name = h('p', {class: 'qh-mname'});
  const chips = h('div', {class: 'qh-chips', role: 'group', 'aria-label': 'Choose a pattern'});
  let cur = uiPrefs.get('homeModel', 'golden');
  if (!MODELS.some(m => m.id === cur)) cur = 'golden';
  const show = id => {
    cur = id; uiPrefs.set('homeModel', id);
    const m = MODELS.find(x => x.id === id);
    cv.setAttribute('aria-label', `${m.name}: ${m.text}`);
    name.replaceChildren(h('b', null, m.name), m.text);
    for (const b of chips.children) b.setAttribute('aria-pressed', String(b.dataset.m === id));
    drawModel(cv, id);
  };
  chips.append(...MODELS.map(m => h('button', {type: 'button', dataset: {m: m.id}, 'aria-pressed': 'false', on: {click: () => show(m.id)}}, m.chip)));
  const box = h('div', {class: 'qh-model'}, h('div', {class: 'qh-cvbox'}, cv), h('div', {class: 'qh-mctl'}, name, chips));
  requestAnimationFrame(() => show(cur));
  // the entrance film (js/intro.js) lands on this pattern: where it is and its dots
  window.VXHero = () => { const r = cv.getBoundingClientRect(); return {rect: r, dots: modelDots(cur, Math.round(r.width), Math.round(r.height))}; };
  ctx.onCleanup(() => { delete window.VXHero; });
  let w = 0;
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(es => { const nw = Math.round(es[0].contentRect.width); if (nw && nw !== w) { w = nw; drawModel(cv, cur); } }) : null;
  ro?.observe(cv);
  ctx.onCleanup(() => ro?.disconnect());
  return box;
}

const hue = id => `hue-${id}`;
/** The four levels as small cards (Quilio's stage picker). One opens its topics, choosing that level. */
function stagePick(s, store, go) {
  return h('div', {class: 'stage-pick'}, COURSE_ORDER.map(id => {
    const c = COURSES[id];
    return h('button', {type: 'button', class: `${hue(id)}${id === s.courseId ? ' is-mine' : ''}`, 'aria-pressed': String(id === s.courseId),
      on: {click: () => { if (id !== s.courseId) store.setCourse(id); go('#/topics'); }}},
      h('b', null, c.label), h('i', null, c.tier.split(' · ')[0]), h('i', null, plural(courseTopics(id).length, 'topic')));
  }));
}

/** A strip of numbers, as Quilio's (lectures, topics, concepts, questions…). The bank's numbers fill in once it loads. */
function strip() {
  const all = listedTopics();
  const vids = all.filter(t => t.video);
  const mins = Math.round(vids.reduce((a, t) => a + (t.video.dur || t.video.est || 0), 0) / 60);
  const cell = (n, label) => h('div', null, h('b', {class: 'tnum'}, n), h('span', null, label));
  const probs = h('b', {class: 'tnum'}, '300+'), comps = h('b', {class: 'tnum'}, '8'), proofs = h('b', {class: 'tnum'}, '—');
  bank().then(({PROBLEMS, CONTESTS}) => {
    probs.textContent = PROBLEMS.length.toLocaleString('en-GB');
    comps.textContent = String(CONTESTS.length);
    proofs.textContent = String(PROBLEMS.filter(p => p.format === 'proof').length);
  }).catch(() => {});
  return h('div', {class: 'hm-strip'},
    cell(String(all.length), 'topics, in order'), cell(String(vids.length), 'narrated videos'), cell(mins.toLocaleString('en-GB'), 'minutes of video'),
    h('div', null, probs, h('span', null, 'contest problems')), h('div', null, comps, h('span', null, 'competitions covered')), h('div', null, proofs, h('span', null, 'olympiad proofs')));
}

const secHead = (kick, title, text, id) => h('header', null, h('p', {class: 'kicker'}, kick), h('h2', {id}, title), text ? h('p', null, text) : null);

/** The board: the silent animation, with Continue watching and Watch next beside it. */
function boardSection(s, ctx) {
  const links = [];
  const cw = s.courseId ? continueWatching(s, uiPrefs.get('lastVideo')) : null;
  if (cw) {
    const total = cw.meta?.video?.dur || cw.meta?.video?.est || 0;
    links.push(h('a', {class: 'hm-link', href: href('topic', {id: cw.id, tab: 'watch'})}, h('small', null, `Continue watching · from ${fmtDur(cw.t)}${total ? ` of ${fmtDur(total)}` : ''}`), h('span', null, cw.meta?.title ?? cw.id)));
  }
  const wn = s.courseId ? watchNext(s, s.courseId, {exclude: cw?.id ?? null}) : null;
  if (wn) {
    const len = wn.meta.video?.dur || wn.meta.video?.est || 0;
    links.push(h('a', {class: 'hm-link', href: href('topic', {id: wn.meta.id, tab: 'watch'})}, h('small', null, `Watch next${len ? ` · ${fmtDur(len)}` : ''}`), h('span', null, wn.meta.title)));
  }
  links.push(h('a', {class: 'hm-link', href: '#/topics'}, h('small', null, 'Number theory, algebra, counting, geometry, proof'), h('span', null, 'Every topic')));
  links.push(h('a', {class: 'hm-link', href: '#/lab'}, h('small', null, 'Move a slider and watch the idea respond'), h('span', null, 'Maths Lab')),
    h('a', {class: 'hm-link', href: '#/formulas'}, h('small', null, 'Every formula and fact, with flashcards'), h('span', null, 'Toolkit')));
  return h('section', {class: 'hm-sec', 'aria-labelledby': 'vid-h'},
    secHead('Narrated videos', 'Watch every step being written.', 'Each idea is drawn and written out as it is explained, and the video stops so you can try the next step first.', 'vid-h'),
    h('div', {class: 'hm-board panel'}, heroBoard(ctx), h('div', {class: 'hm-links'}, links)));
}

/** "Can you get this one?" (the problem of the day) beside "Meet a formula" (a key fact from a topic of the day). */
function dayDuo(s) {
  const day = Math.floor(Date.now() / 864e5);
  const pool = (s.courseId ? courseTopics(s.courseId) : listedTopics()).filter(t => !t.stub && t.keyFacts?.length);
  const t = pool.length ? pool[day % pool.length] : null;
  const f = t ? t.keyFacts[day % t.keyFacts.length] : null;
  const formula = h('article', {class: 'hm-card panel'},
    h('header', null, h('p', {class: 'kicker'}, 'One formula'), h('h2', null, 'Meet a formula.')),
    t && f ? [h('p', {class: 'hm-q-from'}, t.title), h('div', {class: 'hm-fx', html: texBlock(f.tex)}), h('p', {class: 'hm-note', html: rich(f.label)}),
      h('div', {class: 'hm-row'}, h('a', {class: 'btn btn-secondary btn-sm', href: href('topic', {id: t.id, tab: 'learn'})}, 'Open the notes'), h('a', {class: 'btn btn-ghost btn-sm', href: '#/formulas'}, 'Toolkit'))]
      : h('p', {class: 'hm-note'}, 'Every formula you need, in the toolkit.'));
  const problem = later(({PROBLEMS, CONTESTS, cp}) => {
    const p = featured({PROBLEMS, cp});
    const c = CONTESTS.find(x => x.id === p.contest);
    return h('article', {class: 'hm-card panel', 'aria-labelledby': 'cp-h'},
      h('header', null, h('p', {class: 'kicker'}, 'One problem'), h('h2', {id: 'cp-h'}, 'Can you get this one?')),
      h('p', {class: 'hm-q-from'}, `Problem of the day · ${p.track || c?.name || ''}`),
      h('h3', {class: 'hm-q-t'}, p.title),
      h('div', {class: 'hm-q-text feat-prompt', html: p.prompt}),
      h('div', {class: 'hm-row'}, h('a', {class: 'btn btn-primary btn-sm', href: href('problem', {id: p.id})}, 'Try this problem'), h('a', {class: 'btn btn-ghost btn-sm', href: '#/problems'}, 'All problems')));
  });
  return h('section', {class: 'hm-sec hm-two', 'aria-label': 'A problem and a formula'}, problem, formula);
}

function olympiadCard() {
  return later(({PROBLEMS, CONTESTS}) => h('section', {class: 'hm-card panel hm-oly', 'aria-labelledby': 'oly-h'},
    h('header', null, h('p', {class: 'kicker'}, 'Contests and olympiads'), h('h2', {id: 'oly-h'}, 'Ready for the olympiad?')),
    h('p', {class: 'hm-note'}, `${CONTESTS.length} competitions from Kangaroo to the IMO, each with its rules and links to the official papers; ${PROBLEMS.length} original problems with hints and worked solutions; timed mock papers scored with the real rules; and a course in writing olympiad proofs.`),
    h('div', {class: 'hm-row'}, ...[['Competitions', '#/competitions'], ['Contest problems', '#/problems'], ['Contest simulator', '#/mock'], ['IMO prep', '#/imo'], ['Speed drill', '#/drill']]
      .map(([l, u]) => h('a', {class: 'chip', href: u}, l)))));
}

const STEPS = [
  ['Watch', 'A narrated video writes the idea out step by step, with captions.'],
  ['Learn', 'Key facts, worked examples that say why at every step, and the traps.'],
  ['Practise', 'Type your answer, from a number to an expression, and see what went wrong.'],
  ['Quick check', 'Five questions to show it has stuck. Reviews come back before you forget.'],
  ['Compete', 'Contest problems on the same idea, with hints and full solutions.']
];
function howItWorks() {
  return h('section', {class: 'hm-sec', 'aria-labelledby': 'how-h'},
    secHead('Inside every topic', 'How a topic works.', null, 'how-h'),
    h('ol', {class: 'hm-how'}, STEPS.map(([t, x], i) => h('li', null, h('b', null, String(i + 1)), h('h3', null, t), h('p', null, x)))));
}

/** "Start where you are": the four levels with your progress in each. */
function stages(s, store, go) {
  return h('section', {class: 'hm-sec', 'aria-labelledby': 'stg-h'},
    secHead('Four levels, one straight path', 'Start where you are.', null, 'stg-h'),
    h('div', {class: 'hm-stages'}, COURSE_ORDER.map(id => {
      const c = COURSES[id], list = courseTopics(id);
      const m = list.filter(t => s.topics?.[t.id]?.mastered).length;
      return h('button', {type: 'button', class: `hm-stage panel ${hue(id)}${id === s.courseId ? ' is-mine' : ''}`, on: {click: () => { if (id !== s.courseId) store.setCourse(id); go('#/topics'); }}},
        h('b', null, c.label), h('span', null, c.tier), h('span', {class: 'meter', 'aria-hidden': 'true'}, h('i', {style: `--v:${list.length ? (m / list.length * 100).toFixed(1) : 0}%`})),
        h('small', null, `${plural(list.length, 'topic')} · ${m} mastered${id === s.courseId ? ' · your level' : ''}`));
    })));
}

export async function render(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  ctx.setTitle('Home');
  const course = COURSES[s.courseId];
  const rep = course ? latestReport(s, s.courseId) : null;
  const next = course ? nextTopic(s, s.courseId) : null;

  // ---- the title on the sky
  const start = next ? h('a', {class: 'btn btn-primary', href: href('topic', {id: next.id})}, rep || s.topics?.[next.id] ? 'Continue learning ' : 'Start learning ', icon('arrow', 16))
    : course ? h('a', {class: 'btn btn-primary', href: '#/topics'}, 'Start learning ', icon('arrow', 16))
      : h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => ctx.openCourse()}}, 'Start learning ', icon('arrow', 16));
  view.append(h('section', {class: 'qh', 'aria-labelledby': 'hero-h'},
    h('div', {class: 'qh-copy'},
      h('p', {class: 'eyebrow'}, 'Competition maths · from Junior to Olympiad'),
      h('h1', {id: 'hero-h'}, 'Think like a', h('br'), 'problem solver.'),
      h('p', {class: 'qh-lede'}, 'Every idea in order. Every contest trick explained. Every answer checked as you type it.'),
      stagePick(s, store, ctx.go),
      h('div', {class: 'qh-cta'}, start,
        rep ? h('a', {class: 'btn btn-secondary', href: '#/test/result/0'}, 'Your level test') : h('a', {class: 'btn btn-secondary', href: '#/test'}, 'Find your level'),
        h('a', {class: 'btn btn-secondary', href: '#/problems'}, 'Contest problems')),
      next ? h('p', {class: 'qh-next'}, 'Next for you: ', h('a', {href: href('topic', {id: next.id})}, next.meta?.title ?? next.id), ` · ${reasonText(next)}`) : null),
    heroModel(ctx)));

  const more = h('div', {class: 'home-more'});
  view.append(more);
  more.append(strip());
  const news = whatsNew();
  if (news) more.append(news);

  if (course) {
    // ---- today: goal, streak, reviews, the next step and the level test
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
    const day = h('section', {class: 'hm-sec', 'aria-labelledby': 'day-h'},
      secHead(`${course.label} · ${courseShort(s.courseId)}`, 'Your day.', null, 'day-h'),
      h('div', {class: 'home-row'}, today, testCard),
      later(b => b.dailyCard(ctx)));
    const ck = startChecklist(s);
    if (ck) day.append(ck);
    more.append(day);
  }

  more.append(boardSection(s, ctx), dayDuo(s), olympiadCard(), howItWorks(), stages(s, store, ctx.go));

  // ---- the foot: every part of the site, as Quilio's
  more.append(h('nav', {class: 'hm-foot', 'aria-label': 'Everything on Vertex Maths'},
    ...[['Topics', '#/topics'], ['Level test', '#/test'], ['My path', '#/path'], ['Review', '#/review'], ['Toolkit', '#/formulas'], ['Contest problems', '#/problems'],
      ['Contest simulator', '#/mock'], ['Speed drill', '#/drill'], ['Competitions', '#/competitions'], ['IMO prep', '#/imo'], ['Maths Lab', '#/lab'], ['Gear', '#/gear'], ['Me', '#/me']]
      .map(([l, u]) => h('a', {href: u}, l))),
  h('p', {class: 'hm-local'}, rep ? `Last level test: ${fmtDate(rep.at)} · ${plural(rep.n, 'question')}. ` : '', 'No account and no sign-in. Your progress stays in this browser.'));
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
