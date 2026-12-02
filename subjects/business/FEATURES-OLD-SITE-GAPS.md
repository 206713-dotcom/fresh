# EcBiz Business — definitive feature differences (OLD vs NEW `learn/`), POST-RUN UPDATE

## POST-PARITY RUN STATUS (final, 2026-11-29)

Full-parity run complete: every still-open gap G1–G23 was re-verified in code and a served browser, then ported where possible. Commits: `9d2572d`, `1e965ce`, `c31d840`, `05d034d`, `5bf4b33`, `715fecf`, `47d8690`. Test suite: **166 tests / 166 pass / 0 fail** across 33 files. The legacy per-gap statuses elsewhere in this document are superseded by the table below.

| Gap | Verdict | Implementation / test |
|---|---|---|
| G1 Official past-papers mode in practice | PORTED | `learn/site/pastpapers-mode.js`, `tests/parity-g1.test.mjs` |
| G2 `biz:history-change` dispatch | PORTED | `learn/site/events.js` + `history.js`, `tests/parity-g2.test.mjs` |
| G3 Canvas boss battle | PORTED | `learn/site/boss-canvas.js`, `tests/parity-g3.test.mjs` |
| G4 Theme shop + avatar studio | PORTED | `learn/site/theme-shop.js`, `avatar-studio.js`, `tests/parity-g4.test.mjs` |
| G5 Video resume + Next/Prev | PORTED | `learn/site/video-resume.js` + `vplayer.js`, `tests/parity-g5.test.mjs` |
| G6 Inline checklist video | PORTED | `learn/site/checklist-video.js`, `tests/parity-g6.test.mjs` |
| G7 Flag / bookmark | PORTED | `learn/site/flag-bookmark.js`, `tests/parity-g7.test.mjs` |
| G8 `#video/<id>` + `?id=` bridge | PORTED | `learn/site/video-bridge.js`, `tests/parity-g8.test.mjs` |
| G9 Feedback form link | PORTED | `learn/site/feedback-link.js`, `tests/parity-g9.test.mjs` |
| G10 Export / Sources / Help views | PORTED | `learn/site/info-pages.js`, `tests/parity-g10.test.mjs` |
| G11 In-app deep links / aliases | PORTED | `learn/site/deep-links.js`, `tests/parity-g11.test.mjs` |
| G12 gz-first boot + intent prefetch | PORTED | `learn/site/boot-loader.js`, `tests/parity-g12.test.mjs` |
| G13 Layout preference migration | PORTED | `learn/site/storage-bridge.js`, `tests/parity-g13.test.mjs` |
| G14 Overview banners / counters | PORTED | `learn/site/home-banners.js`, `tests/parity-g14.test.mjs` |
| G15 Per-subpoint checklist links | NO GAP (absent in both) | — |
| G16 Quiz alias routes | PORTED | `learn/site/quiz-aliases.js`, `tests/parity-g16.test.mjs` |
| G17 Examiner panel | PORTED | `learn/site/examiner-panel.js`, `tests/parity-g17.test.mjs` |
| G18 Lesson gap-fill / reset / A–Z | PORTED | `learn/site/lesson-extras.js`, `tests/parity-g18.test.mjs` |
| G19 Progress importer / charts | NO GAP (absent in both) | — |
| G20 Formulas / saved comparisons | NO GAP (absent in both) | — |
| G21 Old Videos tab shows 86 | PORTED (only allowed old-file edit) | `js/views/videos.js`, `tests/parity-g21.test.mjs` |
| G22 Dormant marker stale token | ALREADY FIXED (report only) | `learn/site/views/ai-marker.js` already `?v=fresh-4` |
| G23 Dialog Escape keys + command coach | PORTED | `learn/site/dialog-keys.js`, `command-coach.js`, `tests/parity-g23.test.mjs` |

Still open / not at parity: H3 flashcards crash in `subjects/fresh-cards.js` (site-wide, explicitly out of scope); L1 junk files and duplicate ids in a dev draft (left untouched per rules); one wrong figure in `data/videos_manifest.json` recap explanation (data read-only — reported in final report); 19 dormant `learn/site/views/*.js` mirrors remain unloaded (report only).

Generated from `FEATURES-OLD-SITE.md` after resolving every earlier `[GUESS]` in code and in the browser, then **updated by the Phase 5 inventory editor** to describe the state after master phases 1–4 and the parallel port/bug-fix run. Base evidence is retained; no guesses remain. Inventory only — the editor changed no source file and made no commit.

