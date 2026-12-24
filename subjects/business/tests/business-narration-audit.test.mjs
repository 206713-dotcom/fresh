import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const biz = path.join(root, 'subjects/business');

// MP3s live in the fresh-media repo at the same paths. Checked when it is cloned next to this one (or FRESH_MEDIA points at it).
const media = process.env.FRESH_MEDIA || path.join(root, '..', 'fresh-media');
const hasMp3 = f => !existsSync(media) || existsSync(path.join(media, f));
const read = f => readFileSync(path.join(biz, f), 'utf8');
const readJson = f => JSON.parse(read(f));

const manifest = readJson('data/videos_manifest.json').videos;
const syllabus = readJson('data/syllabus_videos.json').videos;
const videos = [...manifest, ...syllabus];
const audioIndex = readJson('data/video_audio_index.json').videos;

const words = t => (t || '').trim().split(/\s+/).filter(Boolean).length;

/* Small number-word reader: enough to recompute the worked examples in the
   five diagram videos (digits, units, tens, hundred/thousand/million, "point"). */
const ONES = { zero: 0, nought: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19 };
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
function numbers(text) {
  const toks = String(text).toLowerCase()
    .replace(/-/g, ' ')
    .replace(/([0-9]),([0-9])/g, '$1$2')
    .replace(/([0-9]),([0-9])/g, '$1$2')
    .replace(/\.(?=\s|$)/g, ' ')
    .replace(/[^a-z0-9. ]/g, ' ')
    .split(/\s+/);
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (/^[0-9]+(\.[0-9]+)?$/.test(t)) { out.push(parseFloat(t)); continue; }
    if (ONES[t] == null && TENS[t] == null && t !== 'hundred' && t !== 'thousand' && t !== 'million') continue;
    let total = 0, cur = 0, used = false, frac = null;
    while (i < toks.length) {
      const w = toks[i];
      if (ONES[w] != null) { cur += ONES[w]; used = true; i++; }
      else if (TENS[w] != null) { cur += TENS[w]; used = true; i++; }
      else if (w === 'hundred') { cur = (cur || 1) * 100; used = true; i++; }
      else if (w === 'thousand') { total += (cur || 1) * 1000; cur = 0; used = true; i++; }
      else if (w === 'million') { total += (cur || 1) * 1000000; cur = 0; used = true; i++; }
      else if (w === 'and') { i++; }
      else if (w === 'point') {
        i++; let f = '';
        while (i < toks.length && ONES[toks[i]] != null && ONES[toks[i]] < 10) { f += String(ONES[toks[i]]); i++; }
        frac = f ? parseFloat('0.' + f) : 0;
      } else break;
    }
    if (used) { out.push(total + cur + (frac || 0)); i--; }
  }
  return out;
}
const scene = (id, n) => {
  const v = videos.find(x => x.video_id === id);
  assert.ok(v, `${id} exists`);
  const s = v.scenes.find(x => x.scene_number === n);
  assert.ok(s, `${id} has scene ${n}`);
  return s;
};
const has = (arr, v) => arr.some(x => Math.abs(x - v) < 1e-9);

test('all 86 videos exist and every scene has a real script and a matching clip', () => {
  assert.equal(videos.length, 86, '25 topic videos + 61 syllabus videos');
  let scenes = 0, clips = 0;
  for (const v of videos) {
    assert.ok(v.scenes.length > 0, `${v.video_id} has scenes`);
    for (const s of v.scenes) {
      scenes++;
      assert.ok(s.voiceover_script && s.voiceover_script.trim().length > 20,
        `${v.video_id}:${s.scene_number} has a spoken script`);
      const clip = audioIndex[v.video_id] && audioIndex[v.video_id].clips[String(s.scene_number)];
      assert.ok(clip, `${v.video_id}:${s.scene_number} is in the audio index`);
      clips++;
      assert.equal(clip.words, words(s.voiceover_script),
        `${v.video_id}:${s.scene_number} clip was recorded from the current script (word count)`);
      assert.ok(hasMp3(`subjects/business/assets/videos/audio/${v.video_id}/${s.scene_number}.mp3`), `${v.video_id}:${s.scene_number}.mp3 exists`);
    }
  }
  assert.equal(scenes, 825, '825 scenes');
  assert.equal(clips, 825, '825 indexed clips');
  assert.equal(Object.keys(audioIndex).length, 86, 'audio index covers 86 videos');
});

