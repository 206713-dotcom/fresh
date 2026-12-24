// Fresh Planner topic links (planner-links.js, planner-go.js). Run: node --test tests/planner-go.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => readFileSync(join(ROOT, f), 'utf8');

// a small page: localStorage, the listeners planner-go.js adds, and the Planner functions it calls
function page(plan, saved = {}) {
  const store = new Map(Object.entries(saved).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)]));
  store.set('fresh:revision', JSON.stringify({ plan }));
  const heard = {}, ticked = [], toasts = [];
  const listen = (ev, fn) => { (heard[ev] = heard[ev] || []).push(fn); };
  const window = { addEventListener: listen, FreshStart: { tick: (id) => { ticked.push(id); const r = JSON.parse(store.get('fresh:revision')); r.plan.find((x) => x.id === id).done = true; store.set('fresh:revision', JSON.stringify(r)); } }, FreshPlanner: { toast: (m) => toasts.push(m) } };
  const ctx = vm.createContext({
    window, console, JSON, Date, Math, Object, Array, String, Number, Set, isFinite,
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)) },
    document: { addEventListener: listen, querySelectorAll: () => [], dispatchEvent: () => true, hidden: false },
    CustomEvent: class { constructor(type) { this.type = type; } },
    setTimeout: () => 0, clearTimeout: () => {},
  });
  ['revision-data.js', 'planner-links.js', 'planner-go.js'].forEach((f) => vm.runInContext(src(f), ctx, { filename: f }));
  const put = (k, v) => store.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  // what a click on a session's link does
  const open = (sid, tid, set) => heard.click.forEach((fn) => fn({ button: 0, target: { closest: () => ({ dataset: { go: `${sid}|${tid}`, goset: set ? JSON.stringify(set) : '' } }) } }));
  return { window, go: window.FreshGo, links: window.FRESH_PLANNER_LINKS, subjects: window.FRESH_REVISION_SUBJECTS, store, put, open, ticked, toasts };
}
const session = (id, s, t, more = {}) => ({ id, d: '2026-12-08', s, k: 'topic', t, p: '', done: false, r: 0, pin: false, ...more });