**Parity tags:** `[IN NEW]` confirmed present in the live new site · `[MISSING]` confirmed absent · `[PARTIAL]` present but incomplete · `[FIXED]` restored/changed in this run · `(unverified)` = not exercised at runtime after the fix.

**Live wiring note:** `learn/index.html:108–119` loads `sheets, town, models, practice, history, marking-view, pastpapers, chrome, vplayer, tools, fresh-cards, app`. `learn/site/views/*.js` are dormant mirrors (no script tag/loader) and are **not** proof of live parity; live implementations are `app.js`, `tools.js`, `practice.js`, `sheets.js`, `vplayer.js`, `chrome.js`, `history.js`, `marking-view.js`, `pastpapers.js`.

---

## FIXED in this run (commits `a6d5ad3`, `29fb868`, `86a454d`, `a56b2b8`, `06f636f`, `b735748`, `52a3b5c`)

| # | Feature | Status | Evidence / effect |
|---:|---|---|---|
| F1 | Local-AI visible failure | **[FIXED]** | Engine `js/views/ai-marker.js`: `lastMarkFailure`, `tagLocalAiNote` → `result.localAiNote`, `MARK_TOTAL_MS=300000`, 2 s retries with fresh `cache.match`, banner "up to 5 minutes". Exact line `Marked by the Instant Examiner — local AI: <reason>` in old `paper1.js`, `paper2.js`, `mocks.js` and live `practice.js`, `tools.js` (and dormant `views/ai-marker.js`). Live practice loads engine with `?v=fresh-3`. |
| F2 | Cold-visit "Watch concept video" (old checklist) | **[FIXED]** old | `js/views/checklist.js` now calls `EC.loadViewScript("videos")` before `ECBizVideo.openObject`; empty catch replaced by `console.error` + visible `alert`. All 61 point ids validated. New site still **[PARTIAL]** (`▶ Video` chip → `#films`, no per-point embedded player). |
| F3 | Hidden overlay/quiz CSS leak | **[FIXED]** | Both `ensureStyles()` blocks in `js/views/videos.js`: `.ecv-overlay [hidden]{display:none!important}`, `.ecv-quiz[hidden]{display:none}`. |
| F4 | Video groups / 86 films | **[FIXED]** | Live `app.js loadVideos()` merges 25+61=86, counts computed, `vFilms()` groups by unit with "Syllabus point videos" subheadings, `lessonVideos()` prefix match, `vplayer.js` caption gate + speed/fullscreen; `video.html` + `video-id-resolver.js` resolve exact / chapter-code / short ids for all 61. 0 broken references (P6-VIDEO-IDS). |
| F5 | Mock resume data loss | **[FIXED]** | `js/views/mocks.js` `exam.src={secs,picks}` + `buildFromPicks()` exact rebuild; `tests/mock-resume.test.mjs` 8/8 pass across five formats plus legacy/missing-pick cases. |
| F6 | Split layout + timers + draft autosave (new practice) | **[FIXED]** new / **[PARTIAL]** parity | `practice.js`: Stacked/Split (`biz.practice_layout`), sticky case (`practice.css`), per-card count-up timers, 300 ms `biz.drafts` autosave restored on reload and cleared on Mark. Divergence: raw `biz.*` key and `stacked|split` values — no inheritance from `ecbiz_exam_layout`. |
| F7 | History recording | **[PARTIAL]** | `history.js` loaded; `BizHistory.add()` writes append-only `biz.history` (cap 500) with non-mutating overrides; viewer (`render`) and self-assessment (`renderOverride`/`wireOverride`) still have **no live caller**. |
| F8 | Verified past papers | **[FIXED]** as route | `pastpapers.js` mounted at `#pastpapers` / `#tool/pastpapers` (`app.js vPastPapers()`): 189 questions, 20 P1 + 11 P2 case sets, 189/189 case-key resolution, official PDF links (17 sampled 200). No mode switch *inside* `#practice`. |
| F9 | Header chrome, badges, drawer, footer | **[FIXED]** | `BizChrome.mount()` + `renderFooter()` called in `app.js` boot: GIS/review badges, Syllabus/Resources/AI/Theme dropdowns, mobile drawer, "Built by the EcBiz developer" footer. Theme menu is remapped to `#tool/focus` (no live site theme shop). |
| F10 | 404 view | **[FIXED]** | `learn/404.html` added; `app.js v404()` inlines the hero for unknown hashes and bad tool names. |
| F11 | Command-word help / AO highlighter / paragraph audit | **[FIXED]** (live, opted-in) | `marking-view.js` wired in `practice.js`: `helpChip()` on question cards, `wireAoChips()` AO1–AO4 chips (off by default), `auditHtml()` in results. |
| F12 | Phase 4 section mapping | **[IN NEW]** | All 61 syllabus video codes resolve to syllabus points and a lesson via `syllabusCodes`; 0 unmapped. Use `syllabusCodes`, not lesson ids (`syllabus-sections.json` has pre-2027 titles). |

