// Fresh Beyond, Play: every machine draws at every size without a mistake, and every goal can be reached.
// node --test tests/beyond-play.test.mjs     The way to each goal is in beyond-play-solve.mjs.
import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { machines } from '../scripts/build-beyond-play.mjs';
import SOLVE from './beyond-play-solve.mjs';
const { out } = machines(), W = 760;
// a canvas that only looks for numbers that are not numbers
function canvas(name) {
  const bad = new Set(), ok = new Set(['save', 'restore', 'beginPath', 'closePath']);
  const g = new Proxy({}, { get: (t, k) => k === 'bad' ? bad : k === 'measureText' ? s => ({ width: String(s).length * 8 }) : /Gradient/.test(k) ? (...a) => { if (a.some(v => !Number.isFinite(v))) bad.add(k); return { addColorStop() { } }; } : k === 'createImageData' || k === 'getImageData' ? (a, b, w, h) => ({ data: new Uint8ClampedArray(4 * (w || a) * (h || b)), width: w || a, height: h || b }) : k in t ? t[k] : (...a) => { if (!ok.has(k) && a.some(v => typeof v === 'number' && !Number.isFinite(v))) bad.add(`${String(k)}(${a})`); }, set: (t, k, v) => { t[k] = v; if (typeof v === 'number' && !Number.isFinite(v)) bad.add(k); return true; } });
  return g;
}
function kit(box, g) { return box.Play.kit(g); }
const { box } = machines();
export function robot(name, w = W) {
  const D = box.Play.DEF[name], S = {}, h = Math.round(w * (w < 520 ? D.tall || Math.max(.86, D.ratio || 0) : D.ratio || .6)), g = canvas(name), k = kit(box, g), done = (D.goals || []).map(() => false);
  for (const [n, c] of Object.entries(D.ctl || {})) if (n[0] !== '!') S[n] = Array.isArray(c[0]) ? c[0][0] : c[4]; for (const [n, t] of Object.entries(D.tick || {})) S[n] = !!t[1];
  S.set = (n, v) => { S[n] = v; };
  const R = {
    S, D, w, h, done, bad: g.bad,
    look() { g.globalAlpha = 1; D.paint(S, k, w, h); if (D.say) { const t = D.say(S); assert.ok(!/NaN|undefined|Infinity/.test(t || ''), `${name}: says "${t}"`); } (D.goals || []).forEach((q, i) => { if (!done[i] && q[1](S)) done[i] = true; }); return R; },
    set(n, v) { const c = D.ctl[n] || D.tick && D.tick[n]; assert.ok(c, `${name}: no control ${n}`); if (D.ctl[n]) if (Array.isArray(c[0])) assert.ok(c.some(o => o[0] === v), `${name}: ${n} cannot be ${v}`); else assert.ok(v >= c[1] - 1e-9 && v <= c[2] + 1e-9 && Math.abs((v - c[1]) / c[3] - Math.round((v - c[1]) / c[3])) < 1e-6, `${name}: the slider ${n} cannot stand on ${v}`); S[n] = v; D.change && D.change(S, n); if (D.auto) S.run = 1; return R.look(); },
    act(n) { assert.ok(D.ctl['!' + n], `${name}: no button ${n}`); D.act(S, n); if (D.auto) S.run = 1; return R.look(); },
    drag(id, x, y) { const H = D.hold(S, w, h).find(q => q[0] === id); assert.ok(H, `${name}: nothing to drag called ${id}`); D.drag(S, id, x, y, w, h); if (D.auto) S.run = 1; return R.look(); },
    drop(id) { D.drop && D.drop(S, id, w, h); if (D.auto) S.run = 1; return R.look(); },
    tap(x, y, first = 1) { D.tap(S, x, y, w, h, first); if (D.auto) S.run = 1; return R.look(); },
    run(sec, each) { for (let t = 0; t < sec && S.run; t += 1 / 60) { if (D.step(S, 1 / 60) === false) S.run = 0; if (each) each(R, t); R.look(); } return R; },
    again() { S.run = 0; D.init && D.init(S, w, h); return R.look(); },
  };
  D.init && D.init(S, w, h); return R;
}
for (const name of Object.keys(out)) test(`${name}: draws on a phone, a tablet and a laptop, and every goal can be reached`, () => {
  const D = out[name].d; assert.ok(D.title && D.line, 'needs a title and a line'); assert.ok((D.goals || []).length >= 2, 'needs two or three goals');
  for (const w of [440, 620, 800]) { const r = robot(name, w).look(); assert.ok(!r.done.some(Boolean), `goal ${r.done.indexOf(true) + 1} is reached before anything is done`); if (D.step && (D.auto || D.ctl && Object.keys(D.ctl).some(n => n[0] === '!'))) { if (D.auto) r.S.run = 1; else { const b = Object.keys(D.ctl).find(n => n[0] === '!'); r.act(b.slice(1)); } r.run(3); } assert.equal([...r.bad].slice(0, 3).join(' | '), '', 'draws a number that is not one'); }
  const ways = SOLVE[name] || []; D.goals.forEach((q, i) => { assert.ok(ways[i], `no way to goal ${i + 1} (${q[0]}) in beyond-play-solve.mjs`); const r = robot(name); ways[i](r); assert.ok(r.done[i], `goal ${i + 1} not reached: ${q[0]}`); assert.equal([...r.bad].slice(0, 3).join(' | '), ''); });
});
test('every machine has its picture (scripts/beyond-play-pictures.mjs)', () => {
  for (const l of Object.keys(out)) assert.ok(existsSync(new URL(`../beyond/img/play/${l}.webp`, import.meta.url)), `no beyond/img/play/${l}.webp`);
});
