// Tools for making the 3D films of Fresh Beyond (beyond/cine/, beyond/FORMAT.md section 10). They need Playwright with its browser.
//   node scripts/cine.mjs say <id>…                              the words, the length and the number of words, scene by scene
//   node scripts/cine.mjs stills <id> <folder> [wide|phone|ipad|both] [s3@.5 …]   pictures on numbered sheets (without a list: every scene at .3 and .85)
//   node scripts/cine.mjs try <id> <folder>                      plays it like a student: the slider, the question, a drag, the end, wide and on a phone
//   node scripts/cine.mjs poster <id> <scene> <0..1>             writes beyond/img/cine-<id>.jpg
//   node scripts/cine.mjs list                                   writes the list of films in js/cine.js from the files in beyond/cine/
import fs from 'node:fs'; import vm from 'node:vm'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8'), [cmd, ...A] = process.argv.slice(2);
export function words(id) {   // the film without a picture
  const ctx = { console, setTimeout, performance, location: { hostname: 'localhost' }, localStorage: { getItem: () => null, setItem() { } }, document: { addEventListener() { } } }; ctx.window = ctx.self = ctx; vm.createContext(ctx);
  for (const f of ['practical/vendor/three.min.js', 'beyond/js/vl-core.js', 'beyond/js/cine-kit.js', 'beyond/js/cine.js', `beyond/cine/${id}.js`]) vm.runInContext(rd(f), ctx, { filename: f });
  const film = ctx.Cine.LIB[id], made = film.make(ctx.CineKit.kit(ctx.THREE, null)); return { film, v: ctx.BVLCore.prepare(ctx.Cine.raw(film, made.scenes)) };
}
let lib; const title = id => {   // its name, without building the film
  if (!lib) { lib = { console, setTimeout, performance, location: { hostname: 'localhost' }, localStorage: { getItem: () => null, setItem() { } }, document: { addEventListener() { } } }; lib.window = lib.self = lib; vm.createContext(lib); for (const f of ['practical/vendor/three.min.js', 'beyond/js/vl-core.js', 'beyond/js/cine-kit.js', 'beyond/js/cine.js']) vm.runInContext(rd(f), lib, { filename: f }); }
  vm.runInContext(rd(`beyond/cine/${id}.js`), lib, { filename: id }); return lib.Cine.LIB[id].title;
};
const PAGE = `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="katex-core.css"><link rel="stylesheet" href="app.css"><link rel="stylesheet" href="cine.css"><body style="margin:0"><div id="r" class="film-host cine-host"></div><script>window.CINE_DEBUG=[]</script><script src="js/katex.min.js"></script><script src="js/mathexpr.js"></script><script src="js/vl-core.js"></script><script src="js/narration.js"></script><script src="js/cine.js"></script><script>
window.GC={tex:(s,d)=>katex.renderToString(s,{displayMode:!!d,throwOnError:false}),inline:s=>String(s).replace(/\\$([^$]+)\\$/g,(m,x)=>katex.renderToString(x,{throwOnError:false}))};
(async()=>{try{const id=location.hash.slice(1);await Cine._need();await Cine._load(id);window.P=Cine._player(document.getElementById('r'),id,Cine.LIB[id]);await document.fonts.ready}catch(e){window.FAIL=String(e.stack)}})()</script>`;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
export async function open() {
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split(/[?#]/)[0]); if (u === '/beyond/film.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(PAGE); } const f = path.join(ROOT, path.normalize(u)); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); let pw; for (const at of [import.meta.url, '/opt/node-tools/node_modules/x.js']) try { pw = createRequire(at)('playwright'); break; } catch (e) { }
  const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), errs = [];
  return { b, errs, async page(id, w, h) { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', x => errs.push(x.message)); p.on('console', m => m.type() === 'error' && !/status of 404/.test(m.text()) && errs.push(m.text().slice(0, 700))); await p.addInitScript(() => localStorage.setItem('bx.vl.voice', 'false')); await p.goto(`http://127.0.0.1:${srv.address().port}/beyond/film.html#${id}`); await p.waitForFunction('window.P||window.FAIL', null, { timeout: 90000 }); const bad = await p.evaluate(() => window.FAIL || ''); if (bad) throw new Error(bad); return p; }, async end() { await b.close(); srv.close(); } };
}
const say = errs => console.log(errs.length ? 'ERRORS\n' + [...new Set(errs)].slice(0, 6).join('\n') : 'no errors on the page');
if (cmd === 'say') for (const id of A) { const { v } = words(id); let n = 0; v.scenes.forEach((s, i) => { n += s.n.split(' ').length; console.log(`${i} [${s.set || ''}] ${s.k === 'q' ? (s.phase ? 'ANSWER ' : 'QUESTION ') : ''}${s.play ? 'SLIDER ' : ''}${s.d.toFixed(1)}s`); s.sen.forEach((x, j) => console.log(`     ${j}: ${x}`)); }); console.log(`${id}: ${Math.round(v.dur)} s, ${n} words, ${v.scenes.length} scenes`); }
else if (cmd === 'stills') {
  const [id, dir, ...r] = A, size = { wide: [[1180, 820, 'wide']], ipad: [[1366, 1024, 'ipad']], phone: [[390, 844, 'phone']], both: [[1180, 820, 'wide'], [390, 844, 'phone']] }, kind = size[r[0]] ? r.shift() : 'both'; fs.mkdirSync(dir, { recursive: true }); const o = await open();
  for (const [w, h, name] of size[kind]) {
    const p = await o.page(id, w, h), at = r.length ? r : (await p.evaluate(() => P.v.scenes.length ? P.v.scenes.map((s, i) => i) : [])).flatMap(i => [`s${i}@.3`, `s${i}@.85`]), shots = []; await p.evaluate(() => P.seek(1)); await p.waitForTimeout(700);
    for (const x of at) { const [, i, u] = /^s(\d+)@([\d.]+)$/.exec(x); await p.evaluate(([i, u]) => { const S = P.v.scenes[i]; P.seek(S.t0 + S.d * u); }, [+i, +u]); await p.waitForTimeout(60); shots.push([x, (await p.locator('.cine-stage').screenshot({ type: 'jpeg', quality: 82 })).toString('base64')]); }
    const per = name === 'phone' ? 10 : 6, col = name === 'phone' ? 5 : 2, cw = name === 'phone' ? 300 : 780;
    for (let k = 0; k * per < shots.length; k++) { const q = await o.b.newPage({ viewport: { width: col * cw, height: 100 } }); await q.setContent(`<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${col},1fr);font:14px sans-serif;color:#fff">${shots.slice(k * per, k * per + per).map(([n, b]) => `<div>${n}<img style="width:100%;display:block" src="data:image/jpeg;base64,${b}"></div>`).join('')}`); await q.waitForTimeout(150); const f = path.join(dir, `${id}-${name}-${k + 1}.jpg`); await q.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 80 }); await q.close(); console.log(f); }
    const dbg = await p.evaluate(() => [...new Set(CINE_DEBUG)].slice(0, 3)); o.errs.push(...dbg); await p.close();
  } say(o.errs); await o.end();
} else if (cmd === 'poster') {
  const [id, i, u] = A, o = await open(), p = await o.page(id, 960, 900); await p.addStyleTag({ content: '.cine-stage{aspect-ratio:16/9!important;width:960px;height:540px!important}.cine-ov,.cine-open,.cine-hint,.film-big{display:none!important}' }); await p.waitForTimeout(200);
  await p.evaluate(([i, u]) => { const S = P.v.scenes[i]; P.seek(S.t0 + S.d * u); }, [+i, +u]); await p.waitForTimeout(150); await p.locator('.cine-stage').screenshot({ path: path.join(ROOT, `beyond/img/cine-${id}.jpg`), type: 'jpeg', quality: 82 }); console.log(`beyond/img/cine-${id}.jpg`); await o.end();
} else if (cmd === 'try') {
  const [id, dir] = A, o = await open(); fs.mkdirSync(dir, { recursive: true });
  for (const [w, h, name] of [[1100, 820, 'wide'], [390, 844, 'phone']]) {
    const p = await o.page(id, w, h), S = await p.evaluate(() => P.v.scenes.map(s => ({ play: !!s.play, pause: !!s.pause }))), out = [], stage = p.locator('.cine-stage'), shot = n => stage.screenshot({ path: path.join(dir, `${id}-try-${name}-${n}.jpg`), type: 'jpeg', quality: 80 }), ok = (n, v) => out.push(`${n} ${v ? 'ok' : 'FAILED'}`);
    const to = async (i, sel) => { await p.evaluate(i => { const s = P.v.scenes[i]; P.seek(s.t0 + s.say - .4); P.play(); }, i); try { await p.waitForSelector(sel, { state: 'visible', timeout: 25000 }); return true; } catch (e) { return false; } };
    for (const i of S.keys()) if (S[i].play) { ok(`slider in scene ${i}`, await to(i, '.cine-play')); for (const v of [0, 500, 1000]) { await p.evaluate(v => { const r = document.querySelector('.cine-play input'); r.value = v; r.dispatchEvent(new Event('input')); }, v); await p.waitForTimeout(500); await shot(`slider-${v}`); } await p.click('.cine-go', { timeout: 5000 }).catch(() => ok('Carry on', false)); await p.waitForTimeout(500); ok('goes on', !(await p.isVisible('.cine-play'))); }
    const q = S.findIndex(s => s.pause); if (q >= 0) { ok('question stops', await to(q, '.vl-try')); await shot('question'); await p.click('[data-opt="0"]'); await p.waitForTimeout(2500); ok('answer', /answer/i.test(await p.textContent('.cine-k'))); await p.evaluate(i => { const s = P.v.scenes[i]; P.seek(s.t0 + s.d * .9); }, q + 1); await p.waitForTimeout(200); await shot('answer'); }
    await p.evaluate(() => { P.seek(P.v.dur - 1); P.play(); }); try { await p.waitForFunction(() => { const b = document.querySelector('.film-big'); return b && !b.hidden; }, null, { timeout: 30000 }); ok('end', true); } catch (e) { ok('end', false); }
    o.errs.push(...await p.evaluate(() => [...new Set(CINE_DEBUG)].slice(0, 3))); console.log(name + ': ' + out.join(', ')); await p.close();
  } say(o.errs); await o.end();
} else if (cmd === 'list') {
  const f = path.join(ROOT, 'beyond/js/cine.js'), s = fs.readFileSync(f, 'utf8'), L = {}; for (const x of fs.readdirSync(path.join(ROOT, 'beyond/cine')).filter(x => /^[a-z0-9]+-\d+-\d+\.js$/.test(x)).sort()) { const id = x.slice(0, -3); if (fs.existsSync(path.join(ROOT, `beyond/img/cine-${id}.jpg`))) L[id] = title(id); else console.log(id + ' has no picture yet: left out'); }
  const rec = path.join(ROOT, 'beyond/audio/cine'), R = fs.existsSync(rec) ? fs.readdirSync(rec).map(x => x.slice(0, -5)).filter(x => L[x]).sort() : [];
  fs.writeFileSync(f, s.replace(/REC = \[[^\]]*\]/, () => `REC = [${R.map(x => `'${x}'`).join(', ')}]`).replace(/LIST = \{[^}]*\}/, () => `LIST = {\n      ${Object.entries(L).map(([k, t]) => `'${k}': ${JSON.stringify(t)}`).join(', ')}\n    }`)); console.log(Object.keys(L).length + ' films, ' + R.length + ' of them recorded');
}
