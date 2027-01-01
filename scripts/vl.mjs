// Tools for the long video lessons of Fresh Beyond (beyond/vl/, beyond/FORMAT.md section 7). Pictures need Playwright with its browser.
//   node scripts/vl.mjs stills <id> <folder> [phone] [12 13@.5 …]   every scene near its end on numbered sheets (or only the scenes named, from 0; @ says how far through)
//   node scripts/vl.mjs list                                     writes the list of finished lessons in js/video-lessons.js (a file whose first line says "unfinished" is left out)
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), [cmd, ...A] = process.argv.slice(2), TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
if (cmd === 'list') {
  const { script } = await import('../.beyond-narration/scripts.mjs'), f = path.join(ROOT, 'beyond/js/video-lessons.js'), s = fs.readFileSync(f, 'utf8'), R = {};
  for (const x of fs.readdirSync(path.join(ROOT, 'beyond/vl')).filter(x => x.endsWith('.js')).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    const id = x.slice(0, -3); if (/unfinished/.test(fs.readFileSync(path.join(ROOT, 'beyond/vl', x), 'utf8').split('\n')[0])) continue;
    const { v, sig } = script(id), j = path.join(ROOT, `beyond/audio/vl/${id}.json`), rec = fs.existsSync(j) && JSON.parse(fs.readFileSync(j, 'utf8')); R[id] = Math.round((rec && rec.sig === sig ? rec.d.reduce((a, b) => a + b, 0) : v.dur) / 60);
  }
  fs.writeFileSync(f, s.replace(/READY = \{[^}]*\}/, () => `READY = { ${Object.entries(R).map(([k, m]) => `'${k}': ${m}`).join(', ')} }`)); console.log(Object.keys(R).length + ' long lessons');
} else if (cmd === 'stills') {
  const [id, dir, ...r] = A, phone = r[0] === 'phone' && r.shift(); fs.mkdirSync(dir, { recursive: true });
  const srv = http.createServer((q, a) => { const f = path.join(ROOT, path.normalize(decodeURIComponent(q.url.split(/[?#]/)[0]))); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(a); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); let pw; for (const at of [import.meta.url, '/opt/node-tools/node_modules/x.js']) try { pw = createRequire(at)('playwright'); break; } catch (e) { }
  const b = await pw.chromium.launch(), p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1180, height: 820 } }), errs = []; p.on('pageerror', x => errs.push(x.message));
  await p.route(u => !/127\.0\.0\.1/.test(u.hostname), q => q.abort());
  await p.addInitScript(() => { window.BVL_DEBUG = []; localStorage.setItem('bx.vl.voice', 'false'); sessionStorage.setItem('bx.intro', '1'); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/beyond/index.html#videos`); await p.waitForSelector('.vl-hub', { timeout: 60000 }); await p.addStyleTag({ content: '#intro,[class*=freshly],[id*=freshly],[id*=gis-points],[class*=fresh-game],.film-big,.vl-try{display:none!important}' });
  await p.evaluate(id => { BVL.READY[id] = BVL.READY[id] || 12; location.hash = 'video/' + id; }, id); await p.waitForFunction(() => BVL.cur() || /not ready/.test(document.querySelector('.cr-wait')?.textContent || ''), null, { timeout: 60000 });
  const S = await p.evaluate(() => BVL.cur() ? BVL.cur().v.scenes.map(s => [s.k, s.phase, s.tryit, s.si]) : 0); if (!S) { console.log('the lesson does not load: run vl-check'); process.exit(1); }
  const at = r.length ? r.map(x => x.split('@').map(Number)) : S.map((s, i) => [i, .97]).filter(([i]) => S[i][0] !== 'title' && !(S[i][0] === 'calc' && S[i][3] != null && S[i + 1] && S[i + 1][0] === 'calc' && S[i + 1][3])), shots = [];
  const over = [];
  for (const [i, u = .97] of at) { await p.evaluate(([i, u]) => { const P = BVL.cur(), s = P.v.scenes[i]; P.seek(s.t0 + s.d * u - (s.pause ? .1 : 0)); }, [i, u]); await p.waitForTimeout(70);
    over.push(...await p.evaluate(i => { const st = document.querySelector('.vl-stage').getBoundingClientRect(), L = [...document.querySelectorAll('.vl-ov .vl-lab,.vl-ov .vh')].map(e => [e, e.getBoundingClientRect()]).filter(x => +getComputedStyle(x[0]).opacity > .5 && x[1].width), out = []; L.forEach(([e, r], a) => { if (r.left < st.left - 2 || r.right > st.right + 2 || r.bottom > st.bottom + 2) out.push(`scene ${i}: "${e.textContent.slice(0, 40)}" runs off the board`); L.slice(a + 1).forEach(([f, q]) => { const w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (w > 5 && h > 5) out.push(`scene ${i}: "${e.textContent.slice(0, 30)}" and "${f.textContent.slice(0, 30)}" overlap`); }); }); return out; }, i));
    shots.push([i + ' ' + S[i][0], (await p.locator('.vl-stage').screenshot({ type: 'jpeg', quality: 80 })).toString('base64')]); }
  const per = phone ? 15 : 12, col = phone ? 5 : 3, cw = phone ? 330 : 620;
  for (let k = 0; k * per < shots.length; k++) { const q = await b.newPage({ viewport: { width: col * cw, height: 100 } }); await q.setContent(`<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${col},1fr);gap:3px;font:14px sans-serif;color:#fff">${shots.slice(k * per, k * per + per).map(([n, x]) => `<div>${n}<img style="width:100%;display:block" src="data:image/jpeg;base64,${x}"></div>`).join('')}`); await q.waitForTimeout(150); const f = path.join(dir, `${id}-${phone ? 'phone' : 'wide'}-${k + 1}.jpg`); await q.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 78 }); await q.close(); console.log(f); }
  errs.push(...(await p.evaluate(() => BVL_DEBUG.map(String)))); console.log([...new Set(over)].join('\n')); console.log(errs.length ? 'ERRORS\n' + [...new Set(errs)].slice(0, 8).join('\n') : 'no errors on the page'); await b.close(); srv.close();
}
