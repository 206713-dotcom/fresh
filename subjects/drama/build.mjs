// Fresh Drama: builds data/tree.json (the lesson list the page loads first) from the outline below and the lesson text in src/,
// and checks the text. Run after changing anything in src/:  node subjects/drama/build.mjs
// Lesson ids are <stage letter><topic>-<lesson>: e Elements, p Performance, d Design, s Script, v Devising, x Exam & coursework.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./js/parse.js'), Extract = require('./js/extract.js');
const V = '2';   // bump with app.js's fetch of data/tree.json when the lesson text or an extract changes, so browsers fetch it again

// [topic number, title, mark, [[lesson id, title], …]]; a lesson's blurb is the first sentence of its first look
const OUTLINE = [
  { id: 'el', hash: 'elements', label: 'Elements', name: 'Elements of practical drama', years: 'Both approaches', spec: 'Structure to style', sub: 'The building blocks of every play and every devised piece', source: 'These are the key concepts the syllabus lists first, because the exam and the coursework both rest on them.', files: ['src/el.txt'], topics: [
    ['1', 'Story, people, words', '¶', [['e1-1', 'Structure and plot'], ['e1-2', 'Characterisation and role'], ['e1-3', 'Dialogue']]],
    ['2', 'Making it live', '◐', [['e2-1', 'Physicality'], ['e2-2', 'Pacing'], ['e2-3', 'Contrast and dynamics'], ['e2-4', 'Tension'], ['e2-5', 'Spatial awareness and proxemics']]],
    ['3', 'Making choices', '✦', [['e3-1', 'Styles and genres'], ['e3-2', 'Choices, audiences and constraints']]],
  ] },
  { id: 'pf', hash: 'performance', label: 'Performance', name: 'Performance skills', years: 'AO3 · half of the coursework', spec: 'Voice · body · role', sub: 'Voice, movement, building a role and holding it, alone and in a group', source: 'Tested in all three coursework performances, and written about in every section of the exam.', files: ['src/pf.txt'], topics: [
    ['1', 'Voice and body', '◉', [['p1-1', 'Vocal skills'], ['p1-2', 'Movement, gesture and facial expression']]],
    ['2', 'In role', '☻', [['p2-1', 'Creating a role'], ['p2-2', 'Sustaining a role and emotional intensity'], ['p2-3', 'Using space and engaging an audience']]],
    ['3', 'Alone and together', '⁂', [['p3-1', 'Solo and group performance'], ['p3-2', 'Improving through rehearsal']]],
  ] },
  { id: 'de', hash: 'design', label: 'Design', name: 'Staging and design', years: 'Sections A, B and C', spec: 'Space · set · costume · light · sound', sub: 'Stage space, set, props, costume, lighting and sound, and what each says to an audience', source: 'You can be asked to write as a designer in any part of the written exam.', files: ['src/de.txt'], topics: [
    ['1', 'Space and objects', '▭', [['d1-1', 'Stage space and types of staging'], ['d1-2', 'Set design'], ['d1-3', 'Props']]],
    ['2', 'Costume, light and sound', '☼', [['d2-1', 'Costume, make-up and hair'], ['d2-2', 'Lighting'], ['d2-3', 'Sound']]],
  ] },
  { id: 'sc', hash: 'script', label: 'Script', name: 'From script to performance', years: 'Sections A and B', spec: 'Published plays', sub: 'Bringing a printed play to life as actor, director and designer', source: 'The first of the two approaches in the syllabus: working with extracts from published plays.', files: ['src/sc.txt'], topics: [
    ['1', 'Page to stage', '✎', [['s1-1', 'Bringing the script alive'], ['s1-2', 'Directing: interpretation and vision']]],
    ['2', 'Working on an extract', '❡', [['s2-1', 'Preparing your pre-release extracts'], ['s2-2', 'Design in the final performance']]],
  ] },
  { id: 'dv', hash: 'devising', label: 'Devising', name: 'Devising original drama', years: 'Section C · 50 coursework marks', spec: 'From a stimulus', sub: 'Turning a stimulus into original drama, then judging how well it worked', source: 'The second approach in the syllabus: creating your own drama as a group.', files: ['src/dv.txt'], topics: [
    ['1', 'Starting from a stimulus', '✺', [['v1-1', 'What devised drama is'], ['v1-2', 'Styles and genres as stimuli'], ['v1-3', 'Issues, music, images and stories as stimuli']]],
    ['2', 'Making and judging it', '⟳', [['v2-1', 'Intention, scenario and structure'], ['v2-2', 'Characters, dialogue, direction and design'], ['v2-3', 'Evaluating your devised piece']]],
  ] },
  { id: 'ex', hash: 'exam', label: 'Exam', name: 'The exam and the coursework', years: 'Paper 40% · coursework 60%', spec: '80 marks and 120 marks', sub: 'How each part is set and marked, and how to answer it', source: 'The written exam is 2 hours 30 minutes. The coursework is three performances.', files: ['src/ex.txt'], topics: [
    ['1', 'The written exam', '✓', [['x1-1', 'The paper, timing and command words'], ['x1-2', 'Section A: Extract 1'], ['x1-3', 'Section B: Extract 2'], ['x1-4', 'Section C: your devised piece']]],
    ['2', 'The coursework', '★', [['x2-1', 'Individual performance'], ['x2-2', 'Group performance of a published play'], ['x2-3', 'Group devised piece']]],
  ] },
];

