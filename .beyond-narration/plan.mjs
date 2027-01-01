// What the narrator has to say: every short film, long lesson and Riemann film whose recording is missing or no longer
// matches its script, as one JSON file. The voice (Ming-3.0-tts) runs on GitHub's machines from the fresh-media repo:
//   node .beyond-narration/plan.mjs ../fresh-media/.beyond-voice/plan.json [--all]
// The 3D films have their own voice and plan: --cine [ids], written to ../fresh-media/.beyond-voice/cine.json.
// The long lessons are read by that voice too: --long [ids] adds them to the same file (on its own or after --cine).
// then push that file there; its README says how the MP3s and timing files come back.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CINE, FILMS, LESSONS, cine, film, script } from './scripts.mjs';
const ROOT = fileURLToPath(new URL('../', import.meta.url)), out = process.argv[2], all = process.argv.includes('--all');
if (!out) throw Error('say where to write the plan');
const fresh = v => { const f = ROOT + v.json; return existsSync(f) && JSON.parse(readFileSync(f, 'utf8')).sig === v.sig && (v.kind !== 'long' || /^Qwen/.test(JSON.parse(readFileSync(f, 'utf8')).voice)); };
const video = (id, { v, cues, sig }, dir) => ({ id, kind: 'video', sig, json: `beyond/audio/${dir.json}/${id}.json`, mp3: `beyond/audio/${dir.mp3}/${id}.mp3`,
  scenes: cues.map((c, k) => ({ say: c.say, min: c.min || 0, title: v.scenes[k].k === 'title' })) });
const after = f => { const i = process.argv.indexOf(f), r = []; for (let j = i + 1; i > 0 && j < process.argv.length && !process.argv[j].startsWith('--'); j++) r.push(process.argv[j]); return r; };
const LONG = process.argv.includes('--long'), THREE_D = process.argv.includes('--cine') || LONG, only = after('--cine'), onlyLong = after('--long');
const films3 = process.argv.includes('--cine') ? CINE.filter(id => !only.length || only.includes(id)).map(id => ({ ...video(id, cine(id), { json: 'cine', mp3: 'cine' }), kind: 'cine' })) : [];
const long = LONG ? LESSONS.filter(id => !onlyLong.length || onlyLong.includes(id)).map(id => ({ ...video(id, script(id), { json: 'vl', mp3: 'vl3' }), kind: 'long' })) : [];
const plan = THREE_D ? [...films3, ...long] : [...FILMS.map(id => video(id, film(id), { json: 'films', mp3: 'films2' })), ...LESSONS.map(id => video(id, script(id), { json: 'vl', mp3: 'vl2' }))];
if (!THREE_D) for (const a of [[], ['--intro']]) plan.push(JSON.parse(execFileSync('node', [ROOT + '.riemann-narration/lines.mjs', ...a], { encoding: 'utf8', cwd: ROOT })));
const todo = all ? plan : plan.filter(v => !fresh(v));
writeFileSync(out, JSON.stringify(todo, null, 1) + '\n');
console.log(`${todo.length} of ${plan.length} videos to record, ${todo.reduce((a, v) => a + v.scenes.reduce((b, s) => b + s.say.join(' ').length, 0), 0)} letters`);