---

## Prioritised gaps that REMAIN (most user-visible first)

**P0 — functional / core workflow**

1. **[OPEN — High]** Old-workspace local-AI opt-in dead on a fresh practice entry: `EC.ai`/`EC.autoMark` undefined because `ai-marker.js` is lazy-loaded only for the `ai-marker` view; `enable-local-ai`, `#aiLoadBtn` and `#mobileAiLoad` all early-return (`js/app.js loadLocalEngine()`). Impact limited to framed/legacy users (direct entry redirects to `learn/`). Fix: load marker on practice mount or first opt-in click. `(unverified after run — no source fix landed)`
2. **[PARTIAL]** History viewer + self-assessment/BOD UI unmounted: `biz.history` is recorded, but no browsable per-question attempt list and no override card. Nothing dispatches `biz:history-change`, so the chrome review badge does not refresh after a mark.
3. **[PARTIAL]** No "Official Past Papers" mode switch inside the main P1 practice UI — verified papers are reachable only via `#tool/pastpapers` / `#pastpapers`.
4. **[MISSING]** Live boss battle is a turn-based DOM fight in `tools.js`: no Canvas arena, jetpack, armour/character shop or revive trial (those exist only in the dormant `views/boss.js`).
5. **[MISSING]** Live site theme shop and avatar studio absent (dormant `views/themes.js` / `views/avatar.js`; chrome theme menu lands on `#tool/focus`).
6. **[PARTIAL]** Video resume position is recorded (`ecbiz_video_progress`) but playback always starts at 0 in both layers; no next/previous video navigation.
7. **[PARTIAL]** New checklist still has no embedded per-point concept-video player; old cold-click fix landed but new site links out to `#films`.
8. **[MISSING]** Practice flag-issue dialog and bookmark UI absent in new practice (`ecbiz_bookmarked_questions` is CSV-read only in `tools.js`).
9. **[MISSING]** `video.html` postMessage bridge and 61 standalone `videos/*.html` pages have no equivalent inside the new SPA; 404 is now fixed.
10. **[MISSING]** No feedback/bug link anywhere in `learn/` (old Google Form was in header/drawer); the FEATURES doc's earlier `[IN NEW]` claim was stale.

**P1 — content, navigation, engineering**

11. **[PARTIAL]** Standalone CSV exporter (`?open=export`) and dedicated Sources/Help views absent; CSV export is embedded in progress/checklist only.
12. **[PARTIAL]** Section 6 consolidation Google Doc still "coming soon" in both builds; the five 1–5 docs return 401 in this environment `(unverified access)`.
13. **[PARTIAL]** Query-string deep links (`?open=`, `?tab=`, `?id=`) and legacy aliases (`signin`/`signup`/`dashboard`) absent from hash-only routing; `tools.js` maps `dashboard → progress` only.
14. **[PARTIAL]** Nav-intent prefetch (hover/focus warming) and view-script lazy loading absent in `learn/`; gz-first data loading exists but boot fetches ~528 KB raw JSON where 135 KB gz exists.
15. **[PARTIAL]** Old section-bank plain fallback is broken: `data/paper1.sections/paper1-section-N.json` does not exist (files are `section-N.json`); only the full-bank fallback masks it (`P6-B.md`).
16. **[MISSING]** Camera/print/export extras: no formulas sheet, saved comparisons/export/print in Compare, data import, time-series charts, global shortcut help — absent in old *and* new (no parity gap).
17. **[PARTIAL]** Storage scheme split: raw `biz.*` vs `ecbiz_*`; layout preference does not carry from mocks (`ecbiz_exam_layout`) to practice (`biz.practice_layout`).
18. **[PARTIAL]** Marking strictness gaps (case-copy credit, level recommendation discarded, `k_score>=1` force-credit) — an **uncommitted** fix was in flight at sign-off; not counted as fixed.
19. **[MISSING]** Stale cache token in dormant `views/ai-marker.js` (`fresh-1`); no runtime impact (unloaded). Live refs bumped (`fresh-3`, `vplayer/tools=biz-11`, `chrome=biz-2`, `video.html=46`, `practice.css=biz-10`).
20. **[PARTIAL]** Test suite red: 19 tests, 16 pass, 3 fail (2 harness `fake local model should load`, 1 stale `video-sync` regex). No fix assigned.

---

