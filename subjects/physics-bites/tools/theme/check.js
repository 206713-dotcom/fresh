/* Physics Bites theme check: no purple left on the pages (black and white screens), and the sun/moon button works.
   node subjects/physics-bites/tools/theme/check.js   (from the repo root) */
const { chromium } = require('playwright');
const path = require('path');
const U = 'file://' + path.resolve(__dirname, '../../index.html');
const ROUTES = ['#home', '#igcse', '#t/gcse-suvat', '#v/gcse-suvat', '#exam', '#level', '#sims', '#sim/motion'];
const hsl = (s) => {
  const m = s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if (!m) return null;
  if (m[4] !== undefined && +m[4] < 0.06) return null;
  const [r, g, b] = [m[1], m[2], m[3]].map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (d < 0.04) return { h: 0, s: 0, l };
  const sat = d / (1 - Math.abs(2 * l - 1));
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
  return { h, s: sat, l };
};
(async () => {
  const b = await chromium.launch(), bad = [];
  for (const theme of ['dark', 'light']) {
    const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
    await p.addInitScript((t) => { try { sessionStorage.setItem('pb.intro', '1'); localStorage.setItem('pb-theme', t); } catch (e) {} }, theme);
    for (const r of ROUTES) {
      await p.goto(U + r); await p.waitForTimeout(900);
      const got = await p.evaluate((t) => document.documentElement.dataset.theme || 'dark', theme);
      if (got !== theme) bad.push(`${theme} ${r}: theme is ${got}`);
      const cols = await p.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('body *')) {
          if (el.closest('.fresh-subject-bar, .gis-points, .freshly, [class*="freshly"], [id*="freshly"], [class*="gisp"], .sim-stage, .vd-sim')) continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          for (const k of ['color', 'backgroundColor', 'borderTopColor']) {
            if (k === 'borderTopColor' && parseFloat(cs.borderTopWidth) === 0) continue;
            if (k === 'color' && !el.childNodes.length) continue;
            out.push([k, cs[k], (el.className && el.className.baseVal === undefined ? el.className : el.tagName) + '']);
          }
        }
        return out;
      });
      const seen = new Set();
      for (const [k, c, who] of cols) {
        const x = hsl(c); if (!x) continue;
        if (x.h >= 245 && x.h <= 300 && x.s > 0.25 && x.l > 0.08 && x.l < 0.92) { const key = c + who; if (!seen.has(key)) { seen.add(key); bad.push(`${theme} ${r}: purple ${k} ${c} on .${who}`); } }
      }
    }
    await p.close();
  }
  // the sun/moon button flips the screen and is remembered
  const p = await b.newPage();
  await p.addInitScript(() => { try { sessionStorage.setItem('pb.intro', '1'); } catch (e) {} });
  await p.goto(U + '#home'); await p.waitForTimeout(500);
  const btn = await p.$('#pb-theme');
  if (!btn) bad.push('no #pb-theme button');
  else {
    const before = await p.evaluate(() => document.documentElement.dataset.theme || 'dark');
    await btn.click(); await p.waitForTimeout(200);
    const after = await p.evaluate(() => document.documentElement.dataset.theme || 'dark');
    if (before === after) bad.push('#pb-theme did not change the theme');
    await p.reload(); await p.waitForTimeout(500);
    const kept = await p.evaluate(() => document.documentElement.dataset.theme || 'dark');
    if (kept !== after) bad.push('theme not kept after reload');
  }
  await b.close();
  if (bad.length) { console.log(bad.slice(0, 60).join('\n')); console.log(`\n${bad.length} problems`); process.exit(1); }
  console.log('Theme check passed: no purple on ' + ROUTES.length + ' pages in either theme, and the switch works.');
})();
