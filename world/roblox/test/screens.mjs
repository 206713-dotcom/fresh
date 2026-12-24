// Draws the game's screens from what test/play.luau and test/extras.luau saw, to check the layout on a phone, a tablet and a computer.
//   node test/screens.mjs <screens.json> <folder for the pictures>
import fs from 'node:fs'; import { createRequire } from 'node:module';
let pw; try { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); } catch { pw = (await import('/opt/node22/lib/node_modules/playwright/index.js')).default; }
const shots = JSON.parse(fs.readFileSync(process.argv[2])), out = process.argv[3];
const lists = (o) => { o.k = Array.isArray(o.k) ? o.k : []; o.k.forEach(lists); };
const SIZES = { phone: [844, 390], ipad: [1180, 820], upright: [390, 844] };
const b = await pw.chromium.launch(), g = await b.newPage();
for (const [size, [w, h]] of Object.entries(SIZES)) {
  await g.setViewportSize({ width: w, height: h });
  for (const [name, sizes] of Object.entries(shots)) {
    const tree = sizes[size]; lists(tree);
    if (process.argv[4] && !process.argv[4].split(',').includes(name)) continue;
    await g.setContent('<body style="margin:0;background:linear-gradient(#28524a,#d9a27a)"></body>');
    await g.evaluate(([tree, w, h]) => {
      const rgb = (c, t) => `rgba(${c},${1 - t})`;
      const put = (o, el, W, H, slot) => {
        const k = o.k.find((q) => q.c === 'UIScale')?.scale ?? 1;
        const sw = slot ? slot[2] : o.s[0] * W + o.s[1] * 1, sh = slot ? slot[3] : o.s[2] * H + o.s[3];
        const d = document.createElement('div'), x = slot ? slot[0] : o.p[0] * W + o.p[1] - o.a[0] * sw * k, y = slot ? slot[1] : o.p[2] * H + o.p[3] - o.a[1] * sh * k;
        d.style.cssText = `position:absolute;box-sizing:border-box;left:${x}px;top:${y}px;width:${sw}px;height:${sh}px;transform:scale(${k});transform-origin:0 0;background:${rgb(o.bg, o.bt)};z-index:${o.z};`;
        const r = o.k.find((q) => q.c === 'UICorner'); if (r) d.style.borderRadius = r.r + 'px';
        const line = o.k.find((q) => q.c === 'UIStroke'); if (line && line.lt < 1) d.style.boxShadow = `0 0 0 ${line.lw}px ${rgb(line.line, line.lt)}`;
        if (o.model) {
          const c = document.createElement('canvas'); c.width = sw * 2; c.height = sh * 2; c.style.cssText = `width:${sw}px;height:${sh}px`; d.append(c);
          const x = c.getContext('2d'), k = sh / o.view, at = (p) => [sw + p[0] * k, sh - p[1] * k];
          for (const p of o.model) {
            x.fillStyle = rgb(p.c, 0); x.strokeStyle = 'rgba(0,0,0,.14)'; x.beginPath();
            if (p.ball) x.arc(...at(p.at), p.ball * k, 0, 7);
            else {
              const pts = p.pts.map(at).sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (l) => { const h = []; for (const q of l) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (q[1] - h.at(-2)[1]) <= (h.at(-1)[1] - h.at(-2)[1]) * (q[0] - h.at(-2)[0])) h.pop(); h.push(q); } return h.slice(0, -1); };
              [...half(pts), ...half(pts.reverse())].forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath();
            }
            x.fill(); x.stroke();
          }
        }
        if (o.t != null) {
          const t = document.createElement('div'); t.innerHTML = o.t.replace(/\n/g, '<br>').replace(/<font color="(.+?)">/g, '<span style="color:$1">').replace(/<font size="(.+?)">/g, '<span style="font-size:$1px">').replace(/<\/font>/g, '</span>');
          t.style.cssText = `position:absolute;inset:0;display:flex;line-height:1.15;align-items:${o.y === 'Top' ? 'flex-start' : 'center'};justify-content:${{ Left: 'flex-start', Right: 'flex-end' }[o.x] || 'center'};text-align:${o.x.toLowerCase()};color:${rgb(o.tc, o.tt)};font:${/Fredoka/.test(o.f) ? 700 : /500|Medium/.test(o.f) ? 500 : 700} ${o.ts}px ${/Fredoka/.test(o.f) ? '"Arial Rounded MT Bold",Nunito,Quicksand,sans-serif' : 'Montserrat,Arial,sans-serif'}`;
          d.append(t);
        }
        el.append(d);
        const kids = o.k.filter((q) => q.p), list = o.k.find((q) => q.c === 'UIListLayout'), grid = o.k.find((q) => q.c === 'UIGridLayout');
        if (list || grid) kids.sort((a, b) => a.o - b.o);
        if (list) { const tot = kids.reduce((a, q) => a + q.s[1] + list.pad, -list.pad); let at = list.al === 'Right' ? sw - tot : (sw - tot) / 2; for (const q of kids) { put(q, d, sw, sh, [at, 0, q.s[0] * sw + q.s[1], q.s[2] * sh + q.s[3]]); at += q.s[1] + list.pad; } }
        else if (grid) { const cw = grid.cell[1], ch = grid.cell[3], n = Math.floor((sw + grid.gap[1]) / (cw + grid.gap[1])); kids.forEach((q, i) => put(q, d, sw, sh, [(i % n) * (cw + grid.gap[1]), Math.floor(i / n) * (ch + grid.gap[3]), cw, ch])); }
        else for (const q of kids) put(q, d, sw, sh);
      };
      for (const q of tree.k) if (q.p) put(q, document.body, w, h);
    }, [tree, w, h]);
    await g.screenshot({ path: `${out}/${name}-${size}.png` });
  }
}
await b.close();
