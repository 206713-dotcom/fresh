// Reads every Elements lecture exactly as the browser builds it and writes cues.json:
// { <lecture id>: { sig, beats: [sentence or '' for a silent beat, ...] } }, the beats in playing order.
// sig is the same check the player computes (EL.lec.sig in js/el-lecture.js): a recording whose sig differs is stale.
// Run from the repo root: node .elements-narration/cues.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '../subjects/elements/js/');
const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [] });
const ctx = { console, Math, JSON, Date, setTimeout, clearTimeout, setInterval: noop, clearInterval: noop, performance: { now: () => 0 },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop }, sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: { createElement: el, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {} }, head: { appendChild: noop }, body: el() },
  matchMedia: () => ({ matches: false, addEventListener: noop }), addEventListener: noop, requestAnimationFrame: noop, location: { hash: '' }, navigator: {} };
ctx.window = ctx; ctx.katex = { renderToString: (s) => s };
vm.createContext(ctx);
for (const f of ['el-core.js', 'el-store.js', 'el-curriculum.js', 'el-practice.js', 'el-q.js', 'el-lecture.js', 'el-lectkit.js']) vm.runInContext(fs.readFileSync(root + f, 'utf8'), ctx, { filename: f });
for (const f of fs.readdirSync(root + 'lectures').sort()) vm.runInContext(fs.readFileSync(root + 'lectures/' + f, 'utf8'), ctx, { filename: f });
const LEC = ctx.EL.lec, out = {};
for (const id of Object.keys(LEC.all).sort()) {
  const beats = LEC.beats(LEC.all[id]);
  out[id] = { sig: LEC.sig(beats), beats };
}
fs.writeFileSync(path.join(__dirname, 'cues.json'), JSON.stringify(out));
const words = Object.values(out).reduce((a, x) => a + x.beats.join(' ').split(/\s+/).filter(Boolean).length, 0);
console.log(Object.keys(out).length, 'lectures,', words, 'words');