test('every linked topic is a Planner topic, and every link is a page in Fresh', () => {
  const P = page([]);
  const by = Object.fromEntries(P.subjects.map((s) => [s.id, s]));
  let links = 0;
  for (const [sid, L] of Object.entries(P.links)) {
    assert.ok(by[sid], `${sid} is a Planner subject`);
    for (const [i, pages] of Object.entries(L.topics)) {
      assert.ok(by[sid].topics[+i], `${sid}:${i} is a Planner topic`);
      assert.ok(Array.isArray(pages) && pages.length, `${sid}:${i} has a page`);
      const need = typeof L.need === 'function' ? L.need(pages) : L.need;
      assert.ok(Number.isInteger(need) && need >= 1, `${sid}:${i} needs a whole number of questions`);
      if (typeof L.count === 'function') assert.equal(L.count(pages, 0), 0, `${sid}:${i} counts nothing before any work`);
      for (const p of pages) {
        assert.ok(p.notes || p.quiz, `${sid}:${i} page has a link`);
        for (const url of [p.notes, p.quiz].filter(Boolean)) {
          assert.ok(!/^[a-z]+:|^\//i.test(url), `${url} stays inside Fresh`);
          const file = join(ROOT, url.split('#')[0].split('?')[0]);
          assert.ok(existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html'))), `${url} exists`);
          links++;
        }
      }
    }
  }
  assert.ok(links > 300);
  // the twenty-one subjects with a Fresh site are linked, Mandarin and the two Chinese courses on Xinyu (the rest are timetable only: url is '')
  assert.equal(P.subjects.filter((s) => s.url).length, 27);
  assert.equal(P.subjects.filter((s) => !!s.url !== !!P.links[s.id]).map((s) => s.id).join(), '');
  // topics without a page yet: some of Geography, and the practical work and coursework added at the end of a list
  const bare = Object.fromEntries(P.subjects.filter((s) => s.url).map((s) => [s.id, s.topics.map((_, i) => i).filter((i) => !P.links[s.id].topics[i])]).filter(([, v]) => v.length));
  assert.equal(Object.keys(bare).sort().join(), 'chemistry,geography,music,pe,physics');
  assert.equal(JSON.stringify([bare.chemistry, bare.physics, bare.pe, bare.music]), '[[17],[23],[12],[7,8]]');
});

test('a session shows links for its topics', () => {
  const P = page([]);
  const one = P.go.html(session('a', 'pe', ['pe:0']));
  assert.match(one, /href="subjects\/physical-education\/index\.html#\/t\/skeleton"[^>]*data-go="a\|pe:0"[^>]*>Notes</);
  assert.match(one, /href="subjects\/physical-education\/index\.html#\/t\/skeleton\/quiz"[^>]*>Questions</);
  assert.match(one, /target="_blank" rel="noopener"/);
  assert.match(one, /Ticks itself/);
  assert.match(P.go.html(session('a', 'business', ['business:1'])), />Notes and questions</);
  assert.match(P.go.html(session('a', 'dt', ['dt:10'])), />Timber<.*>Hardwoods<.*>Softwoods<.*>Manufactured boards</);
  assert.match(P.go.html(session('a', 'physics', ['physics:1'])), /data-goset="\[&quot;wl-pane&quot;,&quot;practice&quot;\]"/);
  // two topics: each is named
  assert.match(P.go.html(session('a', 'pe', ['pe:0', 'pe:1'])), /<i>Skeletal system and joints<\/i>.*<i>Muscular system<\/i>/);
  // nothing to link: a past paper, a topic the student added
  assert.equal(P.go.html(session('a', 'pe', [], { k: 'paper' })), '');
  assert.equal(P.go.html(session('a', 'pe', ['pe:c1'])), '');
  // a topic with no page yet, or a subject with no site yet: it says so, with no links
  const own = P.go.html(session('a', 'geography', ['geography:3']));
  assert.match(own, /In progress on Fresh\. Revise this one on your own for now\./); assert.doesNotMatch(own, /<a |Ticks itself/);
  assert.match(P.go.html(session('a', 'korean', ['korean:0'])), /class="pg-t pg-own"/);
  // a finished session keeps its links, without the counter or the hint
  const done = P.go.html(session('a', 'pe', ['pe:0'], { done: true }));
  assert.match(done, />Questions</); assert.doesNotMatch(done, /Ticks itself|data-gon/);
  // a topic the Planner cannot follow has links and no promise
  assert.doesNotMatch(P.go.html(session('a', 'music', ['music:4'])), /Ticks itself/);
});

test('flashcards and videos are linked where the site has them', () => {
  const P = page([]), html = (sid, i) => P.go.html(session('a', sid, [`${sid}:${i}`])), count = (s, re) => (s.match(re) || []).length;
  // opened at the topic
  assert.match(html('physics', 1), /href="subjects\/physics\/index\.html\?from=planner#cards-gcse-suvat"[^>]*>Flashcards</);
  assert.match(html('history', 0), /href="subjects\/history\.html\?from=planner#history-flashcards\/versailles"[^>]*>Flashcards</);
  assert.match(html('coordsci', 0), /#\/topic\/B1\/cards"[^>]*>Flashcards</);
  assert.match(html('economics', 1), /#l2873\/cards"[^>]*>Flashcards</);
  assert.match(html('biology', 0), /#flashcards"[^>]*data-goset="\[&quot;bio\.fcstart&quot;,&quot;\\&quot;t01\\&quot;&quot;\]"[^>]*>Flashcards</);
  // pages that share a deck show it once: a D&T unit, a Computer Science topic
  assert.equal(count(html('dt', 10), />Flashcards</g), 1); assert.match(html('dt', 10), /#revise\/cards\/materials"/);
  assert.equal(count(html('cs', 1), />Flashcards</g), 1);
  // each Physics page has its own
  assert.equal(count(html('physics', 3), />Flashcards</g), 2);
  assert.doesNotMatch(html('physics', 14), />Flashcards</);   // Magnetism has no cards
  // the prose quotations topic starts with the prose text; the opening films are skipped (?from=planner)
  assert.match(html('literature', 3), /\?from=planner#quotes\/hullabaloo"/); assert.match(html('english', 1), /\?from=planner&(amp;)?task=summary#practice"/);
  // a site with one deck for everything
  assert.match(html('business', 0), /href="subjects\/business\/learn\/index\.html#flashcards"[^>]*>Flashcards</); assert.equal(count(html('business', 0), />Flashcards</g), 1);
  assert.match(html('sociology', 0), /sociology\/index\.html#flashcards"/);
  assert.match(html('chemistry', 2), /chemistry\/index\.html\?from=planner#flashcards"/);
  // videos: every Mathematics topic, and the whole Chemistry topics
  assert.match(html('maths', 1), /#t\/ig-surds\/watch"[^>]*>Video</);
  assert.match(html('chemistry', 0), /#video\/igcse-t1"[^>]*>Video</); assert.equal(count(html('chemistry', 2), />Video</g), 1);   // a lecture's topic video, once for the session
  // nothing more to link: Music, English, PE
  ['music', 'english', 'literature', 'pe'].forEach((sid) => assert.doesNotMatch(html(sid, 0), />Flashcards<|>Video</, sid));
});

test('questions done after opening the link tick the session, once', () => {
  const P = page([session('a', 'business', ['business:1'])], { 'biz.stats': { c: 7, cr: 3 } });
  P.go.check(); assert.deepEqual(P.ticked, []);
  assert.equal(P.go.state('a', 'business:1').open, false);
  P.open('a', 'business:1');
  assert.deepEqual({ ...P.go.state('a', 'business:1') }, { need: 5, got: 0, open: true, ok: false, before: false, unit: 'questions' });
  P.put('biz.stats', { c: 11, cr: 5 }); P.go.check();
  assert.equal(P.go.state('a', 'business:1').got, 4); assert.deepEqual(P.ticked, []);   // the seven done earlier do not count
  P.put('biz.stats', { c: 12, cr: 5 }); P.go.check();
  assert.deepEqual(P.ticked, ['a']); assert.match(P.toasts[0], /Business Studies session ticked/);
  // the student unticks it: it is not ticked again
  const r = JSON.parse(P.store.get('fresh:revision')); r.plan[0].done = false; P.put('fresh:revision', r);
  P.put('biz.stats', { c: 30, cr: 9 }); P.go.check();
  assert.deepEqual(P.ticked, ['a']);
});

test('a session with two topics waits for both', () => {
  const P = page([session('a', 'history', ['history:0', 'history:1'])]);
  P.open('a', 'history:0'); P.open('a', 'history:1');
  P.put('fresh.history.0470.v1', { quizStats: { versailles: { attempted: 10, correct: 6 } } }); P.go.check();
  assert.deepEqual(P.ticked, []); assert.equal(P.go.state('a', 'history:0').ok, true);
  P.put('fresh.history.0470.v1', { quizStats: { versailles: { attempted: 10, correct: 6 }, league: { attempted: 10, correct: 9 } } }); P.go.check();
  assert.deepEqual(P.ticked, ['a']);
});

test('Design & Technology counts each question of the lesson, answered after the link was opened', () => {
  const P = page([session('a', 'dt', ['dt:0'])]);
  const ids = P.links.dt.topics[0][0].ids; assert.equal(ids.length, 8);
  P.put('dt.mcq', Object.fromEntries(ids.map((id) => [id, { n: 1, ok: 1, last: Date.now() - 86400000, lastOk: true }])));   // all done yesterday
  P.open('a', 'dt:0'); P.go.check();
  assert.equal(P.go.state('a', 'dt:0').got, 0); assert.deepEqual(P.ticked, []);
  const later = Date.now() + 60000;
  P.put('dt.mcq', Object.fromEntries(ids.map((id, i) => [id, { n: 2, ok: 1, last: i < 7 ? later : 1, lastOk: true }]))); P.go.check();
  assert.equal(P.go.state('a', 'dt:0').got, 7); assert.deepEqual(P.ticked, []);
  P.put('dt.mcq', Object.fromEntries(ids.map((id) => [id, { n: 2, ok: 1, last: later, lastOk: true }]))); P.go.check();
  assert.deepEqual(P.ticked, ['a']);
});

test('a task already reviewed before is left for the student to tick', () => {
  const P = page([session('a', 'english', ['english:1']), session('b', 'english', ['english:2'])], { 'fresh-english-0500:review:summary': '1' });
  P.open('a', 'english:1'); P.open('b', 'english:2'); P.go.check();
  assert.equal(P.go.state('a', 'english:1').before, true); assert.deepEqual(P.ticked, []);
  P.put('fresh-english-0500:review:language', '1'); P.go.check();
  assert.deepEqual(P.ticked, ['b']);
});

test('another Practice Desk task for the same question part ticks an English session, once marked after the link was opened', () => {
  const P = page([session('a', 'english', ['english:1'])], { 'fresh-english-0500:desk-marks': { 'summary-walking': [[9, 15, 1]] } });
  P.open('a', 'english:1'); P.go.check();
  assert.deepEqual(P.ticked, []);
  P.put('fresh-english-0500:desk-marks', { 'summary-walking': [[9, 15, 1]], 'summary-garden': [[12, 15, Date.now() + 60000]] }); P.go.check();
  assert.deepEqual(P.ticked, ['a']);
});

test('a link can set the pane its page opens on, and old links are forgotten', () => {
  const P = page([session('a', 'biology', ['biology:4'])]);
  P.open('a', 'biology:4', ['bio.pr', '{"topic":"t05","type":""}']);
  assert.equal(P.store.get('bio.pr'), '{"topic":"t05","type":""}');
  assert.ok(JSON.parse(P.store.get('fresh:planner-go')).trips['a|biology:4']);
  // only answers on that topic, after the link was opened, count
  const at = Date.now() + 1000;
  P.put('bio.practice', Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`q-t06-${i}`, { score: 1, max: 1, at }])));
  P.go.check(); assert.equal(P.go.state('a', 'biology:4').got, 0);
  // the session leaves the plan: its link record goes too
  P.put('fresh:revision', { plan: [] }); P.go.check();
  assert.deepEqual(JSON.parse(P.store.get('fresh:planner-go')).trips, {});
});

test('Literature sessions go through the poems and chapters in order, whatever the student has finished', () => {
  const plan = [0, 1, 2].map((k) => session(`s${k}`, 'literature', ['literature:0'], { d: `2026-12-0${k + 1}` }))
    .concat([0, 1].map((k) => session(`h${k}`, 'literature', ['literature:2'], { d: `2026-12-0${k + 1}` })));
  for (const P of [page(plan), page(plan, { 'lit-course': { done: { 'v1-6': 1, 'hbc-4': 1 } } })]) {
    assert.match(P.go.html(plan[0]), /<i>Song: Love Armed<\/i>/);
    assert.match(P.go.html(plan[1]), /<i>A Different History<\/i>/);
    assert.match(P.go.html(plan[2]), /<i>The Chimney-Sweeper<\/i>/);
    assert.match(P.go.html(plan[3]), /l\/hbc-1"/); assert.match(P.go.html(plan[3]), /l\/hbc-3"/); assert.doesNotMatch(P.go.html(plan[3]), /l\/hbc-4"/);
    assert.match(P.go.html(plan[4]), /l\/hbc-4"/); assert.match(P.go.html(plan[4]), /l\/hbc-6"/);
    assert.doesNotMatch(P.go.html(plan[0]), /From what you have finished/);
  }
});

test('English sessions carry a checklist of what to do, ticked on the Planner and kept per session', () => {
  const plan = [0, 1].map((k) => session(`e${k}`, 'english', ['english:1'], { d: `2026-12-0${k + 1}` }));
  const P = page(plan, { 'fresh:plan-steps': { 'e0|english:1': [0, 3] } });
  const one = P.go.html(plan[0]);
  assert.match(one, /<i>Q2\(a\): Summary<\/i>/);
  assert.match(one, /class="pg-do"/);
  assert.match(one, /data-step="e0\|english:1\|0" checked/);
  assert.match(one, /Write a full summary on the Practice Desk, timed: 20 minutes/);
  assert.doesNotMatch(one, /data-step="e0\|english:1\|1" checked/);
  // the next session takes the next lesson, with its own list
  assert.match(P.go.html(plan[1]), /<i>Q2\(b\): Writer’s attitude<\/i>.*Practise on the Practice Desk, timed: 7 minutes/s);
  // the paper sessions open the site's own mocks
  assert.ok(P.links.english.papers['Paper 1 (reading)'].endsWith('#paper-mocks'));
});

test('Literature sessions say what to do, and skip the poems and chapters left out of the topic checklist', () => {
  const plan = [0, 1].map((k) => session(`s${k}`, 'literature', ['literature:0'], { d: `2026-12-0${k + 1}` }))
    .concat([session('h0', 'literature', ['literature:2'])]);
  // only The Cockroach (6) and Follower (7) left in; chapters 1 to 3 left out
  const out = Object.fromEntries([...Array.from({ length: 15 }, (_, n) => n).filter((n) => n !== 6 && n !== 7).map((n) => `literature:0.${n}`), 'literature:2.0', 'literature:2.1', 'literature:2.2'].map((id) => [id, 4]));
  const P = page(plan);
  P.put('fresh:revision', { plan, topics: { literature: out } });
  assert.equal(P.go.title(plan[0]), 'Revise The Cockroach');
  assert.equal(P.go.title(plan[1]), 'Revise Follower');
  assert.equal(P.go.title(plan[2]), 'Revise Hullabaloo chapters 4 to 6');
  // finishing a poem on the site does not change the order
  P.put('lit-course', { done: { 'v1-7': 1 } });
  assert.equal(P.go.title(plan[0]), 'Revise The Cockroach');
});
