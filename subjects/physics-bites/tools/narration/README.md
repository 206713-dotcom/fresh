# Physics Bites video narration

The videos are read by Kokoro, voice `af_heart` (the voice of Vertex Maths and Elements), recorded ahead of time.
A topic's video is built the same way every time (its random choices are seeded by the topic id in `js/video.js`),
so every sentence it says can be recorded.

1. `bash .elements-narration/setup.sh` (from the repo root) installs kokoro-js, the model and the voice.
2. `node subjects/physics-bites/tools/narration/cues.js [ids...]` opens each video in Playwright and writes
   `cues.json`: each topic's spoken sentences, each once, with its key (`PB.video.sayKey`).
3. `node subjects/physics-bites/tools/narration/render.mjs <out> <k> <n>` records the topics for worker `k` of `n`
   (one per core; topics already in `<out>` are skipped). Each topic gives:
   - `<id>.mp3`: its sentences one after another, mono, 24 kbps. It goes to the fresh-media repo at
     `subjects/physics-bites/audio/<id>.mp3` (never into Fresh).
   - `<id>.js`: each sentence's `[start, length]` in the MP3, by key. It goes to `subjects/physics-bites/audio/`.

The player plays a sentence's clip when it finds its key, and is silent (captions only) for a sentence it cannot find.
A topic with no recording is read by the device's own voice. So after changing a lesson, the question banks, the
generators or `compose()` in `js/video.js`, run steps 2 and 3 again for the topics that changed (delete their old
files from `<out>` first) and upload the new MP3s.
