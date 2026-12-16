// Checks data/demo/<id>.js (the demonstrations in the videos): their shape, and that every step works on the real simulation.
// Usage: node tools/demo/check.js [id ...]     (from subjects/physics-bites; needs Playwright)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
(async () => {
  const want = process.argv.slice(2);
  const files = fs.readdirSync(path.join(ROOT, 'data/demo')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3)).filter((id) => !want.length || want.includes(id));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { try { sessionStorage.setItem('pb.intro', '1'); } catch (e) { /* */ } });
  await p.goto('file://' + ROOT + '/index.html#home'); await p.waitForTimeout(800);
  let bad = 0, total = 0;
  for (const id of files) {
    await p.addScriptTag({ path: path.join(ROOT, 'data/demo', id + '.js') }).catch((e) => errs.push(id + ': ' + e.message));
    const stage = id.startsWith('gcse') ? 'gcse' : id.startsWith('al-') ? 'alevel' : 'olympiad';
    await p.addScriptTag({ path: path.join(ROOT, 'data/l', id + '.js') }).catch(() => {});
    const r = await p.evaluate(async ([id, stage]) => {
      const out = [], D = (window.PB_DEMO || {})[id], L = (window.PB_L || {})[id];
      const say = (m) => out.push(m);
      if (!Array.isArray(D) || !D.length) return { out: ['no demos for ' + id], secs: 0 };
      if (D.length > 4) say('more than 4 demos');
      const nsec = L && L.sec ? L.sec.filter((s) => !s.add).length : 99;   // after counts the lesson's own sections, not those added for the syllabus
      let secs = 0;
      const host = document.createElement('div'); host.style.width = '820px'; document.body.appendChild(host);
      D.forEach((d, di) => {
        const at = `demo ${di + 1}`;
        if (!Number.isInteger(d.after) || d.after < 0 || d.after >= nsec) say(`${at}: after must be a section index 0–${nsec - 1}`);
        if (!PB.sims[d.sim]) { say(`${at}: no simulation "${d.sim}"`); return; }
        if (d.sim === 'plot' && !d.spec) say(`${at}: a plot needs a spec`);
        if (!d.title || d.title.length > 60) say(`${at}: title missing or over 60 characters`);
        if (!Array.isArray(d.steps) || d.steps.length < 3 || d.steps.length > 9) say(`${at}: 3 to 9 steps`);
        const stop = PB.mountSim(d.sim, host, { spec: d.spec, video: true });
        const list = stop.ctl.list();
        (d.steps || []).forEach((st, si) => {
          const where = `${at} step ${si + 1}`;
          if (typeof st.say !== 'string' || !/[.!?]$/.test(st.say.trim())) say(`${where}: say must be a sentence ending in . ! or ?`);
          else {
            if (st.say.length > 300) say(`${where}: say over 300 characters`);
            if (/[\/²³×=√√·→⁻^_<>]|\b(e\.g|i\.e|etc)\b/.test(st.say)) say(`${where}: say must be plain spoken words (no symbols such as / ² × = √ →, no e.g.): "${st.say.slice(0, 80)}"`);
            if (/[αβγδθλμπρσωΩΔ]/.test(st.say)) say(`${where}: write Greek letters as words in say (lambda, omega…)`);
            secs += 0.25 + st.say.split(/\s+/).length / 2.55 + 1 + (st.wait || 0);
          }
          if (typeof st.note !== 'string' || !st.note.trim() || st.note.replace(/<[^>]+>/g, '').length > 90) say(`${where}: note missing or over 90 characters`);
          if (st.wait != null && !(st.wait >= 0 && st.wait <= 8)) say(`${where}: wait is 0–8 seconds`);
          (st.do || []).forEach((a) => {
            if (a.set) Object.entries(a.set).forEach(([n, v]) => {
              const c = list.find((c) => c.kind === 'slider' && c.name.startsWith(n.toLowerCase().replace(/\s+/g, ' ').trim()));
              if (!c) say(`${where}: no slider "${n}" (sliders: ${list.filter((c) => c.kind === 'slider').map((c) => c.name).join(', ')})`);
              else if (!(v >= c.min && v <= c.max)) say(`${where}: ${n} = ${v} is outside ${c.min}–${c.max}`);
              else if (Math.abs(Math.round((v - c.min) / c.step) * c.step + c.min - v) > c.step * 1e-6) say(`${where}: ${n} = ${v} is not on its step ${c.step}`);
              else stop.ctl.set(n, v, 0);
            });
            if (a.choose != null && !stop.ctl.choose(a.choose)) say(`${where}: no option "${a.choose}"`);
            if (a.press && !stop.ctl.press(a.press)) say(`${where}: no button "${a.press}" now (buttons: ${stop.ctl.list().filter((c) => c.kind === 'button').map((c) => c.text).join(', ')})`);
            if (!a.set && a.choose == null && !a.press) say(`${where}: an action is set, choose or press`);
          });
          // a plot must draw: each curve finite and on the graph somewhere, at every step
          if (d.sim === 'plot' && d.spec) {
            const sp = d.spec, C = PB.plotCompile(sp), vals = (sp.params || []).map((q) => { const c = stop.ctl.list().find((c) => c.kind === 'slider' && c.name === String(q.label || q.n).toLowerCase().replace(/\s+/g, ' ').trim()); return c ? c.value : q.v; });
            (sp.curves || []).forEach((cv, ci) => {
              const f = C.make(cv.f); let ok = 0, on = 0;
              const r0 = cv.x ? cv.x[0] : sp.x[0], r1 = cv.x ? cv.x[1] : sp.x[1];
              for (let i = 0; i <= 60; i++) { const x = r0 + (r1 - r0) * i / 60, y = f([x, 1.3].concat(vals)); if (isFinite(y)) { ok++; if (y >= sp.y[0] && y <= sp.y[1]) on++; } }
              if (ok < 30) say(`${where}: curve ${ci + 1} (${cv.f}) is not a number over most of the graph`);
              else if (on < 12) say(`${where}: curve ${ci + 1} (${cv.f}) is mostly off the graph (y ${sp.y[0]}–${sp.y[1]})`);
            });
            [].concat(sp.marks || [], sp.dots || [], sp.read || []).forEach((m) => [m.x, m.y, m.f].filter((e) => e != null).forEach((e) => { if (!isFinite(C.make(e)([0, 0].concat(vals)))) say(`${where}: "${e}" is not a number`); }));
          }
        });
        if (d.sim === 'plot' && d.spec) {
          const sp = d.spec;
          if (!Array.isArray(sp.x) || !Array.isArray(sp.y) || !(sp.x[1] > sp.x[0]) || !(sp.y[1] > sp.y[0])) say(`${at}: spec needs x: [x0, x1] and y: [y0, y1]`);
          if ((sp.params || []).length > 3) say(`${at}: at most 3 params`);
          if (!(sp.curves || []).length || sp.curves.length > 4) say(`${at}: 1 to 4 curves`);
          if (!sp.xl || !sp.yl) say(`${at}: name both axes (xl, yl) with their units`);
        }
        stop(); host.innerHTML = '';
      });
      host.remove();
      return { out, secs };
    }, [id, stage]);
    total += r.secs;
    if (r.out.length) { bad++; console.log(`✗ ${id}\n  ` + r.out.join('\n  ')); } else console.log(`✓ ${id}  (${Math.round(r.secs / 6) / 10} min)`);
  }
  if (errs.length) { bad++; console.log('page errors:\n  ' + [...new Set(errs)].join('\n  ')); }
  console.log(bad ? `${bad} with problems` : `All ${files.length} passed. ${Math.round(total / 60)} min of demonstrations in all.`);
  await b.close(); process.exit(bad ? 1 : 0);
})();
