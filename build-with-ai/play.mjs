/* Runs every finished build in a browser and plays it a little: no errors, and the screen changes. From the repo root:
   node build-with-ai/play.mjs    (needs Playwright with Chromium) */
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const { chromium } = createRequire(import.meta.url)('playwright'), g = vm.createContext({ console }); for (const f of ['builds/builds.js', 'quests.js']) vm.runInContext(readFileSync(new URL(f, import.meta.url), 'utf8'), g);
const B = g.BUILDS, tw = g.QUESTS.list[2].steps[1].say[1].slice(1), jobs = [['page', B.page({})], ['catch', B.catch({})], ...tw.map((t) => [t, B.catch({}, t)]), ['flat', B.flat()], ['pop', B.pop(['squash', 'bits', 'shake', 'sound', 'numbers'])], ...[1, 2, 3, 4].map((n) => ['run ' + n, B.run({}, n)]), ['site', B.site({})], ['free', B.free()], ['broken', B.broken()], ['fixed', B.broken([0, 1, 2])]];
const b = await chromium.launch(); let bad = 0;
await Promise.all(jobs.map(async ([name, html]) => {
  const p = await b.newPage({ viewport: { width: 420, height: 640 } }), errs = []; p.on('pageerror', (e) => errs.push(e.message)); await p.setContent(html); const a = await p.screenshot();
  for (let i = 0; i < 26; i++) { await p.mouse.move(60 + (i * 83) % 300, 500); await p.mouse.down(); await p.waitForTimeout(110); await p.mouse.up(); if (i % 5 === 0) for (const y of [150, 300, 420]) await p.mouse.click(210, y); }
  if (name === 'page') await p.click('button'); if (name === 'site') { await p.click('.items button'); if (!/RM4/.test(await p.textContent('#total'))) errs.push('the total did not change'); }
  if (/broken|fixed/.test(name)) { await p.waitForFunction(() => !playing, null, { timeout: 25000 }); await p.mouse.click(100, 300); await p.waitForTimeout(100); const on = await p.evaluate(() => playing); if (name === 'fixed' ? !on : on || !errs.some((e) => /startAgain/.test(e))) errs.push('restart: ' + on); else if (name === 'broken') errs.length = 0; }
  if (name !== 'free' && Buffer.compare(a, await p.screenshot()) === 0) errs.push('nothing moved'); console.log(errs.length ? '✗' : '✓', name, errs.join(' | ')); bad += errs.length; await p.close();
}));
await b.close(); process.exit(bad ? 1 : 0);
