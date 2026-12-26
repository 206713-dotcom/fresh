// Makes the YouTube files of a 3D film of Fresh Beyond (beyond/cine/, beyond/FORMAT.md section 10): every frame is drawn from the time alone and piped into ffmpeg.
//   node scripts/cine-export.mjs <id> <out folder> [wide] [short] [--audio <mp3 or folder>] [--from s] [--to s]
//   node scripts/cine-export.mjs <id> <out folder> [wide] [short] --join [--audio <mp3 or folder>]
// wide   <id>.mp4, 1920x1080: the whole film, with the question and the slider playing by themselves; also <id>.srt and <id>.jpg (the thumbnail)
// short  <id>-short.mp4, 1080x1920: the scenes in "short" of beyond/cine/post/<id>.json, with large captions, under 58 s
// Neither named: both. Needs ffmpeg (or FFMPEG=<path>) and Playwright with its Chromium.
// --audio   the film's own recording (<id>.mp3 from fresh-media beyond/audio/cine/, with its timings in beyond/audio/cine/<id>.json here), or a folder with one recording a scene, s0.mp3, s1.mp3 … numbered as `cine.mjs say` prints them (wav, m4a, ogg and flac do too). Where the sentences start is found
//           in the sound; if the folder has a timing.json ({ d, s }, as the player reads it) that is used as it is. No folder: estimated lengths, music only.
// --from/--to   seconds of the finished video, to share the work among machines. Each writes <id>-wide.<from>-<to>.mp4; put the parts in one folder, then --join.
// The thumbnail shows post.thumb, or else the film's title, cut to five words.
import fs from 'node:fs'; import path from 'node:path'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { open, words } from './cine.mjs'; import { cine } from '../.beyond-narration/scripts.mjs';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), FF = process.env.FFMPEG || 'ffmpeg', FPS = 30, SR = 48000;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, smooth = k => { k = cl(k); return k * k * (3 - 2 * k); };
const LEAD = .3, TAIL = .55, THINK = 4.2, SWEEP = 7.5, LIMIT = 57.5;   // LEAD and TAIL are the recorder's (fresh-media .beyond-voice/record.py), so a scene lasts as it does in the player

/* ---------- the film's one recording, cut into its scenes ---------- */
function cutUp(id, file, tmp) {
  const f = path.join(ROOT, `beyond/audio/cine/${id}.json`), j = JSON.parse(fs.readFileSync(f, 'utf8')), all = pcm(file), dir = path.join(tmp, 'voice'); if (j.sig !== cine(id).sig) throw new Error('the recording is of other words than the film has now: record it again'); fs.mkdirSync(dir);
  let at = 0; j.d.forEach((d, i) => { const a = all.slice(Math.round(at * SR), Math.round((at + d) * SR)); wav(path.join(dir, `s${i}.wav`), a, a); at += d; }); fs.writeFileSync(path.join(dir, 'timing.json'), JSON.stringify({ d: j.d, s: j.s })); return dir;
}

