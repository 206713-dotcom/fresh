// Fresh Geography: builds data/tree.json (the lesson list the page loads first) from the outline below and the lesson text in src/,
// and checks the text. Run after changing anything in src/:  node subjects/geography/build.mjs
// Papers 1 and 2 take their topics and sections from data/index.js: one lesson per section, id s<topic>-<section> (s6-1 is 6.1).
// Notes for a topic are in src/t<n>.txt; its practice (first look, multiple choice, written questions) in src/p<n>.txt.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./js/parse.js');
const V = '3';   // bump with app.js's fetch of data/tree.json when the lesson text changes, so browsers fetch it again

globalThis.window = {}; (0, eval)(readFileSync(new URL('data/index.js', here), 'utf8')); const GEO = globalThis.window.GEO;
const GLYPH = { 1: '≈', 2: '∿', 3: '❦', 4: '△', 5: '☀', 6: '◔', 7: '▦', 8: '↗', 9: '⇄', 10: '◆' };
const paper = p => GEO.topics.filter(t => t.paper === p).map(t => [String(t.n), t.title, GLYPH[t.n], t.sections.map(s => ['s' + s.ref.replace('.', '-'), s.title, ''])]);
const files = p => GEO.topics.filter(t => t.paper === p).flatMap(t => [`src/t${t.n}.txt`, `src/p${t.n}.txt`]);

// [topic number, title, mark, [[lesson id, title, one-line blurb (empty: the first sentence of its first look)], …]]
const OUTLINE = [
  { id: 'p1', hash: 'paper1', label: 'Paper 1', name: 'Physical geography', years: '1 h 45 min · 75 marks', spec: 'Topics 1 to 5', sub: 'Rivers, coasts, ecosystems, tectonic hazards and climate change', source: 'Paper 1 has a compulsory 25-mark question in Section A, then two of three 25-mark questions in Section B.', files: files(1), topics: paper(1) },
  { id: 'p2', hash: 'paper2', label: 'Paper 2', name: 'Human geography', years: '1 h 45 min · 75 marks', spec: 'Topics 6 to 10', sub: 'Population, towns and cities, development, economies and resources', source: 'Paper 2 has a compulsory 25-mark question in Section A, then two of three 25-mark questions in Section B.', files: files(2), topics: paper(2) },
  { id: 'p4', hash: 'paper4', label: 'Paper 4', name: 'Geographical investigations', years: '1 h 30 min · 60 marks', spec: 'Two 30-mark questions', sub: 'Planning an enquiry, collecting data, presenting it, and reaching conclusions you can defend', source: 'Paper 4 is the optional alternative to coursework: two compulsory questions on fieldwork set in Paper 1 and Paper 2 topics.', files: ['src/p4a.txt', 'src/p4b.txt'], topics: [
    ['1', 'The route to enquiry', '?', [['f1-1', 'Aims, hypotheses and guiding questions', 'What makes a hypothesis testable, and how an enquiry is set up.'], ['f1-2', 'Planning: sampling, pilot surveys and risk', 'Random, systematic and stratified sampling, a pilot survey, and working safely.']]],
    ['2', 'Collecting data', '✎', [['f2-1', 'Questionnaires and interviews', 'Layout, question types, wording, length, and where and whom to ask.'], ['f2-2', 'Observation, field sketches and photographs', 'Recording what you see so someone else could check it.'], ['f2-3', 'Traffic and pedestrian counts', 'Recording sheets, timing, sites and what makes a count reliable.'], ['f2-4', 'Environmental quality, bi-polar and land use surveys', 'Turning judgements into scores, and mapping what buildings are used for.'], ['f2-5', 'Measuring rivers', 'Width, depth, speed of flow, bedload, and working out discharge.'], ['f2-6', 'Measuring beaches', 'Beach profiles, pebble size and shape, and longshore drift.'], ['f2-7', 'Investigating towns: the CBD and spheres of influence', 'Delimiting the CBD and mapping where a service draws its customers from.']]],
    ['3', 'Presenting, analysing and concluding', '∑', [['f3-1', 'Choosing and drawing graphs and maps', 'Which technique suits which data, and how to complete one in the exam.'], ['f3-2', 'Describing patterns and analysing results', 'Trends, anomalies and figures: how to use the data as evidence.'], ['f3-3', 'Conclusions, evaluation and further work', 'Accept or reject the hypothesis, judge the method, and suggest improvements.']]],
  ] },
  { id: 'sk', hash: 'skills', label: 'Skills', name: 'Geographical skills', years: 'Every paper', spec: 'Maps · graphs · images · maths', sub: 'The map, graph, image and number skills tested on every paper', source: 'The syllabus says geographical skills apply to all components: Papers 1, 2 and 4 and the coursework.', files: ['src/sk1.txt', 'src/sk2.txt'], topics: [
    ['1', 'Maps', '⌖', [['k1-1', 'Grid references, direction and bearings', 'Four- and six-figure references, the 16-point compass, and bearings from grid north.'], ['k1-2', 'Scale, distance and area', 'Measuring straight and winding distances, and estimating area.'], ['k1-3', 'Contours, gradient and cross-sections', 'Reading relief, working out gradient, and drawing a cross-section.'], ['k1-4', 'Types of map', 'Choropleth, isoline, flow line, desire line and the rest: what each shows.']]],
    ['2', 'Graphs and numbers', '∠', [['k2-1', 'Graphs, charts and diagrams', 'Reading and completing the graph types the syllabus lists.'], ['k2-2', 'Mathematical skills', 'Averages, range, percentages, ratios, significant figures and lines of best fit.']]],
    ['3', 'Images, texts and GIS', '◎', [['k3-1', 'Photographs, satellite images and cartoons', 'Describing and interpreting what an image shows, and spotting bias.'], ['k3-2', 'GIS', 'Layers of data on a map: what GIS does well and where it falls short.']]],
    ['4', 'The exam', '✓', [['k4-1', 'Command words and how marks are given', 'Describe, explain, compare, evaluate: what each asks, and how levels marking works.']]],
  ] },
];

