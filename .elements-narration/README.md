# Elements lecture narration

Records the narration of every Elements lecture with Kokoro, voice `af_heart` (the voice of MathQuest 2.0's videos),
so the lectures have sound on every device, not only where the browser has a voice.

1. `./setup.sh` installs kokoro-js, the model and the voice (needs Node, ffmpeg and huggingface.co).
2. `node .elements-narration/cues.js` (from the repo root) reads every lecture as the browser builds it and writes
   `cues.json`: each lecture's sentences in playing order and their `sig`.
3. `node .elements-narration/render.mjs <out> <k> <n>` records the lectures for worker `k` of `n` (run one per core;
   lectures already in `<out>` are skipped, so it can be stopped and started again). Each lecture gives:
   - `<id>.mp3`: the spoken sentences one after another (no long pauses: the player makes those), mono, 24 kbps.
     It goes to the media repo at `subjects/elements/audio/lec/<id>.mp3` (never into Fresh).
   - `<id>.json`: `{ v, voice, speed, sig, b }`, where `b` holds each beat's `[start, length]` in the MP3 (0 for a
     silent beat). It goes to `subjects/elements/audio/lec/` in Fresh.

The player (`js/el-lecture.js`) uses a recording only when its `sig` matches the lecture's sentences, so after
changing a lecture's words, run steps 2 and 3 again for it (delete its old JSON from `<out>` first).

## The videos (all lectures but the three drawn by hand)

Each lesson plays as a Vertex Maths video of about thirty minutes (`js/vx/build.js`) instead of its board lecture.
Its narration is cut from the recordings above, plus the sentences the video adds (its extra examples and "Your turn"
questions):

4. `node .elements-narration/vx.mjs <out> <vx out> --cues` writes `ycues.json`: each video's sentences that neither
   its lecture nor the earlier extras (`xcues.json`, kept as recorded; do not rewrite it) have.
5. `EL_EXTRA=y node .elements-narration/render.mjs <out> <k> <n>` records them as `<id>.y.mp3` and `<id>.y.json`
   (`EL_EXTRA=x` the older set as `<id>.x.mp3`; `EL_ONLY=id,id` records only those lessons).
6. `node .elements-narration/vx.mjs <out> <vx out>` writes each video's MP3 to `<vx out>` (for the media repo at
   `subjects/elements/audio/vx/<id>.mp3`) and its timings to `subjects/elements/audio/vx/<id>.json` in Fresh. Each
   sentence is taken from the lecture, then the x set, then the y set. The voice is cleaned and made louder (a high-pass,
   a gentle compressor and a limiter, about -16 LUFS), and the pause after each beat (`pause` in build.js, longer after
   key points) is kept as silence. A video whose recordings are missing or out of date is skipped, and plays with
   captions until they are made.
