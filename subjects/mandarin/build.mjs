// Xinyu: builds data/tree.json (the lesson list the page loads first) from the outline below and the lesson text in src/,
// and checks the text. Run after changing anything in src/:  node subjects/mandarin/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./js/parse.js');
const V = '1';   // bump with app.js's fetch of data/tree.json when the lesson text changes, so browsers fetch it again

const OUTLINE = [
  { id: 'found', hash: 'foundations', label: 'Foundations', zh: '基础', years: 'Start here', spec: 'Sounds, characters, first sentences', sub: 'Pinyin and tones, how characters are written and built, and your first sentences', source: 'Covers what the whole course rests on: the sound system, stroke order and radicals, and Part 1 basics of the 0547 grammar list.', files: ['src/foundations.txt'], topics: [
    ['1', 'Pinyin and tones', 'sound', [['f-1-1', 'Initials and finals', 'Read every pinyin syllable: the starting consonants, the endings and the spelling rules.'], ['f-1-2', 'The four tones and tone changes', 'Hear and say the tones, mark them, and change them where Mandarin does.']]],
    ['2', 'Characters', 'char', [['f-2-1', 'Strokes and stroke order', 'Name the basic strokes and write characters in the right order.'], ['f-2-2', 'Radicals: how characters are built', 'Use radicals and sound parts to read and remember new characters.']]],
    ['3', 'First sentences', 'sent', [['f-3-1', 'Word order: 是, 有 and adjectives', 'Build sentences in Chinese order: who, when, where, what.'], ['f-3-2', 'Numbers and measure words', 'Count to 10 000 and use the right measure word.'], ['f-3-3', 'Asking questions', 'Ask with 吗, A-not-A and the question words.']]],
  ] },
  { id: 'topics', hash: 'topics', label: 'Topics', zh: '话题', years: 'IGCSE 0547', spec: 'Topic areas A to E', sub: 'The five topic areas of the syllabus: words, sentence patterns and exam-style practice for each', source: 'Follows the topic areas and sub-topics of the Cambridge IGCSE Mandarin Chinese 0547 syllabus for 2025 to 2027.', files: ['src/topics-ab.txt', 'src/topics-cde.txt'], topics: [
    ['A', 'Everyday activities', 'A', [['a-1', 'Time, days and dates', 'Tell the time and give days, dates, months and seasons.', 0], ['a-2', 'Food and drink', 'Order, describe and give opinions on meals and drinks.', 0], ['a-3', 'The body and health', 'Name parts of the body and say what is wrong.', 0], ['a-4', 'Travel and finding the way', 'Say how you travel and give and follow directions.', 0]]],
    ['B', 'Personal and social life', 'B', [['b-1', 'Family, friends and describing people', 'Introduce people and describe looks, character and mood.', 0], ['b-2', 'Home life', 'Describe your home, its rooms and what you do at home.', 0], ['b-3', 'Colours, clothes and accessories', 'Describe and buy clothes with colours, sizes and prices.', 0], ['b-4', 'Leisure, hobbies and sport', 'Talk about free time, with how often, how well and why.', 0]]],
    ['C', 'The world around us', 'C', [['c-1', 'Weather, nature and the environment', 'Describe the weather and seasons and talk about protecting the environment.', 1], ['c-2', 'Town, shops and money', 'Describe places in town, shop, and handle prices and measurements.', 1], ['c-3', 'Technology and communication', 'Talk about phones, the internet and how you keep in touch.', 1]]],
    ['D', 'The world of work', 'D', [['d-1', 'School and learning', 'Describe your school, subjects, teachers and timetable.', 1], ['d-2', 'Jobs and future plans', 'Name jobs and say what you want to do and why.', 1]]],
    ['E', 'The international world', 'E', [['e-1', 'Countries, nationalities and languages', 'Say where people are from, where places are and which languages they speak.', 1], ['e-2', 'Festivals and customs', 'Describe Chinese festivals and customs, and compare them with your own.', 1]]],
  ] },
  { id: 'grammar', hash: 'grammar', label: 'Grammar', zh: '语法', years: 'Parts 1 and 2', spec: 'The syllabus grammar list', sub: 'Every structure on the 0547 list of grammar and structures, with the higher-level Part 2 marked', source: 'Follows the list of grammar and structures in the 0547 syllabus. Part 1 is tested throughout; Part 2 in the later questions of each paper.', files: ['src/grammar.txt'], topics: [
    ['1', 'Time and aspect', 'asp', [['g-1-1', '了: done, and now different', 'Use 了 after a verb for a completed action and at the end for a change.'], ['g-1-2', '过, 在 and 着', 'Say what you have ever done, what is happening now, and the state something is in.']]],
    ['2', 'Complements', 'comp', [['g-2-1', 'Result and degree: 完, 错, 得', 'Say how an action ended and how well it was done.'], ['g-2-2', 'Direction and potential: 进来, 听得懂', 'Say which way something moves and whether you can do it.']]],
    ['3', 'Comparing', 'cmp', [['g-3-1', '比, 一样, 没有 and 最', 'Compare people and things accurately.']]],
    ['4', 'Special sentences', 'spec', [['g-4-1', 'The 是…的 construction', 'Highlight when, where or how a past event happened.'], ['g-4-2', '把, 被, 让 and 使', 'Say what was done to something, by whom, and who made it happen.']]],
    ['5', 'Linking ideas', 'link', [['g-5-1', 'Connectives that lift your grade', 'Join ideas with because, although, if, not only, first and then.']]],
  ] },
  { id: 'exam', hash: 'exam', label: 'Exam', zh: '考试', years: 'Papers 1–4', spec: 'How each paper works', sub: 'What each paper asks, how it is marked, and how to earn the marks', source: 'Uses the description of each paper in the 0547 syllabus for 2025 to 2027. Each paper is worth 25%.', files: ['src/exam.txt'], topics: [
    ['1', 'Listening and reading', 'listen', [['e-1-1', 'Paper 1: Listening', 'Thirty questions on recordings you hear twice: what to listen for.'], ['e-1-2', 'Paper 2: Reading', 'Seven groups of questions, with short answers in Chinese.']]],
    ['2', 'Speaking', 'speak', [['e-2-1', 'Paper 3: the role play', 'Five transactional tasks, two marks each: how to get both.'], ['e-2-2', 'Paper 3: topic conversations', 'Two conversations: develop, give opinions, justify.']]],
    ['3', 'Writing', 'write', [['e-3-1', 'Paper 4: the form and 80–100 characters', 'Question 1 and Question 2: cover every point.'], ['e-3-2', 'Paper 4: the 150-character email or blog', 'Question 3: plan, structure and range for the top band.']]],
  ] },
];

