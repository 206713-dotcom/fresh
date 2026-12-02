# EcBiz Business — OLD site feature inventory

**Purpose:** catalogue every feature of the *old* Business website so the new site (`subjects/business/learn/`) can be checked against it. The base inventory below is unchanged evidence from the first pass; a **POST-RUN UPDATE** section immediately after the parity tags records what master phases 1–4 and the parallel port/bug-fix run restored or changed afterwards. Inventory/parity only — no source file was edited by the inventory editor.

**Layer labels used in every bullet**
- **old A** = current static workspace: `Business.html`, `index.html`, `legacy.html`, `video.html`, `full-script.html`, `voice-samples.html`, `404.html`, `style.css`, `site.css`, `js/core.js`, `js/app.js`, `js/fast-load.js`, `js/views/*.js`, `data/`, `assets/`, `videos/`, `templates/`, `tools/`, `training/`.
- **old B** = saved original React build: `assets/main-x5NJ3Ik5.js`, `assets/main-DYmWcJS5.css`, `assets/qwen.worker-DDKTZ4eK.js`, entry `legacy.html`.
- **both** = confirmed in both layers.

**Parity tags**
- `[IN NEW]` — confirmed present in `learn/` (file/function cited).
- `[MISSING]` — confirmed absent after searching `learn/` (sometimes also absent in the old site — called out explicitly).
- `[PARTIAL]` — present but something is missing (stated).
- No `[GUESS]` tags remain: every earlier guess was resolved in code or in the browser. (One historical `[GUESS]` is retained verbatim in §2.15 as evidence; it was resolved as "no rendered control in new practice".)
- `[FIXED]` — added in the post-run update: the feature was restored/changed during master phases 1–4 / the parallel port and audit-bug run.

`(unverified)` is retained only where a runtime case was genuinely not exercised (e.g. a host iframe modal, a post-fix local-AI result, an external auth-gated link). The old site **was executed in a browser** over HTTP inside a same-origin iframe during the original inventory. The merge-conflict markers that once made `learn/index.html`/`learn/site/app.js` fail to parse were resolved in concurrent commits (`6268dd9`, `fa76253`) and a new-site smoke test then loaded the page with no console errors. Most post-run parity claims are **code/data-verified, not post-fix browser-verified** — the Phase 6 click-through/viewport notes (`P6-A/C/E`) were still pending. Older docs were used only as leads.

---

## POST-RUN UPDATE — state after master phases 1–4 + parallel port/bug fixes

Evidence: `.run-notes/M5-INV-1-4.md`, `M5-INV-5-8.md`, `M5-INV-9-12.md`, `M5-INV-13-16.md`, `M5-REACT.md`, `MERGE.md`, `P1-*`, `B-FILMS.md`, `B-MOCK-RESUME.md`, `P-*`/`PF-*`, `M4-*`, `P6-*`. Commits observed: `a6d5ad3` (phase 1, local AI), `29fb868` (phase 2, concept video + overlay), `86a454d` (feature port), `a56b2b8` (mock resume), `06f636f` (wire modules), `b735748` + `52a3b5c` (routing/86-video/chrome fixes). Tags below supersede stale tags in the base inventory; the old bullets are kept as evidence.

**Live wiring (read before citing old section numbers):** `learn/index.html:108–119` loads `sheets, town, models, practice, history, marking-view, pastpapers, chrome, vplayer, tools, fresh-cards, app`. `learn/site/views/*.js` are **dormant mirrors** (no `<script>` tag, no loader) except as noted; live parity comes from `app.js`, `tools.js`, `practice.js`, `sheets.js`, `vplayer.js`, `chrome.js`, `history.js`, `marking-view.js`, `pastpapers.js`.

| # | Feature / base section | Post-run status | Evidence (file : name) |
|---:|---|---|---|
| 1 | Local-AI visible failure (§2.6, §2.5) | **[FIXED]** | Engine `js/views/ai-marker.js`: `lastMarkFailure`, `tagLocalAiNote` → `result.localAiNote`, `MARK_TOTAL_MS=300000`, 2 s retries with fresh `cache.match`, banner "up to 5 minutes". Exact line `Marked by the Instant Examiner — local AI: <reason>` added to old `paper1.js` (`localAiNoteHtml`), `paper2.js` (`localAiFallbackNote`), `mocks.js` (`localAiReason`/`isLocalAiFallback`), live `learn/site/practice.js` (`resultHtml`), `learn/site/tools.js` (`localFailNote`), and dormant `views/ai-marker.js`. |
| 2 | Concept-video button, cold visit (§2.3) | **[FIXED]** in old workspace | `js/views/checklist.js` handler now `EC.loadViewScript("videos")` before `ECBizVideo.openObject`; empty catch replaced with `console.error` + visible `alert`. All 61 derived IDs match `syllabus_videos.json`. Live new checklist exposes a `▶ Video` chip linking to `#films` — **[PARTIAL]** (no embedded per-point player). |
| 3 | Video overlay / hidden CSS (§2.9) | **[FIXED]** | `js/views/videos.js` both `ensureStyles()` blocks: `.ecv-overlay [hidden]{display:none!important}`, `.ecv-quiz[hidden]{display:none}`. Dark canvas is by design; no dimming rule found. |
| 4 | Video groups / 86 films (§2.9) | **[FIXED]** | `learn/site/app.js` `loadVideos()` merges 25+61=86, `paintVideoCounts()` computes counts, `vFilms()` groups per unit with a "Syllabus point videos" subheading, `lessonVideos()` prefix-matches 3-level codes; `vplayer.js` merges both catalogues, CC gated by captions index; speed + fullscreen controls live. `video.html` + `video-id-resolver.js` resolve exact / chapter-code / short ids for all 61 point videos (Node-verified 61/61; browser not run). |
| 5 | Mock resume (§2.7) | **[FIXED]** | `js/views/mocks.js` `exam.src={secs,picks}`, `buildFromPicks()`, exact rebuild with legacy/missing-pick fallbacks; `tests/mock-resume.test.mjs` 8/8 pass. Live `tools.js` already used `bt:{secs,picks}`. |
| 6 | Split layout, old + new practice (§2.5) | **[FIXED]** (new) / **[PARTIAL]** (parity) | Old P1/P2 `ecbiz_exam_layout` toggle was already working (browser-measured 1→2 columns); new practice `BizPractice` adds stacked/split (`biz.practice_layout`), sticky case (`practice.css`), per-card count-up timers, and 300 ms `biz.drafts` autosave restored on reload/cleared on Mark. Divergence: raw `biz.practice_layout` ≠ `ecbiz_exam_layout`; preference does not carry between mocks and practice. |
| 7 | History / self-assessment (§2.5, §2.11) | **[PARTIAL — FIXED recording, UI unmounted]** | `history.js` loaded; `practice.js notifyMarked()` calls `BizHistory.add()` → `biz.history` (cap 500, append-only, override never mutates AI mark). `render`/`renderOverride`/`wireOverride` have **no live caller** → no browsable past-attempt list or BOD UI. `chrome.js` reads `biz.history` for the review badge, but nothing dispatches `biz:history-change` after a mark. |
| 8 | Verified past papers (§2.5, §2.12) | **[FIXED]** | `pastpapers.js` loaded and mounted at `#pastpapers` / `#tool/pastpapers` (`app.js vPastPapers()`), 189 questions / 20 P1 cases / 11 P2 cases, 189/189 case-key resolution; live PDF links (17 sampled 200). Main practice still has no in-tool "Official Past Papers" mode switch. |
| 9 | Header chrome / footer / mobile drawer (§2.1) | **[FIXED]** | `chrome.js` loaded and mounted in `app.js` boot (`BizChrome.mount()` + `renderFooter()`): GIS balance + review-count badges, Syllabus/Resources/AI/Theme dropdowns, mobile drawer, "Built by Jayden Tan · 11G" footer with progress/privacy links. Cache token `biz-2`. Theme menu links are remapped by `app.js` to `#tool/focus` (no real site theme shop live). |
| 10 | 404 view (§1.4, §2.1) | **[FIXED]** | `learn/404.html` added (same CSP/stylesheets) and `app.js v404()` inlines its hero for unknown hashes and bad `#tool/<name>`; no more silent board fallback. |
| 11 | Command-word help / AO highlighter / paragraph audit (§2.5, §2.8) | **[FIXED]** (live, opted-in) | `marking-view.js` loaded and wired in `practice.js`: `helpChip()` after each question, `wireAoChips()` AO1–AO4 legend (off by default), `auditHtml()` paragraph-isolation audit appended to results. |
| 12 | Phase 4 section mapping | **[IN NEW]** | M4-S1S2/S3/S4/S5/S6: all 61 syllabus-point video codes resolve to `syllabus-static.json` points and to a lesson via `syllabusCodes`; 0 unmapped. `syllabus-sections.json` carries pre-2027 topic titles — mapping must use `syllabusCodes`, not lesson ids. |

**Still open after this run (see `FEATURES-OLD-SITE-GAPS.md`):** old-workspace local-AI opt-in dead on a fresh practice entry; live boss is turn-based DOM (no Canvas/jetpack/armour/characters); no live site theme shop or avatar studio; history viewer/override UI unmounted; `video.html` bridge/postMessage on the new site; 61 standalone video pages; flag-issue/bookmark UIs; standalone export/sources/help views; section-6 consolidation doc; no feedback link in `learn/`; stale cache token in dormant `views/ai-marker.js` (`fresh-1`, unloaded). An **uncommitted** marker strictness/accuracy change to `js/views/ai-marker.js` + `learn/site/practice.js` was in flight at sign-off — not counted as fixed.

---

## Table of contents

