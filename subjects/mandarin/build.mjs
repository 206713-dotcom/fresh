// Xinyu: builds data/tree.json (the lesson list the page loads first) from the outline below and the lesson text in src/,
// and checks the text. Run after changing anything in src/:  node subjects/mandarin/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./js/parse.js');
const V = '2';   // bump with app.js's fetch of data/tree.json when the lesson text changes, so browsers fetch it again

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
  { id: 'sl', hash: 'second', label: 'Second Language', zh: '二语', years: 'IGCSE 0523', spec: 'Reading, writing, listening, speaking', sub: 'Cambridge IGCSE Chinese as a Second Language: every exercise of Papers 1 and 2, the Speaking test, its topic areas, and the accuracy that keeps marks', source: 'Follows the Cambridge IGCSE Chinese as a Second Language 0523 syllabus for 2026 and 2027: Paper 1 Reading and Writing (60%), Paper 2 Listening (20%), Component 3 Speaking (20%).', files: ['src/second.txt'], topics: [
    ['1', 'Reading', 'read', [['sl-1-1', 'Exercises 1 and 3: forms and matching', 'Transfer information to a form and match sentences to paragraphs.'], ['sl-1-2', 'Exercise 2: short answers and what is implied', 'Answer briefly and exactly, including what the writer means but does not say.']]],
    ['2', 'Writing', 'write', [['sl-2-1', 'Exercise 4: the 100–120 character email', 'Cover every prompt in the right format, register and length.'], ['sl-2-2', 'Exercise 5: articles, reports and reviews', 'Plan and write 250–300 characters that reach the top band.'], ['sl-2-3', 'Linking ideas and the right register', 'Join ideas into paragraphs and sound right for the reader.']]],
    ['3', 'Listening', 'listen', [['sl-3-1', 'Exercises 1 and 2: short answers and gap-fill', 'Catch the detail in short texts and complete notes from a longer one.'], ['sl-3-2', 'Exercises 3 and 4: correcting notes and discussions', 'Spot what is wrong in notes and follow two speakers who disagree.']]],
    ['4', 'Speaking', 'speak', [['sl-4-1', 'Part 1: the presentation', 'Two to three minutes on Chinese-speaking life or culture, with a cue card and no script.'], ['sl-4-2', 'Parts 2 and 3: the conversations', 'Discuss your presentation, then two general topics: develop and justify.']]],
    ['5', 'Topic areas', 'topic', [['sl-5-1', 'Young people, education and society', 'Areas A and B: school, careers, friends, family, health, media and technology.'], ['sl-5-2', 'The world and cultural diversity', 'Areas C and D: town and country, travel, the environment, festivals, customs and food.']]],
    ['6', 'Accuracy', 'acc', [['sl-6-1', 'Characters and punctuation that cost marks', 'The characters that are often confused, and Chinese punctuation done right.']]],
  ] },
  { id: 'fl', hash: 'first', label: 'First Language', zh: '母语', years: 'IGCSE 0509', spec: 'Reading, directed writing, 文言文, composition', sub: 'Cambridge IGCSE First Language Chinese: reading fiction closely, directed writing from two passages, Ming dynasty Classical Chinese, and the four kinds of composition', source: 'Follows the Cambridge IGCSE First Language Chinese 0509 syllabus for 2026 and 2027: Paper 1 Reading, Directed Writing and Classical Chinese (60 marks, 2 h 15 min) and Paper 2 Writing (50 marks, 2 h).', files: ['src/first.txt'], topics: [
    ['1', 'Reading', 'read', [['fl-1-1', '显性与隐含信息 Explicit and implicit meaning', 'Paper 1 Section 1: find what the passage says and what it only suggests.'], ['fl-1-2', '修辞手法及其效果 Figures of speech', 'Name the device, quote it, and explain its effect on the reader.'], ['fl-1-3', '语言与结构 How writers create effects', 'Word choice, sentence length, viewpoint and structure, and what they do.']]],
    ['2', 'Directed writing', 'dw', [['fl-2-1', '读懂两篇文章 Reading two passages', 'Select, compare and evaluate the ideas in Passages 2 and 3.'], ['fl-2-2', '写好250–350字 Writing the response', 'An argumentative or discursive answer in your own words, from the texts only.']]],
    ['3', 'Classical Chinese', 'gu', [['fl-3-1', '文言实词 Content words', '古今异义, 一词多义 and 通假字: what the words meant then.'], ['fl-3-2', '文言虚词 Function words', '之, 其, 而, 以, 于, 者, 也 and friends.'], ['fl-3-3', '句式与明代短文 Sentence patterns and Ming prose', '判断句, 被动句, 倒装句, 省略句, and a method for an unseen passage.']]],
    ['4', 'Composition', 'essay', [['fl-4-1', '议论文与讨论文 Argumentative and discursive', 'Take a clear position, or weigh both sides, in 400–600 characters.'], ['fl-4-2', '描写文 Descriptive writing', 'Paint a person, place or moment so the reader can see it.'], ['fl-4-3', '记叙文 Narrative writing', 'Tell a story with a shape, a turning point and a meaning.']]],
    ['5', 'Accuracy and words', 'acc', [['fl-5-1', '标点、错别字与病句 Punctuation, wrong characters, faulty sentences', 'The W5 marks: write every character and sentence correctly.'], ['fl-5-2', '成语与词语运用 Idioms and word choice', 'Use 成语 accurately, and choose the word that fits the effect.']]],
  ] },
];

const warn = [], texts = {};
const read = f => texts[f] || (texts[f] = readFileSync(new URL(f, here), 'utf8'));
const tree = { v: V, stages: OUTLINE.map(S => {
  const G = {}; S.files.forEach(f => Guide.parseGuides(read(f), G, warn));
  const fileOf = id => { const k = S.files.findIndex(f => new RegExp('^==\\+?\\s+' + id + '\\s*$', 'm').test(read(f))); return k; };
  const ids = new Set();
  const topics = S.topics.map(([n, title, domain, ls]) => ({ n, title, domain, lectures: ls.map(([id, t, blurb]) => {
    ids.add(id); const g = G[id], code = /^[a-e]-\d$/.test(id) ? id.toUpperCase().replace('-', '.') : id.replace(/^[a-z]+-/, '').replace('-', '.');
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
