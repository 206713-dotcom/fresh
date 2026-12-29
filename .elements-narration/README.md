# Elements lecture narration

Records the narration of every Elements video and lecture with Kokoro, voice `am_fenrir` at speed 1 (the owner's choice in
December 2026, closest to the narrator of a video they sent; `af_heart` before),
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

Each lesson plays as a Vertex Maths video of about thirty minutes (`js/vx/build.js`). Its narration is recorded once,
sentence by sentence, then cut to the video's timings:

4. `node .elements-narration/vx.mjs <out> <vx out> --cues` writes `vcues.json`: every sentence each video says, once.
5. `EL_EXTRA=v node .elements-narration/render.mjs <out> <k> <n>` records them as `<id>.v.flac` (lossless) and
   `<id>.v.json`, one worker per core (`EL_ONLY=ig-,ma-diff2` for some lessons only; an entry ending in - is a prefix).
6. `node .elements-narration/vx.mjs <out> <vx out>` writes each video's MP3 to `<vx out>` (for the media repo at
   `subjects/elements/audio/vx/<id>.mp3`) and its timings to `subjects/elements/audio/vx/<id>.json` in Fresh. The voice is
   given English Literature's films' sound (.lit-narration): their pace (the recording sped up to 1.05 without changing
   pitch), a high-pass, -18 LUFS, 24 kHz at 64 kbps; and the pause after each beat
   (`pause` in build.js, longer after key points) is kept as silence. A video whose recording is missing or out of date
   is skipped, and plays with captions until it is made.

The three lectures drawn by hand keep the board player and are recorded in lecture mode (steps 2 and 3, `EL_ONLY` with
their ids), to `subjects/elements/audio/lec/`.
