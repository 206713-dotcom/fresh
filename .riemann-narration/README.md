# Riemann films narration

What the two films on the Riemann Hypothesis page say aloud: `say.js` for the film (`riemann/js/rh-film.js`) and
`say-intro.js` for the story before it (`riemann/js/rh-intro.js`). One spoken line for each caption: maths in words.
Names keep their real spelling: the voice knows them. `node .riemann-narration/lines.mjs --check` (and `--intro --check`) lists every line and
stops on a caption with maths and no spoken line.

They are recorded with the other Beyond videos: see `.beyond-narration/README.md`. The recording is
`riemann/audio/film-2.mp3` and `intro-2.mp3` in the media repo (Junyi-chai/fresh-media), never in Fresh, and
`riemann/audio/film.json` and `intro.json` here: `{ v, voice, sig, d, c }`, each chapter's length (`d`) and each caption's
start in its chapter (`c`). The player uses a recording only when `sig` matches the captions; without one the film plays
silently with captions. After changing a caption, record again and bump `rh-film.js?v=` or `rh-intro.js?v=` in `riemann/index.html`.
