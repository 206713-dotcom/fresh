# EcBiz Business — definitive feature differences (OLD vs NEW `learn/`)

Generated from `FEATURES-OLD-SITE.md` after resolving every earlier `[GUESS]` in code and in the browser. **No guesses remain.** Inventory only; nothing was fixed.

## All feature differences

| # | Area | Feature | Status | What differs / what would need restoring |
|---:|---|---|---|---|
| 1 |  |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/app.js` `route()` uses hash routes (`#business`, `#practice`, `#films`, `#tool/open=…`) and `hashchange`, functionally equivalent but no `?open=` query routing or tab persistence. |
| 2 |  |  | MISSING | **Tag: [MISSING]** — no sign-in/sign-up/dashboard aliases in `learn/` (no account concept at all). |
| 3 |  |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has different names (`#practice/p2`, `#films`, `#tool/open=…`) and no alias table. |
| 4 |  |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` loads all 19 view modules as static `<script>` tags in `learn/index.html`; no lazy injection, but `site/data.js` does gz-first lazy data loading. |
| 5 |  |  | MISSING | **Tag: [MISSING]** — `learn/` uses `#quiz` and `#tool/open=quiz` directly; no broken aliases. |
| 6 |  |  | MISSING | **Tag: [MISSING] — `ECViews` has zero matches in `learn/`.** |
| 7 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has `#tools` catalogue and per-tool links, but no equivalent Syllabus/Resources dropdowns. |
| 8 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/index.html` has no mobile drawer; header tool anchors/tabs wrap instead. |
| 9 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/app.js:202` generates `<aside class="rail side" hidden>` and `biz.css:345` keeps it `display:none`; a right-hand TOC rail is generated at `app.js:221`. |
| 10 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has no header coin badge or AI menu; points are shown inside specific tool UIs, and the local-AI download panel lives inside the AI Marker tool. |
| 11 | 2.1 Navigation and shell |  | MISSING | **Tag: [MISSING]** — new header has no review badge. |
| 12 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/app.js:391–392` highlights tabs/tools by href comparison but does not set `aria-current` (zero matches in `learn/`). |
| 13 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` uses hash routes and mirrors tool state into the hash; no `?open=` aliases, no `?id=` video deep link (`#films` passes empty params). |
| 14 | 2.1 Navigation and shell |  | MISSING | **Tag: [MISSING]** (confirmed absent in new; unknown hashes silently render the board). |
| 15 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/data.js:12–20` has the gz-first loader with plain-JSON fallback and `learn/site/app.js` lazy-loads banks/papers, but there is no nav-intent prefetch and `LearnTools['chapter-sheets'].prefetch()` is never called. |
| 16 | 2.1 Navigation and shell |  | MISSING | **Tag: [MISSING]** — all view scripts are static tags in `learn/index.html:104–129`. |
| 17 | 2.1 Navigation and shell |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 18 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has a different animated start screen with the `town.js` canvas and auto-cycling ideas. |
| 19 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/fonts.css` self-hosts Jost/Source Serif 4/JetBrains Mono (24 `@font-face` rules with local `.woff2`); equivalent coverage, different families, no CDN. |
| 20 | 2.1 Navigation and shell |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has focus styles, ARIA roles/labels, `aria-live`, `sr` class, reduced motion, and **`aria-current="page"` on tool chips in `learn/site/tools.js:128`**; it still has **no skip link and no focus-on-route-change** (`learn/site/app.js:route()` only scrolls). |
| 21 | 2.1 Navigation and shell |  | MISSING | **Tag: [MISSING]** — `learn/index.html` has no equivalent footer. |
| 22 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — `#record` (`learn/site/app.js:360–363`) and `#tool/open=progress` exist, but no overview banner. |
| 23 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — Boss is in the `#tools` catalogue; no home-page banner. |
| 24 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — `learn/` has chapter sheets/sections and Google Docs links in `views/sections.js:22–27`, but no combined overview pack; section 6 doc still missing. |
| 25 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — `#quiz`/`#tool/open=drill` exist but no equivalent home banner. |
| 26 | 2.2 Overview / home page |  | MISSING | **Tag: [MISSING]** — new header has no points badge. |
| 27 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — new header has 7 tool anchors and tabs; no counts, AI menu or utility buttons. |
| 28 | 2.2 Overview / home page |  | PARTIAL | **Tag: [PARTIAL]** — the new start screen **does** render a "Carry on where you stopped" card from `biz.last` (`learn/site/app.js:143–144,154–156`), so continue-where-you-left-off is present in new but still absent in old; the other items are absent in both. |
| 29 | 2.3 Syllabus checklist |  | MISSING | **Tag: [MISSING] in new** — browser test of `#tool/checklist` found **no** watch button at all; `learn/site/tools.js:356–357` loads `syllabus_videos.json` but renders no watch control. |
| 30 | 2.3 Syllabus checklist |  | MISSING | **Tag: [MISSING]** — also absent in new (section/topic-level buttons only; no per-subpoint anchors). |
| 31 | 2.4 Quiz / Drill / Quick quiz / Challenge |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/views/quiz.js:23,1059–1181` has the fixed 60 s challenge timer and tones; drill and quick quiz have no timer. |
| 32 | 2.4 Quiz / Drill / Quick quiz / Challenge |  | MISSING | **Tag: [MISSING]** — no custom timer in new quiz/drill/mocks; only Study Space has one (`learn/site/views/study-space.js:641–662`). |
| 33 | 2.4 Quiz / Drill / Quick quiz / Challenge |  | MISSING | **Tag: [MISSING]** — new routing has no such aliases (function covered by `#quiz`). |
| 34 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice has no verified past-paper mode switch; `learn/site/views/archive.js` has links to specimen papers instead. |
| 35 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new practice has no layout toggle (only mocks do, `learn/site/views/mocks.js:208–230`). |
| 36 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new practice has no timer. |
| 37 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new `biz.written` stores answer + score but only on Mark click; no keystroke autosave and no separate draft key. |
| 38 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new written practice stores only the latest answer/score in `biz.written`; no browsable past-attempt list (mock results exist in `ecbiz_mocks_results` but no in-tool list). |
| 39 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice has mark scheme + model answer in `.wq-scheme`/`<details>` (`practice.js:75–76`), but no AO highlight viewer. |
| 40 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new site has no AO highlight viewer. |
| 41 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new AI Marker tool has Instant mode and "Rules applied" notes (`learn/site/views/ai-marker.js:225–259`), but no per-question lightweight panel. |
| 42 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — no override/BOD UI in new practice. |
| 43 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice has marks/last-mark chips and word counts but no tiered word targets or paragraph audit. |
| 44 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — no command-word help in new practice either (only a data label in a lesson "Try it" block, `learn/site/app.js:194`). |
| 45 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new practice has no flag dialog; `learn/site/tools.js:421` reads `ecbiz_bookmarked_questions` for the progress CSV but no practice bookmark UI exists. |
| 46 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice has section buttons + free-text search, no source/year filter. |
| 47 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice has one question at a time with set navigation, no step/all grid. |
| 48 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — new practice has no layout toggle/sticky panel. |
| 49 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new practice stores `{unit,at,q}` in `biz.pr` but has no timer. |
| 50 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new saves on Mark click to `biz.written`, no keystroke autosave. |
| 51 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — no self-assessment/override in new practice. |
| 52 | 2.5 Paper 1 and Paper 2 practice |  | PARTIAL | **Tag: [PARTIAL]** — new `resultHtml()` shows AO breakdown, strengths/improvements, model answer, but no paragraph audit or isolated-quote critique. |
| 53 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING] — no flag dialog exists in `learn/site/practice.js`; only the Boss tool keeps `ecbiz_question_flags`.** |
| 54 | 2.5 Paper 1 and Paper 2 practice |  | MISSING | **Tag: [MISSING]** — also absent in new practice (no command-word help; formula text only in glossary/sheets/models). |
| 55 | 2.6 Markers (Instant Examiner and local AI) |  | MISSING | **Tag: [MISSING]** — no equivalent lightweight per-question panel in new. |
| 56 | 2.6 Markers (Instant Examiner and local AI) |  | MISSING | **Tag: [MISSING]** — no tier selector in new either; single model "Qwen 3 0.6B, about 650 MB" (`learn/site/views/ai-marker.js:176,188`). |
| 57 | 2.6 Markers (Instant Examiner and local AI) |  | PARTIAL | **Tag: [PARTIAL]** — new UI calls `A.load()` and shows progress; the download/cache implementation lives in the shared `js/views/ai-marker.js` loaded by `learn/site/practice.js:17`, not inside `learn/`. |
| 58 | 2.6 Markers (Instant Examiner and local AI) |  | PARTIAL | **Tag: [PARTIAL] — delegated: `learn/site/practice.js:17` loads the shared `../js/views/ai-marker.js`, which still contains the ONNX path.** |
| 59 | 2.6 Markers (Instant Examiner and local AI) |  | MISSING | **Tag: [MISSING]** — no worker file or `new Worker` anywhere in `learn/` (only CSP `worker-src` permission). |
| 60 | 2.6 Markers (Instant Examiner and local AI) |  | MISSING | **Tag: [MISSING]** — no training assets in `learn/` (no parity gap; build-time only). |
| 61 | 2.7 Mock exams |  | PARTIAL | **Tag: [PARTIAL]** — new also stores `ecbiz_mocks_results` and counts them in progress (`learn/site/views/progress.js:854–855`) but has no in-tool past-results browser. |
| 62 | 2.7 Mock exams |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 63 | 2.8 Lessons, glossary and compare |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/app.js:152–229` has `vBoard`/`vSection`/`vLesson`, but no separate `lessons.js` module; resume via `biz.last`. |
| 64 | 2.8 Lessons, glossary and compare |  | MISSING | **Tag: [MISSING]** — `learn/site/app.js:194` renders only a command-word label (`pr-cmd`); no guidance text was found in `learn/`. |
| 65 | 2.8 Lessons, glossary and compare |  | PARTIAL | **Tag: [IN NEW]** — `learn/site/app.js:171–177` `deckHtml()`/`deckWire()` (mini flip deck, not the same word-drop; **[PARTIAL]** if exact gap-fill required). |
| 66 | 2.8 Lessons, glossary and compare |  | MISSING | **Tag: [MISSING]** — no lesson-specific reset exists in `learn/`; progress history can be cleared via `learn/site/tools.js` progress tool. |
| 67 | 2.8 Lessons, glossary and compare |  | PARTIAL | **Tag: [PARTIAL]** — new lesson cards link to `#films` via `learn/site/app.js:53` (`watch()`), so videos are reachable from lessons (improvement). |
| 68 | 2.8 Lessons, glossary and compare |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/app.js:335–337` has an alphabetically sorted `#terms` list; the tool itself is still data-order. |
| 69 | 2.8 Lessons, glossary and compare |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 70 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** in old; **`[IN NEW]` in the latest new player** — `learn/site/vplayer.js:1176,1233` has a user-facing speed button (`prefs.speed`, `.bv-speed`). |
| 71 | 2.9 Videos |  | PARTIAL | **Tag: [PARTIAL]** — new saves the same fields but also starts at 0; no resume control. |
| 72 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** — also absent in new. |
| 73 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** in old; **`[IN NEW]` in the latest new player** — `learn/site/vplayer.js:1677–1708` implements Fullscreen with a CSS fallback. |
| 74 | 2.9 Videos |  | PARTIAL | **Tag: [PARTIAL]** — the new `#films` view also lists only **25** videos (browser test: 25 watch buttons, zero point-video IDs): `learn/site/app.js:287–290` calls `loadVideos()`, which reads only `videos_manifest.json`; the 61 per-syllabus-point videos are not exposed in the library. |
| 75 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** — no second HTML page or postMessage bridge in `learn/`. |
| 76 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** — no standalone video pages in `learn/`. |
| 77 | 2.9 Videos |  | MISSING | **Tag: [MISSING]** — no equivalents in `learn/`. |
| 78 | 2.9 Videos |  | MISSING | **Tag: [MISSING] — no build tooling exists in `learn/`; build-time only, not a user-facing site feature.** |
| 79 | 2.9 Videos |  | PARTIAL | **Tag: [PARTIAL]** — grouping remains incomplete in new. |
| 80 | 2.9 Videos |  | PARTIAL | **Tag: [PARTIAL]** — new player also uses a dark overlay; no confirmed broken bridge. |
| 81 | 2.10 Boss battle and gamification |  | MISSING | **Tag: [MISSING] — none of the three `.webp` files is referenced anywhere in `learn/`.** |
| 82 | 2.11 Progress / dashboard |  | PARTIAL | **Tag: [PARTIAL]** — new has CSV export embedded in progress and checklist but no standalone export view. |
| 83 | 2.11 Progress / dashboard |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 84 | 2.11 Progress / dashboard |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/views/progress.js:978–990` uses the same behaviour as old (`learn/site/tools.js:285`). |
| 85 | 2.11 Progress / dashboard |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 86 | 2.11 Progress / dashboard |  | MISSING | **Tag: [MISSING]** — no aliases or profile fields in `learn/`. |
| 87 | 2.11 Progress / dashboard |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 88 | 2.12 Study tools in misc.js and extras.js |  | MISSING | **Tag: [MISSING]** — also absent in new (formula text in glossary/sheets/models only; no parity gap). |
| 89 | 2.12 Study tools in misc.js and extras.js |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/views/archive.js` + `views/sections.js` carry the PDFs/portals/Google Docs, but there is no dedicated "Sources" view. |
| 90 | 2.12 Study tools in misc.js and extras.js |  | PARTIAL | **Tag: [PARTIAL]** — `learn/index.html:67–73` has explanatory `<details>` on the start screen; no help view. |
| 91 | 2.12 Study tools in misc.js and extras.js |  | PARTIAL | **Tag: [PARTIAL]** — embedded CSV only; no standalone view. |
| 92 | 2.12 Study tools in misc.js and extras.js |  | PARTIAL | **Tag: [PARTIAL]** — `learn/site/views/sections.js:22–27,341` has the same 1–5 links; section 6 still missing. |
| 93 | 2.12 Study tools in misc.js and extras.js |  | MISSING | **Tag: [MISSING]** — no dual/shadowed deck in new. |
| 94 | 2.16 Other |  | PARTIAL | **Tag: [PARTIAL]** — new uses `FreshPoints.earn("Business",…)` with different claim tokens (`mock:<id>:<date>` in `tools.js:749`, `biz-lesson:<id>` in `app.js`, `achievement:<id>` in achievements). |
| 95 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — also absent in new (no parity gap). |
| 96 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — no parity gap. |
| 97 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — no parity gap. |
| 98 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — no parity gap. |
| 99 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — no parity gap. |
| 100 | 2.16 Other |  | PARTIAL | **Tag: [PARTIAL]** — functionally equivalent, not same UX; note `fresh-embed.js:34` now redirects unframed old entry pages to `learn/`, so the old app is reachable only inside a same-origin iframe. |
| 101 | 2.16 Other |  | PARTIAL | **Tag: [PARTIAL]** — new `LearnTools.videos.open()` with `#films` fallback. |
| 102 | 2.16 Other |  | MISSING | **Tag: [MISSING]** — no accounts in new. |
## Prioritised gaps (most user-visible first)

