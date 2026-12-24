// Fresh IELTS: builds data/tree.json (the lesson list the page loads first) from the outline below and the lesson text in src/,
// and checks the text. Run after changing anything in src/:  node subjects/ielts/build.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./js/parse.js');
const V = '2';   // bump with app.js's fetch of data/tree.json when the lesson text changes, so browsers fetch it again

// [topic number, title, mark, [[lesson id, title, one-line blurb], …]]
const OUTLINE = [
  { id: 'listen', hash: 'listening', label: 'Listening', years: '30 minutes', spec: '4 parts · 40 questions', sub: 'How the four parts work, every question type, and the traps that cost marks', source: 'Follows the IELTS Listening test: four recordings heard once, 40 questions, one mark each.', files: ['src/listening.txt'], topics: [
    ['1', 'How the test works', 'L', [['l-1-1', 'The four parts and how it is marked', 'What each part sounds like, and how 40 answers become a band.'], ['l-1-2', 'Predicting before you listen', 'Use the reading time to know what kind of word each gap needs.']]],
    ['2', 'Question types', 'Q', [['l-2-1', 'Forms, notes and tables', 'Completion questions: the word limit, and the exact word you hear.'], ['l-2-2', 'Multiple choice', 'Choose one of three, or two of five, when every option is mentioned.'], ['l-2-3', 'Matching', 'Match speakers, places or opinions to a list of options.'], ['l-2-4', 'Maps, plans and diagrams', 'Follow directions and label a plan as you hear it described.']]],
    ['3', 'Traps', '!', [['l-3-1', 'Distractors and corrections', 'Speakers change their minds: catch the final answer.'], ['l-3-2', 'Spelling, numbers and names', 'Dates, prices, postcodes and spelt-out names, written correctly.']]],
  ] },
  { id: 'read', hash: 'reading', label: 'Reading', years: '60 minutes', spec: '3 passages · 40 questions', sub: 'Reading fast for meaning, and a method for every Academic Reading question type', source: 'Follows the IELTS Academic Reading test: three long passages, 40 questions, one mark each.', files: ['src/reading.txt'], topics: [
    ['1', 'How the test works', 'R', [['r-1-1', 'The paper and your time', 'Three passages in 60 minutes: how to share the time and transfer nothing.'], ['r-1-2', 'Skimming and scanning', 'Read for the gist, then hunt for names, dates and key words.']]],
    ['2', 'Question types', 'Q', [['r-2-1', 'True, False, Not Given', 'Tell a contradiction from something the passage never says.'], ['r-2-2', 'Matching headings', 'Find the main idea of a paragraph, not a word that repeats.'], ['r-2-3', 'Matching information and features', 'Which paragraph says it, and which person or group it belongs to.'], ['r-2-4', 'Completion: sentences, summaries and notes', 'Fill gaps with words taken from the passage, inside the word limit.'], ['r-2-5', 'Multiple choice and short answers', 'Answer from the text, not from what you already know.']]],
  ] },
  { id: 'write', hash: 'writing', label: 'Writing', years: '60 minutes', spec: 'Task 1 · Task 2', sub: 'Describing data in Task 1, arguing a case in Task 2, and what the examiner marks', source: 'Follows IELTS Academic Writing: Task 1 (at least 150 words, about 20 minutes) and Task 2 (at least 250 words, about 40 minutes, worth twice as much).', files: ['src/writing.txt'], topics: [
    ['1', 'Task 1: describing data', '1', [['w-1-1', 'What Task 1 asks, and the overview', 'Select the main features and write the overview that band 7 needs.'], ['w-1-2', 'Trends and comparisons', 'The language of rising, falling and comparing, with accurate figures.'], ['w-1-3', 'Processes and maps', 'Describe stages in order and how a place has changed.']]],
    ['2', 'Task 2: the essay', '2', [['w-2-1', 'Essay types and answering the question', 'Opinion, discussion, problem and solution, advantages, two-part: answer all of it.'], ['w-2-2', 'Planning and body paragraphs', 'Five minutes of planning, then one clear idea per paragraph, developed.'], ['w-2-3', 'Introductions and conclusions', 'Paraphrase the question, state your position, and close without new ideas.']]],
    ['3', 'What the examiner marks', '✓', [['w-3-1', 'Coherence and cohesion', 'Order ideas logically and link them without overusing linking words.']]],
  ] },
  { id: 'speak', hash: 'speaking', label: 'Speaking', years: '11–14 minutes', spec: '3 parts · face to face', sub: 'What the examiner listens for in each part, and how to keep talking well', source: 'Follows the IELTS Speaking test: Part 1 (introduction and interview), Part 2 (the long turn) and Part 3 (discussion).', files: ['src/speaking.txt'], topics: [
    ['1', 'The three parts', 'S', [['s-1-1', 'The test and how it is marked', 'Three parts, four criteria, and what the examiner can and cannot do.'], ['s-1-2', 'Part 1: short, natural answers', 'Answer, add a reason or an example, and stop.'], ['s-1-3', 'Part 2: the long turn', 'Use the minute of preparation to talk for two minutes.'], ['s-1-4', 'Part 3: discussing ideas', 'Move from your own life to people in general: explain, compare, speculate.'], ['s-1-5', 'Fluency and pronunciation', 'Keep going, correct yourself calmly, and use stress and intonation.']]],
  ] },
  { id: 'lang', hash: 'language', label: 'Language', years: 'Band 7 and above', spec: 'Vocabulary · Grammar', sub: 'The vocabulary and grammar that lift Writing and Speaking from band 6 to band 7 and above', source: 'Covers Lexical Resource and Grammatical Range and Accuracy, two of the four criteria in both Writing and Speaking.', files: ['src/language.txt'], topics: [
    ['1', 'Vocabulary', 'V', [['g-1-1', 'Collocation and paraphrase', 'Words that go together, and saying the same thing another way.'], ['g-1-2', 'Topic vocabulary', 'Useful words for the topics that come up most: education, environment, technology, health, work, cities.']]],
    ['2', 'Grammar', 'G', [['g-2-1', 'Complex sentences', 'Relative clauses, conditionals and subordinate clauses, used accurately.'], ['g-2-2', 'The errors that keep you at band 6', 'Articles, agreement, tenses, countable nouns and run-on sentences.']]],
  ] },
];

