/* Fresh Planner · where each revision topic lives on its subject site.
   planner-go.js uses this to put "Notes" and "Questions" links on every session and to see when the questions
   are done, and "Flashcards" and "Video" links where the site has them. Topics are numbered as in revision-data.js.
   Every link is a page inside Fresh, opened at the topic.

   A subject has:
     topics   { topicNumber: [page, ...] }   a page is { name, notes, quiz, both } (both: the questions are on the notes page)
              nset / qset on a page: a [key, value] the site reads to open the right pane, saved as the link is clicked
              cards / video on a page: its flashcards and its video lesson, where the site can open them at the topic
              (cset: the [key, value] for the flashcards)
     deck     the site's flashcards as one deck, for a site that cannot open them at a topic
     need     how many questions finish a topic (a function of the topic's pages where it differs)
     unit     what is being counted, for the small "3/10 questions" label
     count    (pages, since) => a number that grows as the student works on that site. It reads the site's own
              saved progress from localStorage. Left out: the Planner cannot tell, and the student ticks it.
     whole    true when count is "out of need" in total, not "since the link was opened" */
(function () {
  'use strict';
  const J = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const obj = (v) => (v && typeof v === 'object' ? v : {});
  const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
  const sum = (a) => a.reduce((n, v) => n + num(v), 0);
  const claims = () => { const c = obj(J('fresh:gis-points:v1')).claims; return Array.isArray(c) ? c.map(String) : []; };
  // quiz left out: the questions are on the notes page. quiz null: the page is notes only.
  const pg = (name, notes, quiz) => ({ name, notes, quiz: quiz || '', both: quiz === undefined && !!notes });
  const each = (map, fn) => Object.fromEntries(Object.entries(map).map(([i, v]) => [i, fn(v, +i)]));

  /* ---------- Mathematics and Additional Mathematics: both are courses on the Elements site ---------- */
  const EL = 'subjects/elements/?from=planner#t/';
  const el = (id, name) => Object.assign(pg(name || '', `${EL}${id}/learn`, `${EL}${id}/practise`), { id, video: `${EL}${id}/watch`, cards: `${EL}${id}/revise/cards` });
  const elements = (topics) => ({
    topics, need: 5, unit: 'questions',   // Elements questions have several parts each
    count: (pages) => { const p = obj(obj(J('el-learn')).p); return sum(pages.map((x) => (Array.isArray(p[x.id]) ? p[x.id][1] : 0))); },
  });
  const maths = elements(each(['ig-types', 'ig-surds', 'ig-fdp', 'ig-stdform', 'ig-accuracy', 'ig-ratio', 'ig-percent', 'ig-growth', 'ig-manip', 'ig-algfrac', 'ig-linear', 'ig-quadratic', 'ig-linear', 'ig-ineq', 'ig-seq', 'ig-prop', 'ig-graphs', 'ig-practical', 'ig-func', 'ig-diff', 'ig-lines', 'ig-angles', 'ig-circles', 'ig-construct', 'ig-similar', 'ig-area', 'ig-volume', 'ig-pyth', 'ig-sincos', 'ig-trigfun', 'ig-3d', 'ig-transform', 'ig-vectors', 'ig-combined', 'ig-condprob', 'ig-averages', 'ig-charts', 'ig-cumfreq', 'ig-histo'], (id) => [el(id)]));
  maths.topics[20] = [el('ig-lines', 'Gradient, length and midpoint'), el('ig-lineq', 'Equations of lines')];
  maths.topics[12] = [el('ig-linear', 'Changing the subject (in Linear equations)')];   // taught inside the linear equations lesson
  maths.topics[33] = [el('ig-prob', 'Probability'), el('ig-combined', 'Tree and Venn diagrams')];
  const addmaths = elements(each(['am-func', 'am-quad', 'am-poly', 'am-modulus', 'am-simul', 'am-logs', 'am-coord', 'am-circle', 'am-radians', 'am-trigfn', 'am-perm', 'am-binom', 'am-apgp', 'am-vectors', 'am-diff', 'am-int', 'am-kinem'], (id) => [el(id)]));
  Object.assign(addmaths.topics, {
    0: [el('am-func')],   // modulus graphs are topic 3's lesson
    1: [el('am-quad', 'Quadratic functions'), el('am-disc', 'The discriminant')],
    5: [el('am-logs', 'Laws of logarithms'), el('am-expgraph', 'Exponentials and natural logs')],
    6: [el('am-coord', 'Coordinate geometry of lines'), el('am-linearise', 'Straight-line form')],
    9: [el('am-trigfn', 'Trigonometric functions'), el('am-trigeq', 'Identities and equations')],
    14: [el('am-diff', 'Differentiation'), el('am-diffapp', 'Applications')],
  });

  /* ---------- English Language: an Exam technique lesson for one question part, then that task on the Practice Desk ----------
     Each session of a topic takes its next lesson in turn (`each`). It ticks when that topic's lesson is passed (Check yourself,
     3 of 4, saved in fresh-english-0500:technique) after the link was opened, or a Practice Desk task is reviewed or handed in. */
  const EN = 'subjects/english-language.html?from=planner', enKey = 'fresh-english-0500:';
  const TQ = 'subjects/english/technique.html?from=planner#l/';
  // a lesson, its Practice Desk task, and the session's checklist (`todo`, ticked on the Planner: planner-go.js)
  const tq = (lid, name, task, todo) => Object.assign(pg(name, TQ + lid, task ? `${EN}&task=${task}#practice` : ''), { task: task || '', lid, todo });
  const enWas = { attitude: 'summary', 'short-language': 'language' };   // the tasks these two lessons used to open: work done there still ticks
  const english = {
    topics: {
      0: Object.assign([
        tq('p1-overview', 'Paper 1 at a glance', 'comprehension', ['Read Paper 1 at a glance: the four questions, which text each uses, the time plan', 'Write your own 2-hour plan on a card and keep it for the mock', 'Do the lesson’s Check yourself (3 of 4 ticks this session)', 'Practise Q1 on the Practice Desk, timed: 25 minutes']),
        tq('p1-q1-retrieve', 'Q1: Give and Identify', 'comprehension', ['Read the Give and Identify lesson: method and model answer', 'Do Your turn: one point per mark, as short as it can be', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise Q1’s short parts on the Practice Desk, timed: about 1 minute a mark']),
        tq('p1-q1-ownwords', 'Q1: In your own words', 'comprehension', ['Read the In your own words lesson', 'Do Your turn: change every key word, keep the meaning exact', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise Q1 on the Practice Desk, timed: 1 to 2 minutes a mark']),
        tq('p1-q1-explain', 'Q1: Explain and suggest', 'comprehension', ['Read the Explain and suggest lesson: point, detail, explanation', 'Do Your turn: one developed point for each mark pair', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise Q1 on the Practice Desk, timed: 25 minutes for the whole question'])], { each: true }),
      1: Object.assign([
        tq('p1-q2a-summary', 'Q2(a): Summary', 'summary', ['Read the Q2(a) Summary lesson: select, group, own words', 'Do Your turn, then count your words', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full summary on the Practice Desk, timed: 20 minutes, 120 words or fewer']),
        tq('p1-q2b-attitude', 'Q2(b): Writer’s attitude', 'attitude', ['Read the Q2(b) Writer’s attitude lesson', 'Do Your turn: name the attitude precisely, then prove it', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise on the Practice Desk, timed: 7 minutes'])], { each: true }),
      2: Object.assign([
        tq('p1-q3abc-short', 'Q3(a)–(c): Short language questions', 'short-language', ['Read the Q3(a)–(c) lesson', 'Do Your turn: one precise meaning for each word, in context', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise on the Practice Desk, timed: 15 minutes']),
        tq('p1-q3d-effects', 'Q3(d): Writer’s effects', 'language', ['Read the Q3(d) Writer’s effects lesson: meaning, then effect', 'Do Your turn: three choices, each explained in context', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full Q3(d) on the Practice Desk, timed: 20 minutes, about 200–250 words'])], { each: true }),
      3: [tq('p1-q4-extended', 'Q4: Extended response', 'extended', ['Read the Q4 Extended response lesson: every bullet, in the right voice', 'Plan Your turn in 5 minutes: one line for each bullet, with details from the text', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full Q4 on the Practice Desk, timed: 30 minutes, about 250–300 words'])],
      4: Object.assign([
        tq('p2-overview', 'Paper 2 at a glance', 'directed', ['Read Paper 2 at a glance: Q1(a), Q1(b), the composition, the time plan', 'Write your own 2-hour plan on a card and keep it for the mock', 'Do the Check yourself (3 of 4 ticks this session)', 'Plan a directed writing answer on the Practice Desk: 10 minutes']),
        tq('p2-q1b-letter-speech', 'Q1(b): Letters and speeches', 'directed', ['Read the Letters and speeches lesson: audience, purpose, register', 'Do Your turn: an opening for each form', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full Q1(b) on the Practice Desk, timed: 45 minutes, about 250–350 words']),
        tq('p2-q1b-article-report', 'Q1(b): Articles and reports', 'directed', ['Read the Articles and reports lesson: headline, sections, recommendations', 'Do Your turn', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full Q1(b) on the Practice Desk, timed: 45 minutes, about 250–350 words'])], { each: true }),
      5: Object.assign([
        tq('p2-q1a', 'Q1(a): The reading question', 'evaluation', ['Read the Q1(a) lesson: answer exactly what is asked, briefly', 'Do Your turn', 'Do the Check yourself (3 of 4 ticks this session)', 'Practise on the Practice Desk, timed: 10 minutes']),
        tq('p2-q1b-evaluate', 'Q1(b): Evaluating ideas', 'evaluation', ['Read the Evaluating ideas lesson: weigh both texts, then decide', 'Do Your turn: a plan that takes ideas from both texts', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full evaluation on the Practice Desk, timed: 45 minutes'])], { each: true }),
      6: Object.assign([
        tq('p2-descriptive', 'Descriptive composition', 'descriptive', ['Read the Descriptive composition lesson: describe, don’t tell a story', 'Plan Your turn in 5 minutes: viewpoint, moment, a shape', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full description on the Practice Desk, timed: 55 minutes, about 350–450 words']),
        tq('p2-descriptive-craft', 'Building a description', 'descriptive', ['Read the Building a description lesson: paragraph by paragraph', 'Do Your turn: plan in 5 minutes, then write the opening', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full description on the Practice Desk, timed: 55 minutes'])], { each: true }),
      7: Object.assign([
        tq('p2-narrative', 'Narrative composition', 'narrative', ['Read the Narrative composition lesson: one key moment, a small cast', 'Plan Your turn in 5 minutes: opening, problem, turning point, ending', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full story on the Practice Desk, timed: 55 minutes, about 350–450 words']),
        tq('p2-narrative-craft', 'Openings, tension and endings', 'narrative', ['Read the Openings, tension and endings lesson', 'Do Your turn: two openings, then pick the stronger', 'Do the Check yourself (3 of 4 ticks this session)', 'Write a full story on the Practice Desk, timed: 55 minutes'])], { each: true }),
      8: Object.assign([
        tq('spag-punctuation', 'Punctuation', '', ['Read the Punctuation lesson and fix its passage yourself first', 'Do the Check yourself (3 of 4 ticks this session)', 'Proofread your last Practice Desk answer for comma splices and apostrophes', 'Write your three most common slips in the Mistake notebook']),
        tq('spag-sentences', 'Sentences and words', '', ['Read the Sentences and words lesson', 'Do Your turn: rewrite the flat paragraph', 'Do the Check yourself (3 of 4 ticks this session)', 'Rewrite one paragraph of an old answer with varied sentences and sharper words'])], { each: true }),
    },
    // past papers: the Language Studio's own mock papers, sat timed
    papers: { 'Paper 1 (reading)': `${EN}#paper-mocks`, 'Paper 2 (directed writing and composition)': `${EN}#paper-mocks` },
    need: 1, unit: 'lesson or task done', whole: true,
    count: (pages, since) => pages.filter((x) => { try {
      if (x.lid && num(obj(obj(J(`${enKey}technique`)).done)[x.lid]) > (num(since) || 0)) return true;
      if (!x.task) return false;
      // the task linked, or any other marked since then for the same question part (their ids start the same: summary, summary-garden …)
      if (Object.entries(obj(J(`${enKey}desk-marks`))).some(([k, v]) => k.startsWith(x.task + '-') && num(((v || [])[v.length - 1] || [])[2]) > (num(since) || 0))) return true;
      return [x.task, enWas[x.task]].some((t) => t && (localStorage.getItem(`${enKey}review:${t}`) === '1' || num(obj(J(`${enKey}submitted:${t}`)).submittedAt) > 0));
    } catch { return false; } }).length,
  };

  /* ---------- English Literature: the English Study Desk, a short quiz per skill or set text ---------- */
  const LIT = 'english-study-desk/index.html?from=planner#';
  const lit = (notes, quiz) => pg('', LIT + notes, quiz ? LIT + quiz : '');
  // the set poems GIS studies (Volume 1), one poem per session in turn (`each`): its review and its lesson
  // (whose Check yourself ticks the session), then for language and form its lesson and the Volume 1 quiz
  const POEMS = ['Song: Love Armed', 'A Different History', 'The Chimney-Sweeper', 'Where I Come From', 'Report to Wordsworth', 'Lament', 'The Cockroach', 'Follower', 'Storyteller', 'Before the Sun', 'A Married State', 'from An Essay on Man', 'Carpet-weavers, Morocco', 'Sonnet 18', 'Hunting Snake'];
  // `title` names what a session is for: "Revise The Cockroach" (planner-go.js; it becomes the session's heading)
  const poems = (notes, quiz, title) => Object.assign(POEMS.map((name, n) => Object.assign(pg(name, LIT + notes(n), LIT + quiz(n)), { part: [`literature:0.${n}`] })), { each: true, title });
  // "Chapter 4", "Chapter 5", "Chapter 6" -> "chapters 4 to 6"; "Chapter 4", "Chapter 9" -> "chapters 4 and 9"
  const chapterList = (n) => { const k = n.map((x) => +String(x).replace(/\D/g, '')).filter(Boolean); return k.length === 1 ? `chapter ${k[0]}` : k.length > 2 && k.every((v, i) => !i || v === k[i - 1] + 1) ? `chapters ${k[0]} to ${k[k.length - 1]}` : `chapters ${k.slice(0, -1).join(', ')} and ${k[k.length - 1]}`; };
  // Hullabaloo, run through in order: three chapters a session (the last session takes 22 to 25), each chapter's
  // lesson ticking the session; key passages and quotations go part by part, then the passage question
  const chapters = () => Object.assign(Array.from({ length: 25 }, (_, i) => Object.assign(pg(`Chapter ${i + 1}`, `${LIT}l/hbc-${i + 1}`), { group: `ch${Math.min(7, Math.floor(i / 3))}`, part: [`literature:2.${i}`] })), { each: true, title: (n) => `Revise Hullabaloo ${chapterList(n)}` });
  // the chapters each part covers (for the topic checklist)
  const SPAN = [[1, 5], [6, 11], [12, 17], [18, 21], [22, 25], [1, 25]];
  const parts = () => Object.assign(['Chapters 1–5', 'Chapters 6–11', 'Chapters 12–17', 'Chapters 18–21', 'Chapters 22–25', 'The passage question'].map((name, n) => Object.assign(pg(name, `${LIT}l/${n < 5 ? `hb-${n + 1}` : 'hb-passage'}`, `${LIT}quotes/hullabaloo`), { part: Array.from({ length: SPAN[n][1] - SPAN[n][0] + 1 }, (_, k) => `literature:2.${SPAN[n][0] + k - 1}`) })), { each: true, title: (n) => (n[0] === 'The passage question' ? 'Practise the Hullabaloo passage question' : `Hullabaloo ${n[0].toLowerCase()}: key passages and quotations`) });
  const literature = {
    topics: { 0: poems((n) => `poems/v1-${n}`, (n) => `l/v1-${n}`, (n) => `Revise ${n.join(' and ')}`), 1: poems((n) => `l/v1-${n}`, () => 'mcq/volume-1', (n) => `${n.join(' and ')}: language and form`), 2: chapters(), 3: parts(), 4: [lit('t/mds', 'mcq/midsummer')], 5: [lit('l/stagecraft', 'practice/drama')], 6: [lit('l/context-intent', 'practice/reading')], 7: [lit('t/unseen', 'practice/unseen')], 8: [lit('t/essays', 'practice/writing')] },
    need: 1, unit: 'quiz checked', quiet: [3],   // topic 3's quotation practice saves nothing
    count: () => num(obj(obj(J('english-study-desk-v1')).activity).quizSubmissions),
  };

  /* ---------- Biology: the topic page, then exam practice on that topic ---------- */
  const BI = 'subjects/biology/index.html#';
  const bi = (n) => { const t = `t${String(n).padStart(2, '0')}`; return Object.assign(pg('', BI + t, `${BI}practice`), { t, qset: ['bio.pr', JSON.stringify({ topic: t, type: 'sq' })], cards: `${BI}flashcards`, cset: ['bio.fcstart', JSON.stringify(t)] }); };
  const biology = {
    topics: Object.assign(each(Array.from({ length: 21 }, (_, i) => i + 1), (n) => [bi(n)]), { 21: [pg('', `${BI}practicals`, null), pg('Biology Lab', `${BI}lab`, null)] }),
    need: 10, unit: 'questions', quiet: [21],   // the practicals pages have no score to read
    count: (pages, since) => { const m = obj(J('bio.practice')); return pages.reduce((n, x) => n + Object.keys(m).filter((id) => id.includes(`-${x.t}-`) && num(obj(m[id]).at) > since).length, 0); },
  };

  /* ---------- Chemistry (Quilio): lecture pages with "Check yourself" under the notes, and practice sets ---------- */
  const CH = 'subjects/chemistry/index.html?from=planner#';
  // how many questions each lecture page has
  const CHQ = { '1-1': 7, '1-2': 6, '2-1': 5, '2-2': 7, '2-3': 7, '2-4': 7, '2-5': 7, '2-6': 7, '2-7': 6, '3-1': 8, '3-2': 7, '3-3': 10, '4-1': 8, '4-2': 5, '5-1': 8, '6-1': 5, '6-2': 8, '6-3': 7, '6-4': 7, '7-1': 8, '7-2': 5, '7-3': 7, '8-1': 7, '8-2': 6, '8-3': 6, '8-4': 5, '8-5': 5, '9-1': 5, '9-2': 5, '9-3': 6, '9-4': 7, '9-5': 7, '9-6': 7, '10-1': 7, '10-2': 6, '10-3': 8, '11-1': 7, '11-2': 7, '11-3': 7, '11-4': 7, '11-5': 8, '11-6': 7, '11-7': 7, '11-8': 9, '12-1': 7, '12-2': 7, '12-3': 7, '12-4': 7, '12-5': 10 };
  const chT = (n, lecs) => Object.assign(pg('', `${CH}igcse-t${n}`, `${CH}practice-sets/igcse-t${n}`), { lecs: Array.from({ length: lecs }, (_, i) => `${n}-${i + 1}`), sets: `igcse-t${n}/`, video: `${CH}video/igcse-t${n}` });   // a whole topic
  const chL = (id, name) => Object.assign(pg(name || '', `${CH}ci-${id}`), { lecs: [id], video: `${CH}video/igcse-t${id.split('-')[0]}` });   // one lecture
  const chemistry = {
    topics: {
      0: [chT(1, 2)], 1: [chT(2, 7)], 2: [chL('3-1', 'Formulae'), chL('3-2', 'Relative masses')], 3: [chL('3-3')], 4: [chT(4, 2)], 5: [chT(5, 1)], 6: [chL('6-1', 'Physical and chemical changes'), chL('6-2', 'Rate of reaction')],
      7: [chL('6-3', 'Reversible reactions and equilibrium'), chL('6-4', 'Redox')], 8: [chL('7-1', 'Acids and bases'), chL('7-2', 'Oxides')], 9: [chL('7-3')], 10: [chT(8, 5)],
      11: [chL('9-1', 'Properties of metals'), chL('9-2', 'Uses of metals'), chL('9-3', 'Alloys'), chL('9-4', 'Reactivity series'), chL('9-5', 'Corrosion')], 12: [chL('9-6')], 13: [chT(10, 3)],
      14: [chL('11-1', 'Formulae and functional groups'), chL('11-2', 'Naming organic compounds'), chL('11-3', 'Fuels'), chL('11-4', 'Alkanes'), chL('11-5', 'Alkenes')],
      15: [chL('11-6', 'Alcohols'), chL('11-7', 'Carboxylic acids'), chL('11-8', 'Polymers')], 16: [chT(12, 5)],
    },
    need: (pages) => Math.min(10, sum(pages.flatMap((x) => x.lecs.map((id) => CHQ[id])))), unit: 'questions', deck: `${CH}flashcards`,
    // questions answered on the lecture pages since the link was opened, and ten for each practice set finished
    count: (pages, since) => {
      const L = obj(obj(J('gc.rec')).L), S = obj(J('qps.done'));
      return pages.reduce((n, x) => n + sum(x.lecs.map((id) => Object.values(obj(obj(L[`ci-${id}`]).q)).filter((v) => Array.isArray(v) && num(v[2]) > since).length))
        + (x.sets ? Object.keys(S).filter((k) => k.startsWith(x.sets) && num(obj(S[k]).at) > since).length * 10 : 0), 0);
    },
  };

  /* ---------- Physics (Twistor): one page per topic; the site remembers which pane to open ---------- */
  const PH = 'subjects/physics/index.html?from=planner#t-gcse-';
  const ph = (id, name) => Object.assign(pg(name || '', PH + id, PH + id), { id: `gcse-${id}`, nset: ['wl-pane', 'notes'], qset: ['wl-pane', 'practice'], cards: `subjects/physics/index.html?from=planner#cards-gcse-${id}` });
  const physics = {
    topics: {
      0: [ph('measurement')], 1: [ph('suvat')], 2: [ph('mass-weight')], 3: [ph('forces', 'Forces and Hooke’s law'), ph('moments', 'Moments')], 4: [ph('newton')],
      5: [ph('energy', 'Energy'), ph('work-power', 'Work and power'), ph('resources', 'Energy resources')], 6: [ph('pressure')], 7: [ph('particles')],
      8: [ph('expansion', 'Thermal expansion'), ph('shc', 'Specific heat capacity')], 9: [ph('heat-transfer')], 10: [ph('waves')], 11: [ph('reflection-refraction', 'Reflection and refraction'), ph('lenses', 'Lenses')],
      12: [ph('em-spectrum')], 13: [ph('sound')], 14: [Object.assign(ph('magnets'), { few: 3, cards: '' })],
      15: [ph('static', 'Charge and fields'), ph('current-pd', 'Current and p.d.'), ph('circuits', 'Resistance'), ph('power-cost', 'Energy, power and cost')], 16: [ph('series-parallel')], 17: [ph('safety')],
      18: [ph('induction', 'Induction'), ph('electromagnets', 'Magnetic effect of a current'), ph('magnetism', 'Force on a conductor'), ph('motor', 'The d.c. motor'), ph('transformer', 'The transformer')],
      19: [ph('atom')], 20: [ph('radiation', 'Detecting radiation'), ph('radioactivity', 'Decay and half-life')], 21: [ph('earth-moon', 'The Earth and Moon'), ph('solar-system', 'The Solar System')], 22: [ph('stars', 'Stars'), ph('orbits', 'The Universe')],
    },
    need: (pages) => pages[0].few || 6, unit: 'questions',
    // the site keeps one result per question, so this counts questions tried for the first time
    count: (pages) => { const p = obj(obj(J('wl-learn')).p); return sum(pages.map((x) => Object.keys(obj(p[x.id])).length)); },
  };

  /* ---------- Computer Science: a lesson and a practice round per syllabus section ---------- */
  const CS = 'subjects/igcse-cs/index.html?from=planner#/topic/';
  const cs = (t, sub, from, to, name) => Object.assign(pg(name || '', `${CS}${t}/learn/${sub}`, `${CS}${t}/practice/${sub}`), { keys: Array.from({ length: to - from + 1 }, (_, i) => `${t}:${from + i}`), cards: `${CS}${t}/cards` });
  const csAll = (t, to) => Object.assign(pg('', `${CS}${t}/learn/${t}.1`, `${CS}${t}/practice/all`), { keys: Array.from({ length: to + 1 }, (_, i) => `${t}:${i}`), cards: `${CS}${t}/cards` });
  const computing = {
    topics: {
      0: [cs(1, '1.1', 0, 9)], 1: [cs(1, '1.2', 10, 16, 'Text, sound and images'), cs(1, '1.3', 17, 24, 'Storage and compression')], 2: [csAll(2, 23)], 3: [cs(3, '3.1', 0, 7)],
      4: [cs(3, '3.2', 8, 14, 'Input and output devices'), cs(3, '3.3', 15, 20, 'Data storage'), cs(3, '3.4', 21, 25, 'Network hardware')], 5: [csAll(4, 21)], 6: [csAll(5, 24)], 7: [csAll(6, 22)],
      8: [cs(7, '7.1', 0, 3, 'Program development life cycle'), cs(7, '7.2', 4, 7, 'Decomposition, flowcharts and pseudocode')], 9: [cs(7, '7.3', 8, 11)],
      10: [cs(7, '7.4', 12, 15, 'Validation and verification'), cs(7, '7.5', 16, 18, 'Test data')], 11: [cs(7, '7.6', 19, 22, 'Trace tables'), cs(7, '7.7', 23, 25, 'Finding errors')],
      12: [cs(8, '8.1a', 0, 3, 'Variables and data types'), cs(8, '8.1b', 4, 8, 'Selection and iteration')], 13: [cs(8, '8.1c', 9, 13, 'String handling and library routines'), cs(8, '8.1d', 14, 17, 'Procedures and functions'), cs(8, '8.2', 18, 21, 'Arrays'), cs(8, '8.3', 22, 25, 'File handling')],
      14: [csAll(9, 22)], 15: [csAll(10, 23)],
    },
    need: (pages) => Math.min(5, sum(pages.map((x) => x.keys.length))), unit: 'right first time',
    // the site only saves a question answered correctly at the first try
    count: (pages) => { const m = obj(obj(J('fresh:igcse-cs:v1')).mcq); return sum(pages.map((x) => x.keys.filter((k) => m[k]).length)); },
  };

  /* ---------- Design & Technology: every multiple-choice question of the lesson ---------- */
  const DT = 'subjects/design-and-technology/index.html#';
  // the question ids of each lesson, as in the site's content files
  const DTQ = { 'des-safety-inclusive': 'des-si-1 des-si-2 des-si-3 des-si-4 des-si-5 des-si-6 des-safety-inclusive-m7 des-safety-inclusive-m8', 'des-society': 'des-so-1 des-so-2 des-so-3 des-so-4 des-so-5 des-so-6 des-society-m7 des-society-m8', 'des-planning': 'des-pl-1 des-pl-2 des-pl-3 des-pl-4 des-pl-5 des-pl-6 des-pl-7 des-pl-8', 'des-project': 'des-pj-1 des-pj-2 des-pj-3 des-pj-4 des-pj-5 des-pj-6 des-pj-7 des-pj-8', 'mak-shaping': 'mak-shp-1 mak-shp-2 mak-shp-3 mak-shp-4 mak-shp-5 mak-shp-6 mak-shaping-m7 mak-shaping-m8', 'mak-industry': 'mak-ind-1 mak-ind-2 mak-ind-3 mak-ind-4 mak-ind-5 mak-ind-6 mak-ind-7 mak-ind-8', 'mak-analysis': 'mak-pa-1 mak-pa-2 mak-pa-3 mak-pa-4 mak-pa-5 mak-pa-6 mak-pa-7 mak-pa-8', 'mat-properties': 'mat-pr-1 mat-pr-2 mat-pr-3 mat-pr-4 mat-pr-5 mat-pr-6 mat-pr-7 mat-properties-m8', 'mat-testing': 'mat-ts-1 mat-ts-2 mat-ts-3 mat-ts-4 mat-ts-5 mat-ts-6 mat-testing-m7 mat-testing-m8', 'mat-forms': 'mat-fm-1 mat-fm-2 mat-fm-3 mat-fm-4 mat-fm-5 mat-fm-6 mat-fm-7 mat-forms-m8', 'mat-sustain': 'mat-su-1 mat-su-2 mat-su-3 mat-su-4 mat-su-5 mat-su-6 mat-su-7 mat-sustain-m8', 'des-process-brief': 'des-pb-1 des-pb-2 des-pb-3 des-pb-4 des-pb-5 des-pb-6 des-process-brief-m7 des-process-brief-m8', 'des-spec': 'des-sp-1 des-sp-2 des-sp-3 des-sp-4 des-sp-5 des-sp-6 des-spec-m7 des-spec-m8', 'des-research': 'des-rs-1 des-rs-2 des-rs-3 des-rs-4 des-rs-5 des-rs-6 des-research-m7 des-research-m8', 'des-ideas': 'des-id-1 des-id-2 des-id-3 des-id-4 des-id-5 des-id-6 des-id-7 des-id-8', 'des-develop': 'des-dv-1 des-dv-2 des-dv-3 des-dv-4 des-dv-5 des-dv-6 des-dv-7 des-dv-8', 'des-sketching': 'des-sk-1 des-sk-2 des-sk-3 des-sk-4 des-sk-5 des-sk-6 des-sk-7 des-sk-8', 'des-ortho': 'des-or-1 des-or-2 des-or-3 des-or-4 des-or-5 des-or-6 des-or-7 des-or-8 des-or-9', 'des-exploded-cad': 'des-ex-1 des-ex-2 des-ex-3 des-ex-4 des-ex-5 des-ex-6 des-ex-7 des-ex-8', 'des-anthro': 'des-an-1 des-an-2 des-an-3 des-an-4 des-an-5 des-an-7 des-an-6 des-anthro-m8', 'des-evaluate': 'des-ev-1 des-ev-2 des-ev-3 des-ev-4 des-ev-5 des-ev-6 des-ev-7 des-ev-8', 'des-sustain': 'des-su-1 des-su-2 des-su-3 des-su-4 des-su-5 des-su-6 des-su-7 des-su-8', 'des-aesthetics': 'des-ae-1 des-ae-2 des-ae-3 des-ae-4 des-ae-5 des-ae-6 des-aesthetics-m7 des-aesthetics-m8', 'mat-timber': 'mat-tb-1 mat-tb-2 mat-tb-3 mat-tb-4 mat-tb-5 mat-tb-6 mat-tb-7 mat-timber-m8', 'mat-hardwoods': 'mat-hw-1 mat-hw-2 mat-hw-3 mat-hw-4 mat-hw-5 mat-hw-6 mat-hw-7 mat-hardwoods-m8', 'mat-softwoods': 'mat-sw-1 mat-sw-2 mat-sw-3 mat-sw-4 mat-sw-5 mat-sw-6 mat-softwoods-m7 mat-softwoods-m8', 'mat-boards': 'mat-bd-1 mat-bd-2 mat-bd-3 mat-bd-4 mat-bd-5 mat-bd-6 mat-bd-7 mat-bd-8', 'mat-ferrous': 'mat-fe-1 mat-fe-2 mat-fe-3 mat-fe-4 mat-fe-5 mat-fe-6 mat-fe-7 mat-fe-8', 'mat-nonferrous': 'mat-nf-1 mat-nf-2 mat-nf-3 mat-nf-4 mat-nf-5 mat-nf-6 mat-nf-7 mat-nf-8', 'mat-thermo': 'mat-tp-1 mat-tp-2 mat-tp-3 mat-tp-4 mat-tp-5 mat-tp-6 mat-tp-7 mat-tp-8', 'mat-thermoset': 'mat-ts2-1 mat-ts2-2 mat-ts2-3 mat-ts2-4 mat-ts2-5 mat-ts2-6 mat-ts2-7 mat-ts2-8', 'mat-composites': 'mat-cp-1 mat-cp-2 mat-cp-3 mat-cp-4 mat-cp-5 mat-cp-6 mat-cp-7 mat-cp-8', 'mat-smart': 'mat-sm-1 mat-sm-2 mat-sm-3 mat-sm-4 mat-sm-5 mat-sm-6 mat-sm-7 mat-sm-8', 'mat-heat': 'mat-ht-1 mat-ht-2 mat-ht-3 mat-ht-4 mat-ht-5 mat-ht-6 mat-ht-7 mat-ht-8 mat-ht-9', 'mak-marking': 'mak-mark-1 mak-mark-2 mak-mark-3 mak-mark-4 mak-mark-5 mak-mark-6 mak-mark-7 mak-marking-m8', 'mak-cutting': 'mak-cut-1 mak-cut-2 mak-cut-3 mak-cut-4 mak-cut-5 mak-cut-6 mak-cut-7 mak-cutting-m8', 'mak-drill-turn': 'mak-dt-1 mak-dt-2 mak-dt-3 mak-dt-4 mak-dt-5 mak-dt-6 mak-dt-7 mak-dt-8', 'mak-forming': 'mak-frm-1 mak-frm-2 mak-frm-3 mak-frm-4 mak-frm-5 mak-frm-6 mak-frm-7 mak-frm-8', 'mak-casting': 'mak-cst-1 mak-cst-2 mak-cst-3 mak-cst-4 mak-cst-5 mak-cst-6 mak-cst-7 mak-casting-m8', 'mak-moulding': 'mak-mld-1 mak-mld-2 mak-mld-3 mak-mld-4 mak-mld-5 mak-mld-6 mak-mld-7 mak-moulding-m8', 'mak-joints': 'mak-jnt-1 mak-jnt-2 mak-jnt-3 mak-jnt-4 mak-jnt-5 mak-jnt-6 mak-jnt-7 mak-jnt-8', 'mak-components': 'mak-cmp-1 mak-cmp-2 mak-cmp-3 mak-cmp-4 mak-cmp-5 mak-cmp-6 mak-cmp-7 mak-cmp-8 mak-cmp-9', 'mak-heat-joining': 'mak-hj-1 mak-hj-2 mak-hj-3 mak-hj-4 mak-hj-5 mak-hj-6 mak-hj-7 mak-hj-8', 'mak-adhesives': 'mak-adh-1 mak-adh-2 mak-adh-3 mak-adh-4 mak-adh-5 mak-adh-6 mak-adh-7 mak-adhesives-m8', 'mak-finish-wood': 'mak-fw-1 mak-fw-2 mak-fw-3 mak-fw-4 mak-fw-5 mak-fw-6 mak-fw-7 mak-fw-8', 'mak-finish-metal': 'mak-fm-1 mak-fm-2 mak-fm-3 mak-fm-4 mak-fm-5 mak-fm-6 mak-fm-7 mak-fm-8', 'mak-technology': 'mak-tec-1 mak-tec-2 mak-tec-3 mak-tec-4 mak-tec-5 mak-tec-6 mak-tec-7 mak-tec-8 mak-tec-9', 'mak-safety': 'mak-saf-1 mak-saf-2 mak-saf-3 mak-saf-4 mak-saf-5 mak-saf-6 mak-saf-7 mak-saf-8', 'mak-production': 'mak-prd-1 mak-prd-2 mak-prd-3 mak-prd-4 mak-prd-5 mak-prd-6 mak-prd-7 mak-prd-8' };
  const dt = (id, name) => Object.assign(pg(name || '', DT + id), { ids: (DTQ[id] || '').split(' ').filter(Boolean), cards: `${DT}revise/cards/${{ des: 'design', mat: 'materials', mak: 'making' }[id.slice(0, 3)]}` });
  const design = {
    topics: {
      0: [dt('des-process-brief')], 1: [dt('des-spec')], 2: [dt('des-research', 'Research'), dt('mak-analysis', 'Product analysis')], 3: [dt('des-ideas')], 4: [dt('des-develop')], 5: [dt('des-sketching')],
      6: [dt('des-ortho', 'Orthographic projection'), dt('des-exploded-cad', 'Exploded views and CAD')], 7: [dt('des-anthro', 'Ergonomics and anthropometrics'), dt('des-safety-inclusive', 'Safety and inclusive design')], 8: [dt('des-evaluate')],
      9: [dt('des-sustain', 'Sustainability and the 6Rs'), dt('des-aesthetics', 'Aesthetics and function'), dt('des-society', 'Society, culture, law and markets'), dt('mat-sustain', 'Materials and the environment')],
      10: [dt('mat-timber', 'Timber'), dt('mat-hardwoods', 'Hardwoods'), dt('mat-softwoods', 'Softwoods'), dt('mat-boards', 'Manufactured boards')],
      11: [dt('mat-ferrous', 'Ferrous metals'), dt('mat-nonferrous', 'Non-ferrous metals and alloys')],
      12: [dt('mat-thermo', 'Thermoplastics'), dt('mat-thermoset', 'Thermosetting polymers')],
      13: [dt('mat-composites', 'Composites'), dt('mat-smart', 'Smart and modern materials')], 14: [dt('mat-heat')], 15: [dt('mak-marking')],
      16: [dt('mak-cutting', 'Holding and cutting'), dt('mak-shaping', 'Shaping and smoothing'), dt('mak-drill-turn', 'Drilling and turning')],
      17: [dt('mak-forming', 'Bending and forming'), dt('mak-casting', 'Casting'), dt('mak-moulding', 'Moulding')],
      18: [dt('mak-joints', 'Wood joints'), dt('mak-components', 'Fittings and fasteners')],
      19: [dt('mak-heat-joining', 'Soldering, brazing and welding'), dt('mak-adhesives', 'Adhesives')],
      20: [dt('mak-finish-wood', 'Finishing woods'), dt('mak-finish-metal', 'Finishing metals and plastics')],
      21: [dt('mak-technology')], 22: [dt('mak-safety')], 23: [dt('mak-production', 'Scales of production'), dt('mak-industry', 'Commercial manufacture')],
      24: [dt('des-project', 'The design project'), dt('des-planning', 'Working drawings and planning')],
      25: [dt('mat-properties', 'Properties of materials'), dt('mat-testing', 'Testing and choosing materials'), dt('mat-forms', 'Stock forms and sizes')],
    },
    need: (pages) => sum(pages.map((x) => x.ids.length)), unit: 'questions',
    // a question counts once it has been answered after the link was opened
    count: (pages, since) => { const m = obj(J('dt.mcq')); return pages.reduce((n, x) => n + x.ids.filter((id) => num(obj(m[id]).last) > since).length, 0); },
  };

  /* ---------- Geography: one lesson per section of the new syllabus (0460, 2027–2029), at #s<topic>-<section> on the Geography site;
     ticks from the questions answered in its lessons (geo.q) and the v1 site's quick questions (geo-q, by section) ---------- */
  const GE = 'subjects/geography/index.html?from=planner#';
  const ge = (...refs) => refs.map((r) => Object.assign(pg(refs.length > 1 ? `Section ${r}` : '', `${GE}s${r.replace('.', '-')}`), { ref: r, id: `s${r.replace('.', '-')}` }));
  // Paper 4 (#f<n>-<m>) and Skills (#k<n>-<m>) lessons, by their own ids
  const gx = (...ids) => ids.map((id) => Object.assign(pg(ids.length > 1 ? `Lesson ${id.slice(1).replace('-', '.')}` : '', GE + id), { id }));
  const sec = (t, n) => ge(...Array.from({ length: n }, (_, i) => `${t}.${i + 1}`));
  const geography = {
    // topics 0–22 are the old syllabus (gone in revision-data.js): kept linked for saved plans
    topics: { 0: ge('6.1'), 1: ge('6.3'), 2: ge('6.2'), 5: ge('7.2'), 6: ge('7.1', '7.3'), 7: ge('4.1', '4.2', '4.3', '4.4'), 8: ge('1.1', '1.2', '1.3'), 9: ge('2.1', '2.2', '2.3'),
      11: ge('3.1', '3.2', '3.3', '3.4'), 12: ge('8.1', '8.2', '8.3'), 13: ge('10.1', '10.2', '10.3'), 14: ge('9.1', '9.2'), 15: ge('9.3'), 16: ge('10.4', '10.5', '10.6'), 22: ge('5.1', '5.2', '5.3'),
      // the 2027–2029 syllabus, topic by topic
      23: sec(1, 3), 24: sec(2, 3), 25: sec(3, 4), 26: sec(4, 4), 27: sec(5, 3), 28: sec(6, 3), 29: sec(7, 3), 30: sec(8, 3), 31: sec(9, 3), 32: sec(10, 6),
      33: gx('f1-1', 'f1-2', 'f2-1', 'f2-2', 'f2-3', 'f2-4', 'f2-5', 'f2-6', 'f2-7', 'f3-1', 'f3-2', 'f3-3'), 34: gx('k1-1', 'k1-2', 'k1-3', 'k1-4', 'k2-1', 'k2-2', 'k3-1', 'k3-2', 'k4-1') },
    need: 3, unit: 'questions',
    count: (pages) => { const q = obj(J('geo.q')), v1 = obj(J('geo-q')), n = (x) => (Array.isArray(x) ? x.length : 0); return sum(pages.map((x) => n(q[x.id]) + (x.ref ? n(v1[x.ref]) : 0))); },
  };

  /* ---------- History: notes and a quiz for each key question ---------- */
  const HI = 'subjects/history.html?from=planner#';
  const hi = (notes, quiz, lesson) => Object.assign(pg('', HI + notes, quiz ? `${HI}history-quiz/${quiz}${lesson ? `/section-${lesson}` : ''}` : ''), { q: quiz || '', cards: quiz ? `${HI}history-flashcards/${quiz}` : '' });
  const history = {
    topics: Object.assign(each(['versailles', 'league', 'outbreak-1939', 'cold-war', 'containment', 'eastern-europe'], (id) => [hi(`history-topic-${id}`, id)]), {
      6: [hi('history-topic-germany/section-1', 'germany', 1)], 7: [hi('history-topic-germany/section-2', 'germany', 2)], 8: [hi('history-topic-germany/section-3', 'germany', 3)], 9: [hi('history-topic-germany/section-4', 'germany', 4)],
      10: [pg('', `${HI}topic-2`, `${HI}history-source-skills`)], 11: [pg('Causes', `${HI}topic-1`, `${HI}history-paper-1`), pg('Reaching a judgement', `${HI}topic-3`, null)],
    }),
    need: 10, unit: 'questions', quiet: [10, 11],   // the two skills topics are written answers
    count: (pages) => { const s = obj(obj(J('fresh.history.0470.v1')).quizStats); return sum(pages.map((x) => obj(s[x.q]).attempted)); },
  };

  /* ---------- Drama: lessons at #<id>, each ending in Check yourself; ticks from the questions answered there (dr.q, lesson -> questions) ---------- */
  const DR = 'subjects/drama/index.html?from=planner#';
  const dr = (...ids) => ids.map((id) => Object.assign(pg(DRAMA[id], DR + id), { id }));
  const DRAMA = { 'e1-1': 'Structure and plot', 'e1-2': 'Characterisation and role', 'e1-3': 'Dialogue', 'e2-1': 'Physicality', 'e2-2': 'Pacing', 'e2-3': 'Contrast and dynamics', 'e2-4': 'Tension', 'e2-5': 'Proxemics', 'e3-1': 'Styles and genres', 'e3-2': 'Choices and constraints',
    'p1-1': 'Vocal skills', 'p1-2': 'Movement, gesture and face', 'p2-1': 'Creating a role', 'p2-2': 'Sustaining a role', 'p2-3': 'Engaging an audience', 'p3-1': 'Solo and group performance', 'p3-2': 'Improving through rehearsal',
    'd1-1': 'Types of staging', 'd1-2': 'Set design', 'd1-3': 'Props', 'd2-1': 'Costume, make-up and hair', 'd2-2': 'Lighting', 'd2-3': 'Sound', 's1-1': 'Bringing the script alive', 's1-2': 'Interpretation and vision', 's2-1': 'Preparing the extracts', 's2-2': 'Design in performance',
    'v1-1': 'What devised drama is', 'v1-2': 'Styles as stimuli', 'v1-3': 'Issues, music, images and stories', 'v2-1': 'Intention, scenario and structure', 'v2-2': 'Characters, dialogue and design', 'v2-3': 'Evaluating your piece', 'x1-1': 'The paper and its timing', 'x1-2': 'Section A', 'x1-3': 'Section B', 'x1-4': 'Section C',
    'x2-1': 'Individual performance', 'x2-2': 'Group performance', 'x2-3': 'Group devised piece' };
  const drama = {
    topics: { 0: dr('s2-1', 'e1-1', 'e1-2', 'e1-3'), 1: dr('p1-1', 'p1-2', 'p2-1', 'p2-2', 'p2-3', 'e2-1'), 2: dr('s1-1', 's1-2', 'd1-1', 'e2-2', 'e2-3', 'e2-4', 'e2-5'), 3: dr('d1-2', 'd1-3', 'd2-1', 'd2-2', 'd2-3', 's2-2'),
      4: dr('v1-1', 'v1-2', 'v1-3', 'v2-1', 'v2-2', 'e3-1', 'e3-2'), 5: dr('v2-3'), 6: dr('x1-1', 'x1-2', 'x1-3', 'x1-4'), 7: dr('x2-1', 'p3-1'), 8: dr('x2-2', 'p3-2'), 9: dr('x2-3') },
    need: 3, unit: 'questions',
    count: (pages) => { const q = obj(J('dr.q')); return sum(pages.map((x) => (Array.isArray(q[x.id]) ? q[x.id].length : 0))); },
  };

  /* ---------- The course kit's sites (French, Spanish, Malay, English as a Second Language, Art & Design, Photography): lessons at #<id>, each ending in
     Check yourself; ticks from the questions answered there (<ns>.q, lesson -> questions). '#words' and '#mock/…' are pages, not lessons. ---------- */
  const PAGE = { words: 'All the words', 'mock/p1': 'Practice paper', 'mock/p2': 'Practice paper', 'mock/p3': 'Practice paper', 'mock/p4': 'Practice paper' };
  const kit = (site, ns, names, topics) => ({
    topics: each(topics, (ids) => ids.split(' ').map((id) => (id[0] === '#' ? pg(PAGE[id.slice(1)], `subjects/${site}/index.html?from=planner${id}`, null) : Object.assign(pg(names[id], `subjects/${site}/index.html?from=planner#${id}`), { id })))),
    need: 3, unit: 'questions',
    count: (pages) => { const q = obj(J(`${ns}.q`)); return sum(pages.map((x) => (x.id && Array.isArray(q[x.id]) ? q[x.id].length : 0))); },
  });
  const french = kit('french', 'fr', { 'g1-1': 'Reading French aloud', 'g1-2': 'The, a, some and gender', 'g1-3': 'Adjectives that agree', 'g1-4': 'My, this and mine', 'g1-5': 'Comparing things', 'g2-1': 'Regular verbs', 'g2-2': 'Être, avoir, aller, faire', 'g2-3': 'Can, must, want, know', 'g2-4': 'Reflexive verbs', 'g2-5': 'Saying no, never, nothing', 'g2-6': 'Asking questions', 'g3-1': 'The perfect with avoir', 'g3-2': 'The perfect with être', 'g3-3': 'The imperfect', 'g3-4': 'Two ways to say the future', 'g3-5': 'The conditional', 'g3-6': 'Patterns that impress', 'g4-1': 'Him, it, there, some', 'g4-2': 'Qui, que and linking words', 'g4-3': 'Numbers, time and place', 'g4-4': 'Commands, passive, subjunctive', 't1-1': 'Time and daily routine', 't1-2': 'Food and restaurants', 't1-3': 'Body and health', 't1-4': 'Travel and holidays', 't2-1': 'Family and friends', 't2-2': 'House and home', 't2-3': 'Clothes and colours', 't2-4': 'Free time', 't3-1': 'Town and country', 't3-2': 'Weather and the environment', 't3-3': 'Phones and media', 't3-4': 'Shopping and materials', 't4-1': 'School', 't4-2': 'Jobs and plans', 't5-1': 'Countries and languages', 't5-2': 'Festivals and customs', 'x1-1': 'Paper 1: Listening', 'x1-2': 'Paper 2: Reading', 'x1-3': 'Paper 3: Role play', 'x1-4': 'Paper 3: Conversations', 'x1-5': 'Paper 4: Writing' },
    { 0: 't1-1 t1-2 t1-3 t1-4', 1: 't2-1 t2-2 t2-3 t2-4', 2: 't3-1 t3-2 t3-3 t3-4', 3: 't4-1 t4-2', 4: 't5-1 t5-2', 5: 'g4-3 #words', 6: 'g1-1 g1-2 g1-3 g1-4 g1-5 g2-1 g2-2 g2-3 g2-4 g2-5 g2-6 g3-1 g3-2 g3-3 g3-4 g3-5 g3-6 g4-1 g4-2 g4-4', 7: 'x1-1 #mock/p1', 8: 'x1-2 #mock/p2', 9: 'x1-5 #mock/p4', 10: 'x1-3 x1-4 #mock/p3' });
  const esl = kit('esl', 'esl', { 'r1-1': 'Exercise 1: Short answers', 'r1-2': 'Exercise 2: Who said it?', 'r1-3': 'Exercise 3: Making notes', 'r1-4': 'Exercise 4: Multiple choice', 'r1-5': 'Words you do not know', 'w1-1': 'An email that sounds like you', 'w1-2': 'Details and natural phrases', 'w2-1': 'An article', 'w2-2': 'A report', 'w2-3': 'A review', 'w2-4': 'An essay', 'w3-1': 'Linking and checking', 'l1-1': 'Short recordings', 'l1-2': 'A talk with gaps', 'l1-3': 'Six speakers', 'l1-4': 'The interview', 's1-1': 'Part 1: Interview', 's1-2': 'Part 2: Short talk', 's1-3': 'Part 3: Discussion', 's1-4': 'Sounding clear', 'g1-1': 'Telling a story in the past', 'g1-2': 'Have done or did?', 'g1-3': 'Talking about the future', 'g1-4': 'A, an, the and counting', 'g1-5': 'If and I wish', 'g1-6': 'The passive', 'g1-7': 'Who, which, whose, where', 'g1-8': 'Reporting what people said', 'g1-9': 'Prepositions and phrasal verbs', 'g1-10': 'Building words', 'v1-1': 'School and work', 'v1-2': 'Health and food', 'v1-3': 'Travel and places', 'v1-4': 'The environment', 'v1-5': 'Technology and media', 'v1-6': 'People and feelings' },
    { 0: 'r1-1 r1-2 r1-4 r1-5', 1: 'r1-3', 2: 'w1-1 w1-2', 3: 'w2-1 w2-2 w2-3 w2-4 w3-1', 4: 'l1-1', 5: 'l1-2 l1-3 l1-4', 6: 's1-1 s1-2 s1-3 s1-4', 7: 'g1-1 g1-2 g1-3 g1-4 g1-5 g1-6 g1-7 g1-8 g1-9 g1-10 v1-1 v1-2 v1-3 v1-4 v1-5 v1-6' });
  const art = kit('art', 'art', { 'd1-1': 'Look before you draw', 'd1-2': 'Line', 'd1-3': 'Tone', 'd1-4': 'Proportion and measuring', 'd1-5': 'Perspective', 'd1-6': 'Drawing people', 'd1-7': 'Texture and mark-making', 'c1-1': 'Mixing colours', 'c1-2': 'Colour and mood', 'c1-3': 'Watercolour and ink', 'c1-4': 'Acrylic and oil', 'c1-5': 'Planning a composition', 'm1-1': 'Lino and relief printing', 'm1-2': 'Monoprint, stencil and screen', 'm1-3': 'Collage and mixed media', 'm1-4': 'Graphic design and type', 'm2-1': 'Clay', 'm2-2': 'Sculpture and construction', 'm2-3': 'Batik, dye and pattern', 'm2-4': 'Stitch, weave and fashion', 'h1-1': 'How to read an artwork', 'h1-2': 'Art movements in one page', 'h1-3': 'Art close to home', 'p1-1': 'How it is marked', 'p1-2': 'Your sketchbook', 'p1-3': 'Finding an idea', 'p1-4': 'Developing an idea', 'p1-5': 'The final piece and the 8-hour test' },
    { 0: 'd1-1 d1-2 d1-3 d1-4 d1-5 d1-6 d1-7', 1: 'c1-1 c1-2 c1-3 c1-4 m1-1 m1-2 m1-3 m1-4 m2-1 m2-2 m2-3 m2-4', 2: 'h1-1 h1-2 h1-3', 3: 'p1-3 p1-4', 4: 'p1-2', 5: 'c1-5', 6: 'p1-1', 7: 'p1-5' });
  const photography = kit('photography', 'pho', { 'c1-1': 'How a camera sees', 'c1-2': 'Aperture and depth of field', 'c1-3': 'Shutter speed and movement', 'c1-4': 'ISO and the exposure triangle', 'c1-5': 'Lenses, distance and focus', 'c2-1': 'Where the light comes from', 'c2-2': 'Hard light and soft light', 'c2-3': 'The time of day and white balance', 'c2-4': 'Studio light, flash and light painting', 's1-1': 'Viewpoint and framing', 's1-2': 'Thirds, lines and balance', 's1-3': 'Colour', 's1-4': 'Black and white, texture and pattern', 's2-1': 'Portraits', 's2-2': 'Still life', 's2-3': 'Street and documentary', 's2-4': 'Landscapes and buildings', 's2-5': 'Close-ups and abstracts', 'd1-1': 'Editing with a reason', 'd1-2': 'Photomontage and joiners', 'd1-6': 'Animation and stop-motion', 'd1-3': 'Photograms and cyanotypes', 'd1-4': 'Pinholes and multiple exposure', 'd1-5': 'Film and the darkroom', 'p1-1': 'How it is marked', 'p1-2': 'Finding an idea', 'p1-3': 'Studying a photographer', 'p1-4': 'Contact sheets and notes', 'p1-5': 'Developing an idea', 'p1-6': 'The final piece', 'p1-7': 'The 8-hour test' },
    { 0: 'c1-1 c1-2 c1-3 c1-4 c1-5', 1: 'c2-1 c2-2 c2-3 c2-4', 2: 's1-1 s1-2 s1-3 s1-4 s2-1 s2-2 s2-3 s2-4 s2-5', 3: 'd1-1 d1-2 d1-6', 4: 'd1-3 d1-4 d1-5', 5: 'p1-3', 6: 'p1-2 p1-4 p1-5', 7: 'p1-1 p1-6', 8: 'p1-7' });
  const malay = kit('malay', 'my', { 'g1-1': 'Reading Malay aloud', 'g1-2': 'Building a sentence', 'g1-3': 'I, you and two kinds of we', 'g1-4': 'Plurals and counting words', 'g1-5': 'Comparing things', 'g2-1': 'Roots and ber-', 'g2-2': 'Verbs with meN-', 'g2-3': 'The passive with di-', 'g2-4': 'The endings -kan and -i', 'g2-5': 'By accident: ter-', 'g2-6': 'Making nouns', 'g3-1': 'Already, now, not yet', 'g3-2': 'Four ways to say no', 'g3-3': 'Asking questions', 'g3-4': 'Want, must, please and if', 'g4-1': 'The word yang', 'g4-2': 'Di, ke, dari and daripada', 'g4-3': 'Linking words', 'g4-4': 'Numbers, time and dates', 't1-1': 'Time and daily routine', 't1-2': 'Food and eating out', 't1-3': 'Body and health', 't1-4': 'Travel and holidays', 't2-1': 'Family and friends', 't2-2': 'House and home', 't2-3': 'Clothes and colours', 't2-4': 'Free time', 't3-1': 'City and village', 't3-2': 'Weather and the environment', 't3-3': 'Phones and media', 't3-4': 'Shopping and bargaining', 't4-1': 'School', 't4-2': 'Jobs and plans', 't5-1': 'Countries and languages', 't5-2': 'Festivals and customs', 'x1-1': 'Paper 1: Listening', 'x1-2': 'Paper 2: Reading', 'x1-3': 'Paper 3: Role play', 'x1-4': 'Paper 3: Conversations', 'x1-5': 'Paper 4: Writing' },
    { 0: 't1-1 t1-2 t1-3 t1-4', 1: 't2-1 t2-2 t2-3 t2-4', 2: 't3-1 t3-2 t3-3 t3-4', 3: 't4-1 t4-2', 4: 't5-1 t5-2', 5: 'g4-4 #words', 6: 'g1-1 g1-2 g1-3 g1-4 g1-5 g2-1 g2-2 g2-3 g2-4 g2-5 g2-6 g3-1 g3-2 g3-3 g3-4 g4-1 g4-2 g4-3', 7: 'x1-1 #mock/p1', 8: 'x1-2 #mock/p2', 9: 'x1-5 #mock/p4', 10: 'x1-3 x1-4 #mock/p3' });
  const spanish = kit('spanish', 'es', { 'g1-1': 'Reading Spanish aloud', 'g1-2': 'The, a and gender', 'g1-3': 'Adjectives that agree', 'g1-4': 'My, this and that', 'g1-5': 'Comparing things', 'g2-1': 'Regular verbs', 'g2-2': 'Ser or estar?', 'g2-3': 'Tener, ir, hacer and hay', 'g2-4': 'Boot verbs and reflexives', 'g2-5': 'Gustar and its family', 'g2-6': 'No, never and questions', 'g3-1': 'The preterite', 'g3-2': 'The imperfect', 'g3-3': 'Have done, had done', 'g3-4': 'Future and conditional', 'g3-5': 'Commands and the subjunctive', 'g4-1': 'Him, it, to her, with me', 'g4-2': 'Por, para and linking words', 'g4-3': 'Numbers, time and place', 't1-1': 'Time and daily routine', 't1-2': 'Food and restaurants', 't1-3': 'Body and health', 't1-4': 'Travel and holidays', 't2-1': 'Family and friends', 't2-2': 'House and home', 't2-3': 'Clothes and colours', 't2-4': 'Free time', 't3-1': 'Town and country', 't3-2': 'Weather and the environment', 't3-3': 'Phones and media', 't3-4': 'Shopping and materials', 't4-1': 'School', 't4-2': 'Jobs and plans', 't5-1': 'Countries and languages', 't5-2': 'Festivals and customs', 'x1-1': 'Paper 1: Listening', 'x1-2': 'Paper 2: Reading', 'x1-3': 'Paper 3: Role play', 'x1-4': 'Paper 3: Conversations', 'x1-5': 'Paper 4: Writing' },
    { 0: 't1-1 t1-2 t1-3 t1-4', 1: 't2-1 t2-2 t2-3 t2-4', 2: 't3-1 t3-2 t3-3 t3-4', 3: 't4-1 t4-2', 4: 't5-1 t5-2', 5: 'g4-3 #words', 6: 'g1-1 g1-2 g1-3 g1-4 g1-5 g2-1 g2-2 g2-3 g2-4 g2-5 g2-6 g3-1 g3-2 g3-3 g3-4 g3-5 g4-1 g4-2', 7: 'x1-1 #mock/p1', 8: 'x1-2 #mock/p2', 9: 'x1-5 #mock/p4', 10: 'x1-3 x1-4 #mock/p3' });

  /* ---------- Economics: the lesson, then multiple-choice practice on each syllabus point ---------- */
  const EC = 'subjects/economics/index.html#';
  const ecCards = (notes) => ({ cards: notes[0] === 'l' ? `${EC}${notes}/cards` : `${EC}flashcards` });
  const ec = (notes, codes) => (codes.length > 1 ? [Object.assign(pg('', EC + notes, null), ecCards(notes)), ...codes.map((c) => pg(c, '', `${EC}practice/followup/${c}`))] : [Object.assign(pg('', EC + notes, `${EC}practice/followup/${codes[0]}`), ecCards(notes))]);
  const economics = {
    topics: { 0: ec('c1', ['1.1', '1.2', '1.3', '1.4']), 1: ec('l2873', ['2.1', '2.2', '2.3', '2.4', '2.5']), 2: ec('l2881', ['2.6', '2.7']), 3: ec('l2885', ['2.8', '2.9', '2.10']), 4: ec('l2892', ['3.1', '3.2']), 5: ec('l2895', ['3.3']), 6: ec('l2902', ['3.4', '3.5', '3.6']), 7: ec('l2912', ['3.7']), 8: ec('l2914', ['4.1', '4.2']), 9: ec('l2919', ['4.3', '4.4']), 10: ec('l2922', ['4.5', '4.6']), 11: ec('l2929', ['4.7']), 12: ec('c5', ['5.1', '5.2', '5.3', '5.4']), 13: ec('l2939', ['6.1', '6.2']), 14: ec('l2945', ['6.3', '6.4']) },
    need: 10, unit: 'questions',
    count: () => num(obj(J('econ.stats')).c),
  };

  /* ---------- Business: each lesson page has its notes and its questions ---------- */
  const BZ = 'subjects/business/learn/index.html#l';
  const bz = (id, name) => pg(name || '', BZ + id);
  const business = {
    topics: {
      0: [bz('1-1', 'Business activity and sectors'), bz('1-2', 'Enterprise, growth and size')], 1: [bz('1-3')], 2: [bz('1-4')], 3: [bz('2-4')], 4: [bz('2-2')], 5: [bz('2-1')], 6: [bz('2-3')], 7: [bz('3-1')], 8: [bz('3-2')],
      9: [bz('3-3', 'The marketing mix'), bz('3-4', 'Strategy and legal controls')], 10: [bz('4-1', 'Production and productivity'), bz('4-2', 'Technology and sustainable production')], 11: [bz('4-3')], 12: [bz('4-4')], 13: [bz('5-1')], 14: [bz('5-2')],
      15: [bz('5-3', 'The income statement'), bz('5-4', 'Financial position')], 16: [bz('5-4')], 17: [bz('6-1')], 18: [bz('6-3', 'Business and the environment'), bz('6-4', 'Ethics and pressure groups')], 19: [bz('6-2')],
    },
    need: 5, unit: 'questions', deck: 'subjects/business/learn/index.html#flashcards',
    count: () => num(obj(J('biz.stats')).c),
  };

  /* ---------- Sociology: the topic page lists its lectures, each with notes and five questions ---------- */
  const sociology = {
    topics: each([1, 2, 3, 4, 5, 6, 7], (n) => [pg('', `subjects/sociology/index.html#igcse-t${n}`)]),
    need: 10, unit: 'questions', deck: 'subjects/sociology/index.html#flashcards',
    count: () => num(obj(J('soc.stats')).c),
  };

  /* ---------- Physical Education (AQA 8582): a topic's notes, then its quick quiz (12 questions a go) ---------- */
  const PE = 'subjects/physical-education/index.html#/t/';
  const PEN = { skeleton: 'The skeletal system', joints: 'Joints and movement', heart: 'The cardiovascular system', breathing: 'The respiratory system', energy: 'Aerobic and anaerobic exercise', 
    effects: 'Short- and long-term effects of exercise', levers: 'Lever systems', planes: 'Planes and axes of movement', fitness: 'Health, fitness and the components of fitness', 
    testing: 'Fitness testing', training: 'Principles and methods of training', injury: 'Optimising training, injury, warm up and cool down', skills: 'Skill classification', 
    goals: 'Goal setting and SMART targets', info: 'Information processing, guidance and feedback', engagement: 'Engagement patterns of social groups', commercial: 'Commercialisation of sport', 
    ethics: 'Ethical and socio-cultural issues', health: 'Physical, emotional and social health', diet: 'Diet, nutrition and hydration' };
  const pe = (id) => Object.assign(pg(PEN[id] || '', PE + id, PE + id + '/quiz'), { id });
  const physical = {
    topics: each([['skeleton', 'joints'], ['muscles'], ['heart', 'breathing'], ['energy', 'effects'], ['levers', 'planes'], ['fitness', 'testing'], ['training', 'injury'],
      ['skills', 'goals', 'info'], ['mental'], ['engagement', 'commercial', 'ethics'], ['health', 'diet'], ['data']], (ids) => ids.map(pe)),
    need: 12, unit: 'questions',
    // the site saves { topicId: { best, tries, last } }: count only this session's topics
    count: (pages) => { const s = obj(J('fresh:pe:aqa:quiz')); return sum(pages.map((x) => 12 * num(obj(s[x.id]).tries))); },
  };

  /* ---------- Music: a chapter to read, then rounds of ten in the Quiz room ---------- */
  const MU = 'subjects/music/#';
  const mu = (id, name, quiz) => Object.assign(pg(name || '', MU + id, `${MU}quiz.${quiz || id}`), { q: quiz || id });
  const music = {
    topics: {
      0: [mu('staff', 'Notation'), mu('melody', 'Melody, scales and modes')], 1: [mu('harmony')],
      2: [mu('sound', 'Instruments, voices and techniques'), mu('texture', 'Texture and musical devices')],
      3: [mu('baroque', 'Baroque'), mu('classical', 'Classical'), mu('romantic', 'Romantic')], 4: [pg('', `${MU}areas`, null)],
      5: [mu('words', 'Music and words'), mu('dance', 'Music for dance'), mu('ensemble', 'Music for small ensemble'), mu('screen', 'Music for stage and screen'), pg('World traditions', `${MU}world`, null)],
      6: [mu('rhythm', 'Rhythm, metre and tempo'), mu('form', 'Structure and music technology'), mu('expression', 'Dynamics, articulation and ornaments')],
    },
    need: 10, unit: 'questions', quiet: [4],
    count: (pages) => { const s = obj(J('score-room-quiz')); return sum(pages.map((x) => obj(s[x.q]).n)); },
  };

  /* ---------- Co-ordinated Sciences: a lesson and a practice tab for each syllabus topic ---------- */
  const CO = 'subjects/coordinated-science/index.html?from=planner#/';
  const co = (id) => Object.assign(pg('', `${CO}topic/${id}/learn`, `${CO}topic/${id}/practice`), { id, cards: `${CO}topic/${id}/cards` });
  const coordsci = {
    topics: Object.assign(each(['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17', 'B18', 'B19', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6'], (id) => [co(id)]), { 37: [pg('', `${CO}practicals`, null)] }),
    // Core hides the Supplement questions, and some Core topics have only 4: Core needs 4 right, Extended 8
    need: () => (obj(J('fresh:coordsci:v1')).tier === 'core' ? 4 : 8), unit: 'questions right', whole: true, quiet: [37],   // the practicals page has no score to read
    // the site saves each multiple-choice question answered correctly as 'B1:0'
    count: (pages) => { const m = obj(obj(J('fresh:coordsci:v1')).mcq); return sum(pages.map((x) => Object.keys(m).filter((k) => m[k] && k.startsWith(`${x.id}:`)).length)); },
  };

  /* ---------- Mandarin (0547), Chinese as a Second Language (0523) and First Language Chinese (0509): the Xinyu site ----------
     Each lesson has its notes and questions on one page. The site saves the lessons a student marks done (xy.done). */
  const XY = 'subjects/mandarin/index.html#';
  const xy = (id, name) => Object.assign(pg(name, XY + id), { ids: [id], cards: `${XY}flashcards/${id}`, video: `${XY}video/${id}` });
  const xyt = (hash, name, ids) => Object.assign(pg(name, XY + hash, null), { ids });   // a page listing several lessons
  const xinyu = (topics) => ({
    topics, unit: 'lessons done', whole: true, deck: `${XY}flashcards`,
    need: (pages) => Math.min(4, sum(pages.map((x) => (x.ids || []).length))),
    count: (pages) => { const d = J('xy.done'), s = new Set(Array.isArray(d) ? d.map(String) : []); return pages.flatMap((x) => x.ids || []).filter((id) => s.has(id)).length; },
  });
  const mandarin = xinyu({
    0: [xy('a-1', 'Time, days and dates'), xy('a-2', 'Food and drink'), xy('a-3', 'The body and health'), xy('a-4', 'Travel and finding the way')],
    1: [xy('b-1', 'Family, friends and describing people'), xy('b-2', 'Home life'), xy('b-3', 'Colours, clothes and accessories'), xy('b-4', 'Leisure, hobbies and sport')],
    2: [xy('c-1', 'Weather, nature and the environment'), xy('c-2', 'Town, shops and money'), xy('c-3', 'Technology and communication')],
    3: [xy('d-1', 'School and learning'), xy('d-2', 'Jobs and future plans')],
    4: [xy('e-1', 'Countries, nationalities and languages'), xy('e-2', 'Festivals and customs')],
    5: [xy('f-1-1', 'Initials and finals'), xy('f-1-2', 'The four tones'), xy('f-2-1', 'Strokes and stroke order'), xy('f-2-2', 'Radicals'), pg('All the words', `${XY}vocabulary`, null)],
    6: [xyt('foundations-t3', 'First sentences', ['f-3-1', 'f-3-2', 'f-3-3']), xyt('grammar-t1', 'Time and aspect', ['g-1-1', 'g-1-2']), xyt('grammar-t2', 'Complements', ['g-2-1', 'g-2-2']),
      xyt('grammar-t3', 'Comparing', ['g-3-1']), xyt('grammar-t4', 'Special sentences', ['g-4-1', 'g-4-2']), xyt('grammar-t5', 'Linking ideas', ['g-5-1'])],
    7: [xy('e-1-1', 'Paper 1: Listening')], 8: [xy('e-1-2', 'Paper 2: Reading')],
    9: [xy('e-3-1', 'The form and 80–100 characters'), xy('e-3-2', 'The 150-character email or blog')],
    10: [xy('e-2-1', 'The role play'), xy('e-2-2', 'Topic conversations'), pg('Speaking practice', `${XY}mock/0547-3`, null)],
  });
  const chinese2 = xinyu({
    0: [xy('sl-5-1', 'Young people, education and society')], 1: [xy('sl-5-1', 'Young people, education and society')],
    2: [xy('sl-5-2', 'The world and cultural diversity')], 3: [xy('sl-5-2', 'The world and cultural diversity')],
    4: [xy('sl-1-1', 'Exercises 1 and 3: forms and matching')], 5: [xy('sl-1-2', 'Exercise 2: short answers and what is implied')],
    6: [xy('sl-2-1', 'Exercise 4: the 100–120 character email')], 7: [xy('sl-2-2', 'Exercise 5: articles, reports and reviews')],
    8: [xy('sl-3-1', 'Short answers and gap-fill'), xy('sl-3-2', 'Correcting notes and discussions')],
    9: [xy('sl-4-1', 'The presentation'), xy('sl-4-2', 'The conversations'), pg('Speaking practice', `${XY}mock/0523-3`, null)],
    10: [xy('sl-6-1', 'Characters and punctuation'), pg('All the words', `${XY}vocabulary`, null)],
    11: [xy('sl-2-3', 'Linking ideas and the right register'), xyt('grammar', 'Grammar lessons', ['g-1-1', 'g-1-2', 'g-2-1', 'g-2-2', 'g-3-1', 'g-4-1', 'g-4-2', 'g-5-1'])],
  });
  const chinese1 = xinyu({
    0: [xy('fl-1-1', 'Explicit and implicit meaning')], 1: [xy('fl-3-1', 'Content words'), xy('fl-3-2', 'Function words'), xy('fl-3-3', 'Sentence patterns and Ming prose')],
    2: [xy('fl-2-1', 'Reading two passages'), xy('fl-2-2', 'Writing the response')], 3: [xy('fl-1-2', 'Figures of speech'), xy('fl-1-3', 'How writers create effects')],
    4: [xy('fl-4-1', 'Argumentative and discursive')], 5: [xy('fl-4-2', 'Descriptive writing'), xy('fl-4-3', 'Narrative writing')],
    6: [xy('fl-5-1', 'Punctuation, wrong characters, faulty sentences'), xy('fl-5-2', 'Idioms and word choice')],
  });

  window.FRESH_PLANNER_LINKS = { maths, addmaths, english, literature, biology, chemistry, physics, cs: computing, dt: design, geography, history, economics, business, sociology, pe: physical, music, drama, coordsci, mandarin, chinese2, chinese1, french, spanish, malay, esl, art, photography };
})();
