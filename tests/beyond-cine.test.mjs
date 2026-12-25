// The 3D films of Fresh Beyond (beyond/cine/, beyond/js/cine.js): every scene is drawn at several moments without a screen.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
const rd = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const ctx = { console, setTimeout, performance, location: { hostname: 'localhost' }, localStorage: { getItem: () => null, setItem() { } }, document: { addEventListener() { } } }; ctx.window = ctx.self = ctx; vm.createContext(ctx);
for (const f of ['practical/vendor/three.min.js', 'beyond/js/vl-core.js', 'beyond/js/cine-kit.js', 'beyond/js/cine.js']) vm.runInContext(rd(f), ctx, { filename: f });
const { Cine, BVLCore: Core, CineKit, THREE } = ctx, ids = process.env.FILM ? process.env.FILM.split(",") : Object.keys(Cine.list);   // FILM=qm-2-1 tests one that is not in the list yet
for (const id of ids) test(`3D film ${id}`, () => {
  assert.ok(fs.existsSync(new URL(`../beyond/img/cine-${id}.jpg`, import.meta.url)), 'its picture for the Videos page');
  const lessons = fs.readdirSync(new URL('../beyond/data/', import.meta.url)).filter(f => f.startsWith('tree-')).some(f => rd('beyond/data/' + f).includes(`"${id}"`)); assert.ok(lessons, 'its lecture');
  vm.runInContext(rd(`beyond/cine/${id}.js`), ctx, { filename: id });
  const film = Cine.LIB[id], K = CineKit.kit(THREE, null), made = film.make(K), v = Core.prepare(Cine.raw(film, made.scenes)), S = v.scenes;
  assert.ok(v.dur > 130 && v.dur < 300, `${Math.round(v.dur)} s`); assert.ok(S.some(s => s.k === 'q'), 'a question'); assert.ok(S.some(s => s.play), 'a place where the student takes over');
  const post = new URL(`../beyond/cine/post/${id}.json`, import.meta.url); assert.ok(fs.existsSync(post), 'its words for YouTube'); const Y = JSON.parse(fs.readFileSync(post, 'utf8')); assert.ok(Y.title && Y.title.length <= 70 && Y.desc && Y.tags.length > 3, 'title, desc and tags');
  let cut = 0; for (const [i, a, b] of Y.short.cut) { const s = S[i]; assert.ok(s && s.k !== 'q' && !s.play && a <= b && b < s.sen.length, `the short: scene ${i}, sentences ${a} to ${b}`); cut += s.ss[b][1] - s.ss[a][0]; } assert.ok(cut > 20 && cut < 58, `the short lasts ${Math.round(cut)} s`);
  S.forEach((s, i) => {
    const X = K.sets[s.set]; assert.ok(X, `scene ${i}: set ${s.set}`); if (s.k === 'q') { assert.equal(new Set(s.o).size, s.o.length); assert.equal(s.o[s.c].replace(/\W/g, ''), String(s.a).replace(/\W/g, ''), 'the answer is the marked option'); }
    for (const o of (s.phase ? s.over2 : s.over) || []) { assert.ok((o.at || 0) < s.sen.length, `scene ${i}: text at sentence ${o.at} of ${s.sen.length}`); if (o.to != null) assert.ok(o.to <= s.sen.length, `scene ${i}: text to ${o.to}`); }
    for (const phone of [false, true]) for (const u of [0, .13, .5, .81, 1]) for (const val of s.play ? [null, s.play.min, s.play.value, s.play.max] : [null]) {
      const t = u * s.d; X.clear(); let c = null; const at = k => Core.uAt(s, k) * s.d;
      s.draw({ t, T: s.t0 + t, d: s.d, u, val, K, X, phone, aspect: phone ? .8 : 1.77, at, p: (k, d, soft) => { const z = K.cl((t - at(k)) / (d || 1.2)); return soft === 0 ? z : K.ease(z); }, post: {}, cam(...a) { c = a; } });
      assert.ok(c && [...c[0], ...c[1], c[2] || 45].every(Number.isFinite), `scene ${i} at ${u}: camera`); assert.ok(X.hole || X.all.some(m => m.a > .01 && m !== X.sky), `scene ${i} at ${u}: an empty picture`);
      for (const m of X.all) assert.ok([m.a, m.position.x, m.position.y, m.position.z, m.scale.x].every(Number.isFinite), `scene ${i} at ${u}: a thing with no place`);
    }
  });
});