const warn = [], texts = {};
const read = f => texts[f] || (texts[f] = existsSync(new URL(f, here)) ? readFileSync(new URL(f, here), 'utf8') : '');
const tree = { v: V, stages: OUTLINE.map(S => {
  const G = {}; S.files.forEach(f => Guide.parseGuides(read(f), G, warn));
  const fileOf = id => S.files.findIndex(f => new RegExp('^==\\+?\\s+' + id + '\\s*$', 'm').test(read(f)));
  const ids = new Set();
  const topics = S.topics.map(([n, title, domain, ls]) => ({ n, title, domain, lectures: ls.map(([id, t, blurb]) => {
    ids.add(id); const g = G[id], code = id.replace(/^[a-z]+-/, '').replace('-', '.');
    if (!g) { warn.push(id + ': no text in ' + S.files.join(', ')); return { id, code, title: t, blurb, mins: 1, ns: 0, nd: 0, q: 0 }; }
    const words = (g.s + ' ' + JSON.stringify(g.b) + g.m.map(m => m.join(' ')).join(' ')).split(/\s+/).length;
    const ns = g.b.filter(b => b[0] === 'h2').length, nd = g.b.filter(b => b[0] === 'def').length, q = g.c.length + g.q.length;
    if (!g.s) warn.push(id + ': no first look (S:)'); if (ns < 2) warn.push(id + ': fewer than 2 sections'); if (g.c.length < 3) warn.push(id + ': fewer than 3 multiple-choice questions');
    if (JSON.stringify(g).includes('—')) warn.push(id + ': has a long dash; use a comma, colon or brackets');
    g.q.forEach((x, i) => { if (!x.a) warn.push(id + ': written question ' + (i + 1) + ' has no model answer'); if (x.p.length < x.k) warn.push(id + ': written question ' + (i + 1) + ' has fewer points than marks'); if (x.p.some(p => !p[1])) warn.push(id + ': written question ' + (i + 1) + ' has a point with no key words'); });
    return { id, code, title: t, blurb, mins: Math.max(3, Math.round(words / 180)), ns, nd, q, f: [fileOf(id)] };
  }) }));
  Object.keys(G).forEach(id => { if (!ids.has(id)) warn.push(id + ': in the text but not in the outline'); });
  return { id: S.id, hash: S.hash, label: S.label, years: S.years, spec: S.spec, sub: S.sub, source: S.source, files: S.files.map(f => f + '?v=' + V), topics };
}) };
writeFileSync(new URL('data/tree.json', here), JSON.stringify(tree));
const all = tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures));
// every picture placed with !fig is in js/figs.js, and every picture there is used
const FIGS = require('./js/figs.js'), placed = new Set();
OUTLINE.forEach(S => S.files.forEach(f => { for (const m of read(f).matchAll(/^!fig (\S+)/gm)) { placed.add(m[1]); if (!FIGS[m[1]]) warn.push(f + ': no picture called ' + m[1] + ' in js/figs.js'); } }));
Object.keys(FIGS).forEach(id => { if (!placed.has(id)) warn.push('js/figs.js: ' + id + ' is not used in a lesson'); });
// the Test Room sends students to lessons by id (js/shared.js): every one must exist
const Shared = require('./js/shared.js'), have = new Set(all.map(l => l.id));
Object.entries(Shared.STUDY).forEach(([k, v]) => { if (!have.has(v[0])) warn.push('js/shared.js: ' + k + ' points at ' + v[0] + ', which is not a lesson'); });
console.log(`${all.length} lessons, ${all.reduce((a, l) => a + l.ns, 0)} sections, ${all.reduce((a, l) => a + l.nd, 0)} terms, ${all.reduce((a, l) => a + l.q, 0)} questions`);
if (warn.length) { console.log(warn.join('\n')); process.exitCode = 1; }