const warn = [], texts = {};
// Diagrams and simulations: js/figs/<file>.js (one per stage: el, pf, de, sc, dv, ex), placed in a lesson's notes with "!fig <id>" (js/fig.js has the format).
require('./js/fig.js'); const FIG = globalThis.DramaFig = (globalThis.window && globalThis.window.DramaFig) || globalThis.DramaFig, figFile = {}, figUsed = new Set();
if (existsSync(new URL('js/figs/', here))) readdirSync(new URL('js/figs/', here)).filter(f => f.endsWith('.js')).sort().forEach(f => {
  const before = new Set(Object.keys(FIG.DEFS)); (0, eval)(readFileSync(new URL('js/figs/' + f, here), 'utf8'));
  const file = f.replace(/\.js$/, ''), src = readFileSync(new URL('js/figs/' + f, here), 'utf8');
  [...src.matchAll(/\.def\('([^']+)'/g)].forEach(m => { if (!m[1].startsWith(file + '-')) warn.push('figure ' + m[1] + ': ids in js/figs/' + f + ' start with "' + file + '-"'); if (before.has(m[1]) || src.split(".def('" + m[1] + "'").length > 2) warn.push('figure ' + m[1] + ' is defined twice'); });
  Object.keys(FIG.DEFS).filter(id => !before.has(id)).forEach(id => { figFile[id] = file; const d = FIG.DEFS[id];
    if (!d.t || !d.c || typeof d.draw !== 'function' || !['sim', 'dia'].includes(d.k)) warn.push('figure ' + id + ': needs t, c, k (sim or dia) and draw');
    if ((d.t + d.c).includes('—')) warn.push('figure ' + id + ': has a long dash'); });
});
const read = f => texts[f] || (texts[f] = existsSync(new URL(f, here)) ? readFileSync(new URL(f, here), 'utf8') : '');
// {1:61} is a line of an extract. When words are quoted just before it, they must be on that line (or lines).
const XT = Object.fromEntries([1, 2].map(n => [n, Extract.parse(readFileSync(new URL(`src/extract${n}.txt`, here), 'utf8'))]));
const flat = s => String(s).toLowerCase().replace(/\*|[^\p{L}\p{N} ]/gu, m => m === "'" || m === '’' ? '' : m === '*' ? '' : ' ').replace(/\s+/g, ' ').trim();
function lineRefs(id, text) {
  for (const m of text.matchAll(/(?:“([^”]+)”)?[ .,]*\{([12]):(\d+)(?:-(\d+))?\}/g)) {
    const X = XT[m[2]], a = +m[3], b = +(m[4] || a), L = X.blocks.flatMap(x => x.lines).filter(l => l[0] >= a && l[0] <= b);
    if (b > X.n || b < a) warn.push(`${id}: {${m[2]}:${m[3]}} is not in the extract`);
    else if (m[1] && !flat(L.map(l => l[1]).join(' ')).includes(flat(m[1]))) warn.push(`${id}: “${m[1]}” is not on line ${m[3]}${m[4] ? '-' + m[4] : ''} of extract ${m[2]}`);
  }
}
const firstSentence = s => { const m = /^(.*?[.!?])(\s|$)/.exec(String(s).replace(/\*\*/g, '')); return (m ? m[1] : String(s)).slice(0, 160); };
const tree = { v: V, stages: OUTLINE.map(S => {
  const G = {}; S.files.forEach(f => Guide.parseGuides(read(f), G, warn));
  const filesOf = id => S.files.map((f, i) => new RegExp('^==\\+?\\s+' + id + '\\s*$', 'm').test(read(f)) ? i : -1).filter(i => i >= 0);
  const ids = new Set();
  const topics = S.topics.map(([n, title, domain, ls]) => ({ n, title, domain, lectures: ls.map(([id, t, blurb]) => {
    ids.add(id); const g = G[id], code = id.replace(/^[a-z]+/, '').replace('-', '.');
    if (!g) { warn.push(id + ': no text in ' + S.files.join(', ')); return { id, code, title: t, blurb, mins: 1, ns: 0, nd: 0, q: 0 }; }
    const words = (g.s + ' ' + JSON.stringify(g.b) + g.m.map(m => m.join(' ')).join(' ')).split(/\s+/).length;
    const ns = g.b.filter(b => b[0] === 'h2').length, nd = g.b.filter(b => b[0] === 'def').length, q = g.c.length + g.q.length;
    if (!g.s) warn.push(id + ': no first look (S:)'); lineRefs(id, [g.s, ...g.b.flatMap(b => b.slice(1).flat(3)), ...g.w, ...(g.t ? [g.t.t, ...g.t.s, g.t.ask] : []), ...g.m.flat(), ...g.q.flatMap(q => [q.q, q.a])].join('\n'));
    g.b.reduce((k, b) => { if (b[0] === 'h2') { if (k && !k[1]) warn.push(id + ': no key words in **bold** under "' + k[0] + '"'); return [b[1], 0]; } if (k && (/\*\*/.test(JSON.stringify(b)) || b[0] === 'def')) k[1]++; return k; }, null); if (ns < 2) warn.push(id + ': fewer than 2 sections');
    if (!g.t) warn.push(id + ': no On your feet task (T:)');
    // the right answer must not give itself away by being much longer than every other option
    g.c.forEach((c, i) => { const r = c.o[c.a].length, m = Math.max(...c.o.filter((x, k) => k !== c.a).map(x => x.length)); if (r > 1.35 * m && r - m > 10) warn.push(id + ': question ' + (i + 1) + ', the right answer is far longer than the others'); });
    if (g.c.length < 5) warn.push(id + ': fewer than 5 multiple-choice questions'); if (g.q.length < 2) warn.push(id + ': fewer than 2 written questions');
    if (JSON.stringify(g).includes('—')) warn.push(id + ': has a long dash; use a comma, colon or brackets');
    if (JSON.stringify(g).includes('${')) warn.push(id + ': has ${');
    const fg = g.b.filter(b => b[0] === 'fig').map(b => { const d = FIG.DEFS[b[1]]; figUsed.add(b[1]);
      if (!d) { warn.push(id + ': !fig ' + b[1] + ' is not defined in js/figs/'); return null; }
      if (figFile[b[1]] !== FIG.fileOf(id)) warn.push(id + ': !fig ' + b[1] + ' is in js/figs/' + figFile[b[1]] + '.js, but this lesson loads js/figs/' + FIG.fileOf(id) + '.js');
      return [b[1], d.t, d.k]; }).filter(Boolean);
    g.q.forEach((x, i) => { if (!x.a) warn.push(id + ': written question ' + (i + 1) + ' has no model answer'); if (x.p.length < x.k) warn.push(id + ': written question ' + (i + 1) + ' has fewer points than marks'); if (x.p.some(p => !p[1])) warn.push(id + ': written question ' + (i + 1) + ' has a point with no key words'); });
    return { id, code, title: t, blurb: blurb || firstSentence(g.s), mins: Math.max(3, Math.round(words / 180)), ns, nd, q, f: filesOf(id), fg };
  }) }));
  Object.keys(G).forEach(id => { if (!ids.has(id)) warn.push(id + ': in the text but not in the outline'); });
  return { id: S.id, hash: S.hash, label: S.label, name: S.name, years: S.years, spec: S.spec, sub: S.sub, source: S.source, files: S.files.map(f => f + '?v=' + V), topics };
}) };
Object.keys(figFile).forEach(id => { if (!figUsed.has(id))
    warn.push('figure ' + id + ' is not placed in any lesson (!fig ' + id + ')'); });
writeFileSync(new URL('data/tree.json', here), JSON.stringify(tree));
const all = tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures));
console.log(`${all.length} lessons, ${all.reduce((a, l) => a + l.ns, 0)} sections, ${all.reduce((a, l) => a + l.nd, 0)} terms, ${all.reduce((a, l) => a + l.q, 0)} questions, ${all.reduce((a, l) => a + (l.fg || []).length, 0)} diagrams and simulations (${all.reduce((a, l) => a + (l.fg || []).filter(x => x[2] === 'sim').length, 0)} simulations)`);
if (warn.length) { console.log(warn.length + ' warnings\n' + warn.slice(0, 60).join('\n')); process.exitCode = 1; }