## Known issues observed (browser-, code-, data- and test-verified)

1. **Mock resume was broken** — browser test: typed `RESUME_TEST_MARKER_7744` into `P1_U2_SET_176-a`; reload + "Resume exam" gave `P1_SET_1979` with empty textarea. **FIXED** in `js/views/mocks.js` with `picks` (8/8 tests); post-fix browser re-test not run `(unverified)`.
2. **Concept-video button was a silent no-op on cold visit** — `ECBizVideo` undefined, 0 overlays after click; works after loading the Videos module. **FIXED** (loads videos script + alert). `(unverified after fix)`
3. **Only 25 of 86 videos were reachable** — old library listed 25 while checklist opened 61; new `#films` pre-fix had 25 cards and zero point ids. **FIXED** live (86 merged, grouped); CC is now hidden for the 61 videos with no caption file. `(unverified in browser)`
4. **`video.html?id=` failed for 61 of 86 videos** — **FIXED** with `video-id-resolver.js` (exact / chapter code / short). Precedence: manifest wins for short `VID_U1_01`; use exact id or `1.1.1` to force a point video. Node-tested 15/15 forms; browser not run `(unverified)`.
5. **Paper 1 section loading fails without gzip** — fallback looks for `data/paper1.sections/paper1-section-N.json` but files are `section-N.json`; learn site unaffected. Still open.
6. **Old video sets disjoint** — 25 library films vs 61 checklist point videos; `dev/integrator_merge.js` never applied; 61 standalone pages orphaned with audio URLs pointing at a non-existent `videos/audio/` folder → TTS fallback. Live library now merges both; standalone pages still orphaned.
7. **`challenge` / `quick-quiz` cold-load aliases** — only `quiz.js` loads, aliases live in `extras.js`, so direct visits fall back to Overview. Still open (code-verified, runtime not exercised).
8. **Paper 1 layout toggle actually works in old** — measured 1091.6px → 502.2px + 571.0px and `ecbiz_exam_layout` persisted. Older parity docs calling it OPEN are stale. New practice has its own toggle/persistence.
9. **Dark video overlay is intentional** — canvas visible in browser; `video.html` posts `fresh-video-closed` but no listener exists in `subjects/business` (host modal case not exercised) `(unverified)`.
10. **Confetti verified** — first lesson rating wrote `ecbiz_interactive_lessons_progress_v1` and created 70 pieces (pre-fix observation).
11. **Dead handlers in old Paper 1** — per-question "Examiner" panel, AO/model toggles, `save-mark`, `open-ai-marker`. No rendered button.
12. **Checklist has no notes UI** — CSV `Note` column always empty; `ecbiz_syllabus_notes_v1` has no reader/writer.
13. **Counts/copy drift** — "255 syllabus statements" vs 254 actual; 28 vs 29 topics; checklist 100/60/20 vs Progress 100/50/0 weights.
14. **New site was briefly unrunnable** — unresolved merge-conflict markers in `learn/index.html`, `app.js`, `biz.css` produced `SyntaxError: Unexpected token '<<'`. Resolved by `6268dd9`/`fa76253`; smoke test loaded cleanly.
15. **Old entry pages redirect to the new site** — `subjects/fresh-embed.js:34` redirects unframed pages to `business/learn/…`; `subjects/business.html` meta-refreshes there. Old-site tests used a same-origin iframe.
16. **Concurrent edits during inventory** — notes were written while agents changed `learn/site/*.js`, `js/views/ai-marker.js`, and cache tokens; parity reflects the final state read at sign-off. Some earlier scratch notes ("modules unwired", "only 25 films") were superseded.
17. **Cache-bust drift** — `P6-VERSIONS.md` raised 8 flags; at sign-off live refs were bumped (`fresh-3`, `biz-11`, `biz-2`, `46`, `biz-10`, `resume1`), dormant `views/ai-marker.js` still `fresh-1`, and `js/app.js` still has two paper1 tokens (`ecbizfix3` vs `aimark2`).
18. **External links** — 17/17 sampled official PDF URLs OK (200); Cambridge 403 was a bot-UA artifact; Google Docs 401 (auth-gated) and Quizlet 403 (bot-blocked) cannot be confirmed `(unverified)`. Four other URLs (malformed Google Fonts, three Google Sounds `.ogg`) returned 400/404 — open.
19. **Data integrity passes** — 31 root JSON + 12 banks + 61 fragments + 43 gz all parse; 43/43 gz item counts match; 39/43 byte-identical (4 differ only in whitespace/number formatting); 86/86 video ids and 825/825 clips exist; 189/189 verified questions resolve to cases; 0 duplicate ids.
20. **Tests** — `node --test` in `subjects/business/tests`: 19 tests, 16 pass, 3 fail (harness/regex, not engine logic). `package.json` has no `test` script.

