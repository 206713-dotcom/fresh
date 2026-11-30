// Validate topic modules: structure, TeX, answers, generators and video specs.
//   node tools/check-content.mjs            (every topic in content/topics)
//   node tools/check-content.mjs nt-factors al-ratios
// Exit code 1 when any topic has an error. Warnings do not fail the run.
import {readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {TOPIC_ORDER} from './topic-order.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
globalThis.katex = require(join(ROOT, 'vendor/katex/katex.min.js'));
const imp = p => import(pathToFileURL(join(ROOT, p)));
const {texHtml, rich} = await imp('js/tex.js');
const {check, answerInput, answerText} = await imp('js/check.js');
const {R} = await imp('js/gen.js');
const {compileVideo, planVideo, actionType, ACTION_TYPES} = await imp('js/video/engine.js');
const {itemType} = await imp('js/video/figure.js');
const {UNITS, TIERS} = await imp('js/catalog.js');
const {questionPool} = await imp('js/topics.js');

let texError = null;
const origWarn = console.warn;
console.warn = (...a) => { const m = a.join(' '); if (m.startsWith('KaTeX could not render')) texError = m; else origWarn(...a); };
const tryTex = (fn, src) => { texError = null; fn(src); return texError; };

const ids = process.argv.slice(2).length ? process.argv.slice(2)
  : readdirSync(join(ROOT, 'content/topics')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
let failed = 0;

const TEX_KEYS = new Set(['tex', 'math', 'formula']);
const SKIP_KEYS = new Set(['say', 'id', 'fn', 'param', 'gid', 'key', 'type', 'layout', 'color', 'anchor', 'tone', 'unit', 'tier', 'chapter']);

function walkStrings(node, path, visit) {
  if (typeof node === 'string') return visit(node, path);
  if (Array.isArray(node)) return node.forEach((x, i) => walkStrings(x, `${path}[${i}]`, visit));
  if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) {
    if (typeof v === 'function') continue;
    walkStrings(v, path ? `${path}.${k}` : k, visit);
  }
}

function checkTexIn(obj, where, err) {
  walkStrings(obj, where, (s, path) => {
    const key = path.split('.').pop().replace(/\[\d+\]$/, '');
    if (SKIP_KEYS.has(key)) return;
    const e = TEX_KEYS.has(key) ? tryTex(texHtml, s) : tryTex(rich, s);
    if (e) err(`${path}: ${e}`);
    if (!TEX_KEYS.has(key) && (s.split('$').length - 1 - (s.split('\\$').length - 1) * 1) % 2 === 1) err(`${path}: odd number of $ signs: ${s.slice(0, 80)}`);
  });
}

function checkQuestion(q, where, err, warn) {
  if (!q || typeof q !== 'object') return err(`${where}: no question`);
  if (!q.prompt) err(`${where}: no prompt`);
  if (![1, 2, 3].includes(q.level)) err(`${where}: level must be 1, 2 or 3`);
  if (!q.answer?.type) return err(`${where}: no answer spec`);
  if (!q.hint) warn(`${where}: no hint`);
  if (!Array.isArray(q.solution) || !q.solution.length) err(`${where}: solution must be a non-empty array`);
  const a = q.answer;
  if (a.type === 'mcq') {
    if (!Array.isArray(a.choices) || a.choices.length < 3) err(`${where}: mcq needs 3+ choices`);
    else if (new Set(a.choices).size !== a.choices.length) err(`${where}: duplicate mcq choices`);
    if (!(a.correct >= 0 && a.correct < (a.choices?.length ?? 0))) err(`${where}: mcq correct index out of range`);
  }
  let inp;
  try { inp = answerInput(a); } catch (e) { return err(`${where}: answerInput threw ${e.message}`); }
  const res = check(a, inp);
  if (!res.correct) err(`${where}: its own answer "${inp}" (${answerText(a)}) is not accepted: ${res.feedback ?? ''}`);
  if (a.type === 'number' && !Number.isFinite(a.value)) err(`${where}: number answer is not finite`);
  checkTexIn({prompt: q.prompt, hint: q.hint, solution: q.solution, answer: a}, where, err);
  if (q.figure) checkFigure(q.figure, `${where}.figure`, err);
}

function checkFigure(fig, where, err) {
  if (!Array.isArray(fig.view) || fig.view.length !== 4) err(`${where}: view must be [xmin, xmax, ymin, ymax]`);
  for (const [i, it] of (fig.items || []).entries()) if (!itemType(it)) err(`${where}.items[${i}]: unknown figure item ${JSON.stringify(it).slice(0, 80)}`);
}

function checkVideo(video, err, warn) {
  const scenes = video?.scenes;
  if (!Array.isArray(scenes) || scenes.length < 4) return err('video: needs at least 4 scenes');
  let beats = 0;
  scenes.forEach((sc, k) => {
    if (!sc.chapter) err(`video.scenes[${k}]: no chapter`);
    if (!['split', 'board', 'figure'].includes(sc.layout || 'board')) err(`video.scenes[${k}]: layout must be split, board or figure`);
    if ((sc.layout === 'split' || sc.layout === 'figure') && !sc.figure) err(`video.scenes[${k}]: a ${sc.layout} scene needs a figure`);
    if (sc.figure && (!Array.isArray(sc.figure.view) || sc.figure.view.length !== 4)) err(`video.scenes[${k}].figure: view must have 4 numbers`);
    (sc.beats || []).forEach((b, i) => {
      beats++;
      const w = `video.scenes[${k}].beats[${i}]`;
      if (!b.say || typeof b.say !== 'string') err(`${w}: no say`);
      else if (/[$\\^_{}=<>|]/.test(b.say)) err(`${w}: say is spoken aloud, so write maths in words (found a symbol): ${b.say.slice(0, 80)}`);
      for (const [j, a] of (b.do || []).entries()) {
        const t = actionType(a);
        if (!t || !ACTION_TYPES.includes(t)) err(`${w}.do[${j}]: unknown action ${JSON.stringify(a).slice(0, 90)}`);
        if (t === 'draw') for (const it of [].concat(a.draw)) if (!itemType(it)) err(`${w}.do[${j}]: unknown figure item ${JSON.stringify(it).slice(0, 90)}`);
        if (t === 'draw' && !sc.figure) err(`${w}.do[${j}]: draw in a scene without a figure`);
      }
      checkTexIn(b.do || [], w, err);
    });
  });
  try {
    const tl = compileVideo(video, null);
    planVideo(video, tl);
    if (tl.total < 150) warn(`video: only ${Math.round(tl.total)} s long (aim for 3–6 minutes)`);
    if (tl.total > 480) warn(`video: ${Math.round(tl.total)} s long (aim for 3–6 minutes)`);
    return {total: tl.total, beats, scenes: scenes.length};
  } catch (e) { err(`video: compile failed: ${e.stack}`); }
}

for (const id of ids) {
  const errors = [], warnings = [];
  const err = m => errors.push(m), warn = m => warnings.push(m);
  let t;
  try { t = (await imp(`content/topics/${id}.js`)).default; } catch (e) { console.log(`✗ ${id}: failed to import\n    ${e.stack}`); failed++; continue; }
  if (t.id !== id) err(`id is ${t.id}, file is ${id}`);
  if (!TOPIC_ORDER.includes(id)) err('not listed in tools/topic-order.mjs');
  if (!UNITS[t.unit]) err(`unknown unit ${t.unit}`);
  if (!TIERS[t.tier]) err(`unknown tier ${t.tier}`);
  for (const r of t.requires || []) if (!TOPIC_ORDER.includes(r)) err(`requires unknown topic ${r}`);
  if (!t.summary) err('no summary');
  if (!t.learn?.intro) err('no learn.intro');
  if (!(t.learn?.sections?.length >= 3)) err('learn.sections: need at least 3');
  if (!(t.learn?.keyFacts?.length >= 3)) err('learn.keyFacts: need at least 3');
  if (!(t.examples?.length >= 3)) err('examples: need at least 3');
  for (const [i, ex] of (t.examples || []).entries()) {
    if (!ex.title || !ex.question || !Array.isArray(ex.steps) || ex.steps.length < 2 || !ex.answer) err(`examples[${i}]: needs title, question, 2+ steps and answer`);
    for (const [j, st] of (ex.steps || []).entries()) if (!st.text) err(`examples[${i}].steps[${j}]: no text`);
  }
  if (!(t.mistakes?.length >= 3)) err('mistakes: need at least 3');
  for (const [i, m] of (t.mistakes || []).entries()) if (!m.wrong || !m.right || !m.why) err(`mistakes[${i}]: needs wrong, right and why`);
  checkTexIn({summary: t.summary, learn: t.learn, examples: t.examples, mistakes: t.mistakes}, '', err);

  const qs = t.questions || [];
  const qids = new Set();
  for (const q of qs) { if (qids.has(q.id)) err(`duplicate question id ${q.id}`); qids.add(q.id); checkQuestion(q, `questions.${q.id}`, err, warn); }
  if (qs.length < 10) err(`questions: ${qs.length}, need at least 10`);
  const gens = t.generators || [];
  if (gens.length < 5) err(`generators: ${gens.length}, need at least 5`);
  for (const g of gens) {
    if (qids.has(g.id)) err(`generator id ${g.id} clashes with a question id`);
    qids.add(g.id);
    if (![1, 2, 3].includes(g.level)) err(`generators.${g.id}: level must be 1, 2 or 3`);
    const prompts = new Set();
    let bad = 0;
    for (let seed = 1; seed <= 250; seed++) {
      let q;
      try { q = g.make(new R(seed)); } catch (e) { if (bad++ < 2) err(`generators.${g.id} seed ${seed}: threw ${e.message}`); continue; }
      const before = errors.length;
      checkQuestion({...q, level: q.level ?? g.level}, `generators.${g.id}#${seed}`, err, seed === 1 ? warn : () => {});
      if (errors.length - before > 0 && ++bad > 2) { errors.length = before + 1; break; }
      prompts.add(q.prompt);
    }
    if (prompts.size < 12) warn(`generators.${g.id}: only ${prompts.size} different prompts in 250 seeds`);
  }
  const levels = new Set(questionPool(t).map(p => p.level));
  for (const l of [1, 2, 3]) if (!levels.has(l)) err(`no level-${l} questions or generators`);
  const v = checkVideo(t.video, err, warn);

  const ok = !errors.length;
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${id}: ${qs.length} questions, ${gens.length} generators${v ? `, video ${v.scenes} scenes / ${v.beats} beats / ~${Math.round(v.total)} s` : ''}`);
  for (const e of errors.slice(0, 40)) console.log('    error: ' + e);
  if (errors.length > 40) console.log(`    … ${errors.length - 40} more errors`);
  for (const w of warnings.slice(0, 15)) console.log('    warn:  ' + w);
}
console.log(failed ? `\n${failed} topic(s) failed` : `\nAll ${ids.length} topic(s) passed`);
process.exit(failed ? 1 : 0);