const warn = [], texts = {};
// Diagrams and simulations: js/figs/<file>.js (t1 … t10, p4, sk), placed in a lesson's notes with "!fig <id>" (js/fig.js has the format).
require('./js/fig.js'); const FIG = globalThis.GeoFig = (globalThis.window && globalThis.window.GeoFig) || globalThis.GeoFig, figFile = {}, figUsed = new Set();
if (existsSync(new URL('js/figs/', here))) readdirSync(new URL('js/figs/', here)).filter(f => f.endsWith('.js')).sort().forEach(f => {
  const before = new Set(Object.keys(FIG.DEFS)); (0, eval)(readFileSync(new URL('js/figs/' + f, here), 'utf8'));
  const file = f.replace(/\.js$/, ''), src = readFileSync(new URL('js/figs/' + f, here), 'utf8');
  [...src.matchAll(/\.def\('([^']+)'/g)].forEach(m => { if (!m[1].startsWith(file + '-')) warn.push('figure ' + m[1] + ': ids in js/figs/' + f + ' start with "' + file + '-"'); if (before.has(m[1]) || src.split(".def('" + m[1] + "'").length > 2) warn.push('figure ' + m[1] + ' is defined twice'); });
  Object.keys(FIG.DEFS).filter(id => !before.has(id)).forEach(id => { figFile[id] = file; const d = FIG.DEFS[id];
    if (!d.t || !d.c || typeof d.draw !== 'function' || !['sim', 'dia'].includes(d.k)) warn.push('figure ' + id + ': needs t, c, k (sim or dia) and draw');
    if ((d.t + d.c).includes('—')) warn.push('figure ' + id + ': has a long dash'); });
});
const read = f => texts[f] || (texts[f] = existsSync(new URL(f, here)) ? readFileSync(new URL(f, here), 'utf8') : '');
const dseRefs = new Set(GEO.dse.map(d => d.ref)), caseSeen = new Set();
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
    if (!g.s) warn.push(id + ': no first look (S:)'); if (ns < 2) warn.push(id + ': fewer than 2 sections');
    if (g.c.length < 6) warn.push(id + ': fewer than 6 multiple-choice questions'); if (g.q.length < 3) warn.push(id + ': fewer than 3 written questions');
    if (JSON.stringify(g).includes('—')) warn.push(id + ': has a long dash; use a comma, colon or brackets');
    if (JSON.stringify(g).includes('${')) warn.push(id + ': has ${');
    g.b.filter(b => b[0] === 'case').forEach(b => { if (!dseRefs.has(b[1])) warn.push(id + ': !case ' + b[1] + ' is not a detailed specific example'); caseSeen.add(b[1]); });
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
Object.keys(figFile).forEach(id => { if (!/^m\d$/.test(figFile[id]) && !figUsed.has(id))   // m1, m2 and m4 are the mock papers' figures (test/mocks.js checks them)
    warn.push('figure ' + id + ' is not placed in any lesson (!fig ' + id + ')'); });
dseRefs.forEach(r => { if (!caseSeen.has(r)) warn.push('detailed specific example ' + r + ' is not placed in any lesson (!case ' + r + ')'); });
writeFileSync(new URL('data/tree.json', here), JSON.stringify(tree));
const all = tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures));
console.log(`${all.length} lessons, ${all.reduce((a, l) => a + l.ns, 0)} sections, ${all.reduce((a, l) => a + l.nd, 0)} terms, ${all.reduce((a, l) => a + l.q, 0)} questions, ${all.reduce((a, l) => a + (l.fg || []).length, 0)} diagrams and simulations (${all.reduce((a, l) => a + (l.fg || []).filter(x => x[2] === 'sim').length, 0)} simulations)`);
if (warn.length) { console.log(warn.length + ' warnings\n' + warn.slice(0, 60).join('\n')); process.exitCode = 1; }
