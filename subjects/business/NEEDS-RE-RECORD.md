# Narration audit — final state after the pounds pass

**Result: 88 clips re-recorded in Kokoro `af_heart` (the only approved voice); 0 manual re-records; 1 clip deliberately kept as dollars because it is a real exchange-rate case.**

## How this list was made

The original audit covered all **825** narration clips across 86 videos (25 topic films plus 61 syllabus-point films): clip-to-script word counts, scene word counts, MP3 existence, arithmetic and label/spoken number checks, 0264 terminology, and the five drawn-diagram concepts. The currency pass rescanned every caption, scene script, question bank, chart label and dev script for `$`, "dollar(s)" and "cent(s)"; each candidate was checked against exchange-rate / US-dollar and official-Cambridge exceptions before conversion. The audio backlog was built from the spoken scripts that said "dollar(s)" (plus the stale term in `VID_U3_0302/10`), rendered one batch at a time with Kokoro `af_heart`, and checked against the 15% duration guard. The full evidence was kept in a local temporary `pounds-notes/` folder outside the repository (inventory, per-agent notes, audio results and audits); those notes are not committed.

The old audit's "on-screen text that says the same thing" section (line refs ~19847 / 20233 / 20265) is removed: those on-screen titles/labels/recap options were already corrected in the repo, and this pass verified that all text and VTT files say **price skimming**, not *market skimming*. The old scene-10 entry is closed below. `dev/` scripts were also cleaned so a future re-render cannot bring the old term back.

## What was re-recorded

Voice: Kokoro `af_heart`, q8 CPU, via `tools/render-narration.js`; MP3 encoded with `ffmpeg-static` `-c:a libmp3lame -q:a 6`, 24 kHz mono (same sample rate, loudness and no loudness filter as the existing library — proven against unchanged `VID_U4_0403/2`). Every clip's new duration was checked against the old one; none moved more than 15%. Caption cue timings, `data/video_audio_index.json` durations and `data/video_captions_index.json` were updated for every clip, with `.gz` siblings regenerated and round-trip verified.

| Video | Scenes re-recorded |
|---|---|
| VID_U1_01 | 2, 5, 8 |
| VID_U1_02 | 5 |
| VID_U1_03 | 4 |
| VID_U1_05 | 5 |
| VID_U2_01 | 3, 7, 9 |
| VID_U2_02 | 4, 7, 9 |
| VID_U2_03 | 3, 5, 6, 7, 9 |
| VID_U2_04 | 4 |
| VID_U3_01 | 3, 7 |
| VID_U3_02 | 7 |
| VID_U3_0102 | 6, 7, 9, 10 |
| VID_U3_0304 | 5, 7, 8, 9 |
| VID_U3_04 | 4, 5, 7 |
| VID_U3_0302 | **10 — term fix: spoken "market skimming" → "price skimming"** (`assets/videos/audio/VID_U3_0302/10.mp3`) |
| VID_U4_02 | 1, 2, 3, 4, 5, 6, 7, 9 |
| VID_U4_03 | 1, 5, 6 |
| VID_U4_04 | 2, 4, 5, 6, 8, 9 |
| VID_U4_0401 | 1, 2, 3, 4, 5, 6, 7, 8, 10 |
| VID_U5_01 | 3, 4, 5, 7 |
| VID_U5_02 | 3, 4, 6, 7 |
| VID_U5_03 | 2, 3, 4, 6 |
| VID_U5_04 | 2, 3, 4, 5 |
| VID_U5_05 | 1, 2, 3, 4, 6 |
| VID_U6_01 | 3 |
| VID_U6_02 | 2, 3, 5, 6, 9 |
| VID_U6_0202 | 4 |
| VID_U6_03 | 3 (scene 6 kept, see below) |

### Closed: the two old scene entries

- `VID_U3_0302/5` — already re-recorded in the previous pass; now says "price skimming".
- `VID_U3_0302/10` — **DONE in this pass** (recap quiz). Text and VTT already said "price skimming"; the stale spoken term is gone. Please listen to this clip first.

### Deliberately NOT re-recorded

- `VID_U6_03/6` — genuine exchange-rate scene ("one dollar buys seventy five pence" / "one dollar to seventy five pence"). Kept as dollars in audio, text and VTT. It was briefly rendered as pounds during the parallel pass; the original MP3 and wording were restored.

### Manual re-records

None. No clip exceeded the ±15% duration guard, so no backup had to be kept.

## Kept as dollars (with file and reason)

