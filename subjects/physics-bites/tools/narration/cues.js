// Reads every Physics Bites video as the browser builds it and writes cues.json: for each topic, its spoken sentences
// (each once, in order of first use). Run from the repo root: node subjects/physics-bites/tools/narration/cues.js [ids...]
// Needs Playwright (and its Chromium).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(__dirname, 'cues.json');
(async () => {
  global.window = global;
  require(path.join(ROOT, 'data/index.js')); require(path.join(ROOT, 'data/olympiad-index.js'));
  const all = [].concat(window.PB_INDEX.gcse, window.PB_INDEX.alevel, window.PB_INDEX.olympiad || []).map((t) => t.id);
  const want = process.argv.slice(2).length ? process.argv.slice(2) : all;
  const cues = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const U = 'file://' + path.join(ROOT, 'index.html');
  await p.goto(U + '#home'); await p.evaluate(() => sessionStorage.setItem('pb.intro', '1'));
  for (const id of want) {
    await p.goto(U + '#v/' + id); await p.reload();
    await p.waitForFunction((x) => window.PB && PB.video && PB.video.last && PB.video.last.id === x, id, { timeout: 30000 });
    const says = await p.evaluate(() => { const seen = new Set(), out = []; PB.video.last.says.forEach((s) => { s = s.trim(); if (s && !seen.has(s)) { seen.add(s); out.push([PB.video.sayKey(s), s]); } }); return out; });
    cues[id] = says;
    console.log(id, says.length, 'sentences,', says.reduce((a, s) => a + s[1].split(/\s+/).length, 0), 'words');
  }
  await b.close();
  fs.writeFileSync(OUT, JSON.stringify(cues));
})();