const warn = [], texts = {};
const read = f => texts[f] || (texts[f] = readFileSync(new URL(f, here), 'utf8'));
const tree = { v: V, stages: OUTLINE.map(S => {
  const G = {}; S.files.forEach(f => Guide.parseGuides(read(f), G, warn));
  const fileOf = id => { const k = S.files.findIndex(f => new RegExp('^==\\+?\\s+' + id + '\\s*$', 'm').test(read(f))); return k; };
  const ids = new Set();
  const topics = S.topics.map(([n, title, domain, ls]) => ({ n, title, domain, lectures: ls.map(([id, t, blurb]) => {
    ids.add(id); const g = G[id], code = /^[a-e]-\d$/.test(id) ? id.toUpperCase().replace('-', '.') : id.replace(/^[a-z]-/, '').replace('-', '.');
    if (!g) { warn.push(id + ': no text in ' + S.files.join(', ')); return { id, code, title: t, blurb, mins: 1, ns: 0, nd: 0, q: 0 }; }
    const words = (g.s + ' ' + JSON.stringify(g.b) + g.m.map(m => m.join(' ')).join(' ')).length;
    const ns = g.b.filter(b => b[0] === 'h2').length, nd = g.b.filter(b => b[0] === 'def').length, q = g.c.length + g.q.length;
    if (!g.s) warn.push(id + ': no first look (S:)'); if (ns < 2) warn.push(id + ': fewer than 2 sections'); if (!q) warn.push(id + ': no questions');
    g.q.forEach((x, i) => { if (!x.a) warn.push(id + ': written question ' + (i + 1) + ' has no model answer'); if (x.p.length < x.k) warn.push(id + ': written question ' + (i + 1) + ' has fewer points than marks'); });
    return { id, code, title: t, blurb, mins: Math.max(3, Math.round(words / 900)), ns, nd, q, f: [fileOf(id)] };
  }) }));
  Object.keys(G).forEach(id => { if (!ids.has(id)) warn.push(id + ': in the text but not in the outline'); });
  return { id: S.id, hash: S.hash, label: S.label, zh: S.zh, years: S.years, spec: S.spec, sub: S.sub, source: S.source, files: S.files.map(f => f + '?v=' + V), topics };
}) };
writeFileSync(new URL('data/tree.json', here), JSON.stringify(tree));
const all = tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures));
console.log(`${all.length} lessons, ${all.reduce((a, l) => a + l.ns, 0)} sections, ${all.reduce((a, l) => a + l.nd, 0)} words, ${all.reduce((a, l) => a + l.q, 0)} questions`);
if (warn.length) { console.log(warn.join('\n')); process.exitCode = 1; }
