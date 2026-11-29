import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const json = (p) => JSON.parse(read(p));

const manifest = json('data/videos_manifest.json');
const audio = json('data/video_audio_index.json');
const player = read('js/views/videos.js');

const sentences = (text) => text.trim().split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
const words = (text) => text.trim().split(/\s+/).length;
const stamp = (value) => {
  const [h, m, s] = value.split(':');
  return Number(h) * 3600 + Number(m) * 60 + Number(s);
};

test('every scene has a narration clip matched to its timeline', () => {
  for (const video of manifest.videos) {
    const meta = audio.videos[video.video_id];
    assert.ok(meta, `${video.video_id} missing from audio index`);
    for (const scene of video.scenes) {
      const clip = meta.clips[String(scene.scene_number)];
      assert.ok(clip, `${video.video_id} scene ${scene.scene_number} missing clip`);
      assert.equal(clip.scene_start, scene.start_sec);
      assert.equal(clip.scene_end, scene.end_sec);
      assert.ok(clip.duration > 0, `${clip.file} has no duration`);
    }
    assert.equal(video.scenes.at(-1).end_sec, video.target_duration_sec);
  }
});

test('WebVTT cues follow the spoken sentences and cover every scene', () => {
  for (const video of manifest.videos) {
    const lines = read(`assets/videos/captions/${video.video_id}.vtt`).split(/\r?\n/);
    const timings = lines.filter((l) => l.includes(' --> '));
    let cueIndex = 0;
    for (const scene of video.scenes) {
      const parts = sentences(scene.voiceover_script);
      const total = parts.reduce((n, s) => n + words(s), 0);
      let acc = 0;
      for (const part of parts) {
        const [from, to] = timings[cueIndex].split(' --> ').map((s) => stamp(s.trim()));
        const expectedFrom = scene.start_sec + (acc / total) * (scene.end_sec - scene.start_sec);
        acc += words(part);
        const expectedTo = scene.start_sec + (acc / total) * (scene.end_sec - scene.start_sec);
        assert.ok(Math.abs(from - expectedFrom) <= 0.002, `${video.video_id} cue ${cueIndex + 1} starts at ${from}, expected ${expectedFrom}`);
        assert.ok(Math.abs(to - expectedTo) <= 0.002, `${video.video_id} cue ${cueIndex + 1} ends at ${to}, expected ${expectedTo}`);
        assert.equal(lines[lines.indexOf(timings[cueIndex]) + 1], part);
        cueIndex += 1;
      }
    }
    assert.equal(cueIndex, timings.length, `${video.video_id} has stray cues`);
    assert.ok(Math.abs(stamp(timings.at(-1).split(' --> ')[1].trim()) - video.target_duration_sec) <= 0.002);
  }
});

test('player guards the frame loop against negative time and audio drift', () => {
  assert.match(player, /var seed = Math\.max\(0, \(scene\.scene_number - 1\)/, 'backdrop must ignore negative playheads');
  assert.match(player, /var dt = Math\.max\(0, Math\.min\(\.25, \(now - player\.last\) \/ 1000/, 'first rAF frame must not move the playhead backwards');
  assert.match(player, /player\.t = audioT !== null \? Math\.max\(player\.t, audioT\) : player\.t \+ dt;/, 'playhead must follow the narration clock');
  assert.match(player, /audioEl\.onloadedmetadata = applySeek/, 'audio seeks must wait for metadata');
  assert.match(player, /captionChunk\(sc, player\.t, video\.video_id\)/, 'captions must use the scene narration');
});
