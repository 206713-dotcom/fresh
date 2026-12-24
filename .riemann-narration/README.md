# Riemann film narration

Records the narration of the film on the Riemann Hypothesis page (`riemann/js/rh-film.js`) with Kokoro, voice
`af_heart`, as the other Fresh films.

1. `bash .riemann-narration/setup.sh` installs kokoro-js, the model and the voice (needs Node, ffmpeg and huggingface.co).
2. `say.js` holds how each caption is read aloud (maths in words, names spelled as they sound), one line per caption.
   `node .riemann-narration/render.mjs --check` lists every spoken line and stops on a caption with maths and no spoken line.
3. `node .riemann-narration/render.mjs` records the film (about 8 minutes on 4 cores; lines already recorded are cached):
   - `film.mp3` in `$KOKORO/out/` (default `/home/user/rhnarr/out/`): one track, 24 kHz mono 48 kb/s.
     It goes to the media repo (Junyi-chai/fresh-media) at `riemann/audio/film.mp3`, never into Fresh.
   - `riemann/audio/film.json` here: `{ v, voice, speed, sig, d, c }`, each chapter's length (`d`) and each caption's
     start in its chapter (`c`).

The player uses the recording only when `sig` matches the film's captions. Each caption's stretch of a chapter is mapped
onto its silent timing, so the drawings stay with their words. After changing a caption, run step 3 again, upload the
new MP3 and bump `rh-film.js?v=` in `riemann/index.html`. Without a matching recording the film plays silently with captions.

The story film before it (`riemann/js/rh-intro.js`: the history and Riemann's life) is recorded the same way with
`--intro`: spoken lines in `say-intro.js`, names respelled in render.mjs, a little slower with longer pauses.
`node .riemann-narration/render.mjs --intro` writes `riemann/audio/intro.json` here and `intro.mp3` in `$KOKORO/out/`,
which goes to the media repo at `riemann/audio/intro.mp3`. After changing a caption, run it again and bump
`rh-intro.js?v=` in `riemann/index.html`.
