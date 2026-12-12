/* Elements: the Prove it simulations against every formula taken apart. Run from the repo root:  node subjects/elements/test/prove.js [file]
   Every formula in js/deep/<f>.js needs a simulation in js/prove/<f>.js (format in js/el-prove.js). For each one:
   the sliders are sane; the brute force and the formula agree at the start and in 200 random cases (a random
   simulation in at least 98% of them); a run is quick; the picture draws with finite numbers; every $…$ is valid TeX.
   Exit code 1 if anything fails. */
global.window = global; global.document = { createElement: () => ({}), head: { appendChild() {} }, body: {} };
global.getComputedStyle = () => ({ fontFamily: 'sans-serif' });
global.location = { href: '' }; global.addEventListener = () => {}; global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require('fs'), vm = require('vm'), path = require('path'), D = path.join(__dirname, '..') + '/';
global.katex = require(D + 'katex/katex.min.js');
for (const f of ['js/el-core.js', 'js/el-curriculum.js', 'js/el-deep.js', 'js/el-prove.js']) vm.runInThisContext(fs.readFileSync(D + f, 'utf8'), { filename: f });
const only = process.argv[2] ? process.argv[2].replace(/\.js$/, '') : null;
const fails = [], fail = (id, msg) => fails.push(id + ': ' + msg);
const deepIds = {};
for (const f of fs.readdirSync(D + 'js/deep').sort()) {
  const before = new Set(Object.keys(EL.deep.data));
  vm.runInThisContext(fs.readFileSync(D + 'js/deep/' + f, 'utf8'), { filename: f });
  deepIds[f] = Object.keys(EL.deep.data).filter((k) => !before.has(k));
}
const tex = (s, id) => String(s == null ? '' : s).replace(/\$([^$]+)\$/g, (m, t) => { try { katex.renderToString(t, { throwOnError: true, strict: false, trust: true, macros: { '\\pa': '#1', '\\pb': '#1', '\\pc': '#1', '\\pd': '#1' } }); } catch (e) { fail(id, 'bad TeX ' + JSON.stringify(t) + ': ' + e.message.slice(0, 80)); } return ''; });
const texRaw = (t, id) => { try { katex.renderToString(String(t), { throwOnError: true, strict: false, trust: true }); } catch (e) { fail(id, 'bad TeX label ' + JSON.stringify(t)); } };
/* a canvas whose drawing calls must all get finite numbers */
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : (...a) => { if (['moveTo', 'lineTo', 'arc', 'fillRect', 'strokeRect', 'fillText', 'setTransform'].includes(k) && a.some((x) => typeof x === 'number' && !Number.isFinite(x))) throw new Error(k + ' got ' + a.join(',')); }), set: (o, k, v) => { o[k] = v; return true; } });
const canvas = { clientWidth: 600, clientHeight: 300, width: 0, height: 0, getContext: () => ctx };
let total = 0, files = 0;
for (const f of Object.keys(deepIds)) {
  const name = f.replace(/\.js$/, '');
  if (only && name !== only) continue;
  const p = D + 'js/prove/' + f;
  const ids = deepIds[f].filter((id) => (EL.deep.data[id].f || []).length);
  if (!fs.existsSync(p)) { if (ids.length) console.log(name + ': no simulations yet (js/prove/' + f + ')'); continue; }
  files++;
  const before = new Set(Object.keys(EL.prove.data));
  vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: 'prove/' + f });
  Object.keys(EL.prove.data).filter((k) => !before.has(k)).forEach((k) => { if (!deepIds[f].includes(k)) fail(name, k + ' is not a lesson of js/deep/' + f); });
  for (const id of ids) {
    const F = EL.deep.data[id].f, L = EL.prove.data[id];
    if (!Array.isArray(L)) { fail(id, 'no simulations'); continue; }
    if (L.length !== F.length) fail(id, `${L.length} simulations for ${F.length} formulas`);
    F.forEach((fm, k) => {
      const sp = L[k], tag = `${id} #${k} (${fm.n})`; total++;
      if (!sp) { fail(tag, 'missing'); return; }
      if (typeof sp.run !== 'function') { fail(tag, 'no run'); return; }
      if (!sp.sim) fail(tag, 'no sim text');
      tex(sp.sim, tag); tex(sp.a, tag); tex(sp.b, tag);
      const vs = Object.keys(sp.v || {});
      if (vs.length > 4) fail(tag, 'more than four sliders');
      vs.forEach((k2) => {
        const r = sp.v[k2];
        if (!Array.isArray(r) || r.length < 3 || !(r[0] < r[1]) || !(r[2] > 0) || (r[3] != null && (r[3] < r[0] - 1e-9 || r[3] > r[1] + 1e-9))) fail(tag, 'bad slider ' + k2 + ' ' + JSON.stringify(r));
        texRaw((sp.lab && sp.lab[k2]) || k2, tag);
      });
      const v0 = EL.prove.startOf(sp);
      let r0; const t0 = Date.now();
      try { r0 = EL.prove.run(sp, v0, 1); } catch (e) { fail(tag, 'run threw ' + e.message); return; }
      const dt = Date.now() - t0;
      if (dt > 120) fail(tag, `slow: ${dt} ms a run`);
      if (r0 == null || r0.a === undefined || r0.b === undefined) { fail(tag, 'run gave no a and b'); return; }
      if (!EL.prove.agree(sp, r0)) fail(tag, `disagree at the start ${JSON.stringify(v0)}: ${r0.a} vs ${r0.b}`);
      if (r0.note) tex(r0.note, tag);
      try { EL.prove.draw(canvas, r0.fig); } catch (e) { fail(tag, 'picture: ' + e.message); }
      const res = EL.prove.test(sp, 200, 11 + k);
      const bad = res.filter((x) => !x.ok);
      const allowed = sp.mc ? 4 : 0;
      if (bad.length > allowed) fail(tag, `${bad.length} of 200 random cases disagree, e.g. ${JSON.stringify(bad[0].v)}: ${bad[0].r.a} vs ${bad[0].r.b}${bad[0].r.err ? ' (' + bad[0].r.err.message + ')' : ''}`);
      for (const x of res.slice(0, 20)) { try { EL.prove.draw(canvas, x.r.fig); } catch (e) { fail(tag, 'picture at ' + JSON.stringify(x.v) + ': ' + e.message); break; } }
    });
  }
}
if (fails.length) { console.log(fails.join('\n')); console.log(`\n${fails.length} problem(s) in ${total} simulations`); process.exit(1); }
console.log(`all good: ${total} simulations in ${files} files`);