---

## No parity gap (absent in old *and* new)

Service worker/PWA/offline shell; analytics; notifications; i18n/admin/teacher/parent modes; data import; time-series charts; global shortcut overlay; easter eggs; dedicated formulas sheet; saved comparisons/export/print in Compare; account sign-in (removed in git history); legacy keys/events; training assets and video pipeline tools. **Speed control and fullscreen** were absent in old but are present in `learn/site/vplayer.js`; **layout toggle, timers and draft autosave** were old-only but are now restored in new practice.

## Unverified at sign-off

- No post-fix browser click-through (`P6-A`, `P6-C`, `P6-E` are pending) and no 360–1440px viewport pass.
- Post-fix local-AI failure line in a fresh context with empty localStorage (P1-LEARN-FAIL Steps A–D).
- New chrome/pastpapers/404 UI rendering, 61-point video overlay/audio/postMessage handshake, and mock resume after the fix.
- In-flight, uncommitted marker strictness/accuracy edits (`js/views/ai-marker.js`, `learn/site/practice.js`; +235/+248 lines) and the new `business-marker-copy-calibration.test.mjs`.
- Host iframe modal case for `fresh-video-closed`; Google Docs/Quizlet accessibility.

---

## Appendix A — raw generated diff rows (pre-fix inventory, retained as evidence)

These rows were generated before the post-run fixes; statuses above supersede them.

| # | Area | Status | What differs / what would need restoring (pre-fix snapshot) |
|---:|---|---|---|
| 1–6 | Step 1 routing | PARTIAL/MISSING | hash routes vs `?open=`; no sign-in aliases; no alias table; static view scripts; cold `challenge`/`quick-quiz`; `ECViews` absent |
| 7–21 | 2.1 Navigation/shell | PARTIAL/MISSING | no Syllabus/Resources dropdowns, mobile drawer, header coin/AI menu, review badge, `aria-current`, `?id=` video deep link, 404, nav prefetch, view-script prefetch, footer; different fonts/start screen |
| 22–28 | 2.2 Overview | PARTIAL/MISSING | no progress/boss/MCQ banners, no section pack, no points badge, no utility counts; new-only "Carry on where you stopped" |
| 29–30 | 2.3 Checklist | MISSING | no watch button in new; no per-subpoint lesson/quiz/paper links |
| 31–33 | 2.4 Quiz | PARTIAL/MISSING | drill/quick-quiz untimed; custom timer only in focus; no alias routes |
| 34–54 | 2.5 Practice | PARTIAL/MISSING | no verified mode/layout/timer/keystroke drafts/submission history, no AO highlighter, per-question examiner, BOD/override, word tiers, command-word help, flag dialog, self-assessment, paragraph audit, formula help |
| 55–60 | 2.6 Markers | PARTIAL/MISSING | no lightweight examiner panel, tier selector, worker, training assets; engine delegated |
| 61–62 | 2.7 Mocks | PARTIAL/MISSING | no in-tool history list (now fixed); no points (no gap) |
| 63–69 | 2.8 Lessons/glossary/compare | PARTIAL/MISSING | no separate lessons module, command-word guidance, word-drop gap-fill, lesson reset, A–Z sorting; no saved comparisons (no gap) |
| 70–80 | 2.9 Videos | PARTIAL/MISSING | speed/fullscreen now IN NEW; resume position, next/prev, 61-item library (now fixed), video.html bridge, standalone pages, dev pages, pipeline, grouping (now fixed), dark overlay |
| 81 | 2.10 Boss | MISSING | three `.webp` artworks unreferenced |
| 82–87 | 2.11 Progress | PARTIAL/MISSING | standalone exporter, import, charts, sign-in aliases, goals/fields |
| 88–93 | 2.12 Study tools | PARTIAL/MISSING | formulas sheet, sources/help/export views, section 6 doc, shadowed flashcards |
| 94–101 | 2.16 Other | PARTIAL/MISSING | claim tokens, absent-in-both items, overlays vs routes, `ECBizVideo` API |
| 102 | Removed in history | MISSING | no accounts in new |

## Git state at sign-off

`git status --short` (portable git) shows the inventory editor changed **only** `subjects/business/FEATURES-OLD-SITE.md` and `subjects/business/FEATURES-OLD-SITE-GAPS.md`. Other agents' concurrent changes in the working tree are reported but were not touched. Nothing was committed or pushed by the editor.