**P0 — core study workflow**
1. Practice **layout toggle + sticky case panel** — restore the stacked/columns picker and sticky case panel in `learn/site/practice.js` (browser test: none present).
2. Practice **timers** — restore the old P1 per-part count-up and P2 count-up (none in new practice).
3. **Keystroke draft autosave/restore** — new saves only on "Mark" into `biz.written`; restore per-question draft autosave.
4. **Past-attempt submission history** — add a browsable viewer for `ecbiz_submissions` / `ecbiz_p2_submissions` with the old answer and examiner notes.
5. **Access to the 61 per-syllabus-point videos** — the new `#films` lists only 25 and its checklist has no watch button; restore a watch control and list entry for all 86 videos.
6. **Command-word help in practice** — the new app renders only a label (`app.js:194`); surface the old Lessons guidance.
7. **AO live highlighter + paragraph audit** — restore AO chips and isolated-quote/duplicate auditing.
8. **Self-assessment / override / BOD** — restore score grid, preset reasons, "Reset AI" and "Remove saved mark".
9. **Verified past-paper mode** — restore the 189 verified questions, 20+11 cases and official PDF links in practice.
10. **Custom timer outside Study Space; video resume-from-position** — both still missing.

**P1 — content and navigation**
11. Header **GIS Points badge + Review-count badge** — absent in the new header.
12. Syllabus/Resources **dropdowns and mobile drawer** — absent; the new header has only tool anchors/tabs.
13. **404 / not-found view** — unknown hashes silently render the board.
14. **video.html embed bridge + 61 standalone video pages** — no equivalent.
15. **Overview revision pack** — no combined chapter-summary / diagram / consolidation-card pack on the start screen.
16. **Section 6 consolidation document** — still "coming soon" in both builds.
17. Dedicated **sources / help / export** views — replaced by archive cards, start-screen `<details>` and embedded CSV.
18. Footer — "Built by Jayden Tan · 11G" with progress/privacy links is absent.
19. Query-string deep links and legacy aliases — new routing is hash-only.
20. Nav-intent prefetch — gz-first loading exists, hover/focus warming does not.

