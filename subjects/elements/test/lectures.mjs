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
const { itemType } = await import(pathToFileURL(ROOT + 'js/vx/video/figure.js'));
const { compile: compileExpr } = await import(pathToFileURL(ROOT + 'js/vx/expr.js'));
/* a lesson's own video script (`video` on its lecture spec): spoken words plain, TeX renders, the pictures' items and
   expressions are real, every animate and highlight names something drawn, and its parts cover every key point */
function checkAV(V, t, out) {
  if (!Array.isArray(V.scenes) || !V.scenes.length) return out.push('video script has no scenes');
  const covered = new Set();
  V.scenes.forEach((sc, si) => {
    const where = `video ${sc.part ? 'part "' + sc.part + '"' : 'scene ' + (si + 1)}`;
    if (sc.part) { if (!Array.isArray(sc.k) || !sc.k.length) out.push(`${where}: no k (the key points it teaches)`); (sc.k || []).forEach((i) => { if (!(i >= 0 && i < t.k.length)) out.push(`${where}: key point ${i} does not exist`); covered.add(i); }); }
    const ids = new Set(), fig = sc.figure && sc.layout !== 'board';
    const exprOk = (e) => { try { const f = compileExpr(String(e)); return typeof f === 'function'; } catch (x) { return false; } };
    if (sc.figure && !(Array.isArray(sc.figure.view) && sc.figure.view.length === 4 && sc.figure.view.every(Number.isFinite))) out.push(`${where}: figure.view must be [x0, x1, y0, y1]`);
    (sc.beats || []).forEach((b, bi) => {
      const w = `${where} beat ${bi + 1}`;
      if (typeof b.say !== 'string' || !b.say.trim()) out.push(`${w}: no say`);
      else if (/[$\\{}^_=+<>|*/]/.test(b.say)) out.push(`${w}: say has symbols the voice cannot read: ${b.say.slice(0, 80)}`);
      if (b.t) texIn(b.t).forEach((x) => { const m = bad(x); if (m) out.push(`${w} t: ${m}`); });
      (b.do || []).forEach((a) => {
        for (const key of ['math']) if (a[key] != null) { const m = bad(String(a[key])); if (m) out.push(`${w} math: ${m}`); }
        for (const key of ['text', 'title', 'try', 'answer']) if (a[key] != null) texIn(a[key]).forEach((x) => { const m = bad(x); if (m) out.push(`${w} ${key}: ${m}`); });
        if (a.list) a.list.forEach((x) => texIn(x).forEach((y) => { const m = bad(y); if (m) out.push(`${w} list: ${m}`); }));
        if (a.table) a.table.flat().forEach((x) => texIn(x).forEach((y) => { const m = bad(y); if (m) out.push(`${w} table: ${m}`); }));
        if (a.replace != null && a.math != null) { const m = bad(String(a.math)); if (m) out.push(`${w} replace: ${m}`); }
        if (a.id) ids.add(a.id);
        if (a.draw != null) {
          if (!fig) out.push(`${w}: draw in a scene with no figure (give the scene a figure and layout 'split' or 'figure')`);
          [].concat(a.draw).forEach((it) => {
            const ty = itemType(it);
            if (!ty) return out.push(`${w}: figure item not recognised: ${JSON.stringify(it).slice(0, 80)}`);
            if (it.id) ids.add(it.id);
            if (ty === 'fn' && !exprOk(it.fn)) out.push(`${w}: fn does not parse: ${it.fn}`);
            /* a curve that gives no number anywhere in view draws nothing (a parameter called c2 is read as c times 2) */
            const vw = (sc.figure && sc.figure.view) || [-10, 10, -10, 10], live = (f, sc0) => { for (let k = 0; k <= 40; k++) { const v = f({...sc0, x: vw[0] + (vw[1] - vw[0]) * k / 40, t: k / 40 * 6.283}); if (Number.isFinite(v)) return true; } return false; };
            if (ty === 'fn' && exprOk(it.fn)) { const f = compileExpr(String(it.fn)), d = Array.isArray(it.domain) ? it.domain : null;
              const ok = d ? (() => { for (let k = 0; k <= 40; k++) { const v = f({...(it.params || {}), x: d[0] + (d[1] - d[0]) * k / 40}); if (Number.isFinite(v)) return true; } return false; })() : live(f, it.params || {});
              if (!ok) out.push(`${w}: fn gives no number anywhere, so nothing is drawn: ${it.fn} (a parameter name must be one letter or a Greek name)`); }
            if (ty === 'param' && Array.isArray(it.param) && it.param.every(exprOk)) { const [a, b] = Array.isArray(it.t) ? it.t : [0, 6.283];
              const f = compileExpr(String(it.param[0])), g = compileExpr(String(it.param[1])); let ok = false;
              for (let k = 0; k <= 40 && !ok; k++) { const sc0 = {...(it.params || {}), t: a + (b - a) * k / 40}; ok = Number.isFinite(f(sc0)) && Number.isFinite(g(sc0)); }
              if (!ok) out.push(`${w}: param gives no point anywhere, so nothing is drawn: ${it.param}`); }
            if (ty === 'param' && !(Array.isArray(it.param) && it.param.every(exprOk))) out.push(`${w}: param does not parse: ${it.param}`);
            if (ty === 'shade' && !(exprOk(it.shade.fn ?? '0') && exprOk(it.shade.to2 ?? '0'))) out.push(`${w}: shade does not parse`);
            if (it.label != null && typeof it.label === 'string') texIn(it.label).forEach((y) => { const m = bad(y); if (m) out.push(`${w} label: ${m}`); });
            if (ty === 'label' && it.text != null) texIn(it.text).forEach((y) => { const m = bad(y); if (m) out.push(`${w} label: ${m}`); });
          });
        }
        for (const key of ['animate', 'highlight', 'box', 'strike', 'fade', 'replace']) {
          const ref = key === 'animate' ? a.animate && a.animate.id : a[key];
          if (a[key] != null && !(key === 'replace' && false) && !ids.has(ref)) out.push(`${w}: ${key} names "${ref}", which nothing before it has as id`);
        }
      });
    });
  });
  if (V.scenes.some((sc) => sc.part)) t.k.forEach((k, i) => { if (!covered.has(i)) out.push(`video: no part teaches key point ${i + 1}: ${String(k).slice(0, 70)}`); });
}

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
  if (spec.video) checkAV(spec.video, t, out);
  problems += out.length;
  console.log(`${id}: ${t.k.length} key points, ${(spec.examples || []).length} authored examples, video ${mins} min${out.length ? '\n  ✗ ' + out.join('\n  ✗ ') : ''}`);
  if (SAY) (spec.examples || []).forEach((e, i) => console.log(`  example ${i + 1} is read as: ${LEC.speakText(e.q)} | ${(e.steps || []).map((s, j) => (e.say && e.say[j]) || LEC.speakText('$' + s + '$')).join(' | ')}`));
}
console.log(problems ? `${problems} problems` : `all good: ${ids.length} lessons`);
process.exitCode = problems ? 1 : 0;