- [POST-RUN UPDATE — phases 1–4 + parallel fixes](#post-run-update--state-after-master-phases-1-4--parallel-portbug-fixes) (supersedes stale tags below)
- [Step 1 — Routes, views and static entry pages](#step-1--routes-views-and-static-entry-pages)
  - [1.1 Router, alias tables and discoverability caveats](#11-router-alias-tables-and-discoverability-caveats)
  - [1.2 VIEW_SCRIPTS map (route → script)](#12-view_scripts-map-route--script)
  - [1.3 Every registered view name](#13-every-registered-view-name)
  - [1.4 Static HTML entry pages](#14-static-html-entry-pages)
  - [1.5 New-site route map (for parity reference)](#15-new-site-route-map-for-parity-reference)
- [Step 2 — Area inventories](#step-2--area-inventories)
  - [2.1 Navigation and shell](#21-navigation-and-shell)
  - [2.2 Overview / home page](#22-overview--home-page)
  - [2.3 Syllabus checklist](#23-syllabus-checklist)
  - [2.4 Quiz / Drill / Quick quiz / Challenge](#24-quiz--drill--quick-quiz--challenge)
  - [2.5 Paper 1 and Paper 2 practice](#25-paper-1-and-paper-2-practice)
  - [2.6 Markers (Instant Examiner and local AI)](#26-markers-instant-examiner-and-local-ai)
  - [2.7 Mock exams](#27-mock-exams)
  - [2.8 Lessons, glossary and compare](#28-lessons-glossary-and-compare)
  - [2.9 Videos](#29-videos)
  - [2.10 Boss battle and gamification](#210-boss-battle-and-gamification)
  - [2.11 Progress / dashboard](#211-progress--dashboard)
  - [2.12 Study tools in misc.js and extras.js](#212-study-tools-in-miscjs-and-extrasjs)
  - [2.13 Data files](#213-data-files)
  - [2.14 Settings and persistence — every storage key](#214-settings-and-persistence--every-storage-key)
  - [2.15 Keyboard shortcuts and hidden/secret features](#215-keyboard-shortcuts-and-hiddensecret-features)
  - [2.16 Other](#216-other)
- [Removed in history (git, read-only)](#removed-in-history-git-read-only)
- [Counts summary](#counts-summary)

---

## Step 1 — Routes, views and static entry pages

### 1.1 Router, alias tables and discoverability caveats

- **Route resolution (`old A`)** — `EC.current()` reads `?open=`, then legacy `?tab=`, then `ecbiz_business_tab` (default `overview`); `EC.render()` falls back to `views.overview` for unknown names and remembers only valid tabs. Impl: `js/core.js` `current()`/`render()`, `navigate()` uses `history.replaceState` (no `pushState`); `js/app.js` wraps `EC.navigate`/`EC.render` for lazy loading; `popstate` → `EC.render`. **Tag: [PARTIAL]** — `learn/site/app.js` `route()` uses hash routes (`#business`, `#practice`, `#films`, `#tool/open=…`) and `hashchange`, functionally equivalent but no `?open=` query routing or tab persistence.
- **`OPEN_ALIASES` (`old A`)** — `progress`, `dashboard`, `signin`, `sign-in`, `signup`, `sign-up` → `progress`. Impl: `js/core.js`. **Tag: [MISSING]** — no sign-in/sign-up/dashboard aliases in `learn/` (no account concept at all).
- **`TAB_ALIASES` (`old A`)** — `paper1`→`practice`, `boss`→`boss-battle`, `studyspace`→`study-space`, plus identity entries for `progress`, `dashboard`, `overview`, `mocks`, `checklist`, `glossary`, `lessons`, `compare`, `practice`, `paper2`, `quiz`, `drill`, `boss-battle`, `study-space`, `sections`, `chapter-sheets`, `archive`, `review`, `achievements`, `avatar`, `themes`, `flashcards`, `ai-marker`, `extras`, `sources`, `help`, `export`, `misc`. Impl: `js/core.js`. **Tag: [PARTIAL]** — `learn/` has different names (`#practice/p2`, `#films`, `#tool/open=…`) and no alias table.
- **Lazy view loading + warm-on-hover (`old A`)** — `VIEW_SCRIPTS` map, `<script async=false>` injection on first visit, spinner, retry button, `pointerover`/`focusin` prefetch. Impl: `js/app.js` `loadViewScript()`, `ensureView()`, wrapped `EC.render`. **Tag: [PARTIAL]** — `learn/` loads all 19 view modules as static `<script>` tags in `learn/index.html`; no lazy injection, but `site/data.js` does gz-first lazy data loading.
- **`challenge` / `quick-quiz` alias caveat (`old A`)** — these routes load `quiz.js` but are only *registered* by `extras.js` (`add("challenge", delegate("quiz",…))`, `add("quick-quiz", …)`). On a cold load `?open=challenge` / `?open=quick-quiz` loads `quiz.js` alone, which registers only `quiz`/`drill`, so core falls back to Overview. Verified from source, not browser-tested. **Tag: [MISSING]** — `learn/` uses `#quiz` and `#tool/open=quiz` directly; no broken aliases.
- **`ECViews.mocks` vestige (`old A`)** — `mocks.js` exports `window.ECViews.mocks` "for the wrapper in app.js", but no `ECViews` reference exists elsewhere in `js/`; appears unused. **Tag: [MISSING] — `ECViews` has zero matches in `learn/`.**

### 1.2 VIEW_SCRIPTS map (route → script)

Exact contents of `js/app.js:12–35` (`old A`):

| Route name | Script URL | Route name | Script URL |
|---|---|---|---|
| `overview` | *(none — baked into `app.js`)* | `videos` | `./js/views/videos.js?v=45` |
| `quiz`, `drill`, `challenge`, `quick-quiz` | `./js/views/quiz.js?v=balanced` | `misc`, `review`, `sections`, `chapter-sheets`, `archive`, `study-space`, `achievements`, `avatar`, `themes`, `flashcards` | `./js/views/misc.js?v=ecbizposter4` |
| `practice`, `paper1` | `./js/views/paper1.js?v=ecbizfix3` | `extras`, `sources`, `help`, `export` | `./js/views/extras.js` |
| `paper2` | `./js/views/paper2.js?v=ecbizfix2` | `dashboard`, `signin`, `sign-in`, `signup`, `sign-up` | `./js/views/progress.js?v=ecbizunit2` |
| `checklist` | `./js/views/checklist.js?v=videos6` | `studyspace` | `./js/views/misc.js?v=ecbizposter3` *(older cache-bust)* |
| `glossary` | `./js/views/glossary.js` | `boss-battle`, `boss` | `./js/views/boss.js?v=ecbizfix1` |
| `lessons` | `./js/views/lessons.js?v=balanced` | `mocks` | `./js/views/mocks.js` |
| `progress` | `./js/views/progress.js?v=ecbizunit2` | `ai-marker` | `./js/views/ai-marker.js` |
| `compare` | `./js/views/compare.js` | | |

`js/fast-load.js` has a parallel `NAV_DATA` prefetch table keyed by `practice, paper1, paper2, mocks, quiz, drill, challenge, quick-quiz, boss, checklist, glossary, lessons, compare, progress`.

### 1.3 Every registered view name

All from current files on disk (`old A`); titles taken from the registration definition.

| Registered name | Alias / notes | Registered in |
|---|---|---|
| `overview` | default fallback for unknown routes | `js/app.js` `EC.register('overview')` |
| `progress` | `dashboard`, `signin`, `sign-in`, `signup`, `sign-up` | `js/views/progress.js` |
| `practice` | `paper1` (core alias); also registered directly | `js/views/paper1.js` |
| `paper1` | legacy self-name, shadowed by alias | `js/views/paper1.js` |
| `paper2` | — | `js/views/paper2.js` |
| `quiz` | quick quiz / daily challenge; `?mode=drill` forces drill | `js/views/quiz.js` |
| `drill` | chapter active recall drills | `js/views/quiz.js` |
| `quick-quiz`, `challenge` | aliases only, registered by `extras.js` (cold-load caveat above) | `js/views/extras.js` |
| `lessons` | — | `js/views/lessons.js` |
| `checklist` | — | `js/views/checklist.js` |
| `glossary` | — | `js/views/glossary.js` |
| `compare` | `?section=1..6` | `js/views/compare.js` |
| `mocks` | body class `ec-exam-active` set by shell | `js/views/mocks.js` |
| `boss-battle`, `boss` | both registered; core rewrites `boss` | `js/views/boss.js` |
| `ai-marker` | — | `js/views/ai-marker.js` |
| `videos` | `?open=videos&id=VID_U1_01` | `js/views/videos.js` |
| `misc` | study-tools hub | `js/views/misc.js` |
| `review` | mistake review | `js/views/misc.js` |
| `sections` | `?section=` | `js/views/misc.js` |
| `chapter-sheets` | `?section=` | `js/views/misc.js` |
| `archive` | — | `js/views/misc.js` |
| `study-space` | `studyspace` | `js/views/misc.js` (+ `extras.js` delegate) |
| `achievements` | also an overlay API | `js/views/misc.js` |
| `avatar` | also an overlay API | `js/views/misc.js` |
| `themes` | header dropdown when helper present | `js/views/misc.js` |
| `flashcards` | `extras.js` has a shadowed fallback | `js/views/misc.js` |
| `extras` | directory built from `EC.views` + `VIEW_INFO` | `js/views/extras.js` |
| `sources` | — | `js/views/extras.js` |
| `help` | — | `js/views/extras.js` |
| `export` | CSV export | `js/views/extras.js` |

`extras.js` `VIEW_INFO` is descriptive only (36 entries); it does not register views.

### 1.4 Static HTML entry pages

All under `subjects/business/` (`old A` unless noted).

| Page | Purpose | Loads / behaviour | Tag |
|---|---|---|---|
| `Business.html` | Canonical SPA shell; `<main id="main">`; deep links `?open=<view>`; Fresh subject bar includes "Study site →" → `learn/index.html#business` | `fresh-embed.js`, `gis-points.js/css`, `style.css`, `site.css`, `js/core.js`, `js/fast-load.js`, `js/app.js`; inline theme bootstrap; skip link; SEO/OG meta | [IN NEW] `learn/index.html` is the new entry |
| `index.html` | Near-identical alternate entry; only difference is no "Study site →" link | same assets | [IN NEW] |
| `legacy.html` | **old B entry** — previous React/Vite build kept for rollback; `<div id="root">` | `assets/main-x5NJ3Ik5.js` (module), `assets/main-DYmWcJS5.css`, Google Fonts; no `fast-load.js`; theme bootstrap checks only `"dark"` | [MISSING] — no React bundle in `learn/` |
| `video.html` | Standalone full-screen host for one concept video so `learn/` could embed the unchanged player; `noindex` | only `js/views/videos.js?v=45` + inline `EC` shim; param `?id=` (e.g. `VID_U1_01`); `MutationObserver` posts `{type:'fresh-video-closed', id}` to parent | [MISSING] — `learn/` has no second HTML page and no postMessage bridge |
| `full-script.html` | Dev utility showing the full voiceover script for all 86 videos; text filter by ID/word | fetches `dev/FULL_SCRIPT.md`; splits on `## VID_` | [MISSING] — no equivalent in `learn/` |
| `voice-samples.html` | Dev audition page: 8 British Kokoro voices + 1 US comparison, each with `<audio>` sample | `assets/videos/audio/_voice_samples/<id>.wav?v=4` (all 9 exist) | [MISSING] — no equivalent in `learn/` |
| `404.html` | Themed "Error 404: Topic Liquidated" joke page with four examiner-analysis cards and links home/practice/glossary/studyspace | inline CSS/theme script only; no app JS | [MISSING] — `learn/` has no 404 view; unknown hashes render the board |

### 1.5 New-site route map (for parity reference)

`learn/site/app.js` `route()` (`learn/site/app.js:381–394`) — hash based: `''`/`#start`/`#enter`, `#business`, `#models`, `#films`, `#terms`, `#flashcards`, `#quiz`, `#record`, `#practice`, `#practice/p2`, `#tools`, `#tool/<params>` (key from `open=`), dynamic `#sN` sections and `#lN-N` lessons, unknown → board. Tool keys → `learn/site/views/*.js`: `progress`, `checklist`, `review`, `achievements`, `mocks`, `ai-marker`, `archive`, `quiz`, `drill`, `compare`, `sections`, `chapter-sheets`, `flashcards`, `glossary`, `boss-battle`, `study-space`, `themes`; `videos` is used by `#films`; `@feedback` is an external Google Form. There is **no** `VIEW_SCRIPTS` equivalent — all modules are static script tags.

---

## Step 2 — Area inventories

### 2.1 Navigation and shell

- **Horizontal tab bar** (`both`) — 8 tabs (Overview, My progress, Paper 1, Paper 2, Lessons, Checklist, Review with badge, MCQ) + Boss Battle CTA; React had 7 tabs (no drill). Reach: header nav; keys: none. Impl: `js/app.js` `shell()`/`navBtn()`; React `ja` tab array. **Tag: [IN NEW]** — `learn/site/app.js:423` builds `#tabs` from sections, and `learn/index.html:93–99` has tool anchors (different layout but equivalent navigation).
- **Desktop dropdowns** (`old A`, mirrored in `old B`) — Mock exam link; Syllabus dropdown (Checklist, Sections, Advantages & Disadvantages × 6); Resources dropdown (Glossary, Archive, My progress, Bug/Suggestion Google Form). Reach: hover/click header controls. Impl: `js/app.js:152–176`, `closeDropdowns()`/`click` handlers. **Tag: [PARTIAL]** — `learn/` has `#tools` catalogue and per-tool links, but no equivalent Syllabus/Resources dropdowns.
- **Mobile navigation drawer** (`both`) — hamburger button toggles a scrollable drawer with all sections, questions, checklist, compare, Boss, Review, Glossary, Archive, progress, feedback, Local AI loader. Impl: `js/app.js:226–269`, `mobileNavBtn` handler; CSS appended inside sticky header. **Tag: [PARTIAL]** — `learn/index.html` has no mobile drawer; header tool anchors/tabs wrap instead.
- **Sidebar / lesson rail** (`both`) — per-view section rail in Lessons with `aria-current="page"` on active lesson; no app-wide sidebar. Impl: `js/views/lessons.js:550–572`. **Tag: [PARTIAL]** — `learn/site/app.js:202` generates `<aside class="rail side" hidden>` and `biz.css:345` keeps it `display:none`; a right-hand TOC rail is generated at `app.js:221`.
- **Header identity, coin balance and AI menu** (`both`) — brand button → overview; `✦ <balance>` "Shared GIS Points balance" badge updated live from `FreshPoints.changeEvent`; Local AI dropdown with model load/percent/device profile/fallback. Impl: `js/app.js:147–199`, `syncAiMenu()`, `js/core.js:210–231`. **Tag: [PARTIAL]** — `learn/` has no header coin badge or AI menu; points are shown inside specific tool UIs, and the local-AI download panel lives inside the AI Marker tool.
- **Review-count badge** (`old A`) — rose badge on Review tab, count = number of keys in `ecbiz_mcq_review`. Impl: `js/app.js:131`, `:454–460`. **Tag: [MISSING]** — new header has no review badge.
- **Active-tab / aria-current handling** (`both`) — `aria-current="page"` on active `[data-nav]` and `[data-ec-nav]`; `ec-nav-active` compatibility class. Impl: `js/app.js:461–464`, `js/core.js:200–204`. **Tag: [PARTIAL]** — `learn/site/app.js:391–392` highlights tabs/tools by href comparison but does not set `aria-current` (zero matches in `learn/`).
- **Query routing / deep links** (`old A`) — `?open=`, `?tab=`, `?open=compare&section=`, `?open=paper2&case=N&q=M`, `?open=videos&id=…`, `?open=lessons&lesson=…`; all internal links rewritten with `history.replaceState`; `popstate` re-renders. Impl: `js/core.js:148–186`, `js/app.js:80–88`, `:372–377`, views' `applyParams()`. **Tag: [PARTIAL]** — `learn/` uses hash routes and mirrors tool state into the hash; no `?open=` aliases, no `?id=` video deep link (`#films` passes empty params).
- **404 page** (`old A`) — see §1.4. **Tag: [MISSING]** (confirmed absent in new; unknown hashes silently render the board). **[POST-RUN FIXED:** `learn/404.html` added with the same CSP/stylesheets as `learn/index.html`, and `app.js v404()` inlines the same hero for unknown hashes and bad tool names — no silent board fallback.**
- **Loading UI** (`old A`) — `Loading…` in `core.js`, accessible spinner `role="status" aria-live="polite"` + "Loading section…" in `app.js`, red error box with Retry button; React uses local spinners only. **Tag: [IN NEW]** — `learn/index.html:25–35` science-loading screen with spinner, `role="status"`, Try again/Back to Fresh; app dispatches `fresh-science-ready`/`error`.
- **Fast-load / gzip data + idle warming + hover prefetch** (`old A`) — `js/fast-load.js` wraps `EC.load` with `./data/gz/<name>.json.gz` + `DecompressionStream`, 43 gz files, `SMALL` list warmed on idle, big MCQ banks only on capable devices, `NAV_DATA` warmed on hover/focus, serial queue. **Tag: [PARTIAL]** — `learn/site/data.js:12–20` has the gz-first loader with plain-JSON fallback and `learn/site/app.js` lazy-loads banks/papers, but there is no nav-intent prefetch and `LearnTools['chapter-sheets'].prefetch()` is never called.
- **View-script prefetch** (`old A`) — hover/focus warms the view `<script>`; spinner on first load. **Tag: [MISSING]** — all view scripts are static tags in `learn/index.html:104–129`.
- **Service worker / PWA / offline shell** (`both`) — **absent**; no manifest, no `navigator.serviceWorker`, no install prompt. Only the Cache API for AI weights and gzip data caching. **Tag: [MISSING]** — also absent in new (no parity gap).
- **Intro animation / splash** (`both`) — no splash in the app shell; decorative `@keyframes bkFade`/sheen/glow on overview cards, hero sheen, confetti on rewards. **Tag: [PARTIAL]** — `learn/` has a different animated start screen with the `town.js` canvas and auto-cycling ideas.
- **Themes** (`both`) — 5 themes: Daylight/Midnight free, Vintage Scholar (sepia, 150), Blueprint (200), Sakura (200); CSS variables + `.dark` class + `data-theme`; header dropdown; persisted `ecbiz_theme`/`ecbiz_unlocked_themes`. Impl: `js/views/misc.js:3219–3399`, boot script in HTML. **Tag: [IN NEW]** — `learn/site/views/themes.js` (same 5 themes/prices, applies inline CSS variables, `ecbiz_theme`/`ecbiz_unlocked_themes`).
- **Study-room themes (separate from site themes)** (`both`) — default/greenhouse(50)/cyberpunk(100) inside Study Space. Impl: `misc.js` `SS_THEMES`; keys `ecbiz_study_themes`, `ecbiz_study_active_theme`. **Tag: [IN NEW]** — `learn/site/views/study-space.js:477,513,908`.
- **Fonts** (`old A`/`old B`) — Google Fonts (`IBM Plex Mono`, `Plus Jakarta Sans`, `Source Serif 4`) via `<link>`; **no `@font-face` in local CSS**. **Tag: [PARTIAL]** — `learn/site/fonts.css` self-hosts Jost/Source Serif 4/JetBrains Mono (24 `@font-face` rules with local `.woff2`); equivalent coverage, different families, no CDN.
- **Responsive behaviour** (`both`) — mobile drawer, `lg:`/`sm:`/`2xl:` breakpoints, horizontally scrollable tab strip, hero stacking at ≤768px, single-column papers at ≤576px, Tailwind breakpoints in `style.css`, `prefers-reduced-motion`, hover-only sheen. Impl: `site.css:501–535,582–589`, `style.css`. **Tag: [IN NEW]** — `learn/site/app.css` has 1180/980/620px breakpoints and reduced-motion rules.
- **Accessibility** (`both`) — `lang="en"`, skip links, `<main tabindex=-1>`, `:focus-visible`, `aria-current`, `aria-label`/`title`, `aria-expanded`/`aria-haspopup`, `role="menu"`, `role="dialog"`/`aria-modal` with Escape close, scroll lock and focus restore, `role="status"` spinner, `role="progressbar"`, reduced motion, informative SVG `role="img"`. **Tag: [PARTIAL]** — `learn/` has focus styles, ARIA roles/labels, `aria-live`, `sr` class, reduced motion, and **`aria-current="page"` on tool chips in `learn/site/tools.js:128`**; it still has **no skip link and no focus-on-route-change** (`learn/site/app.js:route()` only scrolls).
- **Footer** (`old A`) — injected "EcBiz · IGCSE Business · Built by Jayden Tan · 11G" with links to `?open=progress` and `../../privacy.html`. Impl: `js/app.js:271–275`. **Tag: [MISSING]** — `learn/index.html` has no equivalent footer. **[POST-RUN FIXED:** `BizChrome.renderFooter()` is called in `app.js` boot and injects "Built by Jayden Tan · 11G" with progress/privacy links.**
- **Fresh host bar** (`both`) — external `fresh-subject-bar` with logo → Fresh homepage, title → `Business.html?open=overview`, optional study-site link. Impl: HTML files; the parent CSS/JS was not inspected (outside the requested scope). **Tag: [IN NEW]** — `learn/index.html:21–24` and `:41–44` have the same bar.

### 2.2 Overview / home page

All `old A` (the React bundle has no separate landing component; overview is baked into `js/app.js:634–706`). The page is a static, storage-free navigation hub — it does **not** render dynamic stats, streak, recent activity or continue-where-you-left-off.

- **Hero** — kicker "Cambridge IGCSE · 0264", H1 "Business Studies", description, decorative image, two actions ("Practise Paper 1", "Start a mock exam"). Impl: `js/app.js:639–646`. **Tag: [IN NEW]** — `learn/index.html:45–65` start hero + CTAs.
- **My progress banner** — "View your marks, skills breakdown, saved answers and CSV download" → `progress`. Impl: `js/app.js:648–649`. **Tag: [PARTIAL]** — `#record` (`learn/site/app.js:360–363`) and `#tool/open=progress` exist, but no overview banner.
- **Boss Battle banner** — "Fight with Business questions and earn GIS Points" → `boss-battle`. Impl: `js/app.js:651–652`. **Tag: [PARTIAL]** — Boss is in the `#tools` catalogue; no home-page banner.
- **Exam practice cards** — Paper 1 practice, Paper 2 case studies. Impl: `js/app.js:654–657`. **Tag: [IN NEW]** — `learn/index.html:60` and `learn/site/app.js:237–282` (`#practice`, `#practice/p2`).
- **Revision tool cards** — Interactive lessons, Quick Quiz, 0264 Syllabus Checklist. Impl: `js/app.js:659–663`. **Tag: [IN NEW]** — `#business`, `#quiz`, `#tool/open=checklist`.
- **Section revision pack** — three cards: Chapter Summary, Section Diagrams (section `<select>` + Open diagram), Consolidation Documents (sections 1–5 Google Docs; section 6 → "Consolidation doc coming soon"). Impl: `js/app.js:484–490,665–704`, `openSectionDiagram()`, `openChapterSheet()`. **Tag: [PARTIAL]** — `learn/` has chapter sheets/sections and Google Docs links in `views/sections.js:22–27`, but no combined overview pack; section 6 doc still missing.
- **MCQ Knowledge Practice banner** — "12,000 syllabus MCQs … instant feedback and a Wrong-Only mode" → `drill`. Impl: `js/app.js:670`. **Tag: [PARTIAL]** — `#quiz`/`#tool/open=drill` exist but no equivalent home banner.
- **Header coin balance visible on home** — shared GIS Points badge, not an overview card. Impl: `js/app.js:193`, `js/core.js:210–231`. **Tag: [MISSING]** — new header has no points badge.
- **Global shortcuts visible on home** — header dropdowns, AI menu, Study Space/Avatar/Achievements/Themes utilities, 8-tab nav + Boss, mobile drawer with counts (Lessons 24, Paper 2 Sets 1–100, MCQ 12,000). Impl: `js/app.js:147–253`. **Tag: [PARTIAL]** — new header has 7 tool anchors and tabs; no counts, AI menu or utility buttons.
- **Features requested but NOT on the old overview** — headline stat tiles, streak display, continue-where-you-left-off/recent activity, study ghost, daily goal, leaderboard, exam countdown, news/tips carousel. Streak/position keys exist elsewhere (`ecbiz_studyStreak`, `ecbiz_studyPos`, `ecbiz_p2_position`, boss "Continue"), but no home card. **Tag: [PARTIAL]** — the new start screen **does** render a "Carry on where you stopped" card from `biz.last` (`learn/site/app.js:143–144,154–156`), so continue-where-you-left-off is present in new but still absent in old; the other items are absent in both.

### 2.3 Syllabus checklist

`old A`: `js/views/checklist.js`. Data: `data/syllabus-static.json` (254 points), `data/syllabus-sections.json` (6 sections).

- **Unit → section → subpoint → point hierarchy** — renders six sections, topics, subtopics and individual syllabus statements with codes. Reach: Checklist tab, Syllabus dropdown, `?open=checklist`, `?section=`, `?rating=`, `?q=`. Impl: `renderSection()`, `EC.register('checklist')`. **Tag: [IN NEW]** — `learn/site/views/checklist.js` renders the same hierarchy from `../data/syllabus-static.json`.
- **Self-rating of each point** — hard/moderate/easy/unrated buttons with `aria-pressed`, toggling off on repeat, +2 GIS Points per rating (claim `checklist:<id>`). Key: `ecbiz_subpoint_ratings_v2` (default `{}`). Impl: `ratingButtons()`, `rate()` (`checklist.js:296–310,1481–1488`). **Tag: [IN NEW]** — `learn/site/views/checklist.js:12–20,413–421,1586–1594` (same key, same rewards).
- **Progress bars / roll-up** — counts and percentage per section/topic/syllabus with `<progress>`; weighted strength Easy 100 / Moderate 60 / Hard 20. Impl: `checklist.js:272–285,1464–1468,1523–1528`. **Tag: [IN NEW]** — `learn/site/views/checklist.js:1464–1468,1523–1528`.
- **Filters and search** — section rail (All + 1–6), confidence filter chips, text search `?q=`, clear filters, expand/collapse topics. **Tag: [IN NEW]** — `learn/site/views/checklist.js:1481–1510,1542`.
- **"Watch concept video" button — effectively dead on a cold visit; absent in the new site** — shown per **subtopic** (code `1.1.1` → `VID_U1_0101`); all 61 derived IDs match `syllabus_videos.json`. The click calls `window.ECBizVideo.openObject(found)`, but `ECBizVideo` is defined only by lazily loaded `js/views/videos.js`, which is neither warmed for the checklist nor loaded by the handler; errors are swallowed. Browser test: no overlay on a cold click; works after opening the Videos tab. Impl: `checklist.js:359–364,1556–1561`; `videos.js:5202–5214`. **Tag: [MISSING] in new** — browser test of `#tool/checklist` found **no** watch button at all; `learn/site/tools.js:356–357` loads `syllabus_videos.json` but renders no watch control. **[POST-RUN FIXED in old:** `29fb868` — handler now `EC.loadViewScript("videos")` and throws/alerts on failure instead of a silent no-op. **New site remains [PARTIAL]:** `tools.js` renders a `▶ Video` chip to `#films`, no per-point embedded player. Post-fix browser run not performed (unverified).**
- **Per-subpoint links to lessons, quiz, past questions** — **not implemented** in the old checklist; each point renders only its text, rating buttons and a "Recall" button. "Practise exam questions" exists at topic level; no direct per-point lesson/quiz/paper links. **Tag: [MISSING]** — also absent in new (section/topic-level buttons only; no per-subpoint anchors).
- **Recall drill** — "Recall" button drills hard/unrated points, shows mark-scheme-style answer, tracks answers. Impl: `checklist.js:425–474,1567`. **Tag: [IN NEW]** — `learn/site/views/checklist.js:493–538,510–566`.
- **Interactive concept diagrams** — six section explainers (factors of production, Maslow, Herzberg, org structures, PLC curve with extension, break-even calculator, finance sources, business cycle), opened from a section button/overlay. Impl: `checklist.js:636–1332`, `state.visualSection`, `ecWireDialog()`. **Tag: [IN NEW]** — `learn/site/views/checklist.js:24–100,265+` contains the mirrored diagrams (Maslow, Herzberg, break-even simulator, factors of production).
- **Reset ratings / CSV export** — confirm dialog resets all ratings; exports `ecbiz-syllabus-checklist.csv`. Impl: `checklist.js:1524–1544,1590–1592`. **Tag: [IN NEW]** — `learn/site/views/checklist.js:1502–1503,1637–1653,1707–1709`.
- **Escape closes visual overlay** — `checklist.js:1718–1726`. **Tag: [IN NEW]** — `learn/site/views/checklist.js:1836–1837`.

### 2.4 Quiz / Drill / Quick quiz / Challenge

`old A`: `js/views/quiz.js`; data `mcq-section1..6.json` (2,000 each = 12,000). React original (`old B`) had the same bank and modes with different coin amounts.

- **Modes** — `?open=quiz` = quick quiz / daily challenge (challenge mode by default); `?open=drill` = untimed chapter active-recall drills (sizes 3/5/10/20); `?mode=drill` forces drill; mode-switch bar. Impl: `quiz.js:360–370,480–526,1271–1277`. **Tag: [IN NEW]** — `learn/site/views/quiz.js` (challenge/drill modes) and `learn/site/views/drill.js`.
- **Topic filters** — "All Units" + 6 sections; sub-topic dropdown over 27 chapters in current data; Wrong Only filter; shuffle/refresh; empty-state reset. Impl: `quiz.js:457–465,592–618,724–802`. **Tag: [IN NEW]** — `learn/site/views/quiz.js:764–800`, `learn/site/views/drill.js:869–899`.
- **MCQ question UI** — 4 options A–D, instant feedback, correct/wrong styling, "Why correct"/"Why wrong" explanations from `explanation.correct_reason`/`distractor_reasons`, "Question N of M", score/streak badge with ARIA progressbar, Next/Finish. No skip/back or explicit reveal button in drill. Impl: `quiz.js:697–712,820–897`. **Tag: [IN NEW]** — `learn/site/views/quiz.js:951–981`.
- **Timers** — challenge only: 60-second countdown after "Reveal Question", colour changes at >30/>10/≤10 s, audio ticks (default on, mutable), expiry records `TIME_EXPIRED`. Drill is untimed. Impl: `quiz.js:19,997–1050,1083–1106`; constants `TIMER_SECONDS=60`. **Tag: [PARTIAL]** — `learn/site/views/quiz.js:23,1059–1181` has the fixed 60 s challenge timer and tones; drill and quick quiz have no timer.
- **Custom timer** — **not a quiz feature**: `ecbiz_used_custom_timer` is written by the Study Space focus timer (`misc.js:1971–1976,2082–2084,2336–2347`), 1–180 minutes, read by the "Tailored Pacing" achievement. **Tag: [MISSING]** — no custom timer in new quiz/drill/mocks; only Study Space has one (`learn/site/views/study-space.js:641–662`).
- **Wrong-answer review** — `ecbiz_mcq_wrong` bank with 2-different-day mastery (`correctDates`), "Wrong Only" toggle, "Review Mistakes" links. Impl: `quiz.js:281–345,439,604–618`. **Tag: [IN NEW]** — `learn/site/views/quiz.js:375–425`, `learn/site/views/review.js`.
- **Mistake Review page** — `?open=review`: list from `ecbiz_mcq_review` (Boss mistakes) with correct option + mark scheme, "Practise this/all", move to Wrong Only, remove, clear with confirm. Impl: `js/views/misc.js:498–771`; badge in `app.js:454–460`. **Tag: [IN NEW]** — `learn/site/views/review.js`.
- **Completed tracking** — `ecbiz_mcq_completed` incremented once per answered drill question; challenge records in `ecbiz_challenge_history` keyed by `daily-YYYY-MM-DD`/`weekly-YYYY-Www`, one attempt per UTC period. **Tag: [IN NEW]** — `learn/site/views/quiz.js:427–429,1027–1031`.
- **Draft persistence** — `ecbiz_quickquiz_state` stores questions, index, score, streak, answers history, selected section/subtopic; restored on revisit, cleared on completion. **Tag: [IN NEW]** — `learn/site/views/quiz.js:26–27`.
- **Scoring / points** — drill +3 per correct (claim `mcq:<id>`), +10 for ≥70% (claim `drill:<date>`); challenge +10 daily / +20 weekly; React had +15/+5/+25 and +50/+150. Results screen with score/%, performance message, Master Drill, Review Mistakes, Browse Flashcards. **Tag: [IN NEW]** — `learn/site/views/quiz.js:664,687–691,1072–1076`, `learn/site/views/drill.js:376`.
- **Daily/Weekly challenge** — deterministic seeded question (mulberry32 on UTC day/week ID), "same question worldwide", weekly prefers non-2-mark questions but all current rows are MCQ so the filter is inert; confetti. **Tag: [IN NEW]** — `learn/site/views/quiz.js` (challenge history/rewards).
- **Aliases `challenge`/`quick-quiz`** — cold-load caveat (see §1.1). **Tag: [MISSING]** — new routing has no such aliases (function covered by `#quiz`).

### 2.5 Paper 1 and Paper 2 practice

`old A`: `js/views/paper1.js` (practice/paper1), `js/views/paper2.js`. Data: `paper1.json` 6,000 sets (4 parts each = 24,000 questions), `paper2.json` 3,000 sets (8 questions each), per-section banks, verified/past-paper files.

**Paper 1 (`practice`/`paper1`)**

- **Case-study browser** — prev/next arrows, `n/total`, "Jump to set #", Shuffle, 6-section rail from `paper1-index.json`, chapter/unit `<select>`, lazily loads 1,000-set section banks (gz preferred), full 32 MB bank as fallback. Reach: nav "Paper 1", overview card, `?open=practice`, deep links `unit/topic/topics/q/set/part`. Impl: `renderContent()`, `move()`, `doJump()`, `loadSection()`, `applyParams()`. Keys: `ecbiz_p1_studio_state`, `ecbiz_p1_last_position`. **Tag: [IN NEW]** — `learn/site/app.js:237–282` `vPractice(1)` + `learn/site/practice.js` (case nav, search, section buttons).
- **Free-text search** — searches `scenario_stem`, `unit`, `scenario_id`, all question text; triggers loading all six banks. **Tag: [IN NEW]** — `learn/site/app.js:252` `#prFind`.
- **Verified past-paper mode** — mode bar "Topical Questions / Official Past Papers / Paper 2 Specimen Insert"; filters paper/marks; metadata `syllabus · paper_code · year`; case text from `verified-p1-cases.json`, official PDF links. Impl: `renderVerifiedToolbar()`, `pdfLinksHtml()`. **Tag: [PARTIAL]** — new practice has no verified past-paper mode switch; `learn/site/views/archive.js` has links to specimen papers instead. **[POST-RUN FIXED as a separate route:** `pastpapers.js` is loaded and mounted at `#pastpapers` / `#tool/pastpapers` (`app.js vPastPapers()`), exposing 189 verified questions, 20 P1 + 11 P2 case sets, PDF links and a shared marking card. No mode switch inside `#practice` itself.**
- **Question parts / types** — (a) 2m, (b) 4m, (c) 6m, (d) 8m part tabs with score chips, one editor at a time; `qid = <scenarioId>_<part>`; command words in question text. **Tag: [IN NEW]** — `learn/site/practice.js::questionHtml`/`setHtml`.
- **Layout toggle (stacked vs side-by-side)** — buttons `set-layout` write `ecbiz_exam_layout` (legacy `ecbiz_mock_layout` migrated then deleted); the control **works**: handler updates state, CSS class and key, and `style.css` has a real `.study-columns-layout-stacked` rule (base `.study-paper-one-columns` supplies the two-column "columns" look). Caveats: P1 has no explicit `.study-columns-layout-columns` rule and no sticky P1 case panel; both options collapse to one column ≤48rem. Impl: `paper1.js:560–577,1486,3032`; `style.css`. Older parity docs call this OPEN — stale. **Tag: [MISSING]** — new practice has no layout toggle (only mocks do, `learn/site/views/mocks.js:208–230`). **[POST-RUN FIXED in new practice:** `learn/site/practice.js` `BizPractice` adds a Stacked/Split picker (`biz.practice_layout` = `stacked|split`), `practice.css` two-column 42/58 grid with sticky case ≥900px and a collapsible case bar <900px. Divergence from old: raw `biz.*` key, different value names, no `ecbiz_exam_layout` inheritance; wide-desktop sticky case may sit under the 60px sticky header (unverified).**
- **Practice timer** — count-up per active part with Start/Pause/Reset; no countdown, no custom duration, not persisted; elapsed copied to submissions as `timeSpentSeconds`. Impl: `toggleTimer()`, `tickTimer()`. **Tag: [MISSING]** — new practice has no timer. **[POST-RUN FIXED:** per-card count-up timers in `practice.js` (`data-bp-timer`, Start/Pause/Reset, not persisted, reset on case change but preserved across layout changes, copied to history `elapsed`). Still absent as a global exam timer.**
- **Draft answers / autosave** — `ecbiz_draft_<questionId>` (e.g. `ecbiz_draft_P1_U1_SET_01_a`) saved on every keystroke, "Draft auto-saved locally" badge, live word count, Clear Draft. **`ecbiz_finance_exam_draft` is the mock key, not practice.** Impl: `getDraft()`, input handler `paper1.js:3128–3130`. **Tag: [PARTIAL]** — new `biz.written` stores answer + score but only on Mark click; no keystroke autosave and no separate draft key. **[POST-RUN FIXED:** `biz.drafts` debounced 300 ms keystroke autosave with `draft saved HH:MM` hint and Clear draft; restored on render/reload, cleared on successful Mark; `biz.written` entries now also carry `day`. Different key from old `ecbiz_draft_*`/`ecbiz_p2_drafts`.**
- **Submission history** — `ecbiz_submissions` (newest first, cap 100) with `result` JSON; visible in Progress "Saved answers and feedback", not in the practice view itself. Impl: `saveSubmissionRecord()`, `syncEvaluationSubmission()`, `progress.js:683–745`. **Tag: [MISSING]** — new written practice stores only the latest answer/score in `biz.written`; no browsable past-attempt list (mock results exist in `ecbiz_mocks_results` but no in-tool list).
- **Marking flow** — "Submit for assessment" → `EC.autoMark` (Instant Examiner) → `normalizeFullResult()` or deterministic `buildLocalEvaluation()` fallback → full result drawer with AO1–AO4, strengths, improvements, examiner notes. Impl: `submitForAssessment()`, `callAutoMark()`, `resultsHtml()`. **Tag: [IN NEW]** — `learn/site/practice.js:88–105` `EC.autoMark` + `resultHtml()`.
- **Mark scheme / model answers** — "View mark scheme" reveals AO bullets and exemplar; results drawer shows AO-highlighted model text; toggles `toggle-ao`/`toggle-model` exist but are **unrendered dead handlers**. **Tag: [PARTIAL]** — new practice has mark scheme + model answer in `.wq-scheme`/`<details>` (`practice.js:75–76`), but no AO highlight viewer.
- **AO highlighter / live feedback** — "Show Live AO Highlighter", four AO chips colour knowledge/context/analysis/evaluation in student and model answers. Impl: `aoMatches()`, `highlightText()`, `aoViewerHtml()`. **Tag: [MISSING]** — new site has no AO highlight viewer.
- **Instant Examiner toggle** — engine group button switches `EC.ai.setMode("instant")`; per-question "Examiner" panel (`runExaminer()`/`instantFeedback()`) is **dead — no rendered button**. Impl: `paper1.js:502–516,1159–1244,3087–3090`. **Tag: [PARTIAL]** — new AI Marker tool has Instant mode and "Rules applied" notes (`learn/site/views/ai-marker.js:225–259`), but no per-question lightweight panel.
- **Manual override / BOD** — result button "Override / BOD Mark" → dialog → updates `manualOverride`, AO breakdown and saved record. Impl: `overrideDialogHtml()`, `applyOverride()`. **Tag: [MISSING]** — no override/BOD UI in new practice.
- **Word/mark guidance** — placeholders by mark tier (20/50/90/130 words), marks badges, rule-enforcement and paragraph audits in results. **Tag: [PARTIAL]** — new practice has marks/last-mark chips and word counts but no tiered word targets or paragraph audit.
- **Command-word help** — **absent in Paper 1 practice**; guidance lives in Lessons (`commandGuidance()` at `lessons.js:747`) and `syllabus-sections.json`. Impl: `placeholderFor()` hints only. **Tag: [MISSING]** — no command-word help in new practice either (only a data label in a lesson "Try it" block, `learn/site/app.js:194`).
- **Bookmarks / flag issue / notes** — bookmarked questions (`ecbiz_bookmarked_questions`), local "Flag issue" dialog with reasons/confidence/note (`ecbiz_question_flags`, legacy `ecbiz_flagged_question_ids`). **Tag: [MISSING]** — new practice has no flag dialog; `learn/site/tools.js:421` reads `ecbiz_bookmarked_questions` for the progress CSV but no practice bookmark UI exists.
- **Points / progress** — +10 GIS Points once per question (`paper1:<id>` claim), confetti ≥70%; set progress (marked/parts, score/max) and all-time saved marks. **Tag: [IN NEW]** — `learn/site/app.js:18,236` and `practice.js` award points; progress dashboard aggregates.
- **AI Marker link** — handler `open-ai-marker` exists but is **dead (no control uses it)** in P1. **Tag: [IN NEW]** — new practice embeds the local-AI download panel directly (`practice.js::panelHtml`).

**Paper 2 (`paper2`)**

- **Case-study browser** — 3,000 sets in 6×500; index + lazy section banks + full 53 MB fallback; prev/next/random, "All 3,000 Sets" picker with search, section dropdown, Bookmarked only, jump-to-set, first 60 results. Reach: nav "Paper 2", overview card, `?open=paper2&case=N&q=M`, `?search=`. Impl: `loadIndex()`, `loadSection()`, `filtered()`, `stepCase()`. Keys: `ecbiz_p2_position`, `ecbiz_p2_bookmarks`. **Tag: [IN NEW]** — `learn/site/app.js:237–282` `vPractice(2)` + `learn/site/practice.js::p2LazyBank()`.
- **Case content** — `case_study_insert` with main stem, appendix 1 (marketing/ops), appendix 2 (financial data table), appendix 3 (external environment); 8 questions: 8-mark part (a), 12-mark levels-based part (b), some `(i)/(ii)/(iii)` sub-parts. **Tag: [IN NEW]** — `learn/site/practice.js::caseHtml`.
- **Filters / bookmarks** — section only plus bookmarked-only; no source/year/board filter in `paper2.js` (official metadata lives in `verified-p2-cases.json`/`other-paper2-cases.json` and is consumed by Paper 1's specimen mode). **Tag: [PARTIAL]** — new practice has section buttons + free-text search, no source/year filter.
- **Step-by-step / All questions** toggle, 4× or 8× question grid colour-coded by score/override/bookmark, prev/next question. **Tag: [PARTIAL]** — new practice has one question at a time with set navigation, no step/all grid.
- **Layout/sticky case panel** — same `ecbiz_exam_layout` preference; `renderLayoutPicker()`, `.study-paper-two-columns`; CSS **does** implement sticky case panel ≥48rem/64rem, collapsing below 48rem. **Tag: [MISSING]** — new practice has no layout toggle/sticky panel.
- **Timer / position** — count-up Start/Pause/Reset (not persisted, resets on reload); `ecbiz_p2_position = {index,qidx}` with URL sync. Legacy migration is partial: React wrote `{scenarioId:"P2_SET_01",questionIdx}`, and `core.js LEGACY_SHAPES` only maps numeric `scenarioId`, so `index` does not migrate. **Tag: [PARTIAL]** — new practice stores `{unit,at,q}` in `biz.pr` but has no timer.
- **Draft answers** — `ecbiz_p2_drafts = {scenarioId:{questionIndex:text}}` autosaved on every keystroke; legacy `ecbiz_p2_answers_<scenarioId>` is orphaned (only the progress CSV scanner notices it). **Tag: [PARTIAL]** — new saves on Mark click to `biz.written`, no keystroke autosave.
- **Submission / marking** — "Submit for Assessment" → `EC.autoMark` → `ecbiz_p2_submissions` + `ecbiz_completed_questions` + `ecbiz_p2_coins_awarded`; re-evaluate always re-runs; `localExaminerResult()` fallback. **Tag: [IN NEW]** — `learn/site/practice.js:88–102`.
- **Self-assessment / override** — score grid 0..max with L1/L2/L3 colouring, preset reasons ("Valid Alternative", "Benefit of Doubt", …), free-text note, "Reset AI", "Remove saved mark". Impl: `renderSelfPanel()`, `saveScore()`, `manualEvalRecord()`. **Tag: [MISSING]** — no self-assessment/override in new practice. **[POST-RUN PARTIAL:** `history.js` implements `renderOverride`/`wireOverride` with preset reasons (incl. Benefit of Doubt), append-only override entries and both marks preserved, but the module has **no live caller** — the UI is not mounted.**
- **Results / examiner notes** — level/band, AO1–AO4 cards, "Cambridge 0264 Anti-Halo Paragraph Audit", per-paragraph K/App/An/Eval, duplicate detection, isolated quotes, Strengths/Improvements, confetti on high band. Impl: `renderEval()`, `renderExaminer()`. **Tag: [PARTIAL]** — new `resultHtml()` shows AO breakdown, strengths/improvements, model answer, but no paragraph audit or isolated-quote critique.
- **Mark scheme / model answer** — "0264 Mark Scheme Rubric" toggle with Level 1/2/3 or 8m AO bands, `working_marks`, creditable case-fact keywords; "Reveal Model Answer" from data. **Tag: [IN NEW]** — `learn/site/practice.js:75–76`.
- **Local AI / Instant Examiner in place** — "Enable local AI" loads the model in the page with % bar; "Instant Examiner" switches mode; `ec.ai.onChange` refreshes the host. Impl: `paper2.js:276–300,846–874`. **Tag: [IN NEW]** — `learn/site/practice.js:21–42` embeds the same download panel.
- **Flag issue** — per-question dialog (Typo / Mark scheme / Wrong unit / Other), confidence, ≤240-char note, Escape close, scroll lock. Impl: `openFlagDialog()`, `saveFlag()`. **Tag: [MISSING] — no flag dialog exists in `learn/site/practice.js`; only the Boss tool keeps `ecbiz_question_flags`.**
- **No calculation inputs / formula sheet / command-word help in P2** — one free-text textarea per question; formulae exist in Glossary and chapter sheets; "Kevlar Formula Sheet" in the React bundle is boss armour, not a study sheet. **Tag: [MISSING]** — also absent in new practice (no command-word help; formula text only in glossary/sheets/models).

### 2.6 Markers (Instant Examiner and local AI)

`old A`: `js/views/ai-marker.js` (170 KB), shared engine `EC.autoMark`; `old B`: React bundle + `assets/qwen.worker-DDKTZ4eK.js`.

- **Instant Examiner (rules engine)** — deterministic Cambridge 0264 marker: AO1–AO4 caps, mark-scheme/exemplar token matching, AO2 case-fact gating, AO3 causal-chain detection, AO4 evaluation/conclusion scope, duplicate ledger, calculation checks, 2-mark "pure knowledge" forcing, Paper 2 Level bands, minimum word counts (P1 ≥5, P2 ≥10 → Level 0), model answer >85% match → full marks. Impl: `autoMark(answer,questionInfo,aiParagraphs)` at `ai-marker.js:881–1302`, exported `EC.autoMark` at `:2672–2725`; rules at `:43–244`. **Tag: [IN NEW]** — `learn/site/views/ai-marker.js:225–259` renders Instant Examiner feedback; engine is the external `../js/views/ai-marker.js` loaded by `learn/site/practice.js:17`.
- **Feedback display** — total/marks/%, level + description, AO1–AO4 table with per-AO feedback, Strengths, How to improve, Senior Examiner Notes, Key Next Steps, collapsible paragraph-by-paragraph audit with isolated quotes, "Rules applied (AO caps, duplicates, case facts)", model-answer extract, practice-only disclaimer. Impl: `resultHtml()` `ai-marker.js:2502–2550`. **Tag: [IN NEW]** — `learn/site/views/ai-marker.js:225–259`.
- **Paper 1 lightweight examiner** — separate keyword/structure scan (mark-scheme terms, valid app words, AO3 connectives, AO4 phrases, caps, word targets 20/50/90/130); its panel is **dead** (no rendered button) but `buildLocalEvaluation()` uses it as a fallback. Impl: `instantFeedback()`, `feedbackHtml()`. **Tag: [MISSING]** — no equivalent lightweight per-question panel in new.
- **Offline fallbacks** — `buildLocalEvaluation()` (P1) and `localExaminerResult()` (P2) word-based summaries when `EC.autoMark` is missing; model failures fall back to Instant Examiner. **Tag: [IN NEW]** — `"The instant marker always works"` (`learn/site/views/ai-marker.js:175–176`), load-failure messages and `waitForMarker()` polling.
- **AI Marker page** — `?open=ai-marker`, six question types (`paper1_2m/4m/6m/8m`, `paper2_8m_a`, `paper2_12m_b`), answer/question/case-facts/model-answer inputs, word count, mark with local AI. Impl: `EC.register('ai-marker')` at `ai-marker.js:2747`. **Tag: [IN NEW]** — `learn/site/views/ai-marker.js:159–166,270–401`.
- **Model choice / tiers** — current static build has **one tier** (`0.6b`, ~650 MB); no tier picker. Legacy keys `ecbiz_qwen_preferred_tier` / `ecbiz_qwen3_cached_tier_v2` are read for compatibility; `core.js LEGACY_TRUTHY_FLAGS` maps any truthy legacy tier to cached=true. `EC.aiCacheKey()` returns `transformers-cache-0264-v4` but is vestigial (no caller). **Tag: [MISSING]** — no tier selector in new either; single model "Qwen 3 0.6B, about 650 MB" (`learn/site/views/ai-marker.js:176,188`).
- **GGUF / wllama download and cache (current static path)** — `SemiLunarz/qwen3-0.6b-igcse-0264-gguf`, `@wllama/wllama@3.13.0` CPU/WASM, fetches `SHA256SUMS`, verifies each shard with SHA-256, caches in Cache Storage `ecbiz-business-qwen3-gguf-v1`, 3 retries, 600 s abort, `n_ctx:4096`; key `ecbiz_qwen3_gguf_cached_v1`. Impl: `openWllamaGenerator()` `ai-marker.js:1628–1704`. **Tag: [PARTIAL]** — new UI calls `A.load()` and shows progress; the download/cache implementation lives in the shared `js/views/ai-marker.js` loaded by `learn/site/practice.js:17`, not inside `learn/`.
- **ONNX/Transformers.js path (still present)** — `dtype:"q4"`, chat template from HF with verbatim inline fallback; `core.js` pins `transformers-cache-0264-v4`. **Tag: [PARTIAL] — delegated: `learn/site/practice.js:17` loads the shared `../js/views/ai-marker.js`, which still contains the ONNX path.**
- **Web Worker (old B only)** — `assets/qwen.worker-DDKTZ4eK.js`: Transformers.js 1.31.0-dev, `env.cacheKey="transformers-cache-0264-v4"`, requires WebGPU adapter (≥311 MB storage buffer), `q4f16`/webgpu, progress/heartbeat/error/value messages; `ort-wasm-simd-threaded.asyncify-CxOG5pUO.wasm` companion. Current static `ai-marker.js` creates **no worker**. **Tag: [MISSING]** — no worker file or `new Worker` anywhere in `learn/` (only CSP `worker-src` permission).
- **Progress UI** — `#ec-ai-progress` bar with part index/% and MB totals, background banner allowing Submit with Instant Examiner, header `AI n%`/`AI ready`, device profile and fallback notice. Impl: `ai-marker.js:1446–1487,1798–1827`; `app.js:387–425`. **Tag: [IN NEW]** — `learn/site/views/ai-marker.js:297–324` + `practice.js:21–42`.
- **Watchdogs / retries** — `LOAD_TIMEOUT_MS=1,200,000`, `MARK_TIMEOUT_MS=300,000`, re-audit 240 s, epoch invalidation, heartbeat re-arming, "Retry local AI download", JSON salvage and up to 4 regeneration attempts, best-effort re-audits then deterministic backfill. **Tag: [IN NEW] — delegated to the shared engine; `LOAD_TIMEOUT_MS`/`MARK_TIMEOUT_MS`/heartbeat/JSON salvage verified in `js/views/ai-marker.js:1332–1366,1782–1796,1898–2010`.**
- **Fallbacks when unavailable** — `file://` blocks loading with notice; no Promise/decode/timeout/busy → `null` → `autoMark`; legacy WebGPU probe missing adapter → "Instant CIE 0264 Examiner". **Tag: [IN NEW]** — `learn/site/views/ai-marker.js:204` `file://` warning + instant fallback.
- **AI + deterministic caps integration** — AI JSON paragraph audits fed into `autoMark` as `aiParagraphs`, notes prefixed `[ Local Qwen 3 0.6B + deterministic caps ]`, `isAiEvaluated:true`. **Tag: [IN NEW] — delegated: the shared engine feeds `aiParagraphs` into `autoMark` (`ai-marker.js:2482–2488`).**
- **Training data** — `training/dataset/{train,val}.jsonl`, `coverage.json`, `chat_template.jinja`, scripts/notebooks are **training-time only**; no runtime fetch by the site. **Tag: [MISSING]** — no training assets in `learn/` (no parity gap; build-time only).

### 2.7 Mock exams

`old A`: `js/views/mocks.js`. Data: `paper1.json`/`paper2.json` (section-scoped lazy banks are used by practice, not mocks).

- **Full-paper formats** — `EXAM_CONFIGS`: Paper 1 Full (90 min/80 marks, 4 cases × 2+4+6+8 = 16 questions), Paper 2 Full (90 min/80 marks, 4 pairs × 8+12 = 8 questions), Paper 1 short (30 min/20 marks), Paper 2 full (60 min/40), Paper 2 short (30 min/20). Reach: header "Mock exam", mobile drawer, overview CTA, `?open=mocks`. **Tag: [IN NEW]** — `learn/site/views/mocks.js:54–110` has the same configs.
- **Unseen-question filtering** — `getDoneIds()` from `ecbiz_completed_questions`, progressively relaxed to the whole bank if too few unseen questions. **Tag: [IN NEW]** — `learn/site/views/mocks.js:234`.
- **Timer** — absolute deadline, 500 ms tick, colour warnings at 5 min/1 min, auto-submit at zero ("Time's up!"), passive pause by leaving the view, resume from frozen `timeLeft`, "Finish Early" with unanswered-count confirm. **Tag: [IN NEW]** — `learn/site/views/mocks.js:1301–1307`.
- **Distraction-free mode** — `body.ec-exam-active` hides chrome; posts `{type:"ecbiz-exam-mode",on}` to parent frame; MutationObserver re-asserts class. **Tag: [IN NEW]** — `learn/site/views/mocks.js` `EXAM_CLASS` (header comment lines 7–9).
- **Layout** — `ecbiz_exam_layout` (`stacked`/`columns`, legacy `ecbiz_mock_layout` migrated and deleted), picker cards on select screen, in-exam toggle, sticky aside/case panel/column toolbar. Impl: `loadExamLayout()`, `saveExamLayout()`, `changeLayout()`. **Tag: [IN NEW]** — `learn/site/views/mocks.js:208–230,926–936,1078–1088`.
- **Answer entry / navigation** — one textarea per part, live word count, "Aim for 10–18 words per mark", previous/next + per-question navigator, "Parts answered" progress. No flagging in mocks. **Tag: [IN NEW]** — `learn/site/views/mocks.js`.
- **Draft autosave** — `ecbiz_finance_exam_draft` stores answers, deadline, timeLeft, index, case tab, examId, savedAt; 7-day validity; "Resume exam"/"Start fresh"; legacy draft migration. **Tag: [IN NEW]** — `learn/site/views/mocks.js:44–46,1048–1063`.
- **Grading** — **self-assessment only**: model answer + mark-scheme points and a number input/band buttons; total/%/grade live; no automatic marking from the results screen. Grade bands A*≥80/A≥70/B≥60/C≥50/D≥40/U; `MARK_SCHEME_LABELS` AO1–AO4/Level 1–3. **Tag: [IN NEW]** — `learn/site/views/mocks.js:194–201,1225–1274` (self-marking, `isAiEvaluated:false`).
- **Results / review** — "Exam submitted"/"Time's up!", indicative grade, time used, questions answered, words written, each answer beside model answer + mark scheme, Retake with new questions / Choose another paper / Return to Study Studio. **Tag: [IN NEW]** — `learn/site/views/mocks.js:1223–1274`.
- **History** — `ecbiz_mocks_results` (cap 30) and a dashboard-shaped `ecbiz_submissions` record (empty answer text, "Timed mock exam · self-marked"); no past-results list inside the mocks view; progress dashboard folds counts into unit strength. **Tag: [PARTIAL]** — new also stores `ecbiz_mocks_results` and counts them in progress (`learn/site/views/progress.js:854–855`) but has no in-tool past-results browser. **[POST-RUN FIXED:** live `tools.js:777` renders an in-tool "Your mock history" list; dormant `views/mocks.js` is unrelated.**
- **Points / rewards** — none in mocks (neither static nor React). **Tag: [MISSING]** — also absent in new (no parity gap).
- **Layout-toggle caveat** — injected CSS hides `[data-ec-action="layout"]` during the active exam, so the picker's "you can switch at any point" promise does not hold; `app.js:452` sets `ec-exam-active` for all stages and mocks.js works around it. **Tag: [IN NEW] — same caveat confirmed in `learn/site/views/mocks.js:559` (`.mk-layout` hidden in exam mode); `tools.js` exam UI also hides layout while active.**
- **Resume caveat** — `restoreExam()` generates a *new random paper* before applying saved answers keyed by part ID, so resumed answers may not reattach **(unverified at runtime)**. **Tag: [IN NEW] — confirmed by browser test and by code: new `restoreExam()` also calls `createExam(id)` before applying saved answers, so the same defect exists.** **[POST-RUN FIXED:** old `js/views/mocks.js` now saves `exam.src={secs,picks}` and rebuilds identical questions via `buildFromPicks()`; `tests/mock-resume.test.mjs` passes 8/8 for all five exam formats plus legacy/missing-pick cases. Live `tools.js` already used `bt:{secs,picks}`. Browser re-test after fix not run (unverified).**

### 2.8 Lessons, glossary and compare

`old A`: `js/views/lessons.js`, `js/views/glossary.js`, `js/views/compare.js`.

- **Lessons hub / hero** — "Interactive Lessons Studio", 24 lessons (6 sections × 4), X/Y completed, % mastered, "Resume Lesson" / "Open Practice Studio", checklist link. Reach: nav "Lessons", mobile drawer, overview card, `?open=lessons&lesson=ID&section=N`. Impl: `renderHero()`, `EC.register('lessons')`. **Tag: [PARTIAL]** — `learn/site/app.js:152–229` has `vBoard`/`vSection`/`vLesson`, but no separate `lessons.js` module; resume via `biz.last`.
- **Section grouping / rail** — 6 section tabs with per-section completion n/4, left rail with lesson IDs/titles/minutes/✓, mobile `<select>`. **Tag: [IN NEW]** — `learn/site/app.js:202,221`.
- **Lesson viewer** — article with learning objective, prev/next pager, concepts, practice, word drop, confidence footer. **Tag: [IN NEW]** — `learn/site/app.js:196`.
- **Hidden-term active recall** — `[[term]]` markers shown as dots/blanks; tap to reveal, Hint reveals 25% (min 1), Hide/Reset all. Key: `ecbiz_interactive_lessons_hints_v1` (default `{}`); `ecbiz_interactive_lessons_active_v1` stores current lesson. **Tag: [IN NEW]** — `learn/site/app.js:62–76,196` (`rich()`/`showTerm()`).
- **Scenario MCQ inside lesson** — command word badge, scenario, 3 options, instant feedback + explanation, "View model answer", "Clear answer and try again". **Tag: [IN NEW]** — `learn/site/app.js:178–185,231`.
- **Command-word coach** — guidance for calculate/explain/identify/recommend/evaluate/analyse/discuss/justify. Impl: `commandGuidance()` `lessons.js:214,747`. **Tag: [MISSING]** — `learn/site/app.js:194` renders only a command-word label (`pr-cmd`); no guidance text was found in `learn/`.
- **Word-drop gap-fill** — up to 12 gaps + ≥5 decoys, drag-or-tap, Check, Retry wrong, Start over, interchangeable answers. State in memory only. **Tag: [IN NEW]** — `learn/site/app.js:171–177` `deckHtml()`/`deckWire()` (mini flip deck, not the same word-drop; **[PARTIAL]** if exact gap-fill required).
- **Completion / confidence + points** — Easy/Medium/Hard rating marks a lesson complete, shows date, first rating +10 GIS Points (`lesson:<id>` claim) and confetti. Key: `ecbiz_interactive_lessons_progress_v1` (default `{}`). **Tag: [IN NEW]** — `learn/site/app.js:197,375` (`biz.done`, claim `biz-lesson:<id>`); the new progress CSV exporter still reads the old `ecbiz_interactive_lessons_progress_v1` key (`views/progress.js:386`).
- **Global lesson reset** — two-step confirm clears progress + hints + active key. **Tag: [MISSING]** — no lesson-specific reset exists in `learn/`; progress history can be cleared via `learn/site/tools.js` progress tool.
- **Onward links from lesson** — only "Practice Section N" and "0264 Syllabus Checklist"; no video/quiz/past-paper links inside the lesson viewer. **Tag: [PARTIAL]** — new lesson cards link to `#films` via `learn/site/app.js:53` (`watch()`), so videos are reachable from lessons (improvement).
- **Glossary index** — 275 terms in syllabus order with syllabusRef, definition, Formula field, Exam Guidance, Context Example, Quizlet link, Learn/Mastered button. Reach: Resources dropdown, mobile drawer, `?open=glossary`. Impl: `renderIndex()`, `cardHtml()`. **Tag: [IN NEW]** — `learn/site/views/glossary.js:188–402` + `learn/site/app.js:333–338` (`#terms`).
- **Glossary search** — free-text over term/definition/ref/unit/example/advice/formula. **Tag: [IN NEW]** — `learn/site/views/glossary.js:243–264`.
- **Glossary unit filter / Hide mastered** — unit `<select>` and persisted "Hide mastered" checkbox. Keys: `ecbiz_glossaryHideMastered`, `ecbiz_glossaryMastered` (legacy `ecbiz_mastered_terms`). **Tag: [IN NEW]** — `learn/site/views/glossary.js:15,181–182`.
- **A–Z index / alphabetical sorting** — **absent in the old glossary** (no letter index or sort control). **Tag: [PARTIAL]** — `learn/site/app.js:335–337` has an alphabetically sorted `#terms` list; the tool itself is still data-order.
- **Flashcard mode / mastered terms** — "Launch Flashcard Mode", flip by click/Enter, prev/next, "Card n of N", "Mastered: n"; mastered toggles write `ecbiz_glossaryMastered`. **Tag: [IN NEW]** — `learn/site/views/glossary.js:299–319`; separate `#flashcards` (`learn/site/views/flashcards.js`).
- **Quizlet link** — banner "Study Jayden_TAN53's curated Cambridge Business Studies 0264 digital flashcard sets and spaced repetition decks". **Tag: [IN NEW]** — `learn/site/views/glossary.js:229–239`.
- **Standalone flashcards view** — `?open=flashcards` with flip/prev/next, arrow-key/Space controls, saved position (`ecbiz_flashcardPosition`), "Marked as Mastered" sync. **Tag: [IN NEW]** — `learn/site/views/flashcards.js` (FreshCards wrapper, `storeKey:'biz.cards'`).
- **Compare tool — what it really is** — "Advantages, Disadvantages, and Purpose": a per-section **notes browser + 3-card-per-note flashcard deck**, **not** a user-driven side-by-side comparison of two items. Reach: Syllabus dropdown → "Advantages & Disadvantages" → section, `?open=compare&section=N`. Impl: `compare.js`, `EC.register('compare')`. **Tag: [IN NEW]** — `learn/site/views/compare.js:751`.
- **Compare notes data / filters** — 165 notes from `compare-notes-static.json` + 29 `revision-summaries`; section buttons, topic `<select>`, search, grouped collapsible topic summaries. **Tag: [IN NEW]** — `learn/site/views/compare.js:366–381`.
- **Compare flashcard deck + recall ratings** — 3 cards per note (purpose/advantages/disadvantages, up to 495), flip/Hint/Easy/Medium/Hard, auto-advance, "Your Revision Progress" 3-column table. Key: `ecbiz_recall_ratings` (default `{}`). **Tag: [IN NEW]** — `learn/site/views/compare.js:475–568,653`.
- **No saved comparisons / export / print in compare** — confirmed absent. **Tag: [MISSING]** — also absent in new (no parity gap).

### 2.9 Videos

`old A`: `js/views/videos.js` (389 KB, ~5,228 lines), `video.html`, 61 standalone pages in `videos/`, 61 fragments, data/asset indexes. Pipeline docs: `VIDEO_PIPELINE.md`, `FRAGMENT_SPEC.md` (leads, verified against data).

- **Exact counts** — **25 original chapter films** in `data/videos_manifest.json` (`video_count:25`, IDs `VID_U1_01`…`VID_U6_03`; 25 captions + 25 render JSONs; `video_validation_report.json` 25 APPROVED); **61 newer per-syllabus-point videos** in `data/syllabus_videos.json` (`video_count:61`, IDs `VID_U1_0101`…) with 61 fragments and 61 standalone `videos/*.html`; `data/video_audio_index.json` indexes **86 videos** (25+61) and 825 clips (213 original + 612 point). On disk: 1,773 `.wav` + 825 `.webm`. Reach: Videos nav (injected by `installNav()`), `?open=videos`, `?open=videos&id=…`, lesson button via `injectLessonButton()`/`LESSON_VIDEO_MAP`. **Tag: [IN NEW]** — `learn/site/views/videos.js:54–77` merges both sets into one catalog of 86 (badge "25 legacy + 61 syllabus"). **[POST-RUN FIXED:** the LIVE `app.js:55–59 loadVideos()` now also merges both catalogs; `views/videos.js` is a dormant mirror. `P6-VIDEO-IDS.md` verified 86/86 ids, 825/825 clips, 0 broken references.**
- **Canvas scene rendering** — active renderer for the 61 point videos, verbatim legacy renderer (`makeLegacyRenderer()`) for the 25 originals (`isLegacyVideo()` regex `^VID_U\d_\d{2}$`); 1280×720 canvas, per-unit palettes, 500 ms crossfade, animated end card, isolated frame errors. Scenes come from the manifest/scenes arrays, **not** from `assets/videos/render/*.render.json` at runtime. **Tag: [IN NEW]** — `learn/site/views/videos.js:4865+` (same dual renderer).
- **Narration audio** — `data/video_audio_index.json?v=5`, `.webm` preferred with `.wav` fallback, Blob URL for reliable seeking, playback rate fitted to scene duration, next-clip prefetch, silent Web Speech fallback (`VOICE ON/OFF`). **Tag: [IN NEW]** — `learn/site/views/videos.js:4593+`.
- **Captions** — on-screen generated from `captionChunk()` word-weighted against audio; CC toggle. `.vtt` files exist for the 25 originals only (external-player artifacts). **Tag: [IN NEW]** — `learn/site/views/videos.js:4623–4642,5050`.
- **Playback speed control** — **absent**; `fitRate = clamp(clip.duration/sceneDur,.5,2)` is automatic. **Tag: [MISSING]** in old; **`[IN NEW]` in the latest new player** — `learn/site/vplayer.js:1176,1233` has a user-facing speed button (`prefs.speed`, `.bv-speed`).
- **Play/pause, seek, restart** — play/pause button, `.ecv-seek` range, clickable per-scene markers, Restart. **Tag: [IN NEW]** — `learn/site/views/videos.js:4869–4875`.
- **Recap quiz overlay** — 4 options, correct/wrong marks, `visual_explanation`, "Finish & back to library". **Tag: [IN NEW]** — `learn/site/views/videos.js:5006–5028`.
- **Resume position** — `ecbiz_video_progress` stores `watched_sec`, `completed`, `last_scene`, but `openPlayer()` always starts at `t=0` — recorded, not restored. **Tag: [PARTIAL]** — new saves the same fields but also starts at 0; no resume control.
- **Next/previous video** — **absent** from the Canvas player (only scene prev/next in standalone pages). **Tag: [MISSING]** — also absent in new.
- **Fullscreen** — no Fullscreen API; full-viewport only via `video.html` CSS. **Tag: [MISSING]** in old; **`[IN NEW]` in the latest new player** — `learn/site/vplayer.js:1677–1708` implements Fullscreen with a CSS fallback.
- **Keyboard in player** — Escape close, Space play/pause, ←/→ ±5 s. **Tag: [IN NEW]** — `learn/site/views/videos.js:5041–5077`.
- **Video library / index** — six unit groups, hero "25 videos · 6 units · 25 chapters · 3–5 min · N completed", unit filter chips, text cards (no thumbnails, no search), completed watch button ("▶ Watch concept video" / "✓ Rewatch"). **Tag: [PARTIAL]** — the new `#films` view also lists only **25** videos (browser test: 25 watch buttons, zero point-video IDs): `learn/site/app.js:287–290` calls `loadVideos()`, which reads only `videos_manifest.json`; the 61 per-syllabus-point videos are not exposed in the library. **[POST-RUN FIXED — stale:** live `app.js loadVideos()` now fetches both files and `vFilms()` renders all 86 grouped by unit with a "Syllabus point videos" subheading; `paintVideoCounts()` computes the counts dynamically. Browser re-test still pending (unverified).**
- **Video.html embed bridge** — standalone noindex page, `?id=` only; `state.byId` is built from the 25-item manifest, so all 61 point IDs end in "That video was not found." (broken deep link). Forces `#08111f` overlay and posts `fresh-video-closed` to parent. **Tag: [MISSING]** — no second HTML page or postMessage bridge in `learn/`.
- **Standalone `videos/*.html` pages** — 61 pages from `templates/video-template.html` with archetype layouts, prev/play/next *scene* controls, checkpoints, recap quizzes, keyboard Space/arrows/1–9/Enter. Their audio URLs `audio/<VIDEO.id>/n.wav` have **no `videos/audio/` folder** on disk, so they fall back to browser TTS; no app link points to them. **Tag: [MISSING]** — no standalone video pages in `learn/`.
- **Voice-samples.html / full-script.html** — dev audition page (8 British + 1 US voice) and searchable full voiceover script for all 86 videos. **Tag: [MISSING]** — no equivalents in `learn/`.
- **Pipeline (build-time)** — `tools/video_gatekeeper.py` (25 shards, approvals, word-rate/timing checks), `tools/video_render.py` (VTT + render JSON), `tools/video_voice.py`/`dev/convert_narration.js` (Kokoro q8 → WAV → 825 webm), `dev/validate_fragments.js`, `dev/integrator_merge.js` (would append the 61 fragments to the manifest — **not applied**), `dev/rebuild_lesson_videos.js`. **Tag: [MISSING] — no build tooling exists in `learn/`; build-time only, not a user-facing site feature.**
- **Original vs new video grouping — known issue in BOTH** — the old library lists only the 25 originals while the checklist opens 61 point videos that never appear in the library; the 61 standalone HTML pages are orphaned. In the new site the library also shows only 25 and the checklist has no watch button, so the 61 point videos are effectively unreachable from the UI (the `LearnTools.videos` module can merge both sets internally, but `#films` no longer uses it). **Tag: [PARTIAL]** — grouping remains incomplete in new. **[POST-RUN FIXED:** all 86 are now reachable in the live library and from lessons (`lessonVideos()` prefix match); `video.html` resolves all 61 point ids via `video-id-resolver.js`. The sets remain visually separated under a subheading, and the host iframe bridge exists only on `video.html`, not in the new SPA.**
- **Dark overlay — investigated, no obscuring bug found** — `.ecv-overlay` is `rgba(4,9,20,.92)` z-index 9999 by design, quiz overlay `rgba(5,12,24,.9)` starts `hidden`, captions are a small bottom strip, `video.html:15` forces solid `#08111f !important` to fill the embed; checklist visual overlays use `rgba(0,0,0,.75)` at z-index 1000 (below the video overlay). No always-on layer covers the canvas. `video.html` posts a close message that **no listener in `subjects/business` handles** — a host with its own dark iframe modal could get stuck (that host case was not exercised). **Tag: [PARTIAL]** — new player also uses a dark overlay; no confirmed broken bridge.

### 2.10 Boss battle and gamification

`old A`: `js/views/boss.js`, `js/views/misc.js`, shared `FreshPoints` via `js/core.js`.

- **Boss fights** — Canvas arena, 6 staged bosses (Cash-Flow Kraken, Takeover Titan, Diseconomy Dragon, Hyperinflation Hydra, Monopoly Overlord, Cambridge Grand Examiner), 3 difficulties (foundation/higher/nightmare with HP ×1/×1.35/×1.8 and 40/25/14 s per question), dodge/jump/shoot/refill/jetpack, HP/ammo/lives/tokens, enraged/critical phases, win/lose/revive. Reach: overview CTA, nav, `?open=boss-battle`/`boss`. Impl: `BOSSES`, `DIFFICULTIES`, `computeBoss()`, `startBattle()`, `frame()`, `answerQuestion()`. Keys: `ecbiz_boss_stage`, `ecbiz_boss_difficulty`, `ecbiz_boss_max_ammo` (legacy `max_ammo`), `ecbiz_boss_ammo`, `ecbiz_boss_battles_count`, `ecbiz_jetpack_unlocked`, `ecbiz_unlocked_armour`, `ecbiz_armour_id`, `ecbiz_unlocked_chars`, `ecbiz_char_id`. **Tag: [IN NEW]** — `learn/site/views/boss.js:2635` (lobby, 3 difficulties, HP/lives/ammo/jetpack/shop).
- **Question answering / damage** — correct = `55×damage×(1+min(streak,10)×0.2)`; wrong loses HP mitigated by armour; +3 points per answer (`boss-question:<id>`), +15 per stage (`boss-stage:<n>`), score `600+stage×180` × reward multiplier. **Tag: [IN NEW]** — `learn/site/views/boss.js:2105–2247`.
- **Wrong-question pool** — `ecbiz_boss_wrong_questions` miss bank written on wrong/timed-out answers, weighted `(missCount+1)^1.6` in `pickQuestion()`, focus=`missed` filter; `recordBossHit()` decrements/removes; Boss review screen can move items to `ecbiz_mcq_wrong` (2-day mastery). **Tag: [IN NEW]** — `learn/site/views/boss.js:16–20,497–511,2547–2632`.
- **GIS Points / coins / XP** — shared `window.FreshPoints` wallet via `EC.points()/earnPoints()/spendPoints()/claimedPoints()`; live header/boss badge updates; costs: jetpack 200, refill 15, armour 0–640, characters 0–520, ammo ladder, site themes 0–200, study-room themes 0/50/100, avatar up to 650. React legacy used `ecbiz_study_coins` (default 50) and `ecbiz_coins_updated` event. **Tag: [IN NEW]** — `learn/site/views/boss.js:174–205`; no separate XP system in old or new.
- **Achievements** — 14 definition-based milestones (first submission, AO2 scan, merit/distinction, 5/10 submissions, 5/15/25 checklist ratings, focus session, custom focus time, boss init, avatar stylist, 5 mastered terms) with progress bars, filters, Claim/Claim All + confetti. Key: `ecbiz_claimed_achievements`. **Tag: [IN NEW]** — `learn/site/views/achievements.js` (same 14 badges, `ecbiz_claimed_achievements`, claim tokens).
- **Avatar studio** — SVG scholar, buy/equip skin/hair/top/bottom/shoes from 5 JSON design files, randomise; rendered on boss canvas. Key: `ecbiz_avatar_customization`. Reach: header palette button overlay, boss wardrobe, `?open=avatar`. **Tag: [IN NEW]** — `learn/site/views/avatar.js`.
- **Site themes** — see §2.1. **Tag: [IN NEW]** — `learn/site/views/themes.js`.
- **Study space / focus session** — draggable, shrinkable Pomodoro widget with Lo-Fi full-screen realm, presets 5/10/12/13/15/20/25/45 + custom 1–180 min, +1/+5 min, micro/compact modes, ghost mode, ambient tracks (rain/coffee/fire/birds) with mixer/volume and Web Audio synth fallback, room themes; ≥15 min block = +10 points/day, increments sessions and streak, dispatches `ecbiz_focus_session_done`. Keys: `ecbiz_studyPos` (legacy `study_pos`), `ecbiz_studyFocusMins`, `ecbiz_studyBreakMins`, `ecbiz_studyGhost`, `ecbiz_studyMiniMode`, `ecbiz_studyStreak` (legacy `study_streak`), `ecbiz_completed_focus_sessions`/`ecbiz_studySessions`, `ecbiz_studyspace_active`, `ecbiz_used_custom_timer`, `ecbiz_study_themes`, `ecbiz_study_active_theme`. Reach: header headphone overlay, `?open=study-space`/`studyspace`, shortcuts in quiz/P1. **Tag: [IN NEW]** — `learn/site/views/study-space.js`.
- **Streaks** — study day streak (`ecbiz_studyStreak`), quiz in-run `streak`/`maxStreak` (memory only), boss `streak`/`bestStreak` (damage ×3, revive eligibility), UTC daily/weekly challenge. **Tag: [IN NEW]** — `learn/site/views/study-space.js:464,511,845`, `views/boss.js`.
- **Sounds** — boss WebAudio SFX (jump/shoot/hit/boss attack/revive/crit/jetpack) with `ecbiz_boss_sound` toggle; Study Space four looping `.ogg` ambience tracks from `actions.google.com` with mixer and master volume. No global sound setting in static port. **Tag: [IN NEW]** — `learn/site/views/boss.js:1498–1535,2300–2304`, `views/study-space.js:102–132,186–280`.
- **Artwork** — `boss-kraken-CYEgYL7e.webp` in boss lobby/arena; `study-desk-CKSFKB68.webp` as overview hero image; `study-session-CoD4ngfB.webp` as checklist hero — the latter two are **not** rendered inside the Study Space widget. **Tag: [MISSING] — none of the three `.webp` files is referenced anywhere in `learn/`.**

### 2.11 Progress / dashboard

`old A`: `js/views/progress.js`; React original `ProgressDashboard.tsx` survives minified. No chart library, no SVG/canvas charts — all "charts" are CSS width bars.

- **Stat cards** — Questions Practiced, Average Mark Score, Projected Grade, 0264 Glossary Mastery (mastered/275). Impl: `statCard()`, `:815–829`. **Tag: [IN NEW]** — `learn/site/views/progress.js:884–893`.
- **AO mastery bars** — 4 CSS bars (AO1 Knowledge, AO2 Application, AO3 Analysis, AO4 Evaluation) from summed `rec.ao` marks. Impl: `aoCard()`, `:669–681`. **Tag: [IN NEW]** — `learn/site/views/progress.js` AO cards.
- **Unit-strength bars** — 6 rows blending checklist ratings (easy 100/moderate 50/hard 0) and result percentages plus MCQ wrong-day ratios; Strong/Getting there/Needs work labels; strongest/weakest badges; async refinement after data loads. Impl: `usHtml()`, `usCollect()`, `usRefresh()`. **Tag: [IN NEW]** — `learn/site/views/progress.js:580–645`.
- **Saved answers and feedback history** — date, word count, time, marks, grade badge, expandable "Review Answer ▼" with question, student answer, examiner notes, AO1–AO4 marks; unmarked drafts section. Impl: `recordHtml()`, `draftHtml()`, `collectData()`. Keys: `ecbiz_submissions`, `ecbiz_mocks_results`, `ecbiz_p2_submissions`, `ecbiz_draft_*`, `ecbiz_p2_answers_*`, `ecbiz_completed_questions`, `ecbiz_mcq_wrong/completed/review`, `ecbiz_challenge_history`, `ecbiz_boss_wrong_questions`. **Tag: [IN NEW]** — `learn/site/views/progress.js:914–943`.
- **Export CSV** — "Export progress CSV" → `fresh-business-studies-progress-YYYY-MM-DD.csv`, formula-injection guard; includes GIS Points, MCQ completed, full evaluation JSON, all 254 syllabus points with ratings, lessons, boss misses, completed ids, drafts. **Tag: [IN NEW]** — `learn/site/views/progress.js:286–424,867`.
- **Second exporter** — `?open=export` in `extras.js` dumps every `EC.store.keys()` value as CSV rows (`ecbiz-progress-YYYY-MM-DD.csv`). **Tag: [PARTIAL]** — new has CSV export embedded in progress and checklist but no standalone export view.
- **Import** — **absent** (no `FileReader`, `<input type=file>`, drag/drop, JSON import). **Tag: [MISSING]** — also absent in new (no parity gap).
- **Clear History** — confirms, then writes `ecbiz_submissions = "[]"` and removes other keys matching `/submission|result|response/i` (including `ecbiz_mocks_results`); ratings, drafts, coins, themes, lesson progress are **not** cleared. **Tag: [PARTIAL]** — `learn/site/views/progress.js:978–990` uses the same behaviour as old (`learn/site/tools.js:285`).
- **Charts (time series / score history)** — **absent** in both old and new. **Tag: [MISSING]** — also absent in new (no parity gap).
- **Sign-in/sign-up/dashboard aliases** — all render the identical local progress page; no auth code anywhere (zero Firebase/auth matches in the 98 MB bundle); `extras.js` explicitly says accounts and Google Sheets sync were removed; React had local `ecbiz_student_code`/`ecbiz_student_name`/`ecbiz_session_token` fields cleared at boot. **Tag: [MISSING]** — no aliases or profile fields in `learn/`.
- **Goals / streaks / account fields inside dashboard** — **absent** in the old dashboard (streaks live in Study Space/Boss; challenge rewards in quiz). **Tag: [MISSING]** — also absent in new (no parity gap).

### 2.12 Study tools in misc.js and extras.js

`old A`: `js/views/misc.js` (287 KB), `js/views/extras.js` (34 KB).

- **misc — Study tools hub** — grid of 9 cards linking to review, sections, chapter sheets, archive, study space, achievements, avatar, themes, flashcards. Reach: `?open=misc`. **Tag: [IN NEW]** — `learn/site/app.js:298–302` `vTools()` catalogue (`#tools`).
- **Review** — see §2.4. **Tag: [IN NEW]** — `learn/site/views/review.js`.
- **Sections & Chapters** — 6 section pills, focused/all view, per-topic To Revise/Revised ticks (`ecbiz_revised_topics`), buttons to Compare, Chapter Summary, Interactive Visual, Google Doc, topic practice. Reach: Syllabus dropdown, mobile drawer, `?open=sections&section=N`. **Tag: [IN NEW]** — `learn/site/views/sections.js`.
- **Chapter summaries / one-page sheets** — six A4 "poster" sheets with tabs, search, stage selectors, formula/flow/quad/pills/table/chart visuals, "Diagram ↗", "Practise this topic", prev/next pager, **ðŸ–¨️ Print summary** (`window.print()` + injected `@media print` A4 CSS). Key: `ecbiz_chapterSheet`. **Tag: [IN NEW]** — `learn/site/views/chapter-sheets.js:496,846` + print CSS `app.css:977–982`.
- **Chapter-summary in-place overlay** — `role=dialog`, Escape/backdrop close, scroll lock, focus restore; simpler fallback in `app.js`. **Tag: [IN NEW]** — `learn/site/views/chapter-sheets.js:414–418` dialog.
- **Interactive section concept diagrams** — see §2.3. **Tag: [IN NEW]** — `learn/site/views/checklist.js` + `learn/site/models.js` live diagrams.
- **Archive** — link directory: official 2027 specimen P1/P2 + mark schemes + case insert, local syllabus PDF, revision guide, Cambridge 0264 portal, PapaCambridge 0450 links. No in-app paper browsing. **Tag: [IN NEW]** — `learn/site/views/archive.js` (four doc cards + portals).
- **Study space** — see §2.10. **Tag: [IN NEW]** — `learn/site/views/study-space.js`.
- **Achievements** — see §2.10. **Tag: [IN NEW]** — `learn/site/views/achievements.js`.
- **Avatar** — see §2.10. **Tag: [IN NEW]** — `learn/site/views/avatar.js`.
- **Themes** — see §2.1. **Tag: [IN NEW]** — `learn/site/views/themes.js`.
- **Flashcards** — see §2.8. **Tag: [IN NEW]** — `learn/site/views/flashcards.js`.
- **Dedicated formulas sheet** — **none**; formula content exists in chapter sheets, break-even calculator and a `formula` field on glossary data. React bundle's "Kevlar Formula Sheet" is boss armour. **Tag: [MISSING]** — also absent in new (formula text in glossary/sheets/models only; no parity gap).
- **Sources & coverage** — static provenance page: disclaimer, official-vs-practice explanation, 7 document links, six-section scope, local-data/privacy notes, copyright/feedback. Reach: `?open=sources`. **Tag: [PARTIAL]** — `learn/site/views/archive.js` + `views/sections.js` carry the PDFs/portals/Google Docs, but there is no dedicated "Sources" view.
- **Help** — static six-step guide (start here, learn, practise, drill/revisit, check record, good to know). Reach: `?open=help`. **Tag: [PARTIAL]** — `learn/index.html:67–73` has explanatory `<details>` on the start screen; no help view.
- **Export** — see §2.11. **Tag: [PARTIAL]** — embedded CSV only; no standalone view.
- **Feedback form** — **no in-app form**; "Bug / Suggestion →" is an external Google Form (`https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform`) in the Resources dropdown and mobile drawer. **Tag: [IN NEW]** — `learn/site/app.js:290,293–295` `@feedback` → the same Google Form.
- **Google Docs consolidation sheets** — hard-coded links for sections 1–5; section 6 shows "Blank for now"/"Coming soon". **Tag: [PARTIAL]** — `learn/site/views/sections.js:22–27,341` has the same 1–5 links; section 6 still missing.
- **extras index** — cards for every registered view from `VIEW_INFO` plus discovered views. **Tag: [IN NEW]** — `#tools` catalogue.
- **Legacy alias pages** — `unavailable()` stubs when a dependency view is absent. **Tag: [IN NEW] — `learn/site/app.js:317` shows exactly that message for unknown keys.**
- **Shadowed flashcards fallback** — `extras.js` registers a second flashcards deck (unit filter, shuffle, hide-known, `ecbiz_flashcards_known`) but `add()` refuses to overwrite `misc.js`'s version, so it is dead in normal load order. **Tag: [MISSING]** — no dual/shadowed deck in new.

### 2.13 Data files

Counts **measured from the files on disk** (`ConvertFrom-Json`; large banks counted by streaming `"scenario_id"` keys and cross-checked against section banks). `.gz` files are compressed copies of the `.json` files (43 files: 31 root + 6 P1 sections + 6 P2 sections); `js/fast-load.js` loads gz first, `learn/site/data.js` does the same. One difference: `glossary.json.gz` has a corrected apostrophe where plain `glossary.json` has mojibake.

| Data file (`data/`) | Records measured | Shape | Consumed by | Tag |
|---|---:|---|---|---|
| `bottom-designs.json`, `top-designs.json`, `hair-designs.json`, `shoe-designs.json` | 15 each | array | `misc.js` avatar; `learn/site/views/avatar.js` | [IN NEW] |
| `skin-tones.json` | 9 | array | same | [IN NEW] |
| `compare-notes-static.json` | 165 | array | `compare.js`; `learn/site/app.js`, `views/compare.js` | [IN NEW] |
| `glossary.json` | 275 | array | `glossary.js`, `checklist.js`, `extras.js`, `progress.js`; new `app.js`, `views/glossary.js`, `views/checklist.js`, `views/flashcards.js` | [IN NEW] |
| `lessons.json` | 6 sections × 4 = **24 lessons** | array | `lessons.js`, `videos.js`; new `app.js` | [PARTIAL] — new has 24 lessons in `app.js`, no separate lessons view |
| `mcq-section1..6.json` | 2,000 each = **12,000** | array | `quiz.js`, `boss.js`; new `app.js`, `views/quiz.js`, `drill.js`, `boss.js`, `review.js` | [IN NEW] |
| `one-page-sheets.json` | 6 | array | `app.js`, `misc.js`; new `app.js`, `views/chapter-sheets.js`, `views/sections.js`, `sheets.js` | [IN NEW] |
| `other-paper2-cases.json` | 1 | array | `paper1.js` specimen mode only | [PARTIAL] — no new consumer found |
| `paper1.json` | **6,000** sets (24,000 parts) | array | `paper1.js` fallback, `mocks.js`; new `app.js::loadPaper(1)`, `views/mocks.js` | [IN NEW] |
| `paper1-index.json` | 4 props (`sections[6]`, `topics{6}`, `topic_counts{30}`) | object | `paper1.js`, `fast-load.js` | [PARTIAL] — new `practice.js` uses `paper1-index` indirectly |
| `paper1.sections/section-1..6.json` | 1,000 each = 6,000 | array | `paper1.js::loadSection()` | [PARTIAL] — new loads section banks via `practice.js` |
| `paper2.json` | **3,000** sets (8 questions each) | array | `paper2.js` fallback, `mocks.js`; new `app.js::loadPaper(2)`, `practice.js` | [IN NEW] |
| `paper2-index.json` | 6 props (`total:3000`, `sectionSize:500`, `sections[6]`) | object | `paper2.js`, `fast-load.js`, new `practice.js` | [IN NEW] |
| `paper2.sections/section-1..6.json` | 500 each = 3,000 | array | `paper2.js`, new `practice.js::p2LazyBank()` | [IN NEW] |
| `revision-summaries.json` | 29 | array | `compare.js`; new `app.js` | [IN NEW] |
| `syllabus-sections.json` | 6 sections / 28 topics | array | `misc.js`, `checklist.js`; new `views/checklist.js`, `views/sections.js` | [IN NEW] |
| `syllabus-static.json` | **254** points | array | `checklist.js`, `progress.js`; new `app.js`, `views/checklist.js`, `views/sections.js` | [IN NEW] |
| `syllabus_videos.json` | 6 props; `videos[61]` | object | `checklist.js`; new `views/checklist.js`, `views/videos.js` | [IN NEW] |
| `top-designs.json` | 15 | array | avatar | [IN NEW] |
| `verified-p1-cases.json` | 20 (keyed by syllabus\|year\|series\|Qn) | object | `paper1.js` verified mode | [MISSING] — no new consumer found |
| `verified-p2-cases.json` | 11 (keyed by exam code) | object | `paper1.js` specimen mode | [MISSING] — no new consumer found |
| `verified-questions.json` | 189 | array | `paper1.js`; prefetched by `fast-load.js` | [MISSING] — new practice has no verified past-paper mode |
| `video_audio_index.json` | 6 props; `videos{86}`, 825 clips | object map | `videos.js` direct fetch `?v=5`; new `views/videos.js` | [IN NEW] |
| `video_captions_index.json` | 25 | object | new `views/videos.js` only (no `js/` consumer found) | [IN NEW] |
| `video_validation_report.json` | 6 props; 25 results | object | no runtime consumer (build tool writes it) | [MISSING] — build artifact, no parity gap |
| `videos_manifest.json` | 6 props; `videos[25]` | object | `videos.js`; new `app.js::loadVideos`, `views/videos.js` | [IN NEW] |
| `data/videos/fragments/VID_U*.json` | **61 files**, one video each | object | no runtime JS consumer (build-time only) | [MISSING] — build artifacts, no parity gap |
| `data/gz/*.json.gz` | 43 files | compressed copies | `fast-load.js`; `learn/site/data.js` | [IN NEW] |
| `learn/data/lesson-practice.json` (new layer) | 24 lesson keys, **72 scenarios, 288 questions** | object of arrays | new `app.js:234` only | [IN NEW] — new-site only |

**Video asset counts:** `assets/videos/render/` 25 `.render.json`, `assets/videos/captions/` 25 `.vtt`, `assets/videos/audio/` 1,773 `.wav` + 825 `.webm` across 87 directories (25 legacy + 61 point + `_voice_samples`), 6 JSON hash files. Runtime does not fetch render/fragment files directly.

### 2.14 Settings and persistence — every storage key

`EC.store` prepends `ecbiz_` (`js/core.js:92–131`). New site uses three layers: raw `biz.*` app-shell keys, `LearnData.store` → `ecbiz_*` tool keys, and the external FreshPoints wallet. No `sessionStorage`/`indexedDB` in the old static app; the React bundle clears six keys from both localStorage and sessionStorage at boot.

#### 2.14.1 Old A / shared keys

| Exact key | Meaning (default) | Who writes / reads | Tag |
|---|---|---|---|
| `ecbiz_business_tab` | last valid tab (`overview`) | W `core.js` render; R `core.js` current, React bundle | [PARTIAL] — new uses hash routes, no tab key |
| `ecbiz_theme` | site theme (`daylight` legacy `dark`→`midnight`) | W `misc.js` theme shop / FreshPoints; R HTML boot, `misc.js` | [IN NEW] `learn/site/views/themes.js:15` |
| `ecbiz_unlocked_themes` | purchased themes (`[daylight,midnight]`) | W/R `misc.js` | [IN NEW] `views/themes.js:16–17` |
| `ecbiz_study_coins` / `ecbiz_coins` | legacy coin alias (React default 50); actual balance via external FreshPoints | React bundle; `core.js` LEGACY_KEYS | [PARTIAL] — new uses FreshPoints with `ecbiz_study_coins` fallback |
| `ecbiz_submission`, `ecbiz_submissions` | submission record prefix / array (`[]`, cap 100) | W `paper1.js`, `paper2.js`, `mocks.js`; R `progress.js`, achievements, boss | [IN NEW] `views/progress.js:533`, `views/mocks.js:1361` |
| `ecbiz_mcq_wrong` | Wrong Only bank with `correctDates` (`{}`) | W/R `quiz.js`, `boss.js`, `misc.js`; R `progress.js` | [IN NEW] `views/quiz.js:28`, `views/review.js:12` |
| `ecbiz_mcq_review` | Boss/mistake review map (`{}`); raw read for nav badge | W/R `boss.js`, `misc.js`; R `app.js:457` | [IN NEW] `views/review.js:11`, `views/boss.js:16` |
| `ecbiz_mcq_completed` | answered-drill counter (`0`) | W/R `quiz.js`; R `progress.js` CSV | [IN NEW] `views/quiz.js:30`, `views/drill.js:15` |
| `ecbiz_challenge_history` | daily/weekly challenge records (`{}`) | W/R `quiz.js` | [IN NEW] `views/quiz.js:31–32` |
| `ecbiz_quickquiz_state` | quiz/drill draft (`null`/`""`) | W/R `quiz.js` | [IN NEW] `views/quiz.js:26–27` |
| `ecbiz_draft_<questionId>` | Paper 1 per-part draft (`""`) | W/R `paper1.js`, React; R `progress.js` CSV | [PARTIAL] — new stores latest answer in `biz.written` on Mark click |
| `ecbiz_recall_ratings` | Compare flashcard ratings (`{}`) | W/R `compare.js` | [IN NEW] `views/compare.js:49` |
| `ecbiz_subpoint_ratings_v2` | 254 checklist ratings (`{}`) | W/R `checklist.js`; R `progress.js`, achievements | [IN NEW] `views/checklist.js:10` |
| `ecbiz_revised_topics` | Sections revised ticks (`[]`) | W/R `misc.js` | [IN NEW] `views/sections.js:17` |
| `ecbiz_interactive_lessons_progress_v1` | lesson ratings/completion (`{}`) | W/R `lessons.js`; R `progress.js` CSV | [PARTIAL] — new reads it only in CSV; live state in `biz.done` |
| `ecbiz_interactive_lessons_hints_v1` | revealed-term indexes (`{}`) | W/R `lessons.js` | [PARTIAL] — new `app.js` hint state not confirmed under this key |
| `ecbiz_interactive_lessons_active_v1` | active lesson id (`null`) | W/R `lessons.js` | [PARTIAL] — new uses `biz.last` |
| `ecbiz_exam_layout` | `stacked`/`columns` (`stacked`; legacy `ecbiz_mock_layout` migrated+deleted) | W/R `paper1.js`, `paper2.js`, `mocks.js` | [PARTIAL] — new mocks only; new practice has no layout |
| `ecbiz_question_flags` | local flag-issue reports (`[]`) | W/R `boss.js`, `paper1.js`, `paper2.js` | [IN NEW] `views/boss.js:20` (practice flag dialog unverified) |
| `ecbiz_flagged_question_ids` | legacy flagged ids (`[]`) | W/R `paper1.js`, `paper2.js` | [MISSING] — no new consumer found |
| `ecbiz_completed_questions` | done question ids (`[]`) | W/R `paper1.js`, `paper2.js`, `mocks.js`; R `progress.js` | [IN NEW] `views/mocks.js:234`, `views/progress.js:402` |
| `ecbiz_bookmarked_questions` | Paper 1 bookmarks (`[]`) | W/R `paper1.js` | [PARTIAL] — `learn/site/tools.js:421` reads it for the progress CSV; no practice bookmark UI. |
| `ecbiz_p1_studio_state` / legacy `ecbiz_practice_session_state` | Paper 1 studio state (`null`) | W/R `paper1.js`; shape migration in `core.js` | [PARTIAL] — new `biz.pr` holds `{unit,at,q}` |
| `ecbiz_p1_last_position` | P1 position (`null`) | W/R `paper1.js` | [PARTIAL] — new `biz.pr` |
| `ecbiz_p2_position` / legacy `ecbiz_p2_last_position` | P2 `{index,qidx}` (`null`); legacy shape migration only for numeric ids | W/R `paper2.js`; `core.js` LEGACY_SHAPES | [PARTIAL] — new `biz.pr`, no timer |
| `ecbiz_p2_drafts` | P2 drafts `{scenarioId:{qIndex:text}}` (`{}`) | W/R `paper2.js` | [PARTIAL] — new `biz.written` on Mark click |
| `ecbiz_p2_submissions` | P2 scored submissions (`[]`) | W/R `paper2.js`; R `progress.js` | [PARTIAL] — new `biz.written` only |
| `ecbiz_p2_bookmarks` | P2 bookmarks (`{}`) | W/R `paper2.js` | [PARTIAL] — `learn/site/tools.js:421` reads it for the progress CSV; no practice bookmark UI. |
| `ecbiz_p2_coins_awarded` | per-question P2 reward guard (`{}`) | W/R `paper2.js` | [MISSING] — key absent in `learn/`; FreshPoints claims replace the guard. |
| `ecbiz_p2_answers_<scenarioId>` | legacy standalone P2 answers (`{}`); A has no writer | R `progress.js` CSV; W React | [MISSING] — orphaned legacy key |
| `ecbiz_finance_exam_draft` | in-progress mock answers/time (`null`) | W/R/Del `mocks.js` | [IN NEW] `views/mocks.js:44–46` |
| `ecbiz_mocks_results` | mock results (`[]`, cap 30) | W/R `mocks.js`; R `progress.js` | [IN NEW] `views/mocks.js:1336` |
| `ecbiz_video_progress` | `{watched_sec,completed,last_scene}` (`{}`) | W/R `videos.js`, `video.html` shim | [IN NEW] `views/videos.js:7` |
| `ecbiz_glossaryMastered` / legacy `ecbiz_mastered_terms` | mastered glossary ids (`[]`) | W/R `glossary.js`, `misc.js`; R `progress.js` | [IN NEW] `views/glossary.js:13` |
| `ecbiz_glossaryHideMastered` | hide-mastered toggle (`false`) | W/R `glossary.js` | [IN NEW] `views/glossary.js:15` |
| `ecbiz_flashcardPosition` | flashcard index (`0`) | W/R `misc.js` | [PARTIAL] — new `biz.cards` via FreshCards |
| `ecbiz_flashcards_known` | known ids in shadowed fallback deck (`[]`) | W/R `extras.js` (dead in normal load order) | [MISSING] — no fallback deck in new |
| `ecbiz_chapterSheet` | selected chapter sheet (`"1"`) | W/R `misc.js` | [IN NEW] `views/chapter-sheets.js:362` |
| `ecbiz_studyPos` / legacy `study_pos` | widget x/y (`null`) | W/R `misc.js` | [IN NEW] `views/study-space.js:449` |
| `ecbiz_studyFocusMins` / legacy `study_focus_mins` | focus minutes (`25`) | W/R `misc.js` | [IN NEW] `views/study-space.js:460` |
| `ecbiz_studyBreakMins` | break minutes (`5`) | W/R `misc.js` | [IN NEW] `views/study-space.js:461` |
| `ecbiz_studyGhost` / legacy `study_ghost` | ghost mode (`false`) | W/R `misc.js` | [IN NEW] `views/study-space.js:462` |
| `ecbiz_studyMiniMode` / legacy `study_minimode` | micro/compact (`micro`) | W/R `misc.js` | [IN NEW] `views/study-space.js:463` |
| `ecbiz_studyStreak` / legacy `study_streak` | day streak (`0`) | W/R `misc.js` | [IN NEW] `views/study-space.js:464` |
| `ecbiz_studySessions`, `ecbiz_completed_focus_sessions` | focus session counts (`0`) | W/R `misc.js` | [IN NEW] `views/study-space.js:452` |
| `ecbiz_studyspace_active` | widget open flag (`false`) | W/R `misc.js` | [IN NEW] `views/study-space.js:456` |
| `ecbiz_used_custom_timer` | custom focus timer used (raw `"true"`, default false) | W `misc.js` achievements; R `misc.js` | [IN NEW] `views/study-space.js:875`, `views/achievements.js:239` |
| `ecbiz_study_themes`, `ecbiz_study_active_theme` | room themes (`[default]` / `default`) | W/R `misc.js` | [IN NEW] `views/study-space.js:513` |
| `ecbiz_avatar_customization` | avatar wardrobe (`{}`/default object) | W/R `misc.js`, boss | [IN NEW] `views/avatar.js:19` |
| `ecbiz_claimed_achievements` | claimed badges (`[]`) | W/R `misc.js` | [IN NEW] `views/achievements.js:8` |
| `ecbiz_boss_stage`, `ecbiz_boss_difficulty`, `ecbiz_boss_battles_count` | stage `1`, difficulty `foundation`, battles `0` | W/R `boss.js` | [IN NEW] `views/boss.js:729,811,1083` |
| `ecbiz_boss_max_ammo` / legacy `ecbiz_max_ammo` | max ammo (`20`, clamp 20–100) | W/R `boss.js`, React shop | [IN NEW] `views/boss.js:1050` |
| `ecbiz_boss_ammo` | current ammo (default = max) | W/R `boss.js` | [IN NEW] `views/boss.js:1053` |
| `ecbiz_boss_sound` | boss SFX toggle (`true`) | W/R `boss.js` | [IN NEW] `views/boss.js:813,2302` |
| `ecbiz_boss_filters` | boss filters (`{}`) | W/R `boss.js` | [IN NEW] `views/boss.js:19` |
| `ecbiz_boss_wrong_questions` | boss miss bank (`{}`) | W/R `boss.js`; R `progress.js` CSV | [IN NEW] `views/boss.js:18,496` |
| `ecbiz_jetpack_unlocked`, `ecbiz_unlocked_armour`, `ecbiz_armour_id`, `ecbiz_unlocked_chars`, `ecbiz_char_id` | boss progression/shop | W/R `boss.js` | [IN NEW] `views/boss.js:1060–1062,2341–2356` |
| `ecbiz_qwen_preferred_tier`, `ecbiz_qwen3_cached_tier_v2` | legacy tier flags (truthy `"0.6b"`); `core.js` maps either to cached=true | W `ai-marker.js` raw; R `core.js` | [MISSING] — no tier keys in new |
| `ecbiz_qwen3_cached_v2` | cached-model boolean (`false`) | R `ai-marker.js`; W React | [PARTIAL] — new delegated engine uses `qwen3_gguf_cached_v1` instead |
| `ecbiz_qwen3_gguf_cached_v1` | GGUF downloaded flag (`false`) | W/R `ai-marker.js` | [PARTIAL] — used by the shared engine outside `learn/`. |
| `ecbiz_syllabus_notes_v1` | claimed checklist notes key — **no reader/writer found** | documented only (doc lead) | [MISSING] — also absent in new |

#### 2.14.2 Old B (React bundle) only keys

| Key | Meaning / note | Tag |
|---|---|---|
| `ecbiz_session_token`, `ecbiz_student_code`, `ecbiz_student_name`, `ecbiz_study_code` | former account/session fields — cleared at boot by `Mt()`; no reader found; removed auth feature | [MISSING] — no accounts in new |
| `ecbiz_roster_seeded`, `ecbiz_sheet_hydrated` | internal markers, cleared at boot **(unverified meaning)** | [MISSING] |
| `ecbiz_p1_scenario`, `ecbiz_p1_part`, `ecbiz_p1_section`, `ecbiz_p2_scenario`, `ecbiz_p2_qidx` | legacy position mirrors written by React `kn()`/`jn()` | [PARTIAL] — new uses `biz.pr` |
| `ecbiz_qwen_status`, `ecbiz_coins_updated`, `ecbiz_achievements_updated` | **events**, not stored keys (status/claim notifications) | [MISSING] — confirmed absent in `learn/`. |
| `ecbiz_focus_session_done` | **event** in both layers (A detail `{count,sessions}`, B `{count}`) | [IN NEW] `views/study-space.js:849` |

#### 2.14.3 Cache Storage (not localStorage)

- `ecbiz-business-qwen3-gguf-v1` — Cache API namespace for GGUF shards (`ai-marker.js:1590,1665`); **old A**. **Tag: [PARTIAL] — cache handled by the shared engine outside `learn/`.**
- `transformers-cache-0264-v4` — pinned ONNX cache namespace (`core.js:237`, worker `env.cacheKey`); **old A/B worker**, vestigial in static build. **Tag: [MISSING] — no worker/cache namespace in `learn/`**
- `transformers-cache` — worker default before override. **Tag: [MISSING]**

#### 2.14.4 New-site-only keys (for reference)

Raw `biz.done` (completed lessons `[]`), `biz.stats` (`{c:0,cr:0}`), `biz.last` (`''`), `biz.pr` (`{unit:'1',at:{},q:''}`), `biz.written` (`{}`), `biz.syl` (`[]`), `biz.qz` (`0`), `biz.cards` (FreshCards store key) — `learn/site/app.js:9,12–13`, `practice.js:8`. `ecbiz_` keys unique to the new site: `ecbiz_glossaryHideMastered`, `ecbiz_recall_ratings` (shared), `ecbiz_mocks_results`, `ecbiz_quickquiz_state`, `ecbiz_mcq_drill_state`, `ecbiz_challenge_history`, `ecbiz_boss_filters`, `ecbiz_question_flags`, `ecbiz_chapter-sheets-nav`, `ecbiz_checklist-nav`, `ecbiz_study_*` family, `ecbiz_video_progress`. No `fresh_` prefixed keys; no `sessionStorage`/`indexedDB`/Cache API in `learn/` itself.

### 2.15 Keyboard shortcuts and hidden/secret features

**Old-site key handlers** (all verified by grep of `keydown`/`keyup`/`keypress`):

| Key(s) | Action | File / function | Tag |
|---|---|---|---|
| `Escape` / keyCode 27 | close chapter-summary overlay, restore scroll/focus | `js/app.js` `chapterOverlayKey()` | [IN NEW] `views/chapter-sheets.js:414–418` |
| `Escape`, `Space`, `←`, `→` | video player: close, play/pause, ±5 s | `js/views/videos.js:5035–5048` | [IN NEW] `views/videos.js:5041–5077` |
| `1`–`4` or `A`–`D` | Boss answer selection | `js/views/boss.js:1447–1478` | [IN NEW] `views/boss.js:1609–1642` |
| `Space`/`↑` (jump), `F` (shoot), `R` (refill), `Shift`/`W`/`J` (jetpack, unlock required), `Escape`/`P` (pause) | Boss battle controls; modifiers and typing in inputs ignored | `js/views/boss.js:1479–1481`, on-screen `kbd` hints | [IN NEW] `views/boss.js` |
| `Escape` | close checklist visual overlay | `js/views/checklist.js:1718–1726` | [IN NEW] `views/checklist.js:1836` |
| `Enter` | flip glossary flashcard | `js/views/glossary.js:320–327` | [IN NEW] `views/glossary.js:405` |
| `Enter` | flip compare flashcard | `js/views/compare.js:710–717,766–771` | [IN NEW] `views/compare.js` |
| `Escape` | close Paper 1 dialogs | `js/views/paper1.js:3201–3207` | [MISSING] — no Escape/dialog handler in new practice; `tools.js:579` handles compare arrows only. |
| `Escape` | close P2 flag/picker dialog | `js/views/paper2.js:2242–2249` | [GUESS] |
| `Enter` (`data-act=answer`), `Escape` (dialog close) | review answer / close dialog | `js/views/misc.js:761–766,1875–1885` | [IN NEW] `views/review.js:665` |
| `Enter` (custom minutes 1–180), `Escape` (store→mixer→modal) | Study Space | `js/views/misc.js:2483–2495` | [IN NEW] `views/study-space.js:1077–1090` |
| `Escape` | achievements / avatar / theme shop / section diagram dialogs | `js/views/misc.js:2777–2779,3132–3139,3406–3425,3877–3880` | [IN NEW] corresponding new views |
| `←`, `→`, `Space` | flashcard prev/next/flip | `js/views/misc.js:3534–3538` | [IN NEW] `views/flashcards.js` |
| `Space`, `←`/`→` (scene), `1`–`9` (checkpoint/recap), `Enter` | standalone `videos/*.html` pages from `templates/video-template.html` | `templates/video-template.html:682–703` | [MISSING] — no standalone pages in new |
| `/` (focus search), `Escape` (clear/blur), `Enter` (first result) | **new site only** | `learn/site/app.js:402–405` | [IN NEW] |

**No global shortcut help overlay** exists in the old site; only contextual `kbd` chips in Boss Battle and per-video hints. **Tag: [MISSING]** — no `?` cheat sheet in new either.

**Hidden/secret features** — none found: no Konami code, magic-word sequence, logo-click counter, admin/god mode or debug query flag. Internal hooks only: `EC.__fastLoadInstalled`, `window.__p1EscapeBound`, `window.__err` (optional video error hook), `window.__fvOpen` (embed state), `ecbiz_focus_session_done` (event). Boss jetpack/armour/character unlocks are normal point purchases, not cheats. Extensive logging is absent (2 `console.log` in `ai-marker.js`, one `console.error` in `videos.js`). **Tag: [IN NEW]** — no easter eggs confirmed in new either.

**URL parameters / query flags (old A)** — `open`, `tab` (router); `id` (video); `mode=drill`; `section`, `rating`, `q` (checklist); `section` (compare, sections, chapter-sheets); `lesson`, `section` (lessons); `unit`, `topic`, `topics`, `q`, `set`, `part` (Paper 1); `case`, `unit`, `q`, `search` (Paper 2). `?v=` is only a cache-bust suffix. `location.hash` is not used by the old app. **Tag: [PARTIAL]** — new uses hash-only routes and mirrors tool state into `#tool/open=…&k=v`; no `?open=` parameters.

### 2.16 Other

- **Shared FreshPoints wallet** — `Business.html`/`index.html` load external `../fresh-embed.js`, `../../gis-points.js/css`; `core.js` wraps `balance/earn/spend/claims` subject-tagged "Business"; header/boss balances update live. Internal wallet keys were not inspected (outside the requested scope). **Tag: [IN NEW]** — `learn/index.html:4–5` loads the same wallet; new tools call `FreshPoints` with the same tag.
- **Reward claim tokens** — `boss-question:<id>` +3, `boss-stage:<n>` +15, `checklist:<id>` +2, `lesson:<id>` +10, `paper1:<id>` +10, `paper2:<key>` +10, `mcq:<id>` +3, `drill:<date>` +10, `challenge:daily/weekly` +10/+20, `focus:<date>` +10, `achievement:<id>` +5–15. **Tag: [PARTIAL]** — new uses `FreshPoints.earn("Business",…)` with different claim tokens (`mock:<id>:<date>` in `tools.js:749`, `biz-lesson:<id>` in `app.js`, `achievement:<id>` in achievements).
- **Notifications/reminders/push** — **absent** in old (in-app toasts only); no `Notification`/`requestPermission`. **Tag: [MISSING]** — also absent in new (no parity gap).
- **Offline/PWA** — **absent** in both (only gzip data caching and cached AI weights after download). **Tag: [MISSING]** — no parity gap.
- **Analytics/telemetry** — **absent** in both; only a few `console.*` calls and a worker error handler. **Tag: [MISSING]** — no parity gap.
- **Print styles / print button** — chapter-summary "ðŸ–¨️ Print summary" with injected A4 `@media print`; `style.css` has global print rules hiding chrome. **Tag: [IN NEW]** — `views/chapter-sheets.js:496,846` + `app.css:977–982`.
- **i18n / admin-teacher-parent modes** — **absent** in both; all pages `lang="en"` (video/templates `en-GB`). Only feedback links and local "Flag issue" notes. **Tag: [MISSING]** — no parity gap.
- **Town / map / spatial scene** — **absent** in old; nearest concepts are the Study Space "Focus Realm" and interactive section diagrams. **Tag: [IN NEW]** — new `learn/site/town.js` canvas start-screen scene with six selectable business ideas; not gamification (no points/keys).
- **Data import** — **absent** in old and new (CSV export only; no `FileReader`/file input). **Tag: [MISSING]** — no parity gap.
- **Overlays vs routes** — old header opens Study Space, Avatar and Achievements as in-place overlays with route fallback; new uses hash-route view modules. **Tag: [PARTIAL]** — functionally equivalent, not same UX; note `fresh-embed.js:34` now redirects unframed old entry pages to `learn/`, so the old app is reachable only inside a same-origin iframe.
- **`ECBizVideo` cross-view API** — `videos.js:5203`, consumed by checklist. **Tag: [PARTIAL]** — new `LearnTools.videos.open()` with `#films` fallback.

---

## Removed in history (git, read-only)

Git was available only via the GitHub Desktop bundle (`C:\Users\jayde\AppData\Local\GitHubDesktop\app-3.7.0\resources\app\git\cmd\git.exe`, v2.56.1). Only read-only commands were run (`version`, `rev-parse`, `status`, `log`, `show --stat`).

- **Auth / cloud sync removed** — commit `55a69fe` ("Keep Business and Economics progress local and add CSV downloads"): `AuthShell.tsx`, `useStudentDatabase.ts`, `appsScript.ts`, `auth.ts`, `sheetSync.ts`, `SignInPage.tsx`, `SignUpPage.tsx`, `StudyDashboard.tsx`, `apps-script/Code.gs`, `.env.example`; `progress-export.ts` added. **Tag: [MISSING]** — no accounts in new.
- **Next.js/Vercel scaffold + exam tools removed** — `789e3de` ("SO BASICALLY IT SHOULD WORK"): `next.config.mjs`, `vercel.json`, `postcss.config.mjs`, `src/app/*`, `api/study-space/route.js`, `components/StudySpace.jsx`, `lib/supabase-vault.js`, `eslint.config.mjs`, `fix.cjs`, `fix2.cjs`, `FinanceExamStudio.tsx`, `FocusTimer.tsx`, `OnePageSummary.tsx`, `lib/data/{blueprints,finance-exam}.ts`, `lib/routes.ts`, plus bulk `assets/aistudio/**` PDFs/TXTs (also `e28098e`).
- **Economics-in-Business components removed** — `db77f28`: `EconomicsCoOp.tsx`, `EconomicsStudio.tsx`, `SubjectSelectionStartPage.tsx`, `lib/data/econs-data.ts`.
- **Flag-question source removed then reimplemented** — added `b0693c4`, deleted `36715a5`: `FlagQuestionButton.tsx`, `lib/flags.ts` (flag dialogs later reimplemented in `js/views/*`).
- **Stale generation/staging artifacts removed** — `e28098e` (500 generated `paper2/sets/wave_02..10/*.json`, `P2_ALL_CASES.txt`, etc., `data-staging/**`), `8e9640b` (`sheet-preview.html`), `89165f6` (duplicate `business2.js`, `main.css`, `main2.css`, `main2.js`, `style.css`); hashed asset bundles repeatedly replaced.
- **Learn-site history** — only 4 commits (`89538cf`, `78d1cf3`, `7a83169`, `535f312`); **no deletions** under `subjects/business/learn`.

Docs `FEATURE-PARITY-MATRIX.md`, `PARITY-AUDIT-MASTER.md` and `PARITY-AUDIT-MASTER-v2.md` were read as leads only; their claimed OPEN items (e.g. the layout toggle) are often stale versus current code, and the backup snapshot they compare against (`backup/20261123-1530-before-static-conversion/`) no longer exists on disk, so their verdicts could not be checked.

---

## Counts summary

- **Routes / registered view names (`old A`):** 27 canonical views + 38 registered names including aliases; 7 static HTML entry pages in the workspace (1 canonical SPA, 1 alternate, 1 React rollback entry, 1 video embed, 2 dev utilities, 1 themed 404). New site: 13 static hash routes + 18 tool keys over 19 view modules (dormant mirrors); live modules are `app.js`, `tools.js`, `practice.js`, `sheets.js`, `vplayer.js`, `chrome.js`, `history.js`, `marking-view.js`, `pastpapers.js`. Post-run adds `#pastpapers` / `#tool/pastpapers` and a real 404 route.
- **Feature bullets inventoried:** 226 (this document, sections 2.1–2.16, plus Step 1), plus the 12-row post-run correction table above.
- **Storage keys:** ~75 distinct old keys (≈55 shared/old-A keys, ≈12 bundle-only keys/events, 3 Cache namespaces) + **12 raw `biz.*` keys** (`biz.done`, `biz.stats`, `biz.last`, `biz.syl`, `biz.pr`, `biz.written`, `biz.cards`, `biz.qz`, `biz.history`, `biz.practice_layout`, `biz.drafts`, `bizvideo.prefs`) and ≈45 `ecbiz_*` keys in the new site. No `sessionStorage`/`indexedDB`; external wallet key `fresh:gis-points:v1`.
- **Data files:** 31 root `data/*.json` + 12 section banks + 61 video fragments + 43 `.gz` counterparts + 1 `learn/data/lesson-practice.json` = **148** JSON/gz data files in scope (`P6-B.md` measured 147 files under `data/` recursively: 104 JSON + 43 gz; all parse); 61 standalone video HTML pages are separate. Verified banks: 12,000 MCQs, 6,000 P1 sets/24,000 parts, 3,000 P2 sets/24,000 parts, 189 verified questions + 20 P1/11 P2 case keys, 254 syllabus points, 275 glossary terms, 24 lessons/72 scenarios/288 lesson-practice questions.
- **Videos:** 25 original chapter films + 61 newer per-syllabus-point videos = **86** in the audio index; 61 standalone `videos/*.html` pages; 25 render JSONs; 25 VTT captions; 825 `.webm` narration clips (213 original + 612 point) and 1,773 `.wav` source clips. `P6-VIDEO-IDS.md`: 86/86 audio folders, 0 broken references; 25/25 caption+render manifests; 61/61 fragments resolve.
- **Lessons:** 24 (6 × 4). **Syllabus points:** 254. **Glossary terms:** 275. **MCQs:** 12,000. **Paper 1 sets:** 6,000. **Paper 2 sets:** 3,000.
- **Tests (re-run at sign-off):** `node --test` in `subjects/business/tests` = **19 tests, 16 pass, 3 fail** (two `business-marking-engine.test.mjs` harness readiness asserts, one stale `video-sync.test.mjs` regex). `package.json` has no `test` script; `node --test subjects/business/tests/` fails on Node 24.

Everything above is an inventory only. No file other than this document and `FEATURES-OLD-SITE-GAPS.md` was created or modified; no builds, formatters, or history-changing git commands were run.\n\n**Browser verification performed (old site, served over HTTP inside a same-origin iframe):** the cold-visit "Watch concept video" button is a silent no-op; after loading the Videos module it opens the player and the canvas is visible; the Paper 1 layout toggle changes computed `grid-template-columns` from one column (1091.6px) to two (502.2px + 571.0px) and persists `ecbiz_exam_layout`; the mock "Resume exam" button generates a different case (`P1_SET_1979` instead of `P1_U2_SET_176`) and loses the typed answer, while navigating away and back without the picker restores it; the first lesson rating writes `ecbiz_interactive_lessons_progress_v1` and spawns 70 confetti pieces.\n\n**Links to the Business site (checked):** `subjects/business.html` meta-refreshes to `./business/learn/index.html#start`; `subjects/fresh-embed.js:27–34` maps old `?open=` routes and redirects unframed workspace pages to `business/learn/…`; repo `index.html`, `subjects/economics.html`, `subjects.json` and `gis-points.js` all point at the business site (mostly the learn entry).

**New-site browser verification (after concurrent commits resolved the merge conflicts):** learn/index.html now loads without console errors. #practice renders 4 answer textareas, Mark scheme buttons, section filters, but **no layout toggle or timer**. #films renders **25** videos only (no VID_Ux_xxNN IDs); the player has working speed and fullscreen controls. #tool/checklist has **no Watch concept video button**. #tools lists 13 tools (progress, checklist, review, achievements, mocks, marker, papers, quiz, drill, compare, sheets, boss, focus).

**(That paragraph is the pre-fix smoke test and is now stale — kept as evidence.) Post-run verification at sign-off:** no full browser click-through was completed after the fixes (`P6-A.md`, `P6-C.md`, `P6-E.md` still show pending checklists). Current claims are **code-/data-verified** from the post-run notes and direct source reads: the live `#films` merges 86 videos and gates CC on the caption index; `app.js` mounts chrome/footer, serves a 404 view and the verified-past-papers route; `practice.js` wires layout/timers/drafts/history-recording/AO chips/command-word help/paragraph audit; `video.html` uses `video-id-resolver.js`; `mock-resume.test.mjs` passes 8/8; all 17 sampled official PDF URLs return 200. **Unverified:** post-fix local-AI reason line in a fresh browser context, video overlay/audio/postMessage for a 61-point id, new chrome/pastpapers/404 UI click-through, and the 360–1440px viewport pass. An uncommitted marker strictness/accuracy change was in flight in `js/views/ai-marker.js` and `learn/site/practice.js` (+235/+248 lines) and is deliberately **not** marked fixed.
