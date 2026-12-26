/* Caption tracks for the 27 syllabus-point videos in Units 4-6.

   The study-site player only shows its CC button when a video has an entry in
   data/video_captions_index.json, and the index is built from these .vtt files.
   These assertions guard the files themselves: one cue per spoken sentence, no
   rewritten words, monotonic timings that start at zero and end with the real
   narration audio (data/video_audio_index.json durations, measured from the
   clips), not the planned scene timeline. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const json = (p) => JSON.parse(read(p));

const syllabus = json('data/syllabus_videos.json');
const audio = json('data/video_audio_index.json');
const videos = syllabus.videos.filter((v) => v.unit_number >= 4 && v.unit_number <= 6);

const sentences = (text) =>
  text
    .trim()
    .split(/(?<=[.?!])\s+(?=[A-Z0-9\u2018\u201c"'])/)
    .map((s) => s.trim())
    .filter(Boolean);

const toMs = (value) => {
  const m = /^(\d{2}):(\d{2}):(\d{2})\.(\d{3})$/.exec(value.trim());
  if (!m) return null;
  return +m[1] * 3600000 + +m[2] * 60000 + +m[3] * 1000 + +m[4];
};

function parseVtt(file) {
  const raw = read(file).replace(/\r\n/g, '\n');
  assert.ok(raw.startsWith('WEBVTT\n\n'), `${file} must start with a WEBVTT header and a blank line, like the topic files`);
  const blocks = raw.replace(/^WEBVTT\n\n/, '').replace(/\n$/, '').split('\n\n');
  return blocks.map((block) => {
    const lines = block.split('\n');
    const [from, to] = lines[1].split(' --> ');
    return { id: lines[0], from: toMs(from), to: toMs(to), text: lines.slice(2).join('\n') };
  });
}

test('units 4-6 syllabus videos all have a caption track', () => {
  assert.equal(videos.length, 27, 'expected 27 syllabus videos in units 4-6');
  for (const video of videos) {
    const file = `assets/videos/captions/${video.video_id}.vtt`;
    assert.ok(existsSync(new URL(file, root)), `${file} is missing`);
  }
});

test('every spoken sentence gets exactly one cue, with the script text unchanged', () => {
  for (const video of videos) {
    const cues = parseVtt(`assets/videos/captions/${video.video_id}.vtt`);
    const expected = [];
    for (const scene of video.scenes) {
      let index = 0;
      for (const sentence of sentences(scene.voiceover_script)) {
        expected.push({ scene: scene.scene_number, index: ++index, sentence });
      }
    }
    assert.equal(cues.length, expected.length, `${video.video_id} has ${cues.length} cues for ${expected.length} sentences`);

    cues.forEach((cue, i) => {
      const want = expected[i];
      assert.equal(cue.id, `cue-${video.video_id}-${want.scene}-${want.index}`,
        `${video.video_id} cue ${i + 1} has id ${cue.id}`);
      assert.equal(cue.text.replace(/\s+/g, ' ').trim(), want.sentence.replace(/\s+/g, ' ').trim(),
        `${video.video_id} cue ${i + 1} rewrites the script`);
      assert.ok(!/[<>]/.test(cue.text), `${video.video_id} cue ${i + 1} carries markup`);
    });

    const ids = cues.map((c) => c.id);
    assert.equal(new Set(ids).size, ids.length, `${video.video_id} repeats a cue id`);
  }
});

test('cue timings are monotonic, start at zero and follow the real narration audio', () => {
  for (const video of videos) {
    const cues = parseVtt(`assets/videos/captions/${video.video_id}.vtt`);
    assert.equal(cues[0].from, 0, `${video.video_id} must start at 00:00:00.000`);
    for (let i = 0; i < cues.length; i++) {
      assert.ok(cues[i].to > cues[i].from, `${video.video_id} cue ${i + 1} has no duration`);
      if (i) assert.ok(cues[i].from >= cues[i - 1].to, `${video.video_id} cue ${i + 1} overlaps the previous cue`);
    }

    const audioMs = Object.values(audio.videos[video.video_id].clips)
      .reduce((total, clip) => total + clip.duration, 0) * 1000;
    const lastEnd = cues[cues.length - 1].to;
    // measured mp3 durations run up to ~0.7 s longer than the indexed clip
    // durations across a full video, so allow 1 s rather than 0.05 s here.
    assert.ok(Math.abs(lastEnd - audioMs) < 1000,
      `${video.video_id} last cue ends at ${lastEnd} ms but the narration audio is ${Math.round(audioMs)} ms`);
  }
});
