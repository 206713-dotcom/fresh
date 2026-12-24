#!/usr/bin/env node
/* Freshly: builds freshly/index.json, the knowledge index the site helper answers from.
   It reads the repo itself: the subject directory on the homepage (index.html), each new subject site's routes, toolbars
   and tool lists, the GIS Points guide (points.html), and the lesson titles, summaries and key terms in the subjects'
   content files. Nothing here runs in the browser.

   Every link in the index is relative to the site root, for example "subjects/biology/index.html#flashcards".
   Run: node scripts/build-freshly-index.mjs   (add --check to build in memory and only report) */
import { readFileSync, writeFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const json = p => JSON.parse(read(p));
const has = p => existsSync(join(ROOT, p));
const warn = [];

/* ---------- small text helpers ---------- */
const decode = s => String(s == null ? '' : s)
  .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, '’').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–');
const plain = s => decode(s).replace(/\[\[(.+?)\]\]/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\\\(|\\\)|\$/g, '')
  .replace(/\\(mathrm|text|ce)\{([^{}]*)\}/g, '$2').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
const clip = (s, n) => { s = plain(s); if (s.length <= n) return s; const cut = s.slice(0, n); const at = cut.lastIndexOf(' '); return (at > n * 0.6 ? cut.slice(0, at) : cut).replace(/[,;:.\s]+$/, '') + '…'; };
const firstSentence = s => { s = plain(s); const m = /^(.+?[.!?])(\s|$)/.exec(s); return m ? m[1] : s; };

/* Runs a classic (non-module) content script in a sandbox and returns the named top-level values.
   Only ever used here, at build time, on the repo's own files. */
function runScript(files, names, extra = {}) {
  const window = { ...extra };
  const ctx = vm.createContext({ window, self: window, console: { log() {}, warn() {}, error() {} }, ...extra });
  const code = files.map(f => read(f)).join('\n;\n') + `\n;({${names.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(', ')}})`;
  const out = vm.runInContext(code, ctx, { timeout: 5000 });
  return { ...out, window };
}
// The array or object literal that starts after `marker` in a source file, evaluated on its own.
function literalAfter(file, marker) {
  const src = read(file), at = src.indexOf(marker);
  if (at < 0) throw new Error(`${file}: "${marker}" not found`);
  let i = src.indexOf('=', at) + 1; while (/\s/.test(src[i])) i++;
  const open = src[i], close = open === '[' ? ']' : '}'; let depth = 0, j = i, q = null;
  for (; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === open) depth++; else if (c === close && --depth === 0) break;
  }
  return vm.runInNewContext('(' + src.slice(i, j + 1) + ')', {}, { timeout: 2000 });
}

/* ---------- the vocabulary: what students call each kind of feature ---------- */
// Feature kinds ("concepts"). Each phrase list is matched by freshly.js (with plurals, typos and word order handled there).
const CONCEPTS = {
  lessons: ['lesson', 'lessons', 'notes', 'lecture', 'lectures', 'topic', 'topics', 'chapter', 'chapters', 'course', 'learn', 'revision notes', 'study notes', 'syllabus map', 'units', 'content', 'teach me'],
  flashcards: ['flashcard', 'flashcards', 'flash card', 'flash cards', 'cards', 'card deck', 'decks', 'spaced repetition', 'memorise', 'memorize'],
  terms: ['definition', 'definitions', 'glossary', 'key term', 'key terms', 'key words', 'keywords', 'dictionary', 'vocabulary', 'vocab', 'terms', 'meanings'],
  practice: ['practice', 'practise', 'practice questions', 'questions', 'question bank', 'exercises', 'exam practice', 'exam questions', 'test myself', 'test yourself', 'mcq', 'multiple choice', 'quiz', 'quizzes', 'worksheet'],
  mock: ['mock', 'mocks', 'mock exam', 'mock exams', 'mock paper', 'mock papers', 'exam paper', 'exam papers', 'past paper', 'past papers', 'timed paper', 'full paper', 'exam centre', 'exam center', 'test builder', 'practice exam', 'specimen paper'],
  films: ['film', 'films', 'video', 'videos', 'movie', 'movies', 'watch', 'animation', 'animations', 'clip', 'clips', 'youtube'],
  lab: ['lab', 'labs', 'laboratory', 'practical', 'practicals', 'experiment', 'experiments', 'investigation', 'investigations', 'workshop', 'virtual lab', 'lab bench', 'required practicals'],
  models: ['simulation', 'simulations', 'sim', 'sims', 'model', 'models', 'live model', 'live models', 'interactive', 'interactive models', 'graph tool'],
  progress: ['progress', 'tracker', 'record', 'my record', 'stats', 'statistics', 'results', 'scores', 'how am i doing', 'dashboard', 'achievements', 'history of my answers'],
  mistakes: ['mistake', 'mistakes', 'mistake notebook', 'mistakes log', 'wrong answers', 'got wrong', 'errors', 'corrections', 'review mistakes', 'redo'],
  settings: ['settings', 'setting', 'options', 'preferences', 'configure', 'profile', 'my space'],
  planner: ['planner', 'study plan', 'revision plan', 'timetable', 'schedule', 'exam date', 'countdown'],
  checklist: ['checklist', 'syllabus checklist', 'coverage', 'syllabus coverage', 'syllabus points', 'objectives', 'tick off', 'rate topics', 'specification'],
  leveltest: ['level test', 'placement test', 'diagnostic', 'what level am i', 'starting test'],
  marker: ['ai marker', 'marker', 'mark my answer', 'marking', 'mark scheme', 'grade my answer', 'feedback on my answer', 'auto marking', 'marked'],
  games: ['game', 'games', 'boss battle', 'boss', 'play', 'fun', 'arcade', 'campaign', 'missions'],
  periodic: ['periodic table', 'elements table', 'element table', 'periodic'],
  olympiad: ['olympiad', 'olympiads', 'competition', 'competitions', 'challenge problems', 'ukcho', 'amc', 'ukmt'],
  studies: ['key studies', 'studies', 'study cards', 'research studies', 'sociologists', 'thinkers'],
  diagrams: ['diagram', 'diagrams', 'label diagrams', 'labelling', 'drawings', 'sketch', 'figures'],
  teach: ['teacher', 'teachers', 'for teachers', 'classroom', 'homework', 'class', 'teacher tools', 'set homework'],
  shop: ['shop', 'store', 'avatar', 'avatars', 'spend points', 'buy', 'themes', 'frames'],
  sheets: ['sheet', 'sheets', 'one page sheets', 'one-page sheets', 'chapter sheets', 'cheat sheet', 'cheat sheets', 'summary sheets', 'revision sheets', 'printable', 'quick notes'],
  written: ['written', 'written questions', 'long answer', 'long answers', 'essay', 'essays', 'extended answer', 'structured questions', '6 mark', 'six mark'],
  search: ['search', 'search bar', 'search box', 'look up'],
  tools: ['tools', 'more tools', 'other tools', 'extras', 'everything else'],
  focus: ['focus', 'study space', 'timer', 'pomodoro', 'ambient', 'concentrate'],
};