test('break-even narration (VID_U4_0403) recomputes: 15-9=6, 24000/6=4000, 5500-4000=1500, 18000/6=3000', () => {
  const s4 = numbers(scene('VID_U4_0403', 4).voiceover_script);
  assert.ok(has(s4, 15) && has(s4, 9) && has(s4, 6), 'scene 4 states 15, 9 and 6');
  assert.equal(15 - 9, 6, 'contribution = price - variable cost');
  assert.ok(has(s4, 24000) && has(s4, 6) && has(s4, 4000), 'scene 4 states 24,000, 6 and 4,000');
  assert.equal(24000 / 6, 4000, 'break-even output = fixed costs / contribution');

  const s6 = numbers(scene('VID_U4_0403', 6).voiceover_script);
  assert.ok(has(s6, 5500) && has(s6, 4000) && has(s6, 1500), 'scene 6 states 5,500, 4,000 and 1,500');
  assert.equal(5500 - 4000, 1500, 'margin of safety = actual - break-even');

  const s10 = numbers(scene('VID_U4_0403', 10).voiceover_script);
  assert.ok(has(s10, 18000) && has(s10, 6) && has(s10, 3000), 'scene 10 states 18,000, 6 and 3,000');
  assert.equal(18000 / 6, 3000, 'higher fixed costs raise break-even to 3,000');
});

test('break-even chart narration (VID_U4_02) recomputes: 6-2=4, 2000/4=500, 700-500=200, 2400/4=600', () => {
  const s4 = numbers(scene('VID_U4_02', 4).voiceover_script);
  assert.ok(has(s4, 6) && has(s4, 2) && has(s4, 4) && has(s4, 2000) && has(s4, 500), 'scene 4 states 6, 2, 4, 2,000 and 500');
  assert.equal(6 - 2, 4, 'contribution = 6 - 2');
  assert.equal(2000 / 4, 500, 'break-even = 2,000 / 4');

  const s7 = numbers(scene('VID_U4_02', 7).voiceover_script);
  assert.ok(has(s7, 700) && has(s7, 500) && has(s7, 200), 'scene 7 states 700, 500 and 200');
  assert.equal(700 - 500, 200, 'margin of safety = 700 - 500');
  assert.ok(has(s7, 4200) && has(s7, 3400) && has(s7, 800), 'scene 7 states revenue 4,200, cost 3,400, profit 800');
  assert.equal(4200 - 3400, 800, 'profit at 700 loaves = 4,200 - 3,400');

  const s9 = numbers(scene('VID_U4_02', 9).voiceover_script);
  assert.ok(has(s9, 2400) && has(s9, 4) && has(s9, 600), 'scene 9 states 2,400, 4 and 600');
  assert.equal(2400 / 4, 600, 'new break-even = 2,400 / 4');
});

test('Maslow narration (VID_U2_01) names the five levels in order and its pay arithmetic holds', () => {
  const s2 = scene('VID_U2_01', 2).voiceover_script.toLowerCase();
  const order = ['physiological', 'safety', 'social', 'esteem', 'self-actualisation'];
  let at = -1;
  for (const level of order) {
    const i = s2.indexOf(level, at + 1);
    assert.ok(i > at, `Maslow level "${level}" appears after the previous one`);
    at = i;
  }
  const s7 = numbers(scene('VID_U2_01', 7).voiceover_script);
  assert.ok(has(s7, 215) && has(s7, 160) && has(s7, 12) && has(s7, 7), 'scene 7 states 215, 160, 12 and 7');
  assert.ok(has(s7, 40) && has(s7, 86), 'scene 7 states the 40-cent rate and $86 pay');
  assert.equal(215 * 40 / 100, 86, '215 tops at 40 cents = $86');
  assert.equal(12 - 7, 5, 'absence fell by 5 percentage points');
});

test('the five diagram concepts are covered where they are narrated (Ansoff/Boston/PPF are not narrated)', () => {
  const blob = id => JSON.stringify(videos.find(v => v.video_id === id)).toLowerCase();
  // Maslow and break-even are narrated, so their numbers must be present and correct.
  assert.match(blob('VID_U2_01'), /self-actualisation/);
  assert.match(blob('VID_U4_0403'), /24,000|twenty four thousand/);
  assert.match(blob('VID_U4_02'), /contribution/);
  // Ansoff, Boston and PPF genuinely do not appear in any narration, so there is
  // nothing to re-record for them. This asserts the finding rather than skipping it.
  for (const term of ['ansoff', 'boston matrix', 'cash cow', 'production possibility']) {
    const narrated = videos.some(v => v.scenes.some(s => (s.voiceover_script || '').toLowerCase().includes(term)));
    assert.equal(narrated, false, `no video narrates "${term}"`);
  }
});

test('NEEDS-RE-RECORD.md exists, documents its method, and every clip it lists exists', () => {
  const doc = read('NEEDS-RE-RECORD.md');
  assert.match(doc, /## How this list was made/, 'the document explains how the list was made');
  assert.match(doc, /825/, 'the document records the 825-clip scope');
  assert.match(doc, /## What a human must do/, 'the document ends with the human action');
  assert.match(doc, /price skimming/i, 'the terminology fix is written out');
  assert.match(doc, /VID_U3_0302/, 'the affected video is named');

  // Every audio path the document names must be a real file.
  const paths = doc.match(/assets\/videos\/audio\/[A-Z0-9_]+\/[0-9]+\.mp3/g) || [];
  assert.ok(paths.length >= 1, 'the document names at least one clip path');
  for (const p of new Set(paths)) {
    assert.ok(hasMp3('subjects/business/' + p), `${p} exists`);
  }
});
