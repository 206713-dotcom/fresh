// The small pictures of Fresh Beyond's machines: beyond/img/play/<name>.webp, 480 by 300, taken from the machines themselves.
// Serve the repo, then: node scripts/beyond-play-pictures.mjs http://localhost:8000 [name …]   (needs Playwright and ffmpeg)
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'), [base, ...want] = process.argv.slice(2);
const out = fileURLToPath(new URL('../beyond/img/play/', import.meta.url)), tmp = mkdtempSync(path.join(tmpdir(), 'play-')); mkdirSync(out, { recursive: true });
const b = await chromium.launch(), p0 = await b.newPage(); await p0.goto(base + '/beyond/#play'); await p0.waitForFunction(() => window.PLAY_LIST);
const names = want.length ? want : await p0.evaluate(() => PLAY_LIST.map(x => x.n)); await p0.close(); let i = 0;
const bad = [], MORE = { hotspot: 3500, tsunami: 900, queue: 1500 };   // these need longer until there is something to see
const TAPS = { fourcol: [[.12, .2, 1], [.35, .5, 2], [.6, .3, 3], [.12, .75, 4], [.5, .8, 1], [.85, .2, 2], [.85, .7, 4], [.35, .15, 3]] };   // where to tap first: x, y, how often
async function worker() {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  while (i < names.length) {
    const n = names[i++]; await p.goto(base + '/beyond/#play/' + n); await p.reload();
    try { await p.waitForSelector('.lab canvas', { timeout: 12000 }); await p.waitForTimeout(500); } catch (e) { bad.push(n); continue; }
    await p.evaluate(() => { const e = document.querySelector('.lab.play'); if (!e || !e.machine) return; const { D, S } = e.machine; for (const a of ['go', 'throw', 'fire', 'learn', 'auto', 'one']) if (D.ctl && D.ctl['!' + a]) { const t = D.ctl['!' + a], x = [...e.querySelectorAll('.play-acts button')].find(y => y.textContent.trim() === t); if (x) x.click(); break; } if (D.auto) { S.run = 1; e.machine.draw(); } });
    for (const [x, y, k] of TAPS[n] || []) { const c = p.locator('.lab canvas').first(), q = await c.boundingBox(); for (let j = 0; j < k; j++) await c.click({ position: { x: x * q.width, y: y * q.height } }); }
    await p.waitForTimeout(1500 + (MORE[n] || 0)); await p.evaluate(() => document.querySelectorAll('body > *').forEach(x => { if (x.id !== 'view' && x.tagName !== 'SCRIPT') x.style.visibility = 'hidden'; }));
    const f = path.join(tmp, n + '.png'), c = p.locator('.lab canvas').first(); await c.scrollIntoViewIfNeeded(); await c.screenshot({ path: f });
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', 'scale=480:300:force_original_aspect_ratio=increase,crop=480:300', '-quality', '82', path.join(out, n + '.webp')]);
  }
  await p.close();
}
await Promise.all([worker(), worker(), worker()]); await b.close(); console.log(names.length - bad.length + ' pictures' + (bad.length ? ', failed: ' + bad.join(' ') : ''));