/* ---------- 1. the subject directory, read from the homepage ---------- */
const home = read('index.html');
const cards = [...home.matchAll(/<li class="card (\w+)"[^>]*?(?:data-aliases="([^"]*)")?>\s*<a href="([^"]+)">[\s\S]*?<span class="code">([^<]*)<\/span>[\s\S]*?<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>\s*<span class="card-link">([\s\S]*?)<span/g)]
  .map(m => ({ group: m[1], aliases: (m[2] || '').split('|').filter(Boolean), url: m[3], code: m[4], name: decode(m[5]).trim(), desc: decode(m[6]).trim(), label: decode(m[7]).trim() }));
if (cards.length < 13) throw new Error('index.html: expected 13 subject cards, found ' + cards.length);
const GROUP = { technology: 'Maths & technology', science: 'Sciences', humanities: 'English & humanities', business: 'Business & economics' };
const SUBJECT_ID = { 'SAT': 'sat', 'Mathematics': 'mathematics', 'First Language English': 'english-language', 'Literature in English': 'english-literature', 'Biology': 'biology', 'Chemistry': 'chemistry', 'Physics': 'physics', 'Coordinated Science': 'coordinated-science', 'GCSE PE': 'physical-education', 'Computer Science': 'computer-science', 'Python': 'python', 'Design & Technology': 'design-and-technology', 'Geography': 'geography', 'History': 'history', 'Sociology': 'sociology', 'Music': 'music', 'Drama': 'drama', 'Economics': 'economics', 'Business': 'business', 'Chinese': 'mandarin', 'IELTS': 'ielts', 'Design and Technology Graphics Product': 'dt-graphics', 'SEL & Wellbeing': 'sel', 'French': 'french', 'Spanish': 'spanish', 'Malay': 'malay', 'English as a Second Language': 'esl', 'Psychology': 'psychology', 'Art & Design': 'art', 'Photography': 'photography' };
// Extra facts per subject the homepage card does not carry: the site's own name, where its pages live (to know "this page"),
// more names students use, and the levels or tiers it covers.
const SITE = {
  mathematics: { site: 'Fresh Mathematics', prefix: ['subjects/mathematics.html', 'subjects/mathquest/', 'subjects/vertex-maths/', 'subjects/igcse-maths.html', 'subjects/competition-maths.html'], aka: ['maths', 'math', 'mathquest', 'vertex maths', 'vertex', 'igcse maths', 'competition maths', 'olympiad maths', '0580'], levels: 'IGCSE and A Level maths in MathQuest; contest maths (AMC, AIME, UKMT, IMO) in Vertex Maths.' },
  'english-language': { site: 'English Studio', prefix: ['subjects/english-language.html', 'subjects/english-reading-lab.html', 'subjects/english-mistake-notebook.html'], aka: ['english', 'english language', 'first language english', 'english studio', 'reading lab', 'writing', '0500'] },
  'english-literature': { site: 'English Study Desk', prefix: ['english-study-desk/', 'subjects/english-literature.html'], aka: ['literature', 'english literature', 'lit', 'poetry', 'prose', 'drama', 'study desk', '0475'] },
  biology: { site: 'Fresh Biology', prefix: ['subjects/biology/', 'subjects/biology.html'], aka: ['bio', 'biology', 'fresh biology', '0610'], levels: 'Cambridge IGCSE Biology 0610, Core or Extended (choose with the Core / Extended switch).' },
  chemistry: { site: 'Quilio Chemistry', prefix: ['subjects/chemistry/', 'subjects/chemistry.html'], aka: ['chem', 'chemistry', 'quilio', '0620'], levels: 'KS3, IGCSE 0620, AS Level and A Level, chosen with the stage tabs.' },
  physics: { site: 'Twistor Physics', prefix: ['subjects/physics/', 'subjects/physics.html'], aka: ['physics', 'phys', 'twistor', '0625'], levels: 'KS3, GCSE/IGCSE and A Level physics.' },
  'physical-education': { site: 'Fresh PE', prefix: ['subjects/physical-education/', 'subjects/physical-education.html'], aka: ['pe', 'gcse pe', 'aqa pe', 'physical education', 'sport', 'sports science', '8582'], levels: 'AQA GCSE Physical Education 8582: notes, key terms, quizzes, exam questions and mock papers.' },
  'coordinated-science': { site: 'IGCSE Coordinated Science', prefix: ['subjects/coordinated-science/'], aka: ['coordinated science', 'co-ordinated sciences', 'co-ordinated science', 'double award', 'combined science', 'coordsci', '0654'], levels: 'Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654, Core or Extended (choose with the Core / Extended switch).' },
  'computer-science': { site: 'IGCSE Computer Science', prefix: ['subjects/igcse-cs/', 'subjects/computer-science.html'], aka: ['computer science', 'cs', 'computing', 'igcse computer science', '0478', 'algorithms', 'pseudocode', 'binary', 'logic gates'], levels: 'Cambridge IGCSE Computer Science 0478: notes, worked examples, exam questions and interactive tools.' },
  python: { site: 'PyQuest', prefix: ['subjects/pyquest/', 'subjects/python.html'], aka: ['python', 'pyquest', 'coding', 'programming', 'code', 'code lab'], levels: 'Python lessons, challenges and a browser-based Code Lab.' },
  'design-and-technology': { site: 'Blueprint', prefix: ['subjects/design-and-technology/'], aka: ['dt', 'd&t', 'd and t', 'design and technology', 'design technology', 'design tech', 'blueprint', 'rm revise', 'resistant materials', 'product design', '0445'], levels: 'Cambridge IGCSE 0445: the 2027 exam (Resistant Materials) or 2028–30 (Materials), chosen with the exam-year switch in the top bar.' },
  geography: { site: 'Fresh Geography', prefix: ['subjects/geography.html'], aka: ['geography', 'geog', 'geo', '0460'] },
  history: { site: 'History', prefix: ['subjects/history.html'], aka: ['history', 'hist', 'the gallery', '0470'] },
  sociology: { site: 'Fresh Sociology', prefix: ['subjects/sociology/', 'subjects/sociology.html'], aka: ['sociology', 'soc', 'socio', 'fresh sociology', '0495', '9699'], levels: 'KS3, IGCSE 0495, AS and A Level (9699), chosen with the stage tabs.' },
  music: { site: 'Score Room', prefix: ['subjects/music/'], aka: ['music', 'igcse music', 'score room', 'listening', 'notation', 'composing', '0410'], levels: 'Cambridge IGCSE Music 0410: notation and theory chapters, a listening lab, exam-style practice and a score writer.' },
  drama: { site: 'Drama', prefix: ['subjects/drama/'], aka: ['drama', 'igcse drama', 'theatre', 'acting', 'devising', '0411'], levels: 'Cambridge IGCSE Drama 0411: the elements of drama, performance, staging and design, devising, the written exam and the coursework.' },
  economics: { site: 'EcBiz Economics', prefix: ['subjects/economics/', 'subjects/economics.html', 'subjects/economics-games.html'], aka: ['economics', 'econ', 'econs', 'eco', 'ecbiz economics', '0455'] },
  sat: { site: 'Fresh SAT', prefix: ['subjects/sat/'], aka: ['sat', 'digital sat', 'college board', 'bluebook', 'sat prep', 'test prep'], levels: 'The Digital SAT: Reading and Writing, and Math.' },
  mandarin: { site: 'Xinyu', prefix: ['subjects/mandarin/', 'subjects/mandarin.html'], aka: ['chinese', 'mandarin', 'mandarin chinese', 'xinyu', 'first language chinese', 'chinese as a second language', 'second language chinese', '0509', '0523', '0547'], levels: 'Cambridge IGCSE First Language Chinese 0509, Chinese as a Second Language 0523 and Mandarin Chinese 0547, Year 9 to Year 11, chosen on the start screen.' },
  ielts: { site: 'IELTS', prefix: ['subjects/ielts/', 'subjects/ielts-test/'], aka: ['ielts', 'ielts academic', 'band score', 'test room', 'ielts test room'], levels: 'IELTS Academic: lessons for every question type, and full practice tests in the IELTS Test Room.' },
  'dt-graphics': { site: 'Graphics Product', prefix: ['subjects/dt-graphics/'], aka: ['dt graphics', 'graphics', 'graphic products', 'graphics product', 'design and technology graphics'], levels: 'Cambridge IGCSE Design & Technology 0445, Graphic Products: Paper 1, Paper 4 and the project.' },
  french: { site: 'French', prefix: ['subjects/french/'], aka: ['french', 'igcse french', '0520'], levels: 'Cambridge IGCSE Foreign Language French 0520: grammar, topic words, trainers and practice papers.' },
  spanish: { site: 'Spanish', prefix: ['subjects/spanish/'], aka: ['spanish', 'igcse spanish', '0530'], levels: 'Cambridge IGCSE Foreign Language Spanish 0530: grammar, topic words, trainers and practice papers.' },
  malay: { site: 'Malay', prefix: ['subjects/malay/'], aka: ['malay', 'bahasa melayu', 'bahasa malaysia', 'bm', 'igcse malay', '0546'], levels: 'Cambridge IGCSE Foreign Language Malay 0546: grammar, topic words, trainers and practice papers.' },
  esl: { site: 'English as a Second Language', prefix: ['subjects/esl/'], aka: ['esl', 'english as a second language', 'second language english', '0510', '0511'], levels: 'Cambridge IGCSE English as a Second Language 0510 and 0511: reading, writing, listening, speaking, grammar and practice papers.' },
  psychology: { site: 'Psychology', prefix: ['subjects/psychology/'], aka: ['psychology', 'psych', 'a level psychology', '9990', 'core studies'], levels: 'Cambridge International AS & A Level Psychology 9990: the twelve core studies, research methods and four options.' },
  art: { site: 'Art & Design', prefix: ['subjects/art/'], aka: ['art', 'art and design', 'igcse art', 'drawing', 'painting', 'sketchbook'], levels: 'Cambridge IGCSE Art & Design 0400: drawing, colour, print, sculpture, artists and coursework.' },
  photography: { site: 'Photography', prefix: ['subjects/photography/'], aka: ['photography', 'photo', 'camera', 'igcse photography', 'darkroom'], levels: 'Cambridge IGCSE Art & Design 0400, Photography: camera, light, composition, editing and the portfolio.' },
  sel: { site: 'MindBridge', prefix: ['subjects/sel/'], aka: ['sel', 'wellbeing', 'mental health', 'mindbridge', 'social emotional learning', 'coping toolkit'], levels: 'For every year group: guides, a coping toolkit, a wellbeing check-in and who to talk to at school.' },
  business: { site: 'EcBiz Business', prefix: ['subjects/business/', 'subjects/business.html'], aka: ['business', 'business studies', 'biz', 'bs', 'ecbiz business', 'ecbiz', '0450', '0264'] },
};
// A term to suggest ("Find osmosis") on each subject's pages; each must be in that subject's searchable items (checked below).
const EXAMPLE = { biology: 'osmosis', chemistry: 'electrolysis', economics: 'inflation', business: 'break-even', sociology: 'positivism', 'design-and-technology': 'hardwoods' };
// homepage aliases such as "flashcards" name features, not subjects
const CONCEPT_WORDS = new Set(Object.values(CONCEPTS).flat());
const subjects = cards.map(c => {
  const id = SUBJECT_ID[c.name]; if (!id) throw new Error('Unknown subject card: ' + c.name);
  const s = SITE[id];
  return { id, name: c.name, site: s.site, code: c.code, group: GROUP[c.group] || c.group, url: c.url, desc: c.desc, open: c.label, aka: [...new Set([...s.aka, ...c.aliases.map(a => a.toLowerCase()).filter(a => !CONCEPT_WORDS.has(a))])], prefix: s.prefix, levels: s.levels || '', example: EXAMPLE[id] || '' };
});
const SUBJ = Object.fromEntries(subjects.map(s => [s.id, s]));

/* ---------- 2. features: each site's real routes, with how-tos ---------- */
const features = [];
// The router source of each site: a route is only added if its hash really appears there.
const ROUTER = {
  biology: ['subjects/biology/site/app.js', 'subjects/biology/site/tools.js', 'subjects/biology/index.html'],
  chemistry: ['subjects/chemistry/js/app.js', 'subjects/chemistry/js/dict.js', 'subjects/chemistry/index.html', 'subjects/chemistry/data/tree.json'],
  economics: ['subjects/economics/site/app.js', 'subjects/economics/index.html'],
  business: ['subjects/business/learn/site/app.js', 'subjects/business/learn/site/tools.js', 'subjects/business/learn/index.html'],
  sociology: ['subjects/sociology/js/app.js', 'subjects/sociology/index.html', 'subjects/sociology/data/tree.json'],
  'design-and-technology': ['subjects/design-and-technology/site/app.js', 'subjects/design-and-technology/site/practise.js', 'subjects/design-and-technology/site/revise.js', 'subjects/design-and-technology/site/mock.js', 'subjects/design-and-technology/index.html'],
  physics: ['subjects/physics/js/app.js', 'subjects/physics/index.html'],
  music: ['subjects/music/app.js', 'subjects/music/index.html'],
  drama: ['subjects/drama/js/app.js', 'subjects/drama/index.html'],
};
const routerText = {};
for (const [k, files] of Object.entries(ROUTER)) routerText[k] = files.map(read).join('\n');
function routeOk(subject, url) {
  const hash = url.split('#')[1]; if (hash === undefined || !routerText[subject]) return true;
  const first = hash.split('/')[0], src = routerText[subject];
  return [`'${first}'`, `"${first}"`, `#${first}`, `'${hash}'`, `#${hash}`, `${first}/`].some(t => src.includes(t));
}
function feature(subject, kind, name, url, desc, how, extra = {}) {
  const path = url.split('#')[0];
  if (!has(path.endsWith('/') ? path + 'index.html' : path)) throw new Error(`feature ${subject}/${name}: no file ${path}`);
  if (!routeOk(subject, url)) throw new Error(`feature ${subject}/${name}: route ${url} is not in the site's router`);
  if (features.some(f => f.s === subject && f.url === url && f.k === kind)) return;
  features.push({ id: subject + ':' + kind + ':' + features.length, s: subject, k: kind, name, url, desc, how: how || '', ...extra });
}
const B = 'subjects/biology/index.html', C = 'subjects/chemistry/index.html', E = 'subjects/economics/index.html', Z = 'subjects/business/learn/index.html', S = 'subjects/sociology/index.html', D = 'subjects/design-and-technology/index.html', P = 'subjects/physics/index.html';

// Biology: the toolbox list comes from site/app.js (TOOLBOX), the rest from its router and toolbar.
feature('biology', 'lessons', 'Lessons', B + '#biology', 'All 21 syllabus topics in order, each with notes, diagrams, key words and questions.', 'Tap Lessons (or Start learning) and pick a topic, then a lesson. When you finish, press Mark as done for +10 GIS Points. The Core / Extended switch at the top shows the lessons for your tier.');
feature('biology', 'practice', 'Practice questions', B + '#practice', 'Questions on every topic, marked against the mark scheme.', 'Choose a topic and a question type, answer, then submit to see your marks. Each correct quiz or numerical answer earns +3 GIS Points.');
feature('biology', 'flashcards', 'Flashcards', B + '#flashcards', 'Spaced-repetition cards from the glossary and the topic questions.', 'Pick a topic deck (or all topics), flip a card, then rate how well you knew it. Cards come back on a schedule; rating Good or Easy earns +2 GIS Points once per card.');
feature('biology', 'terms', 'Definitions', B + '#definitions', 'Every glossary term with its definition, filterable by topic.', 'Type in the filter box or choose a topic. Tap a term to jump to its topic.');
feature('biology', 'models', 'Simulations', B + '#simulations', 'Interactive simulations that turn Biology graphs and experiments into something you can change.', 'Pick a simulation from the chips at the top and drag its sliders.');
feature('biology', 'films', 'Films', B + '#films', 'Short narrated films that explain topics step by step.', 'Open Films, pick a topic and press play.');
feature('biology', 'lab', 'Biology Lab', B + '#lab', 'Virtual practicals for Papers 5 and 6: plan, measure, graph and evaluate with your own readings.', 'Open Biology Lab, choose an investigation, follow the method, record readings, draw the graph and answer the evaluation questions.');
feature('biology', 'leveltest', 'Level Test', B + '#level-test', 'A short test that shows where you are across the course.', 'Press Level Test on the Biology home screen and answer the questions.');
feature('biology', 'progress', 'Your record (Tracker)', B + '#record', 'Lessons done, practice marks, flashcards mastered and mistakes to review on this device.', 'Open Tracker (Your record). For mock results, practicals and the study plan open Progress.');
feature('biology', 'search', 'Search', B + '#biology', 'Search lessons, topics and key terms.', 'Use the search box in the top bar, or press / on a keyboard.');
feature('biology', 'tools', 'More tools', B + '#more', 'Practicals library, exam centre, diagrams, mistakes notebook, progress, study planner, syllabus coverage and settings.', 'Tap the More (tools) button in the top bar.');
const bioBox = literalAfter('subjects/biology/site/app.js', 'const TOOLBOX');
const BIO_KIND = { practicals: 'lab', lab: 'lab', exams: 'mock', diagrams: 'diagrams', progress: 'progress', mistakes: 'mistakes', planner: 'planner', coverage: 'checklist', settings: 'settings' };
const BIO_HOW = { exams: 'Open Exam centre (in More), choose a paper and start a timed mini mock. Your results are saved in Progress.', settings: 'Open Settings (in More) to switch Core or Extended, set your paper route and exam date, or export, import and reset your Biology data.', mistakes: 'Questions you get wrong are saved here automatically. Retry them until they are cleared.', planner: 'Set your exam date and get a day-by-day plan.', coverage: 'Every 0610 objective with the lessons that teach it.', diagrams: 'Label each key diagram, then check yourself.' };
for (const [group, tools] of bioBox) for (const [id, name, desc] of tools) if (BIO_KIND[id]) feature('biology', BIO_KIND[id], name, B + '#' + id, desc, BIO_HOW[id] || `Open ${name} from More tools.`, { group });

// Chemistry (Quilio)
const ctree = json('subjects/chemistry/data/tree.json');
feature('chemistry', 'lessons', 'Lectures', C + '#chemistry', `Lectures for ${ctree.stages.map(s => s.label).join(', ')}, each with notes, a live model, key terms and questions.`, 'Tap Lectures, choose your stage with the tabs at the top, then a topic and a lecture. Answer the questions at the end and press Mark as done for +10 GIS Points.');
for (const st of ctree.stages) feature('chemistry', 'lessons', `${st.label} Chemistry`, C + '#' + st.hash, `${st.sub}: ${st.topics.length} topics.`, `Open the ${st.label} tab in Lectures.`, { stage: st.label });
feature('chemistry', 'practice', 'Lecture questions', C + '#chemistry', 'Every lecture ends with multiple-choice questions, calculations and written questions, checked on your device.', 'Open a lecture and scroll to its questions. A correct multiple-choice answer earns +3 GIS Points, a calculation +5 and a written answer with at least one mark +10.');
feature('chemistry', 'practice', 'Guided practice', C + '#guided', 'Endless exam questions from the level and topics you choose, aimed at your weakest lectures. Written answers are marked point by point by the local AI on your device.', 'Open Lectures, then Guided practice. Download the local AI once to unlock it. Choose your level and topics on the right.');
feature('chemistry', 'search', 'Search', C + '#chemistry', 'Search every lecture, concept and definition.', 'Use the search box in the top bar, or press / on a keyboard.');
feature('chemistry', 'periodic', 'Periodic Table', C + '#periodic-table', 'An interactive periodic table with the facts for each element.', 'Tap the Periodic Table button in the top bar, then any element.');
feature('chemistry', 'models', 'Simulations', C + '#simulations', 'Every live chemistry model on one page.', 'Open Simulations from the top bar and change the sliders.');
feature('chemistry', 'terms', 'Definitions', C + '#definitions', 'The key definitions for every lecture.', 'Open Definitions from the top bar.');
feature('chemistry', 'terms', 'Dictionary', C + '#dictionary', 'Every key term: what it means, its topic and the facts that go with it.', 'Search a word or choose a stage and topic, then click a word to open its card.');
feature('chemistry', 'flashcards', 'Flashcards', C + '#flashcards', 'Quick revision cards made from the dictionary.', 'Choose a stage, flip each card and rate yourself.');
feature('chemistry', 'olympiad', 'Olympiad', C + '#olympiad', 'Olympiad training with recreated past olympiad papers (UK Chemistry Olympiad and more).', 'Open Olympiad from the top bar and choose training or a past paper.');
feature('chemistry', 'leveltest', 'Level Test', C + '#level-test', 'A test that finds the right level for you.', 'Press Level Test on the Quilio home screen.');
feature('chemistry', 'progress', 'Your record (Tracker)', C + '#record', 'Your lectures done, scores and revision record on this device.', 'Open Tracker (Your record) from the top bar.');
feature('chemistry', 'mistakes', 'Mistakes', C + '#mistakes', 'Questions you got wrong, ready to retry.', 'Open it from Your record.');
feature('chemistry', 'teach', 'For teachers', C + '#teach', 'Teachers build homework links from lectures and questions, then paste class results to see a report.', 'Open For teachers from the top bar and follow the steps.');
feature('chemistry', 'lab', 'Chem Lab Bench', 'subjects/chemistry/lab/index.html', 'A virtual chemistry bench with equipment and chemicals for experiments.', 'Open the lab bench, pick equipment and chemicals and run an experiment.');

// Economics (EcBiz)
feature('economics', 'lessons', 'Lessons', E + '#economics', 'Every IGCSE 0455 lesson in syllabus order, with notes, diagrams and key terms.', 'Tap All lessons, choose a chapter with the tabs, then a lesson. Mark it done when you finish.');
feature('economics', 'models', 'Live models', E + '#models', 'Interactive diagrams such as demand and supply you can shift yourself.', 'Open Live models from the top bar.');
feature('economics', 'films', 'Films', E + '#films', 'Short narrated films for the main ideas.', 'Open Films from the top bar and press play.');
feature('economics', 'terms', 'Key terms', E + '#terms', 'Every key term with its definition.', 'Open Key terms from the top bar and filter by word.');
feature('economics', 'flashcards', 'Flashcards', E + '#flashcards', 'Flashcard decks for every lesson.', 'Open Flashcards, pick a deck, flip and rate each card.');
feature('economics', 'practice', 'Quick quiz', E + '#quiz', 'A quick multiple-choice quiz.', 'Open Quick quiz and answer each question.');
feature('economics', 'practice', 'Exam practice', E + '#practice', 'Every Paper 1 and Paper 2 question, marked on your device by the local AI.', 'Open Exam practice, choose a question and write your answer. The first time, the marking model downloads once and is then kept in your browser. Answering earns GIS Points.');
feature('economics', 'marker', 'Local AI marking', E + '#practice', 'Written answers are marked on your device by a small AI model, never sent anywhere.', 'Write an answer in Exam practice and press Mark. The first mark downloads the marking model (once).');
feature('economics', 'progress', 'Your record', E + '#record', 'Lessons done and your revision record.', 'Open Your record. For marks, saved answers, weak topics and mock history open Tools, then My progress.');
feature('economics', 'search', 'Search', E + '#economics', 'Search every lesson, key point and syllabus code.', 'Use the search box in the top bar, or press / on a keyboard.');
feature('economics', 'tools', 'Tools', E + '#tools', 'Progress, checklists, mocks, reviews and games.', 'Open Tools from the top bar.');
const econBox = literalAfter('subjects/economics/site/app.js', 'const TOOLBOX');
const ECON_KIND = { progress: 'progress', 'revision-checklist': 'checklist', 'flashcard-review': 'flashcards', revision: 'tools', 'revision-topics': 'lessons', 'revision-diagrams': 'diagrams', 'revision-examples': 'written', 'revision-test': 'mock', 'revision-papers': 'mock', 'revision-corrections': 'mistakes', 'revision-mistakes': 'mistakes', 'revision-writing': 'marker', games: 'games' };
for (const [group, tools] of econBox) for (const [id, name, desc] of tools) if (ECON_KIND[id]) feature('economics', ECON_KIND[id], name, E + '#tool/' + id, desc, `Open Tools, then ${name}.`, { group });

// Business (EcBiz)
feature('business', 'lessons', 'Lessons', Z + '#business', 'Every Business lesson in the six syllabus sections, with key ideas, sheets and terms.', 'Tap All lessons, choose a section with the numbered tabs, then a lesson.');
feature('business', 'models', 'Live models', Z + '#models', 'Live models for Business formulas and diagrams, like break-even.', 'Open Live models from the top bar.');
feature('business', 'films', 'Concept videos', Z + '#films', 'Short concept videos for each unit.', 'Open Concept videos (Films) from the top bar.');
feature('business', 'terms', 'Key terms', Z + '#terms', 'The Business glossary with exam advice.', 'Open Key terms and filter by word.');
feature('business', 'flashcards', 'Flashcards', Z + '#flashcards', 'Key-term flashcards for every section.', 'Open Flashcards, pick a deck, flip and rate each card.');
feature('business', 'practice', 'Quick quiz', Z + '#quiz', 'Multiple-choice questions from the question bank.', 'Open the quiz and answer.');
feature('business', 'practice', 'Paper 1 practice', Z + '#practice', 'Thousands of short-answer cases, marked on your device by the local AI.', 'Open Exam practice, read the case, write your answer and press Mark. The marking model downloads once, then stays in your browser.');
feature('business', 'written', 'Paper 2 case studies', Z + '#practice/p2', 'Full case studies with the longer analyse and evaluate questions, marked on your device.', 'Open Exam practice and switch to Paper 2.');
feature('business', 'progress', 'Your record', Z + '#record', 'Lessons done and your study record.', 'Open Your record. Detailed marks and CSV export are in Tools, My progress.');
feature('business', 'search', 'Search', Z + '#business', 'Search every lesson, key idea and key term.', 'Use the search box in the top bar, or press / on a keyboard.');
feature('business', 'tools', 'Tools', Z + '#tools', 'Progress, the syllabus checklist, mocks, the AI marker, past papers, quizzes and games.', 'Open Tools from the top bar.');
const bizList = literalAfter('subjects/business/learn/site/tools.js', 'const list = [');
const BIZ_KIND = { progress: 'progress', checklist: 'checklist', review: 'mistakes', achievements: 'progress', mocks: 'mock', marker: 'marker', papers: 'mock', quiz: 'practice', drill: 'practice', compare: 'sheets', sheets: 'sheets', boss: 'games', focus: 'focus' };
for (const [id, name, desc, group] of bizList) feature('business', BIZ_KIND[id] || 'tools', name, Z + '#tool/' + id, desc, id === 'progress' ? 'Open Tools, then My progress. Choose Export progress CSV to download everything you have saved.' : `Open Tools, then ${name}.`, { group });

// Sociology
const stree = json('subjects/sociology/data/tree.json');
feature('sociology', 'lessons', 'Lectures', S + '#sociology', `Lectures for ${stree.stages.map(s => s.label).join(', ')}: notes, key studies, definitions and questions.`, 'Tap Lectures, choose your stage with the tabs, then a topic and a lecture. Mark it done at the end for +10 GIS Points.');
for (const st of stree.stages) feature('sociology', 'lessons', `${st.label} Sociology`, S + '#' + st.hash, `${st.topics.length} topics for ${st.label}.`, `Open the ${st.label} tab in Lectures.`, { stage: st.label });
feature('sociology', 'models', 'Live models', S + '#models', 'Interactive models of society, such as social mobility and crime statistics.', 'Open Live models from the top bar.');
feature('sociology', 'films', 'Films', S + '#films', 'Short narrated films for the big debates.', 'Open Films from the top bar.');
feature('sociology', 'studies', 'Key studies', S + '#studies', 'Every key study: who, when, what they found and how to use it.', 'Open Key studies from the top bar and filter by topic.');
feature('sociology', 'terms', 'Definitions', S + '#definitions', 'Every definition from the lectures.', 'Open Definitions.');
feature('sociology', 'flashcards', 'Flashcards', S + '#flashcards', 'Definition flashcards for each stage.', 'Open Flashcards, choose a stage and flip the cards.');
feature('sociology', 'practice', 'Quick quiz', S + '#quiz', 'Multiple-choice questions from the lectures; each correct answer earns +3 GIS Points once.', 'Open the quiz, choose a stage and answer.');
feature('sociology', 'progress', 'Your record', S + '#record', 'Lectures done and quiz results on this device.', 'Open Your record from the top bar.');
feature('sociology', 'checklist', 'Syllabus coverage', S + '#coverage', 'How the lectures cover each syllabus point.', 'Open Coverage.');
feature('sociology', 'written', 'Lecture questions', S + '#sociology', 'Each lecture has multiple-choice, short written (auto-marked) and extended essay questions with plans.', 'Open a lecture and scroll to its questions. A marked short answer earns +10 GIS Points.');
feature('sociology', 'search', 'Search', S + '#sociology', 'Search every lecture, concept and definition.', 'Use the search box in the top bar, or press / on a keyboard.');

// Design & Technology (Blueprint)
feature('design-and-technology', 'lessons', 'Learn (syllabus map)', D + '#learn', 'Every lesson in syllabus order for your exam year.', 'Tap Learn, choose a unit, then a lesson. Each has notes, tables, diagrams, key words, questions and cards.');
feature('design-and-technology', 'practice', 'Practise', D + '#practise', 'Multiple-choice questions, written questions, full papers, mock exams and a challenge.', 'Tap Practise and choose what to do.');
feature('design-and-technology', 'practice', 'Multiple-choice practice', D + '#practise/mcq', 'Multiple-choice questions by unit, with explanations.', 'Open Practise, then Multiple choice.');
feature('design-and-technology', 'written', 'Written questions', D + '#practise/written', 'Exam-style written questions marked on your device against a mark scheme.', 'Open Practise, then Written. Write your answer and press Mark.');
feature('design-and-technology', 'mock', 'Mock exams', D + '#practise/mock', 'Full timed mock papers (Paper 1 and Paper 3) for your exam year, marked on your device.', 'Open Practise, then Mock exams. Pick a paper and start the timer. Your results are saved on this device.');
feature('design-and-technology', 'mock', 'Paper practice', D + '#practise/paper', 'Practise a whole Paper 1 or Paper 3 section by section.', 'Open Practise, then Papers.');
feature('design-and-technology', 'olympiad', 'Challenge', D + '#practise/challenge', 'Hard, non-typical questions against the clock.', 'Open Practise, then Challenge.');
feature('design-and-technology', 'flashcards', 'Flashcards', D + '#revise/cards', 'Spaced-repetition cards for every lesson, key terms and memory hooks.', 'Open Revise, then Flashcards. Pick a deck, flip and rate each card.');
feature('design-and-technology', 'sheets', 'Quick notes', D + '#revise/notes', 'Short notes for every syllabus subtopic.', 'Open Revise, then Quick notes.');
feature('design-and-technology', 'terms', 'Glossary', D + '#revise/glossary', 'Every key term A to Z.', 'Open Revise, then Glossary, or tap any highlighted word in a lesson.');
feature('design-and-technology', 'films', 'Films', D + '#films', 'Short narrated films for the lessons.', 'Open Films (on phones it is inside Revise).');
feature('design-and-technology', 'lab', 'Workshop', D + '#lab', 'Hands-on tools: sketching, projection, materials, joints, mechanisms, electronics and more.', 'Tap Workshop and pick a tool.');
feature('design-and-technology', 'progress', 'Me', D + '#me', 'Your progress, syllabus checklist, challenge, leaderboard, shop and profile.', 'Tap Me.');
feature('design-and-technology', 'search', 'Search', D + '#search', 'Search lessons, terms, questions and notes.', 'Press the Search button in the menu, or Ctrl+K or / on a keyboard.');
// Drama
// The course kit's sites (subjects/course-kit): their pages, tools and papers come from data/tree.json
const KIT = ['french', 'spanish', 'malay', 'esl', 'psychology', 'art', 'photography'];
for (const k of KIT) {
  const T = json(`subjects/${k}/data/tree.json`), at = `subjects/${k}/index.html`;
  feature(k, 'lessons', 'Lessons', `${at}#${T.stages[0].hash}`, clip(T.stages.map(s => s.name).join(', '), 120) + '.', 'Pick a part, then a lesson. Each ends in Check yourself.');
  for (const t of T.tools) feature(k, 'practice', t[1], `${at}#tool/${t[0]}`, t[4], `Open ${T.toolsName} and choose ${t[1]}.`);
  if (T.mocks.length) feature(k, 'mock', 'Practice papers', `${at}#mocks`, clip(T.mocks.map(m => m.t).join(', '), 120) + '.', 'Open Practice papers and choose one. You can pause it and come back.');
  feature(k, 'flashcards', 'Flashcards', `${at}#flashcards`, 'Every card from the lessons. The ones you miss come back sooner.', 'Open Flashcards and tap a card to turn it over.');
}
const DM = 'subjects/drama/index.html';
feature('drama', 'lessons', 'Lessons', DM + '#drama', 'Forty lessons in syllabus order, from structure and voice to lighting, devising and the written exam.', 'Open Drama and pick a part, then a topic, then a lesson. Each ends in Check yourself.');
feature('drama', 'practice', 'Practice extracts', DM + '#extracts', 'Two original scenes with numbered lines and notes for actors, directors and designers.', 'Open Extracts, choose a scene, and tap a line to add your own note.');
feature('drama', 'progress', 'Notebook', DM + '#notebook', 'Your notes on your two extracts and your devised piece, kept on this device.', 'Open Notebook, fill in a box, and try the Section C questions beside it.');
feature('drama', 'mock', 'Mock papers', DM + '#mocks', 'Two full 80-mark written papers with a timer, model answers and bands.', 'Open Mock papers and choose a paper. You can pause it and come back.');
feature('drama', 'models', 'Diagrams and tools', DM + '#diagrams', 'Light a stage, mix a storm, change the staging and move the actors.', 'Open Diagrams and choose a tool.');
feature('drama', 'practice', 'Rehearse a part', DM + '#rehearse', 'Play a character in one of the two scenes while your device reads everybody else and waits for your lines.', 'Open Rehearse a part, choose a character and press Start. Say your line, then tap Said it.');
feature('drama', 'flashcards', 'Flashcards', DM + '#flashcards', 'Every drama term as a card. The ones you miss come back sooner.', 'Open Flashcards and tap a card to see its meaning.');

// Music (Score Room): the pages along its top bar
const MU = 'subjects/music/index.html';
feature('music', 'lessons', 'Chapters', MU + '#home', 'Revision chapters for theory, listening and set knowledge, starting with staff notation and clefs.', 'Open Chapters and pick a chapter. Each has notes you can hear and questions with explanations.');
feature('music', 'models', 'Explore', MU + '#explore', 'Interactive rooms: an instrument gallery, period rooms, an ensemble studio and a sheet music library.', 'Open Explore from the top bar and choose a room.');
feature('music', 'lab', 'Listening lab', MU + '#lab', 'Train your ear on pitch, rhythm and harmony with recorded sounds.', 'Open Listening lab and choose an exercise.');
feature('music', 'practice', 'Practice', MU + '#practice', 'Exam-style questions with explained answers.', 'Open Practice from the top bar.');
feature('music', 'progress', 'Question Bank', MU + '#review', 'Your marks and past answers, kept on this device.', 'Open Question Bank to review what you have answered.');
feature('music', 'models', 'Compose', MU + '#compose', 'Write and play back your own score.', 'Open Compose and add notes to the staff.');
feature('music', 'mock', 'Exam prep', MU + '#exam', 'Exam preparation for Cambridge IGCSE Music 0410: listening practice with mark schemes.', 'Open Exam prep from the top bar.');
const dtLabs = [...read('subjects/design-and-technology/site/labs.js').matchAll(/^page\('([a-z0-9-]+)', '((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)', '([^']*)'/gm)].map(m => ({ name: m[1], title: m[2].replace(/\\'/g, "'"), desc: m[3].replace(/\\'/g, "'"), group: m[4] }));
if (dtLabs.length < 10) throw new Error('DT labs: expected the page() list in labs.js');
const DT_KIND = { sketch: 'diagrams', projection: 'diagrams', design: 'lab', success: 'mock', exam: 'mock', cheats: 'sheets', quiz: 'practice', written: 'written', progress: 'progress', syllabus: 'checklist', challenge: 'olympiad', leaderboard: 'games', shop: 'shop', profile: 'settings', admin: 'teach', privacy: 'settings' };
for (const l of dtLabs) { const me = /^(me|progress)$/i.test(l.group); feature('design-and-technology', DT_KIND[l.name] || 'lab', l.title, D + (me ? '#me/' : '#lab/') + l.name, l.desc, `${me ? 'Tap Me' : 'Tap Workshop'}, then ${l.title}.`, { group: l.group }); }

// Physics (Twistor): its main sections
feature('physics', 'lessons', 'Physics topics', P + '#physics', 'Physics topics with notes, worked examples and derivations.', 'Tap Physics in the menu and choose a topic. Mark a topic understood for +10 GIS Points.');
feature('physics', 'lab', 'Practicals', P + '#practicals', 'Physics practicals explained step by step.', 'Tap Practicals in the menu.');
feature('physics', 'practice', 'Study', P + '#study', 'Study sessions with recall boxes and practice questions.', 'Tap Study in the menu.');
feature('physics', 'mock', 'Tests', P + '#test', 'Physics tests with mark schemes.', 'Tap Tests in the menu.');
feature('physics', 'flashcards', 'Cards', P + '#cards', 'Physics flashcards.', 'Open Cards.');
feature('physics', 'terms', 'Glossary', P + '#glossary', 'Physics key terms.', 'Open Glossary.');
feature('physics', 'films', 'Watch', P + '#watch', 'Physics videos.', 'Open Watch.');
feature('physics', 'mistakes', 'Mistakes', P + '#mistakes', 'Questions to review again.', 'Open Mistakes.');
feature('physics', 'planner', 'Planner', P + '#planner', 'A revision planner.', 'Open Planner.');
feature('physics', 'checklist', 'Coverage', P + '#coverage', 'Syllabus coverage.', 'Open Coverage.');

// The other subjects: their main pages
feature('mathematics', 'lessons', 'Mathematics', 'subjects/mathematics.html', 'Choose IGCSE revision (MathQuest) or competition maths (Vertex Maths), plus quick practice.', 'Open Mathematics and pick MathQuest or Vertex Maths.');
feature('mathematics', 'lessons', 'MathQuest', 'subjects/mathquest/index.html', 'Cambridge IGCSE and A Level maths with worked lessons, level tests, an adaptive study path and checkpoints.', 'Open MathQuest, choose your course, then follow the study path. Finishing a lesson earns +10 GIS Points.');
feature('mathematics', 'olympiad', 'Vertex Maths', 'subjects/vertex-maths/index.html', 'Competition maths (AMC, AIME, UKMT, IMO) with narrated video lessons, typed-answer practice, an adaptive level test, contest problems and a Maths Lab.', 'Open Vertex Maths, take the level test or pick a topic.');
feature('computer-science', 'lessons', 'PyQuest · IGCSE Computer Science', 'subjects/pyquest/index.html#igcse', 'The 0478 syllabus with topic notes, worked examples and exam practice, plus Python lessons and a Code Lab.', 'Open PyQuest. IGCSE topics are under IGCSE; Python lessons have three coding exercises each.');
feature('computer-science', 'practice', 'Python lessons', 'subjects/python.html', 'Learn Python with PyQuest lessons and a browser-based coding lab.', 'Open Python and start the first lesson.');
feature('computer-science', 'practice', 'Guided practice · IGCSE Computer Science', 'subjects/igcse-cs/index.html#/guided', 'Endless questions from the topics you choose, aimed at your weakest lessons. Written answers are marked by the local AI on your device.', 'Open IGCSE Computer Science, then Guided practice in the top bar. Download the local AI once to unlock it.');
feature('english-language', 'lessons', 'English Studio', 'subjects/english-language.html', 'Original questions, a timed writing workspace and guided feedback for First Language English.', 'Open English Studio and pick a skill.');
feature('english-language', 'practice', 'English practice', 'subjects/english-language.html#practice', 'Practice questions and a writing workspace.', 'Open the practice area, write a response and mark it reviewed for +10 GIS Points.');
feature('english-language', 'lab', 'Reading Lab', 'subjects/english-reading-lab.html', 'Annotate an original passage and answer questions on it.', 'Open the Reading Lab.');
feature('english-language', 'mistakes', 'Mistake Notebook', 'subjects/english-mistake-notebook.html', 'Save mistakes and track how you fixed them.', 'Open the Mistake Notebook.');
feature('english-literature', 'lessons', 'English Study Desk', 'english-study-desk/index.html', 'Worked examples, quizzes, exam guides and revision downloads for Literature in English 0475.', 'Open the Study Desk.');
feature('geography', 'lessons', 'Geography', 'subjects/geography.html', 'Revision notes and quick practice for landscapes, populations and human activity.', 'Open Geography, read a topic, try the quick practice and mark it complete.');
feature('history', 'lessons', 'History', 'subjects/history.html', 'History topics and lessons, practice papers, quiz, flashcards, timelines and mock exams.', 'Open History and pick a topic, then a lesson.');

// Biology's investigations and DT's mock papers become searchable items too (below).

/* ---------- 3. GIS Points: how to earn, read from points.html ---------- */
const pointsHtml = read('points.html');
const earn = {};
const EARN_ID = { 'Business Studies': 'business', 'Design & Technology': 'design-and-technology' };
for (const m of pointsHtml.matchAll(/<article class="earn-subject">\s*<h3>([\s\S]*?)<\/h3>([\s\S]*?)<\/article>/g)) {
  const name = decode(m[1]).trim(), id = EARN_ID[name] || SUBJECT_ID[name]; if (!id) { warn.push('points.html: unknown subject ' + name); continue; }
  earn[id] = [...m[2].matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)].map(x => [clip(x[1], 150), decode(x[2]).trim()]).slice(0, 5);
}
// gis-points.js names the current main way to earn in each subject; it wins where points.html still describes an older app.
const gp = read('gis-points.js');
for (const m of gp.matchAll(/\["([a-z-]+)", "[^"]+", "[^"]+", "([^"]+)"/g)) {
  const id = m[1] === 'business-studies' ? 'business' : m[1];
  if (!SUBJ[id]) continue;
  if (id === 'design-and-technology') earn[id] = [[m[2] + '.', 'varies']];
  else if (!earn[id] || !earn[id].length) earn[id] = [[m[2] + '.', '']];
}

/* ---------- 4. FAQs ---------- */
const faqs = [
  { id: 'points', k: 'points', q: 'How do I earn GIS Points?', kw: 'gis points point coins rewards reward earn earning balance xp wallet',
    a: 'GIS Points are Fresh’s revision rewards, one balance shared by every subject. You earn them by studying: a correct quiz answer usually earns 3, a finished lesson or reviewed written answer earns 10, and longer challenges up to 20. Most rewards pay once per question or lesson. Tap the ✦ GIS Points button to see your balance by subject. You can spend points in subject shops, such as the Blueprint (DT) Shop.',
    links: [['How to earn GIS Points', 'points.html#ways-to-earn'], ['Blueprint Shop', D + '#me/shop'], ['All subjects', 'index.html#subjects']] },
  { id: 'saving', k: 'saving', q: 'Is my progress saved?', kw: 'save saved saving lose lost account accounts sign signin login log device browser sync another computer backup export transfer',
    per: {
      biology: 'Biology: Settings has Export and Import for your Biology data.',
      economics: 'Economics: Tools, My progress has Export progress CSV.',
      business: 'Business: Tools, My progress has Export progress CSV.',
      'design-and-technology': 'Blueprint (DT): Me, My Space makes a sync link that carries your progress to another device.',
      'computer-science': 'PyQuest: open Local profile to download or restore a backup.',
      mathematics: 'MathQuest and Vertex Maths have local backup tools.',
    },
    a: 'Yes. Fresh needs no account: your progress, answers and GIS Points are saved in this browser on this device. Clearing site data, private browsing or another browser starts fresh. To move or keep work, export it: Biology has Export in Settings, Economics and Business have Export progress CSV in My progress, PyQuest has a local profile backup, and Blueprint (DT) can make a sync link.',
    links: [['Privacy notice', 'privacy.html'], ['Biology settings', B + '#settings'], ['Business progress', Z + '#tool/progress'], ['DT profile and sync', D + '#me/profile']] },
  { id: 'ai', k: 'ai', q: 'How does the local AI marking work?', kw: 'ai local ai marking marker mark model download downloads machine learning written answers feedback gpt slow',
    a: 'Economics and Business mark your written answers with a small AI model that runs inside your browser, so your answers never leave the device. The first time, the model files download (a few hundred MB) and are kept in the browser, so later marks start faster. Treat AI marks as practice and check the mark scheme. Blueprint (DT) and Biology mark written answers on the device with mark-scheme rules, no download needed. In every subject you can also press Mark it myself to mark your answer with the mark scheme. Quilio Chemistry’s Tutor and Freshly share one Site AI: a single download (about 400 MB) for the whole site. Tap AI at the top of this chat to download it, and to add subject packs that let me answer from each subject’s own notes.',
    links: [['Economics exam practice', E + '#practice'], ['Business AI marker', Z + '#tool/marker'], ['DT written questions', D + '#practise/written'], ['Privacy: AI marking', 'privacy.html']] },
  { id: 'tier', k: 'tier', q: 'How do I change my exam year, tier or level?', kw: 'year tier tiers core extended supplement 2027 2028 2029 2030 edition stage stages ks3 alevel level foundation higher',
    per: {
      biology: 'Biology: tap Core or Extended at the top of the lessons (or change it in Settings). Extended adds the Supplement content for Papers 2 and 4.',
      'design-and-technology': 'Blueprint (DT): use the exam-year switch in the top bar: 2027 (Resistant Materials) or 2028–30 (Materials). Lessons, questions and mocks follow your choice.',
      chemistry: 'Chemistry: choose KS3, IGCSE, AS Level or A Level with the stage tabs in Lectures.',
      sociology: 'Sociology: choose KS3, IGCSE, AS Level or A Level with the stage tabs in Lectures.',
      mathematics: 'MathQuest: choose your course (IGCSE or A Level) when you start; you can change it later.',
    },
    a: 'Each subject has its own switch. Biology: the Core / Extended buttons at the top (or Settings). Design & Technology (Blueprint): the 2027 / 2028–30 exam-year switch in the top bar. Chemistry and Sociology: the KS3, IGCSE, AS and A Level stage tabs. MathQuest asks for your course when you start.',
    links: [['Biology settings', B + '#settings'], ['Blueprint (DT)', D + '#learn'], ['Chemistry stages', C + '#chemistry'], ['Sociology stages', S + '#sociology']] },
  { id: 'privacy', k: 'privacy', q: 'Is Fresh private?', kw: 'privacy private data personal tracking track cookies safe safety collect collected spy who can see gdpr',
    a: 'Fresh has no accounts and no tracking. Your work stays in this browser. The local AI models run on your device, and only the model files are downloaded, never your answers. People who share your browser profile could see your saved work.',
    links: [['Privacy notice', 'privacy.html']] },
  { id: 'offline', k: 'offline', q: 'Does Fresh work offline?', kw: 'offline without internet no internet wifi no wifi connection airplane flight',
    a: 'Pages you have already opened often still work if your connection drops, and everything you save stays on the device. The local AI models need the internet the first time they download; after that they are kept in your browser. My instant answers work without the internet once I have loaded.',
    links: [['Privacy notice', 'privacy.html']] },
  { id: 'reset', k: 'reset', q: 'How do I reset or delete my progress?', kw: 'reset delete clear remove erase wipe start over restart progress data history',
    a: 'Export anything you want to keep first. Biology has Reset in Settings. To remove everything Fresh saved, clear this site’s data in your browser settings (this also clears your GIS Points and any downloaded AI models).',
    links: [['Biology settings', B + '#settings'], ['Privacy: remove saved work', 'privacy.html']] },
  { id: 'contact', k: 'contact', q: 'Who made Fresh and how do I contact the team?', kw: 'contact team who made made by creator creators developers developer email report bug problem broken feedback suggestion about us',
    a: 'Fresh is an independent student project. The About Us & Contacts page lists the team and a contact for each subject, so you can report a problem or suggest something.',
    links: [['About Us & Contacts', 'contacts.html'], ['Subject contacts', 'contacts.html#subjects']] },
  { id: 'freshly', k: 'freshly', q: 'What can Freshly do?', kw: 'freshly who are you what are you what can you do help helper bot assistant chatbot how do you work pack packs smarter',
    a: 'I’m Freshly, Fresh’s helper. I can tell you which subjects Fresh has, where things are (flashcards, practice, mock papers, films, labs, progress, settings, GIS Points) and how to use them, and I can find lessons and key terms across subjects. My instant answers come from a small index of the site and work without a download. Tap AI at the top of this chat for Freshly AI: the Site AI (one on-device model, about 400 MB, shared by the whole site) explains answers in its own words, and subject packs let me answer questions about each subject from its own notes, key terms and mark schemes, with links. Everything runs on your device.',
    links: [['All subjects', 'index.html#subjects']] },
  { id: 'subjects', k: 'subjects', q: 'Which subjects are on Fresh?', kw: 'subjects which subjects list all subjects what subjects courses available offer igcse directory',
    a: `Fresh has ${subjects.length} IGCSE subjects: ${subjects.map(s => s.name).join(', ')}.`,
    links: [['All subjects', 'index.html#subjects'], ['Science hub', 'subjects/science.html']] },
  { id: 'space', k: 'space', q: 'What is Since 1958: Beyond?', kw: 'space since 1958 beyond nasa moon mars voyager 3d planets solar system galaxies',
    a: 'Since 1958: Beyond is an interactive 3D tour of NASA’s history: every machine left on the Moon, on Mars and in deep space, placed where it really is today.',
    links: [['Since 1958: Beyond', 'since-1958/index.html']] },
  { id: 'atlas', k: 'atlas', q: 'What is Celestial Atlas?', kw: 'celestial atlas astronomy planets stars galaxies black hole rocket moon phases seasons orbits redshift hubble space physics lessons',
    a: 'Celestial Atlas is a 3D astronomy site: explore the planets, stars and galaxies, fly a rocket to the Moon, and take short lessons with quizzes for the space topics in IGCSE and A Level Physics.',
    links: [['Celestial Atlas', 'celestial-atlas/index.html'], ['Space physics lessons', 'celestial-atlas/index.html#learn']] },
  { id: 'showcase', k: 'showcase', q: 'What has Fresh made with AI?', kw: 'showcase made built with ai projects games send my build submit community makers how it was made',
    a: 'The Showcase has everything the community has made with AI: games, space worlds, 3D labs and study sites, with how each one was made. You can send in your own build there too.',
    links: [['Showcase', 'showcase/index.html'], ['Send us your build', 'showcase/index.html#send']] },
  { id: 'build', k: 'build', q: 'How do I start building with AI?', kw: 'build with ai vibe coding learn to code make a game website never coded beginner first game roblox obby quests prompt',
    a: 'Build with AI has nine short quests that take you from one sentence to your own game or website, even if you have never coded. You can run what you make right on the page.',
    links: [['Build with AI', 'build-with-ai/index.html'], ['Build anything', 'build-with-ai/index.html#free-1']] },
  { id: 'world', k: 'world', q: 'What is Fresh World?', kw: 'fresh world roblox game islands play with friends obby multiplayer',
    a: 'Fresh World is everything Fresh has built as nine islands on Roblox, with a small game on each. It opens on Roblox soon; until then you can fly round it on its page.',
    links: [['Fresh World', 'world/index.html']] },
  { id: 'jam', k: 'jam', q: 'What is Fresh Jam?', kw: 'jam game jam hackathon weekend build theme vote competition idea machine',
    a: 'Fresh Jam is a weekend where everyone gets the same theme and builds something with AI, then everyone plays the entries and votes. The page has the dates, the rules and an idea machine.',
    links: [['Fresh Jam', 'jam/index.html'], ['Get an idea', 'jam/index.html#ideas']] },
];

/* ---------- 5. searchable content: lessons and key terms ---------- */
// Each item: [kind, subject, title, text, url]. kind: L lesson, P topic or unit, T key term, K key study, X practical or tool, M mock paper.
const items = [];
const seen = new Set();
const add = (kind, s, title, text, url, n = 150) => { title = plain(title); if (!title) return; const key = kind + s + title.toLowerCase(); if (seen.has(key)) return; seen.add(key); items.push([kind, s, clip(title, 90), clip(text || '', n), url]); };

// Biology
const bio = await import(pathToFileURL(join(ROOT, 'subjects/biology/src/content.js')).href);
const OFFICIAL = literalAfter('subjects/biology/site/app.js', 'const OFFICIAL');
const bTopic = {}; bio.topics.forEach(t => { bTopic[t.id] = t; add('P', 'biology', `Topic ${t.n}: ${OFFICIAL[t.n - 1] || t.title}`, t.summary, B + '#' + t.id); });
bio.lessons.forEach(l => add('L', 'biology', l.title, (l.tier === 'supplement' ? 'Extended. ' : '') + firstSentence(l.body), B + '#' + l.id));
bio.glossary.forEach(g => add('T', 'biology', g.term, g.definition, B + '#' + g.topicId, 140));
for (const m of read('subjects/biology/site/lab.js').matchAll(/LIST\.push\(\{\s*id: '([a-z0-9-]+)', title: '((?:[^'\\]|\\.)*)', topic: '(t\d+)'[\s\S]*?aim: '((?:[^'\\]|\\.)*)'/g)) add('X', 'biology', 'Practical: ' + m[2].replace(/\\'/g, "'"), m[4].replace(/\\'/g, "'"), B + '#lab/' + m[1]);
(bio.papers || []).forEach(p => add('M', 'biology', `Paper ${p.n}: ${p.title}`, `A timed mini mock in the Exam centre (the real paper is ${p.min} minutes, ${p.marks} marks).`, B + '#exams'));

// Chemistry: lectures (tree.json) and the IGCSE, AS and A Level dictionaries
for (const st of ctree.stages) for (const t of st.topics) {
  add('P', 'chemistry', `${st.label} topic ${t.n}: ${t.title}`, `${t.lectures.length} lectures.`, C + `#${st.hash}-t${t.n}`);
  for (const l of t.lectures) add('L', 'chemistry', `${l.title} (${st.label})`, l.blurb, C + '#' + l.id);
}
const qdict = runScript(['subjects/chemistry/js/dict-igcse.js', 'subjects/chemistry/js/dict-as.js', 'subjects/chemistry/js/dict-a2.js'], []).window.QDICT || [];
const stageLabel = Object.fromEntries(ctree.stages.map(s => [s.id, s.label]));
for (const e of qdict) add('T', 'chemistry', e.t + (e.s !== 'igcse' ? ` (${stageLabel[e.s] || e.s})` : ''), e.d, C + `#dictionary/${e.s}/${encodeURIComponent(plain(e.t))}`, 130);

// Economics: the catalogue, explanations and key points (the same files the site reads)
const econ = runScript(['subjects/economics/catalog.js', 'subjects/economics/lesson-points.js', 'subjects/economics/explanations.js'], ['catalog', 'lessonPoints', 'foundationPoints', 'explanations', 'supplementaryGlossary']);
econ.catalog.forEach((c, ci) => {
  add('P', 'economics', `Chapter ${ci < 6 ? ci + 1 : 'Skills'}: ${c.title}`, c.groups.map(g => g.title).join(', '), E + '#c' + (ci + 1));
  c.groups.forEach(g => g.lessons.forEach(l => {
    const ex = econ.explanations[l.id] || [];
    add('L', 'economics', l.title, firstSentence(ex[1] || g.title), E + '#l' + l.id);
    for (const [term, def] of (econ.lessonPoints[l.id] || (econ.foundationPoints || {})[l.id] || [])) add('T', 'economics', term, def, E + '#l' + l.id, 130);
  }));
});
(econ.supplementaryGlossary || []).forEach(([t, d]) => add('T', 'economics', t, d, E + '#terms', 130));

// Business: lessons.json and glossary.json, linked the way the site links them
const blessons = json('subjects/business/data/lessons.json'), bgloss = json('subjects/business/data/glossary.json');
// a key term opens the lesson that owns its 0264 code, as codeOwner in learn/site/app.js: an exact code, else the longest parent code
const bizLessons = Object.values(blessons).flatMap(sec => sec.lessons);
const bizOwner = code => {
  const s = String(code || '').split(' ')[0], exact = bizLessons.find(l => (l.syllabusCodes || []).includes(s));
  let best = exact ? { l: exact } : null;
  if (!best) for (const l of bizLessons) for (const c of l.syllabusCodes || []) if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { l, c };
  return best && Z + '#l' + best.l.id.replace('.', '-');
};
Object.values(blessons).forEach(sec => {
  add('P', 'business', `Section ${sec.code}: ${sec.title}`, sec.description, Z + '#s' + sec.code);
  sec.lessons.forEach(l => add('L', 'business', l.title, l.objective, Z + '#l' + l.id.replace('.', '-')));
});
bgloss.forEach(g => add('T', 'business', g.term, g.definition, bizOwner(g.syllabusRef) || Z + '#terms', 130));

// Sociology: tree.json lectures, plus the !def and !study cards in src/*.txt
for (const st of stree.stages) for (const t of st.topics) {
  add('P', 'sociology', `${st.label} topic ${t.n}: ${t.title}`, `${t.lectures.length} lectures.`, S + `#${st.hash}-t${t.n}`);
  for (const l of t.lectures) add('L', 'sociology', `${l.title} (${st.label})`, l.blurb, S + '#' + l.id);
}
const socIds = new Set(stree.stages.flatMap(s => s.topics.flatMap(t => t.lectures.map(l => l.id))));
for (const f of readdirSync(join(ROOT, 'subjects/sociology/src')).filter(f => f.endsWith('.txt')).sort()) {
  let lec = null;
  for (const line of read('subjects/sociology/src/' + f).split(/\r?\n/)) {
    const h = /^== (\S+)/.exec(line); if (h) { lec = socIds.has(h[1]) ? h[1] : null; continue; }
    if (!lec) continue;
    const d = /^!def ([^|]+)\|(.+)$/.exec(line); if (d) add('T', 'sociology', d[1].trim(), d[2].trim(), S + '#' + lec, 130);
    const k = /^!study ([^|]+)\|([^|]+)\|([^|]+)/.exec(line); if (k) add('K', 'sociology', `${k[1].trim()}: ${k[2].trim()}`, k[3].trim(), S + '#' + lec, 130);
  }
}

// Drama: tree.json lessons, plus the !def terms in src/*.txt
const drIds = new Set();
for (const st of json('subjects/drama/data/tree.json').stages) for (const t of st.topics) {
  add('P', 'drama', `${st.label} topic ${t.n}: ${t.title}`, `${t.lectures.length} lessons.`, `${DM}#${st.hash}-t${t.n}`);
  for (const l of t.lectures) { drIds.add(l.id); add('L', 'drama', l.title, l.blurb, `${DM}#${l.id}`); }
}
for (const f of readdirSync(join(ROOT, 'subjects/drama/src')).filter(f => f.endsWith('.txt')).sort()) {
  let les = null;
  for (const line of read('subjects/drama/src/' + f).split(/\r?\n/)) {
    const h = /^== (\S+)/.exec(line); if (h) { les = drIds.has(h[1]) ? h[1] : null; continue; }
    const d = les && /^!def ([^|]+)\|(.+)$/.exec(line); if (d) add('T', 'drama', d[1].trim(), d[2].trim(), `${DM}#${les}`, 130);
  }
}

// The course kit's sites: tree.json lessons, plus the !def terms in src/*.txt
for (const k of KIT) {
  const ids = new Set(), at = `subjects/${k}/index.html`;
  for (const st of json(`subjects/${k}/data/tree.json`).stages) for (const t of st.topics) {
    add('P', k, `${st.label}: ${t.title}`, `${t.lectures.length} lessons.`, `${at}#${st.hash}`);
    for (const l of t.lectures) { ids.add(l.id); add('L', k, l.title, l.blurb || t.title, `${at}#${l.id}`); }
  }
  for (const f of readdirSync(join(ROOT, `subjects/${k}/src`)).filter(f => f.endsWith('.txt')).sort()) {
    let les = null;
    for (const line of read(`subjects/${k}/src/${f}`).split(/\r?\n/)) {
      const h = /^==\+? (\S+)/.exec(line); if (h) { les = ids.has(h[1]) ? h[1] : null; continue; }
      const d = les && /^!def ([^|]+)\|(.+)$/.exec(line); if (d) add('T', k, d[1].trim(), d[2].trim(), `${at}#${les}`, 130);
    }
  }
}

// Design & Technology (Blueprint): lessons, key words, glossary and mock papers
const DT_UNITS = ['design', 'systems', 'materials', 'making'];
const dtLessonIds = new Set();
for (const u of DT_UNITS) {
  const d = json(`subjects/design-and-technology/site/content/${u}.json`);
  add('P', 'design-and-technology', `Unit: ${d.title}`, d.lessons.map(l => l.title).slice(0, 6).join(', '), D + '#learn');
  for (const l of d.lessons) {
    dtLessonIds.add(l.id);
    const yrs = (l.editions || []).length === 1 ? (l.editions[0] === '2027' ? '2027 exam only. ' : '2028–30 only. ') : '';
    add('L', 'design-and-technology', l.title, yrs + l.summary, D + '#' + l.id);
    for (const c of l.cards || []) { const f = plain(c.front); if (f.split(/\s+/).length <= 5 && !/[?]$/.test(f) && !/^(what|why|how|name|give|state|which|describe|explain|list|when|who)\b/i.test(f)) add('T', 'design-and-technology', f, c.back, D + '#' + l.id, 130); }
  }
}
const dtLegacy = json('subjects/design-and-technology/site/data/legacy.json');
(dtLegacy.GLOSS || []).forEach(([t, d]) => add('T', 'design-and-technology', t, d, D + '#revise/glossary', 130));
for (const p of json('subjects/design-and-technology/site/content/papers.json').papers) add('M', 'design-and-technology', p.title, `${p.edition === '2027' ? '2027 exam' : '2028–30 exams'} · ${p.minutes} minutes · ${p.marks} marks. Open it in Practise, Mock exams.`, D + '#practise/mock');
dtLabs.forEach(l => add('X', 'design-and-technology', l.title, l.desc, D + (/^(me|progress)$/i.test(l.group) ? '#me/' : '#lab/') + l.name));

/* ---------- 6. pages outside the subject sites ---------- */
const pages = [
  ['home', 'Fresh homepage', 'index.html', 'The subject directory, your GIS Points and Since 1958: Beyond.'],
  ['points', 'How to earn GIS Points', 'points.html', 'Every way to earn GIS Points, subject by subject.'],
  ['privacy', 'Privacy notice', 'privacy.html', 'What Fresh saves in your browser and how AI marking works.'],
  ['contacts', 'About Us & Contacts', 'contacts.html', 'The team and subject contacts.'],
  ['science', 'Fresh Science hub', 'subjects/science.html', 'Fresh Biology, Quilio Chemistry and Twistor Physics in one place.'],
  ['space', 'Since 1958: Beyond', 'since-1958/index.html', 'An interactive 3D tour of NASA’s machines on the Moon, Mars and in deep space.'],
  ['atlas', 'Celestial Atlas', 'celestial-atlas/index.html', 'Planets, stars and galaxies in 3D, with IGCSE and A Level space physics lessons.'],
  ['showcase', 'Showcase', 'showcase/index.html', 'Everything the community has made with AI, how it was made, and where to send your own build.'],
  ['build', 'Build with AI', 'build-with-ai/index.html', 'Nine short quests to your first game or website made with AI, for anyone who has never coded.'],
  ['world', 'Fresh World', 'world/index.html', 'Nine islands to play with your friends, opening on Roblox soon. Fly round them now.'],
  ['jam', 'Fresh Jam', 'jam/index.html', 'Build something with AI in a weekend. Dates, rules and an idea machine.'],
].map(([id, name, url, desc]) => { if (!has(url)) throw new Error('page missing: ' + url); return { id, name, url, desc }; });

for (const s of subjects) if (s.example && !items.some(x => x[1] === s.id && plain(x[2]).toLowerCase().includes(s.example))) throw new Error(`example "${s.example}" is not among ${s.id}'s items`);

/* ---------- 7. write ---------- */
const subjIndex = Object.fromEntries(subjects.map((s, i) => [s.id, i]));
const out = {
  v: 1,
  concepts: CONCEPTS,
  subjects: subjects.map(s => ({ ...s, offers: [...new Set(features.filter(f => f.s === s.id).map(f => f.k))] })),
  pages,
  features,
  faqs,
  earn,
  items: items.map(([k, s, t, x, u]) => [k, subjIndex[s], t, x, u]),
};
const body = JSON.stringify(out);
out.hash = createHash('sha256').update(body).digest('hex').slice(0, 12);
const text = JSON.stringify(out);
const counts = items.reduce((a, x) => (a[x[0]] = (a[x[0]] || 0) + 1, a), {});
console.log(`Freshly index: ${subjects.length} subjects, ${features.length} features, ${faqs.length} FAQs, ${items.length} items (${Object.entries(counts).map(([k, n]) => k + ' ' + n).join(', ')}), ${(text.length / 1024).toFixed(0)} KB, hash ${out.hash}`);
for (const w of warn) console.warn('warning: ' + w);
if (!process.argv.includes('--check')) writeFileSync(join(ROOT, 'freshly/index.json'), text + '\n');
export default out;
