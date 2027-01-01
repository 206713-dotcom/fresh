// Fresh Squeeze: makes the quiz sets (data/<subject>/<set>.json and data/index.json) from the checked multiple-choice
// questions the subject sites already have, plus the "Other" sets written for the game (src/other.txt).
// Run: node squeeze/build.mjs     (from anywhere; add --list to see every set)
// A set is { t: title, g: group (IGCSE, A Level ...), u: where to learn it, q: [[question, [right, wrong, wrong, wrong], why, code?]] }.
// The right answer is always first here; the game shuffles the order each time.
// Only questions that work read quickly on a phone are kept: short, whole without a picture or a passage, and with a right
// answer that does not stand out by its length.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const ROOT = new URL('../', import.meta.url), OUT = new URL('squeeze/data/', ROOT);
const read = f => readFileSync(new URL(f, ROOT), 'utf8'), json = f => JSON.parse(read(f)), ls = d => readdirSync(new URL(d, ROOT)).sort();
const SUBJECTS = createRequire(import.meta.url)('./subjects.js');
const PER = 20, MIN = 6;

// simple maths written in TeX becomes plain text ($\frac{1}{2}x^2$ -> 1/2 x²); anything harder keeps its $, and is left out
let TEX = false;
const tex = m => { const t = m.replace(/\\[dt]?frac\{([\w.]+)\}\{([\w.]+)\}/g, '$1/$2 ').replace(/\\sqrt\{(\w+)\}/g, '√$1').replace(/\\(?:mathrm|text)\{([^{}]*)\}/g, '$1').replace(/\^\{?\\circ\}?/g, '°').replace(/\^\{([^{}]+)\}/g, (_, x) => sup(x)).replace(/\^(\w)/g, (_, x) => sup(x)).replace(/_\{?(\d)\}?/g, (_, x) => sub(x))
  .replace(/\\(times|div|pi|theta|le|leq|ge|geq|ne|neq|pm|cdot|approx|alpha|beta|lambda|mu|sigma|infty|to|circ|left|right|sin|cos|tan|ln|log|int|sum|quad|cap|cup|in|mid)(?![a-z])/g, (_, k) => ({ times: '×', div: '÷', pi: 'π', theta: 'θ', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', pm: '±', cdot: '·', approx: '≈', alpha: 'α', beta: 'β', lambda: 'λ', mu: 'μ', sigma: 'σ', infty: '∞', to: '→', circ: '°', left: '', right: '', int: '∫', sum: 'Σ', quad: ' ', cap: '∩', cup: '∪', in: '∈', mid: '|' })[k] ?? k + ' ').replace(/\\[,;:! ]/g, ' ').replace(/(^|[^\w])-/g, '$1−'); return /[\\{}]|\^/.test(t) ? '$' + m + '$' : t.replace(/ +(?=[²³⁴⁻₂₃₁₀ₙ])/g, '').replace(/ +\)/g, ')').trim(); };
const strip = s => (TEX ? String(s ?? '').replace(/\\\$/g, 'S$').replace(/(?<!S)\$([^$]+)\$/g, (_, m) => tex(m)).replace(/S\$/g, '$') : String(s ?? '')).replace(/\{\{blank\}\}/g, ' _____ ').replace(/<(\w+)[^>]*>\s*blank\s*<\/\1>/g, ' _____ ').replace(/<sup>(.*?)<\/sup>/g, (_, x) => sup(x)).replace(/<sub>(.*?)<\/sub>/g, (_, x) => sub(x)).replace(/<br\s*\/?>|<\/(?:p|li|div|h\d|tr)>/g, ' ').replace(/<[a-z/][^>]*>/gi, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/&([lr]dquo);/g, (_, x) => x === 'ldquo' ? '“' : '”').replace(/&times;/g, '×').replace(/&minus;/g, '−').replace(/&ndash;/g, '–').replace(/&pound;/g, '£').replace(/&deg;/g, '°').replace(/&divide;/g, '÷')
  .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/(^|[\s(“"‘])\*([^*\s][^*]*)\*(?=$|[\s,.;:!?)”"’])/g, '$1$2').replace(/`([^`]+)`/g, '$1').replace(/\{([^{}]+)\}/g, '$1').replace(/\s+/g, ' ').trim();
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻', n: 'ⁿ', x: 'ˣ' }, SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const map = (M, mark) => x => [...x].every(c => M[c]) ? [...x].map(c => M[c]).join('') : mark + x; const sup = map(SUP, '^'), sub = map(SUB, '_');

// ---------- what makes a question fit for the game ----------
const NEEDS = /\b(the|this|that|each|following) (diagram|graph|passage|extract|table|picture|photograph|figure|map|chart|flowchart|source|poem|stanza|recording|score|circuit|code|program|pseudocode|algorithm)\b.*\b(shows?|shown|above|below|here)\b|\b(shown|listed) (above|below|here)\b|\babove\b.{0,12}\?|\b(from|in|according to|does) the (text|passage|extract|recording)\b|\bin line(s)? \d|\blines? \d+( ?[–-] ?\d+)?\b|\bthis (graph|diagram|passage|extract|poem|source|program|code|text|picture)\b|^listen\b|^hear|⟦|¦|\\\(|\\[a-z]+|\[\[|https?:/i;
const RELATIVE = /^(all|none|both|neither|any) (of )?(the )?(above|these|of them)\b|\b(options?|answers?) [A-D]\b|^[A-D] (and|or) [A-D]$/i;
const LETTER = /\b(option|choice|answer) [A-D]\b|\b[A-D] (is|was|goes|confuses|describes|and [A-D])\b|^\(?[A-D]\)? ?[:.]/;
const why = dropped => { WHY[dropped] = (WHY[dropped] || 0) + 1; return null; }; let WHY = {};
function fit(q, opts, a, w, code, passage) {
  if (/<(table|svg|img)/i.test(q)) return why('needs something else on the page');
  const Q = strip(q), O = opts.map(strip), R = O[a]; let W = strip(w);
  if (!Q || O.length < 3 || O.length > 5 || !R || O.some(o => !o)) return why('shape');
  if (Q.length > (passage ? 360 : code ? 150 : 210) || Math.max(...O.map(o => o.length)) > 95 || (code && (code.split('\n').length > 9 || code.split('\n').some(l => l.length > 46)))) return why('long');
  if (NEEDS.test(Q) && !code && !passage) return why('needs something else on the page');
  if (O.some(o => RELATIVE.test(o)) || O.some(o => /⟦|¦|\\[a-z]|\n/i.test(o)) || /\$[^$\d][^$]*\$/.test(Q + O.join())) return why('options');
  if (new Set(O.map(o => o.toLowerCase())).size !== O.length && new Set(O).size !== O.length) return why('same option twice');
  const longest = Math.max(...O.filter((_, i) => i !== a).map(o => o.length)); if (R.length > 26 && R.length > longest * 1.6) return why('right answer stands out');
  if (LETTER.test(W) || /⟦|¦|\\[a-z]|\$[^$\d][^$]*\$/i.test(W)) W = '';
  if (W.length > 260) { const cut = W.slice(0, 260), i = cut.lastIndexOf('. '); W = i > 60 ? cut.slice(0, i + 1) : cut.replace(/\s\S*$/, '') + ' …'; }
  const wrong = O.filter((_, i) => i !== a).slice(0, 3);
  return code ? [Q, [R, ...wrong], W, code] : [Q, [R, ...wrong], W];
}
// evenly from the whole list, so a set covers every lesson of its topic
const spread = (list, n) => list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.floor(i * list.length / n)]);
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

const BANK = {}, seen = {};
/** add(subject, title, group, learn url, raw questions [[q, options, right index, why, code]], sets at most) */
function add(id, title, group, url, raw, most = 2) {
  const S = BANK[id] ||= []; const had = seen[id] ||= new Set();
  const good = []; for (const r of raw) { if (!Array.isArray(r[1])) continue; const k = strip(r[0]).toLowerCase() + '|' + (r[4] || '') + strip(r[1][r[2]] ?? '').toLowerCase(); if (had.has(k)) continue; const f = fit(...r); if (f) { had.add(k); good.push(f); } }
  if (good.length < MIN) { small.push(`${id}: ${title} (${good.length} of ${raw.length})`); return; }
  const n = Math.min(most, Math.max(1, Math.floor(good.length / 14))), pick = spread(good, n * PER);
  for (let i = 0; i < n; i++) {
    const q = pick.filter((_, k) => k % n === i), t = n > 1 ? `${strip(title)} ${i + 1}` : strip(title);
    let s = slug((group && group !== 'IGCSE' ? group + ' ' : '') + t); while (S.some(x => x.id === s)) s += '-b';
    S.push({ id: s, t, g: group || '', u: url || '', q });
  }
}
const small = [];

// ---------- the sites whose lessons are text ("C:" lines) ----------
function lessonsOf(files) {
  const L = {}; let cur = null;
  for (const f of files) for (const line of read(f).split(/\r?\n/)) {
    let m; if ((m = /^==\+?\s+(\S+)/.exec(line))) { cur = L[m[1]] ||= []; continue; }
    if (!cur || !(m = /^C:\s*(?:\[\d+\]\s*)?(.*)$/.exec(line))) continue;
    const p = m[1].split(' | ').map(s => s.trim()), o = p.slice(1).filter((x, i) => i < 4), a = o.findIndex(x => x.startsWith('*'));
    if (a >= 0) cur.push([p[0], o.map((x, i) => i === a ? x.slice(1) : x), a, p.slice(5).join(' | ')]);
  }
  return L;
}
const NAMES = { ks3: 'KS3', igcse: 'IGCSE', as: 'AS Level', a2: 'A Level', alevel: 'A Level' };
function tree(id, dir, group, most = 2, skip = () => false, page = `subjects/${dir}/index.html`) {
  TEX = id === 'mathematics' || id === 'chemistry'; const T = json(`subjects/${dir}/data/tree.json`), L = lessonsOf(ls(`subjects/${dir}/src/`).filter(f => f.endsWith('.txt')).map(f => `subjects/${dir}/src/${f}`));
  for (const st of T.stages) { if (skip(st)) continue; const g = typeof group === 'function' ? group(st) : group ?? NAMES[st.id] ?? '';
    for (const t of st.topics) { const ids = t.lectures.map(l => l.id); add(id, t.title, g, page + '#' + ids[0], ids.flatMap(x => L[x] || []), most); } }
  TEX = false;
}
tree('chemistry', 'chemistry');
tree('sociology', 'sociology');
tree('geography', 'geography', st => ({ p1: 'Physical', p2: 'Human', p4: 'Investigations', sk: 'Skills' })[st.id]);
tree('drama', 'drama', st => st.name, 1);
tree('psychology', 'psychology', st => st.name, 1);
tree('chinese', 'mandarin', st => ({ found: 'First steps', topics: 'Mandarin 0547', grammar: 'Grammar', exam: 'Exam skills', sl: 'Second Language 0523', fl: 'First Language 0509' })[st.id]);
tree('ielts', 'ielts', st => ({ listen: 'Listening', read: 'Reading', write: 'Writing', speak: 'Speaking', lang: 'Language' })[st.id], 1);
tree('esl', 'esl', st => st.name);
for (const x of ['french', 'spanish', 'malay', 'art', 'photography']) tree(x, x, st => st.label || st.name);
tree('mathematics', 'mathematics', undefined, 2, () => false, 'subjects/mathematics.html');
for (const s of BANK.mathematics || []) s.u = 'subjects/mathematics.html';

// ---------- the sites with their own banks ----------
const packs = {}; globalThis.window = globalThis;
for (const f of ls('class/')) vm.runInThisContext(`(window=>{${read('class/' + f)}\n})({FreshClass:{register(p){globalThis.__p=p}}})`), packs[globalThis.__p.id] = globalThis.__p;
const pack = (id, from, url, group = 'IGCSE', merge = {}) => { const by = {}; for (const q of packs[from].questions) (by[merge[q.t] || q.t] ||= []).push([q.q, [q.a, ...q.w], 0, q.why, q.code]); for (const t in by) add(id, t, group, url, by[t], 1); };

{ const { subtopics } = json('subjects/biology/site/extra/syllabus.json'), topics = { 1: 'Living organisms', 2: 'Cells', 3: 'Movement into and out of cells', 4: 'Biological molecules', 5: 'Enzymes', 6: 'Plant nutrition', 7: 'Human nutrition', 8: 'Transport in plants', 9: 'Transport in animals', 10: 'Diseases and immunity', 11: 'Gas exchange', 12: 'Respiration', 13: 'Excretion', 14: 'Coordination and response', 15: 'Drugs', 16: 'Reproduction', 17: 'Inheritance', 18: 'Variation and selection', 19: 'Organisms and environment', 20: 'Human influences on ecosystems', 21: 'Biotechnology' };
  void subtopics; const extra = {}; for (const q of packs.biology.questions) (extra[q.t] ||= []).push([q.q, [q.a, ...q.w], 0, q.why]);
  for (let n = 1; n <= 21; n++) { const T = 't' + String(n).padStart(2, '0'); let raw = json(`subjects/biology/site/extra/${T}.json`).questions.filter(q => q.type === 'mcq' && !q.fig).map(q => [q.stem, q.options, q.correct, q.explanation]);
    if (extra[topics[n]]) raw = raw.concat(extra[topics[n]]); add('biology', topics[n], 'IGCSE', 'subjects/biology/index.html', raw); }
  pack('biology', 'biology', 'subjects/biology/index.html', 'Quick mix', { Cells: 'Cells and molecules', 'Movement in and out of cells': 'Cells and molecules', 'Molecules and enzymes': 'Cells and molecules', 'Plant nutrition': 'Food and transport', 'Human nutrition': 'Food and transport', Transport: 'Food and transport', 'Disease and immunity': 'Staying alive', 'Gas exchange and respiration': 'Staying alive', 'Coordination and response': 'Staying alive', Excretion: 'Staying alive', 'Inheritance and variation': 'Genes and ecosystems', 'Organisms and environment': 'Genes and ecosystems' }); }
{ const C = {}; for (const [k, f] of [['BIO', 'bio'], ['CHEM', 'chem'], ['PHYS', 'phys']]) C[f] = Object.values(await import(new URL(`subjects/coordinated-science/content-${f}.js`, ROOT)))[0];
  const row = q => [q.q, q.options, q.correct, q.why];
  for (const f in C) for (const t of C[f]) add('coordinated-science', t.title, { bio: 'Biology', chem: 'Chemistry', phys: 'Physics' }[f], 'subjects/coordinated-science/index.html', t.questions.filter(q => !q.fig && !q.diagram).map(row));
  // Physics: the same checked questions, one set for each part of the syllabus
  const subs = {}; for (const t of C.phys) { for (const s of t.subtopics) subs[s.id] = [t.title, s.title]; const by = {}; for (const q of t.questions.filter(q => !q.fig && !q.diagram)) (by[q.sub] ||= []).push(row(q));
    let buf = [], names = []; const flush = () => { if (buf.length) add('physics', names[0].replace(/ and measurement techniques/, '') + (names.length > 1 ? ' to ' + names.at(-1)[0].toLowerCase() + names.at(-1).slice(1) : ''), 'IGCSE', 'subjects/physics.html', buf, 1); buf = []; names = []; };
    const keys = Object.keys(by); keys.forEach((k, i) => { buf.push(...by[k]); names.push(subs[k] ? subs[k][1] : t.title); const left = keys.slice(i + 1).reduce((n, x) => n + by[x].length, 0); if (buf.length >= 12 && left >= 9) flush(); }); flush(); } }
{ const P = (await import(new URL('subjects/igcse-cs/content-p1.js', ROOT))).PAPER1, Q = (await import(new URL('subjects/igcse-cs/content-p2.js', ROOT))).PAPER2;
  for (const [g, list] of [['Paper 1', P], ['Paper 2', Q]]) for (const t of list) add('computer-science', t.title, g, 'subjects/igcse-cs/', t.questions.filter(q => !q.fig && !q.code && !q.diagram && !q.table).map(q => [q.q, q.options, q.correct, q.why]));
  pack('computer-science', 'computer-science', 'subjects/igcse-cs/', 'Quick mix', { Hardware: 'Hardware and software', Software: 'Hardware and software', 'Data transmission': 'Networks and the internet', 'Internet & security': 'Networks and the internet', Algorithms: 'Algorithms and logic', 'Boolean logic': 'Algorithms and logic', Databases: 'Databases and Python', Python: 'Databases and Python' }); }
{ const B = (await import(new URL('subjects/pyquest/checkpoint-bank.js', ROOT))).CHECKPOINT_BANK, { LESSONS, QUIZZES } = await import(new URL('subjects/pyquest/lessons.js', ROOT));
  B.forEach((g, i) => { const t = LESSONS.slice(i * 4, i * 4 + 4).map(l => l.title.replace(/[!.]$/, '')); add('python', t[0] + ' to ' + t.at(-1), `Unit ${i + 1}`, 'subjects/python.html', g.map(q => [q.q, q.a, q.correct, q.why, q.code]), 1); });
  const all = QUIZZES.flat().filter(q => q.question); add('python', 'Python mixed quiz', 'Mixed', 'subjects/python.html', all.map(q => [q.question, q.answers, q.correct, q.why, q.code]), 4); }
for (const f of ['design', 'making', 'materials', 'systems']) { const d = json(`subjects/design-and-technology/site/content/${f}.json`), L = d.lessons.map(l => { const m = JSON.stringify(l).length ? l.mcq || l.quiz?.mcq || l.check || [] : []; return [l.title, m.map(q => [q.q, q.options, q.answer, q.why]), l.id]; });
  // two or three short lessons share a set
  let buf = [], names = [], first = ''; const flush = () => { if (buf.length) add('design-and-technology', names.length > 1 ? names[0] + ', and more' : names[0], d.title, 'subjects/design-and-technology/index.html#' + first, buf, 1); buf = []; names = []; };
  L.forEach(([t, q, id], i) => { if (!buf.length) first = id; buf.push(...q); names.push(t); const left = L.slice(i + 1).reduce((n, x) => n + x[1].length, 0); if (buf.length >= 12 && left >= 9) flush(); }); flush(); }
{ const w = { L: [] }; vm.runInNewContext(read('subjects/dt-graphics/site/lectures.js'), { window: w, L: w.L }); const by = {}; for (const l of w.L) (by[l.u] ||= []).push(...(l.q || []).map(q => [q.q, q.o, q.a, q.e])); for (const u in by) add('dt-graphics', u, 'Graphic Products', 'subjects/dt-graphics/index.html', by[u], 3); }
{ const E = ['p1a', 'p1b', 'p2a', 'p2b'].flatMap(f => { const d = json(`subjects/english/technique/${f}.json`); return Array.isArray(d) ? d : d.lessons; }); for (const p of [1, 2]) add('english-language', `Paper ${p} exam technique`, 'Exam technique', 'subjects/english/technique.html', E.filter(l => l.paper === p).flatMap(l => (l.check || []).map(q => [q.q, q.options, q.answer, q.why])), 2);
  pack('english-language', 'english-language', 'subjects/english-language.html', 'IGCSE', { 'Descriptive writing': 'Creative writing', 'Narrative writing': 'Creative writing' }); }
{ const D = f => json(`english-study-desk/course/${f}.json`), row = q => [q.q, q.o || q.options, q.a ?? q.answer, q.why], url = 'english-study-desk/index.html#l/';
  const sets = (f, group, title, size = 24) => { const L = D(f).lessons; let buf = [], a = '', from = '', k = 0; L.forEach((l, i) => { if (!buf.length) { a = l.id; from = l.title; } buf.push(...(l.check || []).map(row)); const left = L.slice(i + 1).reduce((n, x) => n + (x.check || []).length, 0); if ((buf.length >= size && left >= 10) || i === L.length - 1) { k++; add('english-literature', title(from, l.title, k), group, url + a, buf, 1); buf = []; } }); };
  const ch = t => (/Chapter (\d+)/.exec(t) || [])[1], act = t => t.split(' · ')[0];
  add('english-literature', 'Dream: act by act', 'A Midsummer Night’s Dream', url + 'md-1', D('md').lessons.flatMap(l => l.check.map(row)), 2); void act; sets('hbc', 'Hullabaloo', (a, b) => `Hullabaloo: chapters ${ch(a)} to ${ch(b)}`, 16);
  for (const [f, g, t] of [['mds', 'A Midsummer Night’s Dream', 'Dream: characters and themes'], ['hbs', 'Hullabaloo', 'Hullabaloo: characters and themes'], ['pskills', 'Skills', 'Poetry skills'], ['prskills', 'Skills', 'Prose skills'], ['unseen', 'Skills', 'The unseen paper'], ['essays', 'Skills', 'Essay writing']]) { const L = D(f).lessons; if (L) add('english-literature', t, g, url + L[0].id, L.flatMap(l => (l.check || []).map(row)), 2); }
  for (const [k, n] of [['volume-1', 'Volume 1'], ['volume-2-part-3', 'Volume 2'], ['volume-3', 'Volume 3']]) { const raw = []; for (let i = 0; i < 15; i++) { const t = json(`english-study-desk/poem-notes/${k}-${i}.json`).title; for (const q of json(`english-study-desk/poem-quiz/${k}-${i}.json`).mcq) raw.push([`“${t}”: ${q.q}`, q.options, q.answer, q.why]); } add('english-literature', `Set poems, ${n}`, 'Songs of Ourselves', url.replace('#l/', '#poems'), raw, k === 'volume-1' ? 3 : 1); }
  pack('english-literature', 'english-literature', 'english-study-desk/index.html', 'Skills', { Context: 'Prose and context', 'Prose & narrative': 'Prose and context', Unseen: 'Essay and unseen', 'Essay writing': 'Essay and unseen' }); }
{ const { recallQuestions, studyTopics } = await import(new URL('subjects/history-study.js', ROOT)), { expandHistoryRecall } = await import(new URL('subjects/history-recall-expansion.js', ROOT)); void studyTopics; void expandHistoryRecall;
  const T = { revolutions: 'Revolutions of 1848', 'german-unification': 'Unification of Germany', italy: 'Unification of Italy', 'civil-war': 'American Civil War', empires: 'European empires', 'ww1-origins': 'Causes of the First World War', versailles: 'The Versailles peace', league: 'The League of Nations', 'outbreak-1939': 'Why war came in 1939', 'cold-war': 'Origins of the Cold War', containment: 'Containment: Korea, Cuba, Vietnam', 'eastern-europe': 'Soviet control of Eastern Europe', ww1: 'The First World War', germany: 'Germany 1918–45', russia: 'Russia 1905–41', usa: 'The USA 1919–41', ww2: 'The Second World War' };
  const P = { Versailles: 'versailles', 'League of Nations': 'league', 'Road to war 1939': 'outbreak-1939', 'Cold War origins': 'cold-war', Containment: 'containment', 'Eastern Europe': 'eastern-europe', 'Germany 1918–45': 'germany', 'Russia 1905–41': 'russia', 'USA 1919–41': 'usa', 'First World War': 'ww1' };
  const by = {}; for (const [t, q, o, a, w] of recallQuestions) (by[t] ||= []).push([q, o, a, w]); for (const q of packs.history.questions) if (P[q.t]) (by[P[q.t]] ||= []).push([q.q, [q.a, ...q.w], 0, q.why]);
  for (const t in by) add('history', T[t] || t, 'IGCSE', `subjects/history.html#history-topic-${t}`, by[t], 2); }
{ const s = read('subjects/economics/study.js'), Q = vm.runInNewContext(s.slice(s.indexOf('['), s.indexOf('];\n') > 0 ? s.indexOf('];\n') + 1 : s.indexOf('];') + 1)), by = {}, name = {};
  for (const q of Q) if (q.type === 'MCQ' && !q.case) { (by[q.topic] ||= []).push([q.q.replace(/^(Consider this economic situation|Scenario|Situation): /, ''), q.options, q.answer, q.why]); name[q.topic] = [q.topicName, q.chapter]; }
  for (const t of Object.keys(by).sort((a, b) => a.split('.')[0] - b.split('.')[0] || a.split('.')[1] - b.split('.')[1])) add('economics', name[t][0].replace(/ \([A-Z]+\)/, ''), 'IGCSE', 'subjects/economics/index.html', by[t], 1); }
{ const by = {}; for (let i = 1; i <= 6; i++) for (const q of json(`subjects/business/data/mcq-section${i}.json`)) { const k = Object.keys(q.options); (by[q.chapter] ||= []).push([q.question, k.map(x => q.options[x]), k.indexOf(q.correctOption), q.explanation?.correct_reason]); }
  for (const c of Object.keys(by).sort()) add('business', c.replace(/^[\d.]+ /, ''), 'IGCSE', 'subjects/business/learn/index.html', by[c], 2); }
{ const s = read('subjects/music/bank.js'), i = s.indexOf('const BANK={'), B = vm.runInNewContext('(' + s.slice(i + 11, s.indexOf('\n};', i) + 2) + ')'), N = { melody: 'Melody', rhythm: 'Rhythm and metre', harmony: 'Harmony', texture: 'Texture and devices', expression: 'Expression', sound: 'Instruments and sound', form: 'Form and structure', staff: 'Reading the staff', baroque: 'Baroque', classical: 'Classical', romantic: 'Romantic', words: 'Music and words', dance: 'Music for dance', ensemble: 'Music for small ensemble', screen: 'Music for stage and screen' };
  for (const k in B) add('music', N[k] || k, 'IGCSE', 'subjects/music/index.html#' + k, B[k].filter(q => !q[4]).map(q => q.slice(0, 4)), 1); }
{ const T = [...read('subjects/physical-education/pe.js').matchAll(/^  \['(\w+)', '([\w.]+)', (\d), '[^']*', '([^']+)'\],/gm)];
  for (const [, id, , paper, title] of T) add('gcse-pe', title, +paper ? `Paper ${paper}` : 'Both papers', `subjects/physical-education.html#/t/${id}`, json(`subjects/physical-education/data/topics/${id}.json`).mcq.map(q => [q.q, q.o, q.a, q.why]), 1); }
{ const w = {}; vm.runInNewContext(read('subjects/sat/sat-bank.js'), { window: w }); const T = [...read('subjects/sat/index.html').matchAll(/id: '([\w-]+)', domain: '([\w-]+)', name: '([^']+)'/g)], M = ['alg', 'adv', 'psda', 'geo'];
  for (const [, k, d, name] of T) if (w.SAT_BANK[k]) add('sat', name, M.some(x => d.startsWith(x)) ? 'Math' : 'Reading & Writing', `subjects/sat/index.html#s-${k}`, w.SAT_BANK[k].filter(q => !q.fig && !q.svg && !q.figure && !/<table/i.test((q.passage || '') + q.stem)).map(q => { const p = strip(q.passage || ''); return [(p ? p + ' ' : '') + q.stem, q.choices, q.answer, q.explain, undefined, !!p]; }), 2);
  console.log('SAT domains', [...new Set(T.map(t => t[2]))].join(), 'without a name:', Object.keys(w.SAT_BANK).filter(k => !T.some(t => t[1] === k)).join() || 'none');
  pack('sat', 'sat', 'subjects/sat/', 'Quick mix'); }
pack('mathematics', 'mathematics', 'subjects/mathematics.html', 'Quick mix', { Sequences: 'Algebra', 'Vectors & transformations': 'Shape and space', Geometry: 'Shape and space', Mensuration: 'Shape and space', Trigonometry: 'Shape and space', Probability: 'Chance and data', Statistics: 'Chance and data' });
pack('geography', 'geography', 'subjects/geography.html', 'Quick mix', { Resources: 'Development and resources', Development: 'Development and resources', 'Map skills': 'Maps and fieldwork', Fieldwork: 'Maps and fieldwork' });

// ---------- A Level, for the subjects with lessons in subjects/a-level ----------
const AL = { biology: 'biology', business: 'business', 'computer-science': 'computer-science', 'design-and-technology': 'design-and-technology', drama: 'drama', economics: 'economics', 'english-literature': 'english-literature', geography: 'geography', history: 'history', mandarin: 'chinese', music: 'music' };
for (const a in AL) { const T = json(`subjects/a-level/data/${a}.json`), files = ls(`subjects/a-level/src/${a}/`).filter(f => /^t\d+\.txt$/.test(f));
  for (const f of files) { const L = lessonsOf([`subjects/a-level/src/${a}/${f}`]), head = read(`subjects/a-level/src/${a}/${f}`).split('\n').slice(0, 3).join('\n'), n = +/\d+/.exec(f)[0], tp = (T.topics || []).find(t => +t.n === n) || {}; add(AL[a], tp.title || tp.t || head.replace(/^[#=\s\d.|]+/, '').split(/[|\n]/)[0].trim(), 'A Level', SUBJECTS.find(s => s.id === AL[a]).url + `#a-level/${Object.keys(L)[0]}`, Object.values(L).flat(), 1); } }

// ---------- Other: written for the game (src/other.txt) ----------
// "== id | Title | emoji", then one question a line: question | right | wrong | wrong | wrong | why
if (existsSync(new URL('squeeze/src/other.txt', ROOT))) { let cur = null; const sets = BANK.other = []; for (const line of read('squeeze/src/other.txt').split(/\r?\n/)) { if (!line.trim() || line.startsWith('#')) continue; const m = /^== (\S+) \| ([^|]+) \| ([^|]+) \| (.+)$/.exec(line); if (m) { sets.push(cur = { id: m[1], t: m[2].trim(), g: m[4].trim(), u: '', e: m[3].trim(), q: [] }); continue; } const p = line.split(' | ').map(s => s.trim()); if (p.length !== 6) throw new Error('other.txt: needs 6 parts: ' + line); if (new Set(p.slice(1, 5)).size !== 4) throw new Error('other.txt: same answer twice: ' + line); cur.q.push([p[0], p.slice(1, 5), p[5]]); } }

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const index = {}; let sets = 0, qs = 0;
SUBJECTS.forEach(s => { const L = BANK[s.id]; if (!L?.length) throw new Error('no sets for ' + s.id); mkdirSync(new URL(s.id + '/', OUT));
  index[s.id] = L.map(({ id, t, g, e, q }) => { sets++; qs += q.length; return e ? [id, t, g, q.length, e] : [id, t, g, q.length]; });
  for (const { id, q, ...rest } of L) writeFileSync(new URL(`${s.id}/${id}.json`, OUT), JSON.stringify({ ...rest, q })); });
writeFileSync(new URL('index.json', OUT), JSON.stringify({ sets, questions: qs, subjects: index }));
if (process.argv.includes('--list')) for (const s of SUBJECTS) console.log(`\n${s.name}\n  ` + BANK[s.id].map(x => `[${x.g}] ${x.t} (${x.q.length})`).join('\n  '));
console.log(`\n${sets} sets, ${qs} questions, ${SUBJECTS.length} subjects`); console.log('left out:', WHY); if (small.length) console.log('too few to make a set:\n  ' + small.join('\n  '));