/* ---------- running ffmpeg ---------- */
function ff(args, input) {
  const r = spawnSync(FF, ['-hide_banner', '-nostdin', '-y', ...args], { input, maxBuffer: 1 << 30 }); if (r.error) throw new Error(`cannot run ffmpeg (${r.error.message}); install it or set FFMPEG`);
  if (r.status) throw new Error('ffmpeg: ' + r.stderr.toString().trim().split('\n').slice(-4).join('\n')); return r;
}
const pcm = (file, rate = 1) => { const b = ff(['-i', file, ...(rate !== 1 ? ['-af', `atempo=${rate}`] : []), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-']).stdout; return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); };
const lufs = file => { const m = [...ff(['-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr.toString().matchAll(/I:\s+(-?[\d.]+|-inf) LUFS/g)].pop(); return m && isFinite(+m[1]) ? +m[1] : -70; };
function wav(file, L, R) {
  const n = L.length, b = Buffer.alloc(44 + n * 8), f = new Float32Array(n * 2); for (let i = 0; i < n; i++) { f[i * 2] = L[i]; f[i * 2 + 1] = R[i]; }
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 8, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 8, 28); b.writeUInt16LE(8, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(n * 8, 40);
  Buffer.from(f.buffer).copy(b, 44); fs.writeFileSync(file, b);
}

/* ---------- the voice: where each sentence is in a recording ---------- */
export function hear(a, sen) {
  const hop = SR / 100, n = Math.floor(a.length / hop), e = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < hop; j++) s += a[i * hop + j] ** 2; e[i] = Math.sqrt(s / hop); }
  const top = [...e].sort((x, y) => x - y)[Math.floor(n * .95)] || 0, lim = Math.max(.001, top * .05); let b = 0, z = n - 1; while (b < z && e[b] < lim) b++; while (z > b && e[z] < lim) z--;
  const t0 = Math.max(0, b / 100 - .04), t1 = Math.min(a.length / SR, (z + 1) / 100 + .06), gaps = []; for (let i = b; i < z; i++) if (e[i] < lim) { let j = i; while (j < z && e[j] < lim) j++; if (j - i >= 9) gaps.push([i / 100, j / 100]); i = j; }
  // the pauses that leave each sentence about as much speech as its letters ask for; long pauses count for more
  const w = sen.map(x => x.length + 7), tot = w.reduce((x, y) => x + y, 0), m = sen.length - 1; let acc = 0; const want = w.slice(0, m).map(x => t0 + (acc += x) / tot * (t1 - t0));
  if (gaps.length < m) return [t0, ...want].map((x, i) => [x, i < m ? want[i] - .05 : t1]);
  const spoken = (x, y) => y - x - gaps.reduce((q, g) => q + Math.max(0, Math.min(y, g[1]) - Math.max(x, g[0])), 0), all = spoken(t0, t1), odd = (k, x, y) => Math.abs(Math.log(Math.max(.05, spoken(x, y)) / (w[k] / tot * all))) * (1 + Math.min(1.5, w[k] / 30)), C = [], from = [];
  for (let k = 0; k < m; k++) { C[k] = []; from[k] = []; for (let g = 0; g < gaps.length; g++) { let best = Infinity, bi = -1; if (!k) best = odd(0, t0, gaps[g][0]); else for (let p = k - 1; p < g; p++) { const c = C[k - 1][p] + odd(k, gaps[p][1], gaps[g][0]); if (c < best) { best = c; bi = p; } } C[k][g] = best - 1.2 * Math.min(.8, gaps[g][1] - gaps[g][0]) + (k === m - 1 ? odd(m, gaps[g][1], t1) : 0); from[k][g] = bi; } }
  const pick = []; if (m) { let g = C[m - 1].indexOf(Math.min(...C[m - 1])); for (let k = m - 1; k >= 0; k--) { pick[k] = gaps[g]; g = from[k][g]; } }
  return sen.map((x, i) => [i ? pick[i - 1][1] - .03 : t0, i < m ? pick[i][0] + .04 : t1]);
}
// the scenes with the lengths they will have: from the recordings, else estimated
function timing(id, dir) {
  const { film, v } = words(id), S = v.scenes.map((s, i) => ({ i, n: s.n, sen: s.sen, ss: s.ss, say: s.say, d: s.d, q: !!s.pause, play: s.play ? { min: s.play.min, max: s.play.max, value: s.play.value } : null, file: null, at: 0 })), tj = dir && path.join(dir, 'timing.json'), rec = tj && fs.existsSync(tj) ? JSON.parse(fs.readFileSync(tj, 'utf8')) : null;
  if (dir && !fs.existsSync(dir)) throw new Error('no folder ' + dir); if (rec && rec.d.length !== S.length) throw new Error('timing.json is for another version of the film');
  for (const s of S) {
    s.file = dir ? ['mp3', 'wav', 'm4a', 'ogg', 'flac'].map(x => path.join(dir, `s${s.i}.${x}`)).find(f => fs.existsSync(f)) || null : null;
    if (dir && !s.file) console.log(`scene ${s.i} has no recording: its length is estimated and it is silent`);
    if (s.file && rec) { s.ss = rec.s[s.i]; s.d = rec.d[s.i]; }
    else if (s.file) { const h = hear(pcm(s.file), s.sen); s.at = LEAD - h[0][0]; s.ss = h.map(r => r.map(x => x + s.at)); s.d = Math.max(1.2, s.ss[s.ss.length - 1][1] + TAIL); }
    s.say = s.ss.length ? s.ss[s.ss.length - 1][1] : .3; if (s.q) s.d = s.say + THINK + .2; if (s.play) s.d = Math.max(s.d, s.say + 1);
  }
  return { film, S };
}

/* ---------- the plan: which moment of which scene each second of the video shows ---------- */
// a piece: { a, z } in seconds of the video, scene i (its place in the page's list), t0 → t1 in the scene, sweep/think
function planWide(S) {
  const P = [], voice = [], subs = []; let at = 0; const put = (i, t0, t1, dur, o) => { P.push({ i, t0, t1, a: at, z: at + dur, ...o }); at += dur; };
  for (const s of S) {
    const a = at; if (s.file) voice.push({ file: s.file, b: 0, e: Infinity, at: a + s.at }); s.ss.forEach((r, k) => subs.push([a + r[0], a + r[1], s.sen[k]]));
    if (s.q) { put(s.i, 0, s.say, s.say); put(s.i, s.say, s.d, s.d - s.say, { think: 1 }); }
    else if (s.play) { const h = Math.min(s.say + .4, s.d - .02); put(s.i, 0, h, h); put(s.i, h, h, SWEEP, { sweep: 1 }); put(s.i, h, s.d, s.d - h); }
    else put(s.i, 0, s.d, s.d);
  }
  return { P, voice, subs, dur: at, rate: 1, list: S.map(s => s.i) };
}
function planShort(S, post) {
  const cut = post.short && post.short.cut; if (!cut || !cut.length) throw new Error('the post file has no "short"');
  const P = [], voice = [], caps = [], list = [], end = []; let at = 0;
  cut.forEach(([i, k0, k1], j) => {
    const s = S[i]; if (!s || !s.ss[k0] || !s.ss[k1]) throw new Error(`short: scene ${i} has no sentences ${k0} to ${k1}`); if (s.q || s.play) console.log(`short: scene ${i} is a question or a slider`);
    const last = j === cut.length - 1, whole = k1 === s.ss.length - 1, b = k0 ? Math.max(s.ss[k0][0] - .12, s.ss[k0 - 1][1]) : 0; let e = s.ss[k1][1] + .3; if (!whole) e = Math.min(e, s.ss[k1 + 1][0]); else e = Math.min(e, s.d);
    if (last) { e = s.ss[k1][1] + 2.3; if (e > s.d) s.d = e; }
    if (s.file) voice.push({ file: s.file, b: (k0 ? b : s.ss[0][0] - .02) - s.at, e: s.ss[k1][1] + .06 - s.at, at: at + (k0 ? 0 : s.ss[0][0] - .02) }); for (let k = k0; k <= k1; k++) caps.push(...chunks(s.sen[k], at + s.ss[k][0] - b, at + s.ss[k][1] - b));
    P.push({ i: j, t0: b, t1: e, a: at, z: at + e - b }); list.push(i); end.push(e); at += e - b;
  });
  const rate = Math.max(1, at / LIMIT); if (rate > 1.15) throw new Error(`the short is ${at.toFixed(0)} s long: take sentences out of "short" in the post file (58 s at most)`); if (rate > 1) console.log(`the short was ${at.toFixed(1)} s: played ${Math.round(rate * 100 - 100)}% faster to stay under 58 s`);
  for (const x of P) { x.a /= rate; x.z /= rate; } for (const x of voice) x.at /= rate; for (const c of caps) { c[0] /= rate; c[1] /= rate; }
  caps[0][0] = 0; caps.forEach((c, k) => { const n = caps[k + 1]; c[1] = n ? (n[0] - c[1] < .6 ? n[0] : c[1] + .3) : c[1] + .15; });
  return { P, voice, caps, dur: at / rate, rate, list, end };
}
// a sentence in captions of three to six words, broken where a reader would breathe
export function chunks(sen, a, z) {
  const w = sen.split(' '), n = w.length, best = [0], from = [0], WEAK = /^(a|an|the|of|to|in|on|at|and|or|but|is|are|was|its|it's|your|you|that|with|for|by|as|no|i|we|they|he|it|so|than|from|into|if|their|this|one|two|three|every|can|could|don't|does|not)$/i;
  for (let i = 1; i <= n; i++) { best[i] = Infinity; for (let j = Math.max(0, i - 6); j < i; j++) { const k = i - j, len = w.slice(j, i).join(' ').length; let c = best[j] + 1 + (k < 3 ? (3 - k) * 2.2 : 0) + (len > 30 ? (len - 30) * .5 : 0); if (i < n) c += /[,;:]$/.test(w[i - 1]) ? -1.2 : WEAK.test(w[i - 1]) ? 1.6 : .4; for (let q = j; q < i - 1; q++) if (/[,;:]$/.test(w[q])) c += .5; if (c < best[i]) { best[i] = c; from[i] = j; } } }
  const out = []; for (let i = n; i > 0; i = from[i]) out.unshift(w.slice(from[i], i).join(' ')); const tot = out.reduce((s, x) => s + x.length + 2 + (/[,;:]$/.test(x) ? 4 : 0), 0); let at = a;
  return out.map(x => { const d = (x.length + 2 + (/[,;:]$/.test(x) ? 4 : 0)) / tot * (z - a), r = [at, at + d, x]; at += d; return r; });
}
function srt(subs) {
  const st = t => { const ms = Math.max(0, Math.round(t * 1000)); return `${String(Math.floor(ms / 3600000)).padStart(2, '0')}:${String(Math.floor(ms / 60000) % 60).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; }, out = [];
  for (const [a, z, s] of subs) { const w = s.split(' '), k = Math.ceil(s.length / 76), parts = []; for (let i = 0, j = 0; i < k; i++) { let e = Math.round(w.length * (i + 1) / k); for (const q of [e - 1, e + 1, e - 2, e + 2]) if (i < k - 1 && q > j && /[,;:]$/.test(w[q - 1] || '')) { e = q; break; } parts.push(w.slice(j, e).join(' ')); j = e; } const tot = parts.reduce((x, p) => x + p.length, 0); let at = a; for (const p of parts) { const d = p.length / tot * (z - a); out.push([at, at + d, p]); at += d; } }
  const two = p => { if (p.length <= 42) return p; const w = p.split(' '); let b = 1; for (let i = 1; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - p.length / 2) < Math.abs(w.slice(0, b).join(' ').length - p.length / 2)) b = i; return w.slice(0, b).join(' ') + '\n' + w.slice(b).join(' '); };
  return out.map(([a, z, p], i) => `${i + 1}\n${st(a)} --> ${st(Math.min(z + .25, out[i + 1] ? out[i + 1][0] : z + .25))}\n${two(p)}\n`).join('\n');
}

/* ---------- the sound: slow chords made here, from the film's id, and the voice over them ---------- */
export function music(id, dur) {
  let h = 2166136261; for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const rnd = () => { h = (h + 0x6D2B79F5) >>> 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)], N = Math.ceil(dur * SR), L = new Float32Array(N), R = new Float32Array(N), root = 41 + Math.floor(rnd() * 8), len = 8.5 + rnd() * 2.5;
  // chords as steps above the key's note: open, warm voicings, each close to the next
  const ways = pick([[[0, 7, 16, 23], [-3, 9, 16, 24], [5, 9, 16, 24], [-5, 7, 14, 23]], [[0, 7, 14, 16], [-4, 8, 15, 19], [-2, 10, 14, 17], [0, 7, 14, 16]], [[-3, 7, 12, 16], [5, 9, 12, 19], [0, 7, 14, 16], [-5, 7, 11, 14]], [[0, 10, 15, 19], [-4, 8, 12, 19], [3, 10, 14, 19], [-2, 10, 14, 17]], [[5, 9, 16, 19], [0, 7, 16, 19], [-3, 7, 12, 16], [-5, 7, 14, 17]]]);
  for (let c = 0; c * len < dur + 2; c++) {
    const ch = ways[c % 4], a = Math.floor((c * len - 2) * SR), life = Math.floor((len + 4) * SR);
    ch.forEach((step, v) => { const f0 = 440 * Math.pow(2, (root + step - 69) / 12), amp = [.34, .2, .15, .11][v]; for (const det of [-1, 1]) [1, .28, .1, .035].forEach((ha, k) => { // each partial turns by itself: two multiplications a sample
      const f = f0 * (k + 1) * (1 + det * (.0011 + .0006 * rnd())), w = 2 * Math.PI * f / SR, cw = Math.cos(w), sw = Math.sin(w), ph = rnd() * 6.283; let x = Math.cos(ph), y = Math.sin(ph); const pan = det * (v ? .35 : .08), gl = amp * ha * Math.sqrt(.5 - pan / 2), gr = amp * ha * Math.sqrt(.5 + pan / 2), slow = 2 * Math.PI * (.05 + .06 * rnd()) / SR, sp = rnd() * 6.283;
      let e = 0; for (let i = 0; i < life; i++) { const nx = x * cw - y * sw; y = x * sw + y * cw; x = nx; const j = a + i; if (j < 0) continue; if (j >= N) break; if (!(i & 63) || !e) { const up = cl(i / (4 * SR)), dn = cl((life - i) / (4 * SR)); e = Math.sin(up * Math.PI / 2) ** 2 * Math.sin(dn * Math.PI / 2) ** 2 * (.86 + .14 * Math.sin(slow * i + sp)) + 1e-9; } L[j] += y * gl * e; R[j] += y * gr * e; }
    }); });
  }
  // a little room round it: four echoes that feed each other
  const D = [1687, 2053, 2591, 3167].map(x => x * 2), B = D.map(d => new Float32Array(d)), lp = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const o = B.map((b, k) => (lp[k] += .28 * (b[i % D[k]] - lp[k]))), s = (o[0] + o[1] + o[2] + o[3]) / 2, q = (L[i] + R[i]) * .25; for (let k = 0; k < 4; k++) B[k][i % D[k]] = q + (o[k] - s) * .8; L[i] += (o[0] + o[2]) * .4; R[i] += (o[1] + o[3]) * .4; }
  for (let i = 0; i < N; i++) { const k = cl(i / (2 * SR)) * cl((N - i) / (2.5 * SR)); L[i] *= k; R[i] *= k; } return [L, R];
}
function sound(id, plan, tmp) {   // the whole mix as a wav file: voice at -14 LUFS, music at -30 and softer under the voice
  const N = Math.ceil(plan.dur * SR), V = new Float32Array(N), [L, R] = music(id, plan.dur), f = path.join(tmp, 'mix.wav'); wav(f, L, R); const gm = Math.pow(10, (-30 - lufs(f)) / 20);
  if (!plan.voice.length) { for (let i = 0; i < N; i++) { L[i] *= gm; R[i] *= gm; } wav(f, L, R); return f; }
  for (const c of plan.voice) { const a = pcm(c.file, plan.rate), b = Math.max(0, Math.floor(c.b / plan.rate * SR)), e = Math.min(a.length, Math.ceil(c.e / plan.rate * SR)), at = Math.round(c.at * SR) - (c.b < 0 ? Math.round(c.b / plan.rate * SR) : 0), fade = SR * .015; for (let i = b; i < e; i++) { const j = at + i - b; if (j >= 0 && j < N) V[j] += a[i] * Math.min(1, (i - b) / fade, (e - i) / fade); } }
  wav(f, V, V); const gv = Math.pow(10, (-14 - lufs(f)) / 20), hop = SR / 100; let g = 1;
  for (let i = 0; i < N; i += hop) { let m = 0; for (let j = i; j < Math.min(N, i + 25 * hop); j += 3) m = Math.max(m, Math.abs(V[j])); const to = m * gv > .03 ? .56 : 1, g0 = g; g += (to - g) * (to < g ? .06 : .012); for (let j = i; j < Math.min(N, i + hop); j++) { const k = lerp(g0, g, (j - i) / hop) * gm, v = V[j] * gv; L[j] = L[j] * k + v; R[j] = R[j] * k + v; } }
  wav(f, L, R); let gain = 0; const out = path.join(tmp, 'sound.wav'); for (let k = 0; k < 3; k++) { ff(['-i', f, '-af', `volume=${gain}dB,aresample=192000,alimiter=limit=0.8:attack=4:release=80:level=0,aresample=${SR}`, '-c:a', 'pcm_f32le', out]); const is = lufs(out); if (Math.abs(is + 14) < .2) break; gain += -14 - is; } return out;
}

/* ---------- the page ---------- */
const CSS = `*{transition:none!important;animation:none!important;scrollbar-width:none} body{overflow:hidden;background:#03080a}
.cine-stage{position:fixed!important;inset:0;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;aspect-ratio:auto!important;border-radius:0!important;border:0!important;z-index:99;outline:0}
.cine-open,.cine-hint,.film-big,.cine-play,.vl-try{display:none!important} .cine-stage canvas{width:100%!important;height:100%!important}
.x-bar{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(240,244,232,.12);border-radius:0 0 1em 1em;overflow:hidden} .x-bar i{display:block;height:100%;background:#f0c66a;transform-origin:0 50%} .cine-q{overflow:hidden!important}
.x-val{position:absolute;left:50%;bottom:7%;transform:translateX(-50%);white-space:nowrap;font:400 38px/1.2 var(--body);color:#f0f4e8;text-shadow:0 0 .5em rgba(3,8,10,.95),0 0 .15em rgba(3,8,10,.9)} .x-val b{font-weight:400;color:#f0c66a;margin-left:.5em}
.x-cap,.x-end{position:absolute;left:7%;width:79%;text-align:center;z-index:9;color:#fff}`;
const WIDE = `.cine-ov{font-size:33px!important}`;
const SHORT = `.cine-ov{font-size:39px!important} .cine-t{max-width:78%!important} .cine-t.big{font-size:1.9em!important;max-width:86%!important;text-wrap:wrap!important} .cine-t.huge{font-size:3.3em!important} .cine-t.is-pt{font-size:1.2em!important}
.x-cap{top:63.5%;height:14%;display:grid;place-items:center;font:600 82px/1.12 var(--ui);letter-spacing:-.01em;text-wrap:balance;text-shadow:0 3px 6px rgba(0,0,0,.75),0 0 26px rgba(0,0,0,.8),0 0 60px rgba(0,0,0,.6)}
.x-end{top:66.5%;font:500 54px/1.2 var(--ui);color:#f0c66a;text-shadow:0 0 24px rgba(0,0,0,.9)}`;
const THUMB = `.cine-ov{display:none!important} .x-th{position:absolute;inset:0;z-index:9;display:flex;align-items:flex-end;padding:0 0 74px 84px;background:linear-gradient(78deg,rgba(3,8,10,.86) 4%,rgba(3,8,10,.42) 38%,transparent 62%)} .x-th b{font:600 188px/.98 var(--display);letter-spacing:-.03em;color:#fffdf4;text-shadow:0 4px 30px rgba(0,0,0,.65);width:840px;text-wrap:balance}`;
// runs in the page: takes hold of the player's own list of scenes, so its picture and its words are the player's
function setup({ list, S, end, short }) {
  const L = P.v.scenes, src = L.slice(), G = P.G, stage = document.querySelector('.cine-stage'), q = s => stage.querySelector(s), cl = (v, a, b) => Math.max(a, Math.min(b, v)), ease = k => { k = cl(k, 0, 1); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }, mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  let cur = 0, now = 0; const X = window.X = { val: {}, lens: list.map(() => [[0, [1, 0, 0]]]), on: false, L };
  // the lens of a scene at a moment: a few keys, gone through softly
  const lens = (j, t) => { const K = X.lens[j]; let k = 0; while (k < K.length - 1 && K[k + 1][0] < t) k++; const a = K[k], b = K[k + 1]; if (!b || t <= a[0]) return a[1]; const u = cl((t - a[0]) / (b[0] - a[0]), 0, 1); return mix(a[1], b[1], u * u * (3 - 2 * u)); };
  const wrap = o => { if (o._x) return o._x; const w = Object.assign({}, o); for (const k of ['fn', 'w']) if (typeof o[k] === 'function') w[k] = z => o[k](Object.assign({}, z, { val: X.val[cur] != null ? X.val[cur] : z.val })); return (o._x = w); };
  L.length = 0; list.forEach((i, j) => {
    const s = Object.assign({}, src[i], { ss: S[i].ss, say: S[i].say, d: S[i].d, _cap: null }), draw = s.draw, stop = end ? end[j] : s.d; if (s.over) s.over = s.over.map(wrap); if (s.over2) s.over2 = s.over2.map(wrap);
    s.draw = function (f) {
      if (X.val[j] != null) f.val = X.val[j];
      if (j !== cur && stop < s.d) { f.t = stop; f.u = stop / s.d; f.p = (k, dur, soft) => { const z = cl((stop - f.at(k)) / (dur || 1.2), 0, 1); return soft === 0 ? z : ease(z); }; }   // the picture before a cut, as it was when it was cut
      const pr = L[j - 1], fl = s.flow || 1.6; X.now = j === cur && pr && pr.set === s.set && now < fl ? mix(lens(j - 1, end ? end[j - 1] : pr.d), lens(j, now), ease(now / fl)) : lens(j, j === cur ? now : stop); draw.call(s, f);
    }; L.push(s);
  });
  P.v.dur = 1e9; G.forget();
  // the tall picture: closer to the thing (a longer lens) and turned a little, so it stands above the captions
  const C = THREE.PerspectiveCamera.prototype, up = C.updateProjectionMatrix; C.updateProjectionMatrix = function () { if (X.on && X.now) { const [z, x, y] = X.now, h = Math.tan(this.fov * Math.PI / 360) / z; this.fov = Math.atan(h) * 360 / Math.PI; this.rotateY(Math.atan(x * h * this.aspect)); this.rotateX(-Math.atan(y * h)); } up.call(this); };
  X.go = (j, t, T) => { cur = j; now = t; L.forEach((s, k) => { s.t0 = k <= j ? T - t : 1e9; }); P.seek(T); };
  const small = document.createElement('canvas'), sg = small.getContext('2d', { willReadFrequently: true });
  const look = (w, h) => { small.width = w; small.height = h; sg.drawImage(q('canvas'), 0, 0, w, h); const d = sg.getImageData(0, 0, w, h).data, o = new Float32Array(w * h); for (let i = 0; i < o.length; i++) o[i] = d[i * 4] * .3 + d[i * 4 + 1] * .55 + d[i * 4 + 2] * .15; return o; };
  // the slider's value that looks like what the scene shows just before it, so the sweep starts without a jump
  X.match = (j, t, T) => { const p = L[j].play, n = 24, vals = Array.from({ length: n + 1 }, (_, i) => p.min + (p.max - p.min) * i / n); G.quality(.3); X.val[j] = null; X.go(j, t, T); const a = look(192, 108); let best = p.value, bd = Infinity; for (const v of vals) { X.val[j] = v; X.go(j, t, T); const b = look(192, 108); let d = 0; for (let i = 0; i < a.length; i++) d += Math.abs(a[i] - b[i]); if (d < bd) { bd = d; best = v; } } X.val[j] = null; G.quality(1); return best; };
  // where the thing is in the tall picture (most of the edges, over a few moments), and the lens that makes it big and keeps it between the words at the top and the captions
  X.frame = (j, a, b) => {
    X.on = false; G.quality(.34); const W = 72, H = 128, n = Math.max(3, Math.min(9, Math.round((b - a) / 2.2) + 1)), M = []; for (let k = 0; k < n; k++) { const t = a + (b - a) * (.04 + .92 * k / (n - 1)), ex = new Float32Array(W), ey = new Float32Array(H); X.go(j, t, t); const o = look(W, H); let sum = 1; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, e = Math.pow(Math.max(0, Math.hypot(o[i + 1] - o[i - 1], o[i + W] - o[i - W]) - 14), 1.4); ex[x] += e; ey[y] += e; sum += e; } M.push([t, ex.map(v => v / sum), ey.map(v => v / sum)]); }
    G.quality(1); X.on = true; const span = (q, k, c) => { const e = M[0][q].map((_, i) => M.reduce((s, m, l) => s + m[q][i] * (l === k ? 1 : Math.abs(l - k) === 1 ? .6 : .12), 0)), tot = e.reduce((x, y) => x + y, 0); if (tot < .5) return [0, 1]; let s = 0, lo = -1, hi = 1; for (let i = 0; i < e.length; i++) { s += e[i]; if (lo < 0 && s > tot * c) lo = i / e.length; if (s < tot * (1 - c)) hi = (i + 2) / e.length; } return [lo, Math.min(1, hi)]; };
    const words = (L[j].over || []).some(o => !o.w), y = words ? [.21, .61] : [.09, .61];
    X.lens[j] = M.map((m, k) => { const [x0, x1] = span(1, k, .055), [y0, y1] = span(2, k, .055), z = cl(Math.min(.84 / (x1 - x0), .95 * (y[1] - y[0]) / (y1 - y0)), words ? .86 : 1, 1.8); return [m[0], [z, cl((1 - x0 - x1) * z, -.45, .45), cl(1 - y[0] - y[1] - (1 - y0 - y1) * z, -.4, .4)]]; }); return X.lens[j].map(k => k[1].map(v => v.toFixed(2)).join(' ')).join(' | ');
  };
  const el = c => { const e = document.createElement('div'); e.className = c; stage.appendChild(e); return e; }, val = el('x-val'), cap = el('x-cap'), fin = el('x-end'); let capNow = null;
  // words of the tall picture: what a film writes in its corners goes in one column at the top, one under the other if they are there together; names of points stay clear of the edges and the captions
  const tidy = s => {
    const E = [...stage.querySelectorAll('.cine-t')].map(e => [e, s.over[+e.dataset.j]]), W = innerWidth, H = innerHeight, col = E.filter(x => !x[1].w && x[1].pos !== 'c'), when = o => [o.at || 0, o.to == null ? 1e9 : o.to > (o.at || 0) ? o.to : Math.floor(o.at || 0) + 1];
    if (col.some(x => !x[0]._p)) { const G = {}; col.forEach(x => (G[x[1].pos || 'tl'] = G[x[1].pos || 'tl'] || []).push(x)); const names = Object.keys(G).sort((a, b) => (a[0] === 'b') - (b[0] === 'b')); names.forEach((g, n) => G[g].forEach(([e, o]) => { const [a, z] = when(o); let y = H * .09; for (const h of names.slice(0, n)) y += Math.max(0, ...G[h].filter(x => { const [c, d] = when(x[1]); return c < z && a < d; }).map(x => x[0].offsetHeight + 18)); e._p = 1; e._y = y; })); col.forEach(([e]) => { e.style.cssText += `;left:7%;right:auto;bottom:auto;top:${e._y}px;transform:none;text-align:left`; }); }
    for (const [e, o] of E) if (o.w) { e.style.margin = 0; const r = e.getBoundingClientRect(); e.style.marginLeft = (Math.max(0, W * .04 - r.left) - Math.max(0, r.right - W * .88)) + 'px'; e.style.marginTop = (Math.max(0, H * .08 - r.top) - Math.max(0, r.bottom - H * .62)) + 'px'; }
  };
  X.show = o => {
    X.val = o.val || {}; X.go(o.i, o.t, o.T); const s = L[o.i], card = q('.cine-q'); let bar = q('.x-bar');
    if (s.pause && card) { if (!bar) { bar = document.createElement('div'); bar.className = 'x-bar'; bar.innerHTML = '<i></i>'; card.appendChild(bar); } bar.style.opacity = o.left == null ? 0 : 1; bar.firstChild.style.transform = `scaleX(${o.left == null ? 1 : o.left})`; }
    const v = o.val && o.val[o.i], say = v != null && s.play && !(s.over || []).some(x => x.fn); val.style.display = say ? '' : 'none'; if (say) { val.innerHTML = `${s.play.label}<b>${s.play.fmt(v)}</b>`; val.style.opacity = o.in; }
    if (o.cap !== capNow) { capNow = o.cap; cap.textContent = o.cap || ''; } fin.style.opacity = o.end || 0; fin.textContent = o.end ? 'gisfresh.me' : '';
    if (short) tidy(s);
    const g = q('canvas').getContext('webgl2'); if (g.isContextLost()) throw new Error('the 3D picture was lost');
  };
  X.go(0, 0, 0);   // at once: until the first seek the player draws the film's poster scene, which a short list may not have
}
const shot = p => p.screenshot({ type: 'jpeg', quality: 95 });

/* ---------- the thumbnail ---------- */
export function five(t) { let w = t.split(' '); if (w.length > 5 && /^(the|a|an)$/i.test(w[0])) w.shift(); for (const drop of [/^(that|which|is|are|was|were|has|had|have)$/i, /^(the|a|an)$/i, /^(of|to|in|on|very|really|than|and|your|you|every)$/i]) while (w.length > 5) { const i = w.findIndex(x => drop.test(x)); if (i < 0) break; w.splice(i, 1); } const cut = w.length > 5; w = w.slice(0, 5); const s = w.join(' '); return [s[0].toUpperCase() + s.slice(1), cut || w.length !== t.split(' ').length]; }
async function thumb(o, id, film, post, out) {
  const [text, changed] = post.thumb ? [post.thumb, false] : five(film.title), p = await o.page(id, 1920, 1080), po = film.poster; await p.addStyleTag({ content: CSS + THUMB });
  await p.evaluate(([po, text]) => { const S = P.v.scenes, i = Array.isArray(po) ? po[0] : 0, t = Array.isArray(po) ? po[1] : po || 0; const e = document.createElement('div'); e.className = 'x-th'; e.innerHTML = '<b></b>'; e.firstChild.textContent = text; document.querySelector('.cine-stage').appendChild(e); P.seek(S[i].t0 + Math.min(t, S[i].d - .4)); let z = 188; while (z > 110 && (e.firstChild.scrollHeight > 640 || e.firstChild.scrollWidth > 845)) e.firstChild.style.fontSize = (z -= 6) + 'px'; }, [po, text]); await p.waitForTimeout(150);
  const f = path.join(out, id + '.jpg'); ff(['-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', '-frames:v', '1', '-update', '1', f], await p.screenshot({ type: 'jpeg', quality: 98 })); await p.close(); console.log(`${f}: "${text}"${changed ? ' (shortened: put "thumb" in the post file to choose the words)' : ''}`);
}

/* ---------- drawing the film ---------- */
const NAME = { wide: id => id + '.mp4', short: id => id + '-short.mp4' };
async function film(o, id, kind, S, plan, out, tmp, from, to) {
  const short = kind === 'short', total = Math.round(plan.dur * FPS), n0 = Math.max(0, Math.round((from || 0) * FPS)), n1 = Math.min(total, to == null ? total : Math.round(to * FPS)), part = n0 > 0 || n1 < total; if (n0 >= n1) throw new Error(`nothing between ${from} and ${to} s: the ${kind} film is ${plan.dur.toFixed(1)} s long`);
  const p = await o.page(id, short ? 1080 : 1920, short ? 1920 : 1080); await p.addStyleTag({ content: CSS + (short ? SHORT : WIDE) }); await p.evaluate(setup, { list: plan.list, S, end: plan.end, short }); await p.evaluate(() => document.fonts.load('600 80px Jost').then(() => document.fonts.ready));
  if (short) for (const [j, x] of plan.P.entries()) console.log(`  scene ${plan.list[j]}: lens ${await p.evaluate(a => X.frame(...a), [j, x.t0, x.t1])}`);
  const sweeps = plan.P.filter(x => x.sweep), path_ = x => { const { min, max } = S[plan.list[x.i]].play, a = x.from; return u => u < .3 ? lerp(a, min, smooth(u / .3)) : lerp(min, max, smooth((u - .3) / .62)); }; for (const x of sweeps) { x.from = await p.evaluate(a => X.match(...a), [x.i, x.t0, x.a]); x.val = path_(x); }
  const at = n => { const s = n / FPS; let x = plan.P[0]; for (const y of plan.P) if (y.a <= s + 1e-6) x = y; const u = cl((s - x.a) / (x.z - x.a)), val = {}; for (const w of sweeps) if (w.a <= s) val[w.i] = w.val(cl((s - w.a) / (w.z - w.a))); const c = short && plan.caps.find(c => s >= c[0] - .02 && s < c[1] - .02), sw = sweeps.find(w => w.i === x.i); return { i: x.i, t: lerp(x.t0, x.t1, u), T: s * plan.rate, val, left: x.think ? cl(1 - (s - x.a) / (THINK - .1)) : null, in: sw ? cl((s - sw.a) / .4) : 0, cap: c ? c[2] : '', end: short ? cl((s - plan.dur + 2) / .35) : 0 }; };
  const snd = sound(id, plan, tmp), file = path.join(out, part ? `${id}-${kind}.${(n0 / FPS).toFixed(2).padStart(6, '0')}-${(n1 / FPS).toFixed(2).padStart(6, '0')}.mp4` : NAME[kind](id));
  const e = spawn(FF, ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', 'pipe:0', '-ss', String(n0 / FPS), '-t', String((n1 - n0) / FPS), '-i', snd, '-map', '0:v', '-map', '1:a', '-vf', 'scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-g', '60', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  let dead = null; const done = new Promise((ok, no) => { e.on('error', no); e.on('close', c => c ? no(new Error('ffmpeg stopped with ' + c)) : ok()); }); done.catch(x => { dead = x; }); e.stdin.on('error', () => { });
  const t0 = Date.now(); for (let n = n0; n < n1; n++) { if (dead) throw dead; await p.evaluate(o => X.show(o), at(n)); const b = await shot(p); if (!e.stdin.write(b)) await Promise.race([new Promise(ok => e.stdin.once('drain', ok)), done]); if ((n - n0) % 150 === 149) console.log(`  ${kind} ${((n + 1) / FPS).toFixed(0)} of ${(n1 / FPS).toFixed(0)} s, ${((Date.now() - t0) / (n - n0 + 1) / 1000).toFixed(2)} s a frame`); }
  e.stdin.end(); await done; const bad = await p.evaluate(() => [...new Set(CINE_DEBUG)].slice(0, 3)); await p.close(); if (bad.length) throw new Error('the film has errors:\n' + bad.join('\n'));
  const mb = fs.statSync(file).size / 1e6, sec = (n1 - n0) / FPS; console.log(`${file}: ${sec.toFixed(1)} s, ${mb.toFixed(1)} MB (${(mb / sec * 60).toFixed(0)} MB a minute), ${((Date.now() - t0) / (n1 - n0) / 1000).toFixed(2)} s a frame`);
}
function join(id, kind, plan, out, tmp) {
  const re = new RegExp(`^${id}-${kind}\\.([\\d.]+)-([\\d.]+)\\.mp4$`), L = fs.readdirSync(out).map(f => re.exec(f)).filter(Boolean).map(m => [path.resolve(out, m[0]), +m[1], +m[2]]).sort((a, b) => a[1] - b[1]); if (!L.length) throw new Error(`no parts of the ${kind} film in ${out}`);
  let at = 0; for (const [f, a, z] of L) { if (Math.abs(a - at) > .02) throw new Error(`the parts do not meet at ${at} s (${path.basename(f)})`); at = z; } if (Math.abs(at - plan.dur) > .05) throw new Error(`the parts end at ${at} s, the film at ${plan.dur.toFixed(2)} s`);
  const l = path.join(tmp, 'parts.txt'), f = path.join(out, NAME[kind](id)); fs.writeFileSync(l, L.map(x => `file '${x[0].replace(/'/g, "'\\''")}'`).join('\n')); ff(['-f', 'concat', '-safe', '0', '-i', l, '-i', sound(id, plan, tmp), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f]); console.log(`${f}: ${L.length} parts joined`);
}
export const plans = (id, dir) => { const post = JSON.parse(fs.readFileSync(path.join(ROOT, `beyond/cine/post/${id}.json`), 'utf8')), get = () => timing(id, dir); return { post, wide: () => { const t = get(); return { ...t, plan: planWide(t.S) }; }, short: () => { const t = get(); return { ...t, plan: planShort(t.S, post) }; } }; };

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const A = process.argv.slice(2), opt = {}, rest = []; while (A.length) { const x = A.shift(); if (x === '--join') opt.join = 1; else if (/^--(audio|from|to)$/.test(x)) opt[x.slice(2)] = A.shift(); else rest.push(x); }
  const [id, out, ...k] = rest, num = x => { if (x == null) return null; if (!isFinite(+x)) throw new Error(`${x} is not a number of seconds`); return +x; };
  if (!id || !out || k.some(x => !NAME[x])) { console.log('node scripts/cine-export.mjs <id> <out folder> [wide] [short] [--audio <mp3 or folder>] [--from s] [--to s] [--join]'); process.exit(1); }
  const kinds = k.length ? [...new Set(k)] : ['wide', 'short'], from = num(opt.from), to = num(opt.to); fs.mkdirSync(out, { recursive: true }); const tmp = fs.mkdtempSync(path.join(out, '.tmp-')); let o = null;
  try {
    const M = plans(id, opt.audio && fs.statSync(opt.audio).isFile() ? cutUp(id, opt.audio, tmp) : opt.audio);
    for (const kind of kinds) {
      const { film: F, S, plan } = M[kind](); console.log(`${id} ${kind}: ${plan.dur.toFixed(1)} s`);
      if (kind === 'wide') fs.writeFileSync(path.join(out, id + '.srt'), srt(plan.subs));
      if (opt.join) { join(id, kind, plan, out, tmp); continue; }
      o = o || await open(); if (kind === 'wide') await thumb(o, id, F, M.post, out); await film(o, id, kind, S, plan, out, tmp, from, to);
    }
    if (o && o.errs.length) { console.log('ERRORS on the page\n' + [...new Set(o.errs)].slice(0, 5).join('\n')); process.exitCode = 1; }
  } catch (e) { console.error(e.message); process.exitCode = 1; } finally { if (o) await o.end(); fs.rmSync(tmp, { recursive: true, force: true }); }
}
