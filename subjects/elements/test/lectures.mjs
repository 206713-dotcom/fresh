// Checks lessons' lectures and videos as the browser builds them.
//   node subjects/elements/test/lectures.mjs [id or prefix ...] [--say] [--patch <dir of key-point patches>]
// For each lesson: the key points and the spoken ideas match one to one, the spoken words hold no TeX, every piece
// of TeX in the key points and authored examples renders with KaTeX, and the video's estimated length.
// --say prints what the narration says for each authored example (its own spoken lines where it has them).
// --patch applies {<id>: [key points]} JSON files before building (to try key points before writing them in).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2), SAY = args.includes('--say');
const pi = args.indexOf('--patch'), PATCH = pi >= 0 ? args[pi + 1] : null;
const want = args.filter((a, i) => !a.startsWith('--') && !(pi >= 0 && i === pi + 1));

const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [] });
const ctx = { console, Math, JSON, Date, setTimeout, clearTimeout, setInterval: noop, clearInterval: noop, performance: { now: () => 0 },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop }, sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: { createElement: el, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} }, head: { appendChild: noop }, body: el() },
  matchMedia: () => ({ matches: false, addEventListener: noop }), addEventListener: noop, requestAnimationFrame: noop, location: { hash: '' }, navigator: {} };
ctx.window = ctx; ctx.self = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(ROOT + 'katex/katex.min.js', 'utf8'), ctx, { filename: 'katex.min.js' });
const katex = ctx.katex;
const run = (f) => vm.runInContext(readFileSync(ROOT + 'js/' + f, 'utf8'), ctx, { filename: f });
for (const f of ['el-core.js', 'el-store.js', 'el-curriculum.js']) run(f);
const EL = ctx.EL;
if (PATCH) for (const f of readdirSync(PATCH).filter((x) => x.endsWith('.json'))) {
  const p = JSON.parse(readFileSync(PATCH + '/' + f, 'utf8'));
  for (const [id, k] of Object.entries(p)) { if (!EL.byId[id]) throw Error(`${f}: no lesson ${id}`); EL.byId[id].k = k; }
}
for (const f of ['el-practice.js', 'el-q.js', 'el-lecture.js', 'el-lectkit.js']) run(f);
for (const f of readdirSync(ROOT + 'js/lectures').sort()) run('lectures/' + f);
run('el-deep.js'); for (const f of readdirSync(ROOT + 'js/deep').sort()) run('deep/' + f);
const LEC = EL.lec;
const { buildVideo } = await import(pathToFileURL(ROOT + 'js/vx/build.js'));
const { compileVideo } = await import(pathToFileURL(ROOT + 'js/vx/video/engine.js'));

/* every $…$ and $$…$$ in a string, and the string itself when it is all TeX */
const texIn = (s) => [...String(s).matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map((m) => m[1] || m[2]);
const bad = (tex) => { try { katex.renderToString(tex, { throwOnError: true }); return null; } catch (e) { return e.message.replace(/^KaTeX parse error: /, '').slice(0, 120); } };

let problems = 0;
const ids = EL.topics.map((t) => t.id).filter((id) => !want.length || want.some((w) => id === w || id.startsWith(w)));
for (const id of ids) {
  const t = EL.byId[id], spec = LEC.specs && LEC.specs[id], out = [];
  if (!spec) { console.log(`${id}: drawn by hand (board player)`); continue; }
  const ideas = spec.ideas || [];
  if (ideas.length !== t.k.length) out.push(`${t.k.length} key points but ${ideas.length} spoken ideas`);
  ideas.forEach((s, i) => { if (/[$\\{}^_]/.test(s)) out.push(`idea ${i + 1} has TeX or symbols the voice cannot read: ${s.slice(0, 80)}`); });
  if (/[$\\{}^_]/.test(spec.hook || '')) out.push('the hook has TeX or symbols the voice cannot read');
  t.k.forEach((k, i) => texIn(k).forEach((x) => { const e = bad(x); if (e) out.push(`key point ${i + 1}: ${e}`); }));
  (spec.examples || []).forEach((e, i) => {
    texIn(e.q).forEach((x) => { const m = bad(x); if (m) out.push(`example ${i + 1} question: ${m}`); });
    [...(e.steps || []), e.a].forEach((x, j) => { const m = bad(x); if (m) out.push(`example ${i + 1} ${j < (e.steps || []).length ? 'step ' + (j + 1) : 'answer'}: ${m}`); });
  });
  Object.keys(spec.iv || {}).forEach((i) => { if (+i >= t.k.length) out.push(`picture for idea ${+i + 1}, which does not exist`); });
  let mins = '?';
  try { const r = buildVideo(EL, id); mins = r ? (compileVideo(r.video, null).total / 60).toFixed(1) : 'none'; } catch (e) { out.push('video does not build: ' + e.message); }
  problems += out.length;
  console.log(`${id}: ${t.k.length} key points, ${(spec.examples || []).length} authored examples, video ${mins} min${out.length ? '\n  ✗ ' + out.join('\n  ✗ ') : ''}`);
  if (SAY) (spec.examples || []).forEach((e, i) => console.log(`  example ${i + 1} is read as: ${LEC.speakText(e.q)} | ${(e.steps || []).map((s, j) => (e.say && e.say[j]) || LEC.speakText('$' + s + '$')).join(' | ')}`));
}
console.log(problems ? `${problems} problems` : `all good: ${ids.length} lessons`);
process.exitCode = problems ? 1 : 0;
