# Narration audit — clips that need re-recording

**Result: 1 genuine item, affecting 2 clips out of 825 (86 videos).**
Everything else — arithmetic, numbers on screen, definitions, and Cambridge 0264
terminology — came back clean. The evidence for each "clean" claim is below, with counts.

There is **no pre-existing list to copy.** The repo contains no re-record flags, no
`REPLACEMENTS` file and no `NEEDS RE-RECORD` marker (checked; see "Why there was no list
to copy"). This document is therefore the audit that establishes the list, not a copy of one.

---

## How this list was made

Every check was run over all **86 videos** (25 in `data/videos_manifest.json` + 61 in
`data/syllabus_videos.json`) and all **825 scenes** (one narration clip per scene).

| # | Check | Scope | Result |
|---|-------|-------|--------|
| 1 | Clip ↔ script word count (`words` in `data/video_audio_index.json` vs the scene's `voiceover_script`) | 825 clips | **0 mismatches** — no clip was recorded from stale text |
| 2 | Scene `word_count` field vs computed word count | 825 scenes | **0 mismatches** |
| 3 | Clip files exist at `assets/videos/audio/<VIDEO>/<scene>.mp3` | 825 clips | **825 present, 0 missing** |
| 4 | Stated arithmetic — every sentence containing an operator ("plus", "minus", "times", "divided by", "per cent", "leaves", "gives", "total") recomputed | 262 sentences | **0 contradictions** |
| 5 | Arithmetic printed in `on_screen_labels` (e.g. `300,000 + 80,000 = 380,000`) | 8 explicit equations | **0 errors** |
| 6 | Label numbers vs spoken numbers (near-miss scan, >8% band) | 1,656 label numbers → 40 near-misses reviewed | **0 contradictions** (all 40 explained: rounding, range bands, step numbers, or parser artefacts) |
| 7 | Definitions — every sentence containing "is / are / means / refers to / defined as" for a syllabus term | 167 + 73 sentences read | **0 wrong definitions** |
| 8 | Cambridge 0264 terminology | all scripts | **1 issue** (below) |
| 9 | The five drawn-diagram concepts vs their narration | Maslow, break-even, Ansoff, Boston, PPF | **Maslow ✓, break-even ✓**; Ansoff, Boston and PPF have **no narration** (not covered by any of the 86 videos) → not applicable |

### Arithmetic spot-check (the worked examples)

Recomputed by hand and by script; all consistent:

- Added value: 480 − 170 = 310 · 310 + 50 = 360 · 520 − 200 = 320 · 300 − 60 = 240 · 3.60 − 1.50 = 2.10
- Break-even (Highland Flask): 15 − 9 = 6 · 24,000 ÷ 6 = 4,000 · 5,500 − 4,000 = 1,500 · 24,000 ÷ 12 = 2,000 · 18,000 ÷ 6 = 3,000
- Break-even (Stonehaven): 1,000 × 2 = 2,000 · 2,000 + 2,000 = 4,000 · 6 − 2 = 4 · 2,000 ÷ 4 = 500 · 700 − 500 = 200 · 700 × 6 = 4,200 · 2,000 + 1,400 = 3,400 · 2,400 ÷ 4 = 600
- Economies of scale: 3,200/400 = 8 · 4,000/800 = 5 · 5,400/1,200 = 4.50 · 8,800/1,600 = 5.50
- Maslow / Taylor / Herzberg video: 200 − 160 = 40 (12% absence = 24, plus 8% waste = 16) · 160 × 0.40 = 64 · 215 × 0.40 = 86 · 215 − 160 = 55 · 12 − 7 = 5 points · 8 → 4 halved
- Location: 300 + 80 + 40 + 60 − 30 = 450 · 360 + 20 + 70 + 50 = 500 · 300 + 140 + 40 + 60 − 30 = 510 · 530 − 500 = 30
- Income statement: 120 − 45 = 75 · 75 − 38 = 37 · 37 − 7 = 30 · 30 − 10 = 20 · 10,000 − 6,400 = 3,600
- Ratios: 50/40 = 1.25 · (50 − 24)/40 = 0.65 · 80/200 = 40% · 30/200 = 15% · 30/240 = 12.5% · 300/480 = 62.5% · 90/480 = 18.75%
- Tax / VAT / FX: 80,000 × 25% = 20,000 · 80,000 − 15,200 = 64,800 · 600 × 1.20 = 720 · 600 × 1.25 = 750 · 400 × 0.75 = 300 · 300 ÷ 0.6 = 500 · 440 × 0.75 = 330

### Terminology spot-check (0264)

- **0** uses of the old terms "balance sheet" and "profit and loss account". The scripts use
  the 0264 terms: **"statement of financial position"** (5 scenes) and **"income statement"**
  (6 scenes).
- "limited liability" / "unlimited liability" used 12 / 7 times, never inverted
  (sole trader & ordinary partnership = unlimited; Ltd & Plc shareholders = limited).
- "break-even output", "contribution per unit", "market share", "working capital",
  "capital employed", "current ratio", "acid-test ratio", "gross profit margin", "profit margin",
  "ROCE", "social cost", "external cost", "tariff", "quota", "redundancy" vs "dismissal",
  "span of control", "chain of command", "delayering", "delegation", "job/batch/flow production",
  "lean production", "kaizen", "just-in-time", "quality control", "quality assurance",
  "economies/diseconomies of scale", "market segmentation", "primary/secondary research",
  "globalisation", "multinational", "stakeholder" — all defined and used correctly.
- British spelling throughout (labour 33 / labor 0; organisation 24 / organization 0; etc.).

---

## The list

| Video | Scene | Clip to replace | What is wrong | Corrected script (ready to read out) |
|-------|-------|-----------------|---------------|--------------------------------------|
| `VID_U3_0302` — *Five Ways to Set a Price, and How to Justify One* | 5 | `assets/videos/audio/VID_U3_0302/5.mp3` — **DONE (re-recorded 2026-12-04, Kokoro af_heart, 25.25s; audio now says "Price skimming")** | The clip says **"Market skimming"**. The Cambridge 0264 term is **"price skimming"** — the term used by this site's own glossary (`data/glossary.json`), its syllabus data (`data/syllabus-static.json`, `data/lessons.json`) and the sibling video `VID_U3_03` scene 6 ("Price skimming sets a high price…"). "Market skimming" is the only outlier in the library. | "**Price skimming** does the opposite. Bramley launches the PureLoop at thirty-two pounds, aiming at fans who want the gadget first, and every one of those sales leaves eighteen pounds. Rivals copy the design within a year, so the price steps down to twenty-four pounds, then twenty-one, collecting each group of buyers as it falls. Skimming earns quickly but can look overpriced and invites competition." |
| `VID_U3_0302` — *Five Ways to Set a Price, and How to Justify One* | 10 | `assets/videos/audio/VID_U3_0302/10.mp3` | Same term in the recap quiz: the spoken option is **"market skimming"**. | "Time to test yourself. A firm launches a unique smart kettle with no direct competition. Early buyers queue and happily pay, design money still has to come back, and copies are expected within a year. Which method fits the launch: penetration pricing, **price skimming**, cost-plus pricing or dynamic pricing? Weigh uniqueness first, then watch the right card light up." |

Both clips are 64 and 59 words, and the corrected lines are the same length, so
`words` in `data/video_audio_index.json` does not change — only the audio and the
recorded duration change.

### On-screen text that says the same thing (change it in the same pass)

The narration is the wrong side here (the screen uses the same non-standard term), so these
are **not** edited by this audit — they are listed so the re-record and the screen change land
together. Exact locations in `data/syllabus_videos.json`:

- line 19847 `"on_screen_title": "Market Skimming: Start High, Step Down"` → `"Price Skimming: Start High, Step Down"`
- line 20233 animation element `"label": "Market skimming"` (the green answer card) → `"Price skimming"`
- line 20265 recap-quiz option `"Market skimming, setting a high launch price and lowering it later"` → `"Price skimming, setting a high launch price and lowering it later"`
- metadata only (not shown to learners): `syllabus_concepts_tagged` entries `"market skimming"` at lines 19907, 20049, 20257 → `"price skimming"`

Note: `VID_U3_0302` is **not** one of the five diagram videos, so this does not collide with
the diagram edits in the same file.

---

## Categories that came back clean (stated explicitly, not padded)

- **Arithmetic: 0 errors.** 262 operator-bearing sentences recomputed; 8 label equations
  verified; every worked example in the library balances.
- **Numbers on screen: 0 contradictions.** 1,656 label numbers cross-checked against the
  spoken numbers; the 40 near-misses were all explained.
- **Definitions: 0 wrong.** 240 definition sentences read against 0264.
- **Old-syllabus terminology: 0 uses** of "balance sheet" / "profit and loss account".
- **Five diagram concepts:** Maslow's five levels are named and ordered correctly
  (physiological → safety → social → esteem → self-actualisation) in both narration and the
  drawn spec; break-even values (£24,000 fixed, £9 variable, £15 price, £6 contribution,
  4,000 units, £60,000 revenue at break-even) match the narration and the chart spec exactly.
  **Currency question resolved:** the break-even figures are pounds sterling (£), not dollars —
  confirmed by the corrected `VID_U4_0403` narration, captions and on-screen chart.
  Ansoff, Boston and PPF are **not narrated in any of the 86 videos**, so there is nothing to
  re-record for them.
- **Clip coverage: 0 missing.** All 825 `.mp3` clips exist, one per scene.

---

## Why there was no list to copy

Confirmed by direct inspection (so this is evidence, not an assumption):

- `dev/audio_conversion_report.json` is a **WAV→WebM conversion report only**: keys are
  `generatedAt, finishedAt, ffmpeg, settings, audioDir, expectedClips, discoveredClips, counts,
  totals, failures, samples, pass`; `counts` = `{converted: 825, skipped: 0, reencoded: 0,
  verified: 825, failed: 0}`; `failures: []`. **No re-record flags.**
- No file anywhere in the subject matches `*replacement*` (`find . -iname "*replacement*"` → empty).
- No literal `NEEDS RE-RECORD` / `needs re-record` string in any `.md`, `.json`, `.js`, `.mjs`
  or `.txt` in the subject (case-sensitive and case-insensitive greps both empty).
- Word-count comparison for all 825 clips: **0 mismatches**, so no clip was recorded from an
  older version of its script.

(Also noted, not a narration defect: the checked-in `dev/convert_narration.js` emits `.webm`,
but the player fetches `.mp3` — `learn/site/vplayer.js:1310` rewrites every clip URL to `.mp3`.
The `.mp3` files are what actually play.)

---

## What a human must do

1. **Edit the two scripts** — replace the `voiceover_script` text for `VID_U3_0302` scenes 5
   and 10 with the corrected sentences above ("price skimming"), and apply the four on-screen
   text changes listed in the previous section.
2. **Re-record those two clips with the same voice** — Kokoro `af_heart`, the same settings as
   `tools/video_voice.py` (24 kHz, speed 1.0), same file names
   (`assets/videos/audio/VID_U3_0302/5.*` and `10.*`). Either synthesise just those two, or run
   `python tools/video_voice.py --force` and let the `--check` pass rebuild
   `data/video_audio_index.json` with the new durations.
3. **Encode to `.mp3`** into the same folder (`<scene>.mp3`) — that is the format the player
   fetches (`learn/site/vplayer.js:1310`). `node dev/convert_narration.js` produces `.webm`,
   which the player no longer prefers; keep it only if you also want the webm sidecar in step.
4. **Refresh `data/video_audio_index.json` durations** for those two scenes if you re-synthesise
   them individually, because the player uses `clip.duration` to time each scene.

That is the whole job: **two clips**, same voice, same names, one term changed.