- **Exchange rate / US-dollar context:** `data/paper1.json` + `data/paper1.sections/*` (188 unique scenarios, e.g. `P1_U6_SET_02`, `P1_U3_SET_69`, `P1_SET_5320`), `data/paper2.json` + `data/paper2.sections/*` (126 unique, e.g. `P2_SET_103`, `P2_SET_108`), `data/mcq-section1..6.json` (exchange-rate / "per dollar" / US buyer questions), `data/mcq-section3.json` and `data/mcq-section6.json` options such as "Market skimming" as a **pricing-strategy term** (not money), `assets/videos/render/VID_U6_03.render.json` scene 6, `videos/6.2.4-exchange-rates.html`, `js/views/videos.js` + `learn/site/views/videos.js` + `learn/site/vplayer.js` FX rate cards ("US dollars" vs "UK pounds"), `learn/site/town.js` FX lines (`$1 = €…`, "dollar stronger/weaker"), `learn/site/models.js` exchange-rate model text, `data/glossary.json` FX example context, `data/syllabus-static.json` one FX example, `dev/voice_source.json` / `dev/voice_run2.json` / `dev/FULL_SCRIPT.md` FX sentence lines, `learn/data/lesson-practice.json` + `learn/site/data/lesson-practice.json` the matching kept FX scenarios.
- **Official Cambridge material (never edited):** `data/verified-questions.json`, `data/verified-p1-cases.json`, `data/verified-p2-cases.json`, `data/other-paper2-cases.json`, `tests/fixtures/*` except the marker-accuracy fixture (updated only for the same currency swap), and the Cambridge 0264 syllabus wording inside `data/syllabus-static.json`.
- **Non-currency `$` (never edited):** JS `$(...)`, `$$(...)`, `${template}`, regex anchors/`$1` back-references, `/^\d+$/`, LaTeX `$…$`, and price-variable names in `vplayer.js`, `js/views/videos.js`, `learn/site/*.js`, `js/views/*.js`.
- Residual counts and the full kept-id lists from each subagent were kept in a local temporary `pounds-notes/` folder outside the repository, as `T1.md` … `T11.md` and `A1.md` … `A10.md` (not committed).

## Verification

- Currency-only diff audit: 505 changed text files, 0 non-currency differences (normalising the intended term fix, query bumps, VTT retiming, `gzBytes` metadata and line endings). Re-rendered MP3s verified by duration/hash, not by the audit.
- Structural checks: 340 JSON files parse, 146 `.gz` siblings round-trip, 66 local refs in `learn/index.html` exist, 825 MP3s match the audio index (max delta 0.08 s), 4,380 VTT cues monotonic and within their video duration.
- Tests: baseline had 5 failing entries (Economics marker expectation, business copy-calibration git ENOENT, three `freshly` metadata failures). Final has the same 5 plus `freshly.test.mjs:292` — *the freshly packs hash is stale because Business content changed; regenerating `freshly/packs/` is outside this task's scope and was not done.* No Business test regressed.

## What a human must do

Listen to every re-recorded clip, starting with **`VID_U3_0302/10`** (the price-skimming term fix), then a handful from each unit. Voice quality was verified objectively (same Kokoro voice, sample rate, loudness and duration range), but **not by ear**.

---

## Leftovers pass (after the pounds run)

**Fixed in this run:** chart/counter `"prefix": "$"` → `"£"` in 30 manifest elements, 13 syllabus elements and all 40 render/fragment copies; leftover non-FX dollars in Paper 1 (15 scenarios), Paper 2 (63 scenarios) and the MCQ banks (including the `$-4,000` options); the literal `${contrib}` in 10 Paper 2 sets in both `paper2.json` and `paper2-section-25.json`; the wrong `\£` LaTeX in P1_U6_MCQ_919/948; stale Windows-only local paths in this file and `PERF_OWNERSHIP.md`; and the `"format": "wav"` label in `data/video_audio_index.json` (now `mp3`; no code reads the field as a format check). Cache bumped once to v7 / biz-SW7.

**`${contrib}` root cause:** git history shows the literal was introduced by commit 36715a51 ("try", 2026-11-23), before the pounds run 7c64699c (2026-12-05). It was an old template bug, not a regression from the pounds pass. It was replaced with each question's own contribution: P2_SET_1335 £50, 1336 £90, 1338 £40, 1340 £120, 1341 £20, 1342 £90, 1343 £55, 1344 £35, 1346 £50, 1347 £35.

**Kept as dollars:** the VID_U6_03 exchange-rate video and its captions/questions; exchange-rate and US-dollar contexts in the banks (Paper 1 103 scenario IDs, Paper 2 and MCQ records — see `leftovers-notes/T4.md`–`T8.md`); official Cambridge verified-paper files; non-currency `$` in code (regex/template literals/jQuery) and unused `tmp_shards/` build artefacts (30 old prefixes, not loaded by the site). No audio was re-recorded in this run.

**Not checked by ear:** open one fixed chart video (VID_U4_02 or VID_U3_0304 scene 4) and one fixed question (P1_U1_SET_145 or a `${contrib}` set) to confirm visually.