**P2 — lower visibility / engineering**
21. Model tier selector / worker-backed ONNX path — no tier picker or worker in `learn/` (delegated to shared engine).
22. Paper 1 lightweight per-question examiner — had no rendered button in old; low value.
23. Practice flag-issue dialog — absent (Boss keeps `ecbiz_question_flags` only).
24. Glossary A–Z index — `#terms` sorts alphabetically but the glossary tool is data-order.
25. Lesson word-drop gap-fill — new lessons use a mini flip deck instead.
26. Shadowed flashcards fallback — dead in normal old load order; low value.
27. Build-time artifacts — no new consumer; not user-facing.

## No parity gap (absent in old *and* new)

Service worker/PWA; analytics; notifications; i18n; admin/teacher/parent modes; data import; time-series charts; global shortcut overlay; easter eggs; dedicated formulas sheet; saved comparisons/export/print in Compare; account sign-in (removed in git history); legacy keys/events; training assets and video pipeline tools. **Speed control and fullscreen** were absent in old but are present in the latest new `learn/site/vplayer.js` (browser-verified).

## Known issues observed (browser- and code-verified)

1. **"Watch concept video" is a silent no-op on a cold checklist visit** — browser test: `ECBizVideo` undefined, overlay count 0 after click; all 61 IDs exist in `syllabus_videos.json`. After opening the Videos module first, the same button opens the player (overlay + canvas verified). No `ensureView('videos')` fallback; errors swallowed.
2. **New site has no watch button and lists only 25 videos** — browser tests: `#films` shows 25 watch buttons and zero `VID_Ux_xxNN` IDs; `#tool/checklist` has no watch control. `LearnTools.videos` can merge both sets but `#films` uses `app.js::loadVideos()` (manifest only), so the 61 point videos are unreachable from the UI.
3. **`video.html?id=` fails for 61 of 86 videos** — only the 25 legacy IDs are in `state.byId`.
4. **Paper 1 section loading fails without gzip** — fallback looks for `data/paper1.sections/paper1-section-N.json`, but files are `section-N.json`.
5. **Old video sets are disjoint** — library lists 25 legacy films, checklist opens 61 point videos; `dev/integrator_merge.js` never applied; 61 standalone pages are orphaned and their audio URLs have no folder, so they fall back to speech synthesis.
6. **`challenge` / `quick-quiz` cold-load aliases** — load only `quiz.js`; aliases live in `extras.js`, so direct visits fall back to Overview.
7. **Exam layout toggle actually works in old** — browser test: computed columns changed from `1091.6px` to `502.2px + 571.0px` and `ecbiz_exam_layout` persisted; older parity docs calling it OPEN are stale. No sticky P1 panel; collapse ≤48rem; new mocks (`mocks.js:559`) and `tools.js` hide layout during the active exam.
8. **Dark video overlay is intentional** — browser test confirmed the canvas is visible; `video.html` posts `fresh-video-closed` but no listener exists in `subjects/business` (host-modal case not exercised).
9. **Mock "Resume exam" is broken** — browser test: typed `RESUME_TEST_MARKER_7744` into `P1_U2_SET_176-a`; reload + "Resume exam" produced a different case (`P1_SET_1979`) with an empty textarea. Navigating away and back without the picker did restore it. New `learn/site/views/mocks.js:1456` has the same `createExam(id)` pattern.
10. **Confetti verified** — first lesson rating wrote `ecbiz_interactive_lessons_progress_v1` and created 70 pieces.
11. **Dead handlers in Paper 1** — per-question "Examiner" panel, AO/model toggles, `save-mark`, `open-ai-marker`.
12. **Checklist has no notes UI** — CSV `Note` column always empty; `ecbiz_syllabus_notes_v1` has no reader/writer.
13. **Counts/copy drift** — "255 syllabus statements" vs 254 actual; 28 vs 29 topics; checklist 100/60/20 vs Progress 100/50/0 weights.
14. **New site was briefly unrunnable** — unresolved merge-conflict markers in `learn/index.html`, `learn/site/app.js`, `learn/site/biz.css` produced `SyntaxError: Unexpected token '<<'`. Concurrent commits (`6268dd9`, `fa76253`) resolved them; the final browser test loaded the new site with no console errors.
15. **Old entry pages redirect to the new site** — `subjects/fresh-embed.js:34` redirects unframed workspace pages to `business/learn/…`; `subjects/business.html` meta-refreshes there. The old-site browser test used a same-origin iframe.
16. **Concurrent changes during this inventory** — `learn/site/tools.js`, `vplayer.js`, `tools.css`, `vplayer.css` appeared and `app.js`/`biz.css`/`data.js` were modified, then committed, while writing. Parity reflects the final state.
17. Stale AI wording, vestigial `EC.aiCacheKey()`, malformed Google Fonts axis, shadowed `extras.js` flashcards, section 6 doc "coming soon".
18. **Git state** — the two new `.md` files plus pre-existing/concurrent staged changes; two root-level files (`gis-points.js`, `subjects/fresh-embed.js`) were already staged and were not touched. Nothing was committed.