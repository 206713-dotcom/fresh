// Which videos need a (new) recording: the script's signature differs from the one stored with the audio.
import { existsSync, readFileSync } from 'node:fs';
const cues = JSON.parse(readFileSync(new URL('./cues.json', import.meta.url), 'utf8'));
const { VOICE, SPEED } = await import('./voice.mjs');
const todo = Object.entries(cues).filter(([id, x]) => {
  const f = new URL(`../existing/lit-video-audio/${id}.json`, import.meta.url);
  if (!existsSync(f)) return true;
  const m = JSON.parse(readFileSync(f, 'utf8'));
  return m.sig !== x.sig || m.voice !== VOICE || m.speed !== SPEED;
}).map(([id]) => id);
console.log(JSON.stringify(todo));
