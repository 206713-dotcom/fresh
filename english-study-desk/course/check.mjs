// Checks the Literature course files against FORMAT.md. Run: node english-study-desk/course/check.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const root = join(dir, '..');
let bad = 0;
const err = (f, m) => { bad++; console.log(`  ${f}: ${m}`); };
const str = v => typeof v === 'string' && v.trim().length > 0;
const range = (f, w, arr, lo, hi) => { if (!Array.isArray(arr)) return err(f, `${w} missing`); if (arr.length < lo || arr.length > hi) err(f, `${w}: ${arr.length} (want ${lo}–${hi})`); };
const markup = (f, w, s) => { if (/<[a-z/][^>]*>/i.test(s)) err(f, `${w}: HTML not allowed`); if (/\$\{/.test(s)) err(f, `${w}: \${ not allowed`); };

function block(f, w, b) {
  if (typeof b === 'string') return markup(f, w, b);
  if (!b || typeof b !== 'object') return err(f, `${w}: bad block`);
  const k = Object.keys(b);
  if (b.ul || b.ol) { const l = b.ul || b.ol; if (!Array.isArray(l) || !l.every(str)) err(f, `${w}: list items must be text`); return; }
  if (b.table) { if (!Array.isArray(b.table) || b.table.length < 2 || !b.table.every(r => Array.isArray(r) && r.length === b.table[0].length && r.every(c => typeof c === 'string'))) err(f, `${w}: table rows must be equal-length text`); return; }
  if (b.key || b.warn || b.tip) return markup(f, w, b.key || b.warn || b.tip);
  if (b.eg) return markup(f, w, b.eg);
  if (b.fig) return fig(f, w, b);
  if (b.q) { if (!str(b.q)) err(f, `${w}: quotation empty`); return; }
  err(f, `${w}: unknown block ${k.join(',')}`);
}
// diagrams (lit-figs.js); annotated quotations are collected and checked for exactness per file (below)
let annots = [];
function fig(f, w, b) {
  const texts = [];
  if (b.fig === 'timeline') { if (!Number.isInteger(b.ch) || b.ch < 1 || b.ch > 25) err(f, `${w}: timeline needs ch 1–25`); }
  else if (b.fig === 'cast') {
    if (!Array.isArray(b.centre) || b.centre.length !== 2 || !b.centre.every(str)) err(f, `${w}: cast needs centre [name, note]`);
    if (!Array.isArray(b.people) || b.people.length < 2 || b.people.length > 8 || !b.people.every(p => Array.isArray(p) && (p.length === 2 || p.length === 3) && p.every(str))) err(f, `${w}: cast needs 2–8 people [name, note, link]`);
    texts.push(...(b.centre || []), ...(b.people || []).flat());
  } else if (b.fig === 'flow') { if (!Array.isArray(b.steps) || b.steps.length < 3 || b.steps.length > 6 || !b.steps.every(str)) err(f, `${w}: flow needs 3–6 steps`); texts.push(...(b.steps || [])); }
  else if (b.fig === 'contrast') {
    const side = x => Array.isArray(x) && x.length === 2 && str(x[0]) && Array.isArray(x[1]) && x[1].length >= 2 && x[1].length <= 5 && x[1].every(str);
    if (!side(b.left) || !side(b.right)) err(f, `${w}: contrast needs left and right [heading, 2–5 points]`); texts.push(...[b.left, b.right].flat(2).filter(x => typeof x === 'string'));
  } else if (b.fig === 'annot') {
    if (!str(b.q) || b.q.split(/\s+/).length > 30) err(f, `${w}: annot needs q (at most 30 words)`);
    if (!Array.isArray(b.notes) || b.notes.length < 1 || b.notes.length > 4 || !b.notes.every(n => Array.isArray(n) && n.length === 3 && n.every(str))) err(f, `${w}: annot needs 1–4 notes [words in q, method, effect]`);
    else b.notes.forEach(([x]) => { if (!norm(b.q).includes(norm(x))) err(f, `${w}: annot note "${x}" is not in the quotation`); });
    if (b.ref !== undefined && !str(b.ref)) err(f, `${w}: annot ref empty`);
    texts.push(...(b.notes || []).flat().filter(x => typeof x === 'string'));
    annots.push([f, w, b.q]);
  } else if (b.fig === 'scale') {
    if (!Array.isArray(b.ends) || b.ends.length !== 2 || !b.ends.every(str)) err(f, `${w}: scale needs ends [left, right]`);
    if (!Array.isArray(b.points) || b.points.length < 2 || b.points.length > 6 || !b.points.every(p => Array.isArray(p) && p.length === 3 && str(p[0]) && typeof p[1] === 'number' && p[1] >= 0 && p[1] <= 100 && str(p[2]))) err(f, `${w}: scale needs 2–6 points [label, 0–100, note]`);
    texts.push(...(b.ends || []), ...(b.points || []).flatMap(p => [p[0], p[2]]).filter(x => typeof x === 'string'));
  } else return err(f, `${w}: unknown diagram ${b.fig}`);
  if (b.title !== undefined && !str(b.title)) err(f, `${w}: diagram title empty`);
  texts.concat(b.title || []).forEach(t => markup(f, w, t));
}
function pairs(f, w, arr, n, lo, hi) { range(f, w, arr, lo, hi); (arr || []).forEach((p, i) => { if (!Array.isArray(p) || p.length !== n || !p.every(str)) err(f, `${w}[${i}] needs ${n} texts`); else p.forEach(s => markup(f, w, s)); }); }
function exam(f, e, kinds) {
  if (!e || typeof e !== 'object') return err(f, 'exam missing');
  if (!kinds.includes(e.kind)) err(f, `exam.kind ${e.kind}`);
  if (!str(e.q)) err(f, 'exam.q missing');
  if (e.marks !== 25) err(f, 'exam.marks must be 25');
  if (e.kind === 'passage' && !str(e.ref)) err(f, 'passage question needs ref');
  range(f, 'exam.plan', e.plan, 5, 8);
  if (!str(e.model) || e.model.split(/\s+/).length < 90) err(f, 'exam.model needs 120–200 words');
}
function check(f, c) {
  range(f, 'check', c, 6, 8);
  (c || []).forEach((x, i) => { if (!str(x.q) || !Array.isArray(x.o) || x.o.length !== 4 || !x.o.every(str) || !Number.isInteger(x.a) || x.a < 0 || x.a > 3 || !str(x.why)) err(f, `check[${i}] bad`); });
  if (c && c.length >= 6 && new Set(c.map(x => x.a)).size < 2) err(f, 'check: right answers all in the same position');
}

// quotations in the chapter lessons must be exact: each part (split at an ellipsis) is found in the repo's Hullabaloo sources
const SOURCES = ['set-text-path-hullabaloo.js', 'set-text-guides.js', 'set-text-storyboards.js', 'lesson-extras.js', 'quote-practice.js', 'hullabaloo-practice.js', 'reading-notes.js', 'course/hb.json', 'course/hbs.json'];
const norm = t => String(t).replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"').replace(/\\(.)/g, '$1').replace(/\s+/g, ' ').toLowerCase();
const corpus = norm(SOURCES.map(n => existsSync(join(root, n)) ? readFileSync(join(root, n), 'utf8') : '').join('\n'));
const exact = (f, w, q) => String(q).split(/\s*(?:…|\.\.\.)\s*/).map(x => norm(x).replace(/^[\s'"]+|[\s'",.;:!?]+$/g, '')).filter(x => x.split(' ').length >= 2).forEach(x => { if (!corpus.includes(x)) err(f, `${w}: quotation not found in the sources: "${x}"`); });
const exactIn = (pool, f, w, q) => String(q).split(/\s*(?:…|\.\.\.|\/)\s*/).map(x => norm(x).replace(/^[\s'"]+|[\s'",.;:!?]+$/g, '')).filter(x => x.split(' ').length >= 2).forEach(x => { if (!pool.includes(x)) err(f, `${w}: annotated quotation not found in the sources: "${x}"`); });
// where annotated quotations may come from: the set-text files and each course's checked key quotations (never another annotation)
const read = n => existsSync(join(root, n)) ? readFileSync(join(root, n), 'utf8') : '';
const keyQuotes = n => { try { return JSON.parse(read('course/' + n)).lessons.flatMap(l => [...(l.quotes || []).map(q => q[0]), ...(l.sections || []).flatMap(s => (s.b || []).filter(b => b && b.q && !b.fig).map(b => b.q))]).join('\n'); } catch { return ''; } };
const hbPool = norm(['set-text-path-hullabaloo.js', 'set-text-guides.js', 'set-text-storyboards.js', 'hullabaloo-practice.js', 'quote-practice.js', 'lesson-extras.js', 'reading-notes.js'].map(read).join('\n') + ['hb.json', 'hbs.json', 'hbc.json'].map(keyQuotes).join('\n'));
const mdPool = norm(['set-text-path-midsummer.js', 'set-text-guides.js', 'quote-practice.js', 'lesson-extras.js', 'reading-notes.js'].map(read).join('\n') + ['md.json', 'mds.json'].map(keyQuotes).join('\n'));
const skillPool = norm(readdirSync(join(root, 'poem-notes')).map(n => read('poem-notes/' + n)).join('\n'));
// node check.mjs [path/to/<name>.json]: check one file (a draft) in place of the course's own file of that name
const only = process.argv[2];
const files = only ? [only.split('/').pop()] : readdirSync(dir).filter(n => n.endsWith('.json')).sort();
const ids = new Set();
for (const name of files) {
  const before = bad;
  let d; try { d = JSON.parse(readFileSync(only || join(dir, name), 'utf8')); } catch (e) { err(name, 'not valid JSON: ' + e.message); continue; }
  if (name.startsWith('poems-')) {
    if (!d.poems) { err(name, 'poems missing'); continue; }
    for (const [key, p] of Object.entries(d.poems)) {
      const f = `${name} ${key}`;
      if (!existsSync(join(root, 'poem-notes', key.replace('/', '-') + '.json'))) err(f, 'no poem-notes file for this key');
      if (!str(p.first)) err(f, 'first missing');
      pairs(f, 'quotes', p.quotes, 3, 4, 8); pairs(f, 'mistakes', p.mistakes, 2, 3, 5); pairs(f, 'marks', p.marks, 2, 4, 6);
      exam(f, p.exam, ['poem']);
      pairs(f, 'links', p.links, 2, 1, 4); (p.links || []).forEach(l => { if (!existsSync(join(root, 'poem-notes', String(l[0]).replace('/', '-') + '.json'))) err(f, `link ${l[0]} is not a poem key`); });
      pairs(f, 'cards', p.cards, 2, 8, 12);
      if (p.figs !== undefined) { if (!Array.isArray(p.figs) || p.figs.length < 1 || p.figs.length > 4) err(f, 'figs: 1–4 diagrams'); else p.figs.forEach((b, i) => b && b.fig && b.fig !== 'annot' ? fig(f, `figs ${i}`, b) : err(f, `figs ${i}: not a diagram (annotations go in annots)`)); }
      // annots: 2–4 annotated quotations, each exact in the poem's own notes or its checked key quotations
      if (p.annots !== undefined) {
        annots = [];
        if (!Array.isArray(p.annots) || p.annots.length < 1 || p.annots.length > 4) err(f, 'annots: 1–4 annotated quotations'); else p.annots.forEach((b, i) => b && b.fig === 'annot' ? fig(f, `annots ${i}`, b) : err(f, `annots ${i}: must be an annot`));
        const own = norm(readFileSync(join(root, 'poem-notes', key.replace('/', '-') + '.json'), 'utf8') + '\n' + (p.quotes || []).map(x => x[0]).join('\n'));
        annots.forEach(([ff, w, q]) => exactIn(own, ff, w, q));
      }
    }
  } else {
    if (!Array.isArray(d.lessons)) { err(name, 'lessons missing'); continue; }
    for (const l of d.lessons) {
      const f = `${name} ${l.id}`;
      annots = [];
      if (!str(l.id) || ids.has(l.id)) err(f, 'id missing or repeated'); ids.add(l.id);
      if (!str(l.title)) err(f, 'title missing');
      if (!str(l.first)) err(f, 'first missing');
      range(f, 'sections', l.sections, 4, 7);
      (l.sections || []).forEach((s, i) => { if (!str(s.h)) err(f, `sections[${i}].h missing`); if (!Array.isArray(s.b) || !s.b.length) err(f, `sections[${i}].b empty`); (s.b || []).forEach(b => block(f, `sections[${i}]`, b)); });
      if (l.quotes) pairs(f, 'quotes', l.quotes, 3, 0, 8);
      if (name === 'hbc.json') { (l.quotes || []).forEach((q, i) => exact(f, `quotes[${i}]`, q[0])); (l.sections || []).forEach((x, i) => (x.b || []).forEach(b => { if (b && b.q) exact(f, `sections[${i}] quotation`, b.q); })); }
      pairs(f, 'mistakes', l.mistakes, 2, 3, 5); pairs(f, 'marks', l.marks, 2, 4, 6);
      exam(f, l.exam, ['passage', 'essay', 'poem', 'unseen', 'skill']);
      check(f, l.check);
      pairs(f, 'cards', l.cards, 2, 8, 12);
      // an annotated quotation is exact: in the text's sources (the novel, the play) or, for skills lessons, in the lesson itself
      if (annots.length) {
        const self = norm(JSON.stringify(l, (k, v) => (v && v.fig === 'annot' ? undefined : v)));
        const pool = /^(hb|hbs|hbc)\.json$/.test(name) ? hbPool : /^(md|mds)\.json$/.test(name) ? mdPool : self + '\n' + skillPool;
        annots.forEach(([ff, w, q]) => exactIn(pool, ff, w, q));
      }
    }
  }
  console.log(`${name}: ${bad === before ? 'ok' : 'errors above'}`);
}
console.log(bad ? `${bad} problem(s)` : 'all ok');
process.exit(bad ? 1 : 0);
