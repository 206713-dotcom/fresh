# EcBiz

### Cambridge IGCSE Business Studies (0264), with exam-style practice and feedback.

**EcBiz is an independent, student-built revision platform for Cambridge IGCSE Business Studies (0264).** It turns the syllabus into a loop: learn the idea — in an interactive lesson or a short animated concept video — answer the command word, get marked against the assessment objectives, find the gap, and come back to it later.

**Built by a Year 11 student.**

**Where it stands:** EcBiz has been tested with a small group of classmates and shared with my school for review. It is in early use, not widely used, and I am not claiming otherwise.

*README last reviewed: 30 November 2026 — describes the static, zero-build app, the 86-video library (25 topic videos and 61 syllabus-point videos), the Learn study site and service worker, the key-term definition popovers, and the 231-test local suite.*

[Source on GitHub (Fresh hub)](https://github.com/206713-dotcom/fresh) · [Report an issue](https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform) · [Run it locally](#run-ecbiz-locally) · [Deploy your own](#deploy-ecbiz)

[![Vanilla JS](https://img.shields.io/badge/Frontend-Vanilla_JS-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Static HTML](https://img.shields.io/badge/Site-Static_HTML-0F2042?logo=html5)](index.html)
[![Canvas visualiser](https://img.shields.io/badge/Visuals-Canvas_2D-38BDF8)](VIDEO_PIPELINE.md)
[![Local narration](https://img.shields.io/badge/Narration-Local_audio-10B981)](VIDEO_PIPELINE.md)
[![Concept videos](https://img.shields.io/badge/Videos-86_videos_·_825_scenes-7C3AED)](#concept-videos)
[![Local AI](https://img.shields.io/badge/AI-Qwen_3_0.6B_·_CPU%2FWASM-FF6F00)](js/views/ai-marker.js)
[![Local progress](https://img.shields.io/badge/Progress-This_browser-203e32)](#local-progress-and-privacy)
[![Local tests](https://img.shields.io/badge/Tests-231_passing-2ea043)](#quality-and-verification)
[![Licence: MIT](https://img.shields.io/badge/Licence-MIT-2ea043.svg)](#licence)

> **Independent student project.** EcBiz is not affiliated with, endorsed by, or connected to Cambridge International. It is a revision aid, not an official qualification resource. Always check the official syllabus and mark scheme.

---

## Contents

1. [Why EcBiz exists](#why-ecbiz-exists)
2. [My role, honestly](#my-role-honestly)
3. [By the numbers](#by-the-numbers)
4. [What is inside](#what-is-inside)
5. [How the marking works](#how-the-marking-works)
6. [Concept videos](#concept-videos)
7. [Architecture](#architecture)
8. [Data model](#data-model)
9. [Local progress and privacy](#local-progress-and-privacy)
10. [Content and accuracy](#content-and-accuracy)
11. [Run EcBiz locally](#run-ecbiz-locally)
12. [Deploy EcBiz](#deploy-ecbiz)
13. [Project structure](#project-structure)
14. [Quality and verification](#quality-and-verification)
15. [How this grew](#how-this-grew)
16. [Roadmap](#roadmap)
17. [Credits](#credits)
18. [Licence](#licence)

---

## Why EcBiz exists

I am a Year 11 student taking Cambridge IGCSE Business Studies. The syllabus is huge: six sections, more than twenty-five chapters, hundreds of definitions, formulas and case-study skills, and four assessment objectives that all have to show up in the right proportion. The exam rewards **exact** wording. A vague answer can lose the mark even when the idea behind it is right.

Most revision material I could find fell into two camps:

- **Passive** — read a textbook, watch a video, highlight notes. Comfortable, but it never tests whether you can *produce* the Cambridge wording under pressure.
- **One-shot** — a worksheet you complete once and throw away. No repetition, no tracking, no sense of progress.

EcBiz started as a **Social and Emotional Learning (SEL) wellbeing activity** — a small "build something that helps your classmates" project. A handful of flashcards for a few friends grew, week by week, into a revision platform after classmates told me they needed more practice material.

The goal: give students exam-style questions, feedback on wording, a clear record of what they have mastered, and a progress trail they can review on their own device — free, in a browser, with no account or paywall.

---

## My role, honestly

Below is how the work was divided: what I designed and tested myself, and what was generated with tools.

- **I designed, built, tested and maintain EcBiz, working with AI coding tools.** The product decisions, the feature design, the layout, the marking logic and the testing were mine. The code was written with AI assistants that I prompted, reviewed, ran and debugged.
- **The practice question bank was generated with Gemini, using Cambridge model answers as the source material.** The questions follow the syllabus and the mark-scheme shape, but they are practice questions, not past papers. I checked and edited them, but they are not official Cambridge documents.
- **What I personally focused on:** designing the features, fixing confusing layouts based on feedback from my classmates, and calibrating the AI marker against the assessment objectives. I marked test answers against the mark scheme, compared the engine's mark, and changed the rules where they disagreed. The video scripts and scene packages were likewise checked against the 0264 syllabus, the maths and the pacing before release.
- **What I can confidently explain in person:** every feature listed below, why it exists, how marking works in plain English, where the content came from, what the app does well, and what it does badly. For code I did not write line by line, I can explain the intended behaviour and show the tests I ran; where I cannot explain an implementation detail, I say so and check it.
- **Testing so far:** EcBiz has been used and tested by my classmates, and it has been submitted to my school for review. It does not have widespread adoption, a user base, or official endorsement. The feedback link at the top is a real way to report mistakes.

---

## By the numbers

| What | How much | Where it lives |
|---|---:|---|
| MCQ drill bank | **11,965** questions (the 35 duplicate texts were removed; 27 chapters) | `data/mcq-section1..6.json` |
| Paper 1 scenarios | **6,000** (1,000 per section) | `data/paper1.json` |
| Paper 1 structured questions | **24,000** — every set uses a = 2, b = 4, c = 6, d = 8, giving 6,000 questions at each mark value (120,000 marks in total) | same |
| Paper 2 case studies | **300** written for Fresh (50 per syllabus section) offered in practice; the old 3,000 machine-made cases stay in the bank but are hidden (`left_out` in `data/paper2-index.json`) | `data/paper2.sections/paper2-section-56.json` |
| Paper 2 structured questions | **24,000** (12,000 × 8-mark, 12,000 × 12-mark; 240,000 marks) | same |
| Verified past-paper questions | **189** (97 Paper 1, 92 Paper 2) | `data/verified-questions.json` |
| Verified past-paper case studies | **31** (20 Paper 1 scenarios, 11 Paper 2 cases) | `data/verified-p1-cases.json, data/verified-p2-cases.json` |
| Interactive lessons | **24** across all six sections (118 concept cards, 321 minutes) | `data/lessons.json` |
| Granular syllabus statements | **254**, across 61 subtopics and 29 topic codes | `data/syllabus-static.json` |
| Concept videos | **86** narrated videos — **25** topic videos covering all 25 chapters (213 animated scenes, 3 min 40 s – 4 min 38 s each, ~102 min total) and **61** syllabus-point videos (612 scenes) | `data/videos_manifest.json`, `data/syllabus_videos.json` |
| Video assets | **825** narration clips (213 for topic videos, 612 for syllabus-point videos), **25** WebVTT caption files and **25** render manifests for the topic videos, **24** per-lesson video slices and **61** fragments | `assets/videos/`, `data/video_audio_index.json`, `data/video_captions_index.json`, `data/video-slices/` |
| Glossary terms | **275** | `data/glossary.json` |
| Advantages/disadvantages notes | **165** | `data/compare-notes-static.json` |
| Revision summaries | **29** | `data/revision-summaries.json` |
| Chapter summaries | **6** printable sheets, **28** topic blocks | `data/one-page-sheets.json` |
| Precompressed data files | **43** gzip files (31 data-bank copies plus 12 section files); the 18 active banks go from **~97 MB raw to ~19 MB** transferred | `data/gz/`, `data/paper1.sections/`, `data/paper2.sections/`, `js/fast-load.js` |
| Mock exam formats | **5** (Full Paper 1 exam, Full Paper 2 exam, Paper 1 Mock, Paper 2 Full Mock, Paper 2 Short Mock) | `js/views/mocks.js` |
| Achievements | **14** defined; the Learn tool normally shows **13** until the avatar-styling milestone is met | `js/views/misc.js`, `learn/site/tools.js` |
| Themes | **5** (2 free, 3 points-unlocked) | `js/views/misc.js` |
| Boss encounters | **6** | `js/views/boss.js` |
| Automated tests | **231** passing across **43** Business test files | `tests/*.test.mjs` |

That is **11,965 multiple-choice questions**, **48,000 structured Paper 1 and Paper 2 questions**, a separate **189-question verified archive**, **86 narrated concept videos** with 825 audio clips, and lesson, glossary and revision material spanning all six sections.

One caveat: the large practice banks were generated with AI (Gemini) using Cambridge model answers as the basis, then checked and edited by me. They are built to *match* the syllabus, not to be official material. The separate verified archive (see *What is inside*, item 5) is the part of the app built from inspected Cambridge past papers.

---

## What is inside

### 1. Learn: 24 interactive lessons

The lessons live in `data/lessons.json`: six sections of four, 118 concept cards and 321 minutes of guided work. The canonical URL redirects into the Learn study site, where each lesson carries its objective, concept notes, an embedded concept video, a live model where one exists, a one-page sheet, key points, "Weigh it up" comparison notes, an exam tip, syllabus codes, a five-question MCQ checkpoint and written "Case" practice cards. The older workspace lesson studio remains in the repository and can be opened directly from `Business.html`.

A lesson contains:

- a clear learning objective and an estimated time;
- concept notes in which key terms are marked with `[[term]]` tokens;
- in the workspace studio, those tokens become dotted blanks: tap a blank or press **Hint** to reveal the next 25% of hidden terms, so recall is gradual rather than all-or-nothing, with **Hide** and **Reset all terms** to quiz yourself again;
- on the Learn site, the same tokens are resolved against the 275-term glossary and highlighted as buttons. There are 475 `[[term]]` tokens across the 118 concept cards; 294 resolve to 162 distinct glossary terms. Hovering with a mouse (140 ms dwell) or tapping opens a popover with the definition and exam advice. The popover stays open while the pointer is inside it, has a 220 ms leave grace and closes on Escape. Tokens that do not match a glossary entry render as bold text rather than a button;
- a drag-and-drop **gap-fill exercise** built from the same hidden terms, with at least five decoy words so the answer cannot be solved by elimination. Words can be dragged or tapped into gaps; **Retry wrong ones** keeps correct gaps in place, and interchangeable answers such as growth/boom are accepted;
- a command-word guide for the practice question, with three answer options per checkpoint question;
- an exam tip and a full model answer.

Lessons are grouped by section, with per-section completion and an overall mastery percentage. At the end of a lesson you rate your confidence as **Easy**, **Medium** or **Hard**. The rating feeds targeted practice: the syllabus checklist uses the same three bands (where the middle band is labelled **Moderate** rather than **Medium**) to build practice sets, and the lesson screen shows a running `E/M/H` confidence count. First completion awards 10 GIS Points.

Progress, hint reveals, confidence ratings and the last opened lesson are stored locally and can be reset from the lesson header.

### 2. Drill: the 12,000-question MCQ bank

The Quick Quiz is the fast, low-friction loop:

- filter by **Section** (1–6), then by one of 27 chapters, or use the whole bank;
- switch on **Wrong Only** to replay exactly the questions you have missed;
- choose a set size of **3, 5, 10 or 20** and reshuffle at any time;
- see the correct answer, the reason it is correct, and why each distractor is wrong;
- earn **3 GIS Points** for each correct answer and **10** for passing a drill at 70% or above.

Wrong answers are written to `ecbiz_mcq_wrong`. A question leaves that Wrong Only bank only after you answer it correctly on two **different days** — two correct answers on the same day count once, and a wrong answer resets the count. Wrong answers in Boss Battle are banked on the **Mistake Review** page instead: you can review the mark scheme, practise them, and choose whether to move them into MCQ Wrong Only.

The quiz also includes a **Daily Blitz** and **Weekly Master** challenge. The prompt is picked from the UTC date or week, so every student sees the same question on the same day. Both are timed at 60 seconds; the daily challenge allows one attempt and awards **10** GIS Points, the weekly awards **20**. Practice rounds are unlimited. GIS Points are the Fresh-wide wallet stored in `fresh:gis-points:v1`; the older `study_coins` localStorage key is still read for compatibility.

### 3. Write: the Paper 1 topical studio

Paper 1 is where definitions and case application meet. The studio contains **6,000 scenario sets**, 1,000 per section, each with a full case and four structured parts:

| Part | Marks | What it tests |
|---|---:|---|
| (a) | 2 | Knowledge and understanding |
| (b) | 4 | Knowledge plus application to the case |
| (c) | 6 | Developed analysis in context |
| (d) | 8 | Balanced evaluation with a justified judgement |

All 6,000 sets use that split: there are exactly 6,000 questions at each of the four mark values, 120,000 marks in total, and the six 1,000-case section files follow the same shape. Cases can be filtered by section and topic, searched by keyword, navigated sequentially or at random, and reached by set number. A **Stacked / Split** toggle puts the case above the questions or beside them, and a "Go to your answer" link jumps down the page.

For every question you get:

- the exact command word and mark value;
- a **mark-scheme viewer** split into knowledge, application, analysis and evaluation;
- an **AO-highlight viewer** with toggles for AO1 Knowledge, AO2 Application, AO3 Analysis and AO4 Evaluation, showing the language the examiner is looking for;
- a model answer;
- a pauseable resettable timer, a word count and a locally auto-saved draft, so a closed tab does not lose the paragraph you were midway through;
- bookmarks, a local issue flag, and **Past attempts** with the original examiner mark kept separate from any self-assessment;
- a choice of marking engine: **Instant** (deterministic checks on any computer, no download) or **Qwen 3 0.6B** (a small AI model that runs on your device through llama.cpp/WASM — no WebGPU or API key needed — and gives written paragraph-level feedback). A background banner keeps the Instant examiner available while the model downloads.

The marking rules are deliberately strict. If the question needs you to apply to the case and your answer mentions none of the case's application keywords, your Application (AO2) mark is capped at zero. If an 8-mark evaluation question contains no evaluation language, your AO4 mark is capped at zero. The reasoning is shown in the feedback, so the student can see which rule was applied.

Two-mark questions are a special case: they are pure knowledge. The engine forces the breakdown to `K: 0–2` and zeroes Application, Analysis and Evaluation, then awards one Knowledge mark per distinct correct defining point. A definition of a private limited company that mentions both "shares sold privately / not on the stock exchange" and "limited liability" therefore scores 2/2, and the results screen shows a single Knowledge card instead of asking for application the question never set.

### 4. Apply: the Paper 2 case-study simulator

Paper 2 is a different skill: read an unseen business, use the appendices, and write under time pressure. The simulator offers **300 full case studies** written for Fresh (50 for each syllabus section), each with:

- a main case narrative;
- **Appendix 1** — Marketing & Operations Data;
- **Appendix 2** — Financial Accounts & Balance Sheet, usually as a two-year table;
- **Appendix 3** — External Environment & Economic Gazette;
- four topic pairs, `1(a)` to `4(b)`, each containing one 8-mark and one 12-mark question.

That is **2,400 questions** in total — twelve hundred 8-mark and twelve hundred 12-mark, 19,200 marks across the 300 cases. The old 3,000 machine-made cases remain in the bank but are hidden from practice. The 8-mark questions show separate AO1 (maximum 2) and AO2+AO3 (maximum 6) criteria. The 12-mark questions use the Cambridge bands Level 3 (9–12), Level 2 (5–8), Level 1 (1–4) and Level 0, with a supported recommendation at the top level.

For 12 marks, the older workspace result screen shows the Level badge, the mark out of 12 and short qualitative tags per paragraph ("Knowledge & Context Shown", "Needs Consequence Chain", "Basic Judgement — Weigh Trade-offs"). It deliberately omits the AO1–AO4 card grid and per-paragraph marks, because those would imply a points-based scheme that the question does not use; per-paragraph numbers are correct on the 4-, 6- and 8-mark questions. The Learn site's result view is less strict: it renders an assessment-objectives grid and numeric paragraph subtotals wherever the engine reports them, so the workspace view is the one to use when teaching the Level bands.

You can move sequentially, jump to a set by number, search across all 300 new sets, or pick a random case. Answers can be marked by the local Qwen model (CPU/WASM) or by the built-in Instant examiner. A manual override modal records the original AI score, the new score, the reason and whether benefit of the doubt was applied, so a class discussion can correct a mark without erasing what the machine said.

**Retry and re-attempt paths.** There is no "try again" button on the answer flow itself: a written answer is kept in **Past attempts**, where **Show history** lists every marked attempt in order and **Self-assess latest attempt** stores your own mark separately from the examiner's. The override toolbar can save a self-assessed score, apply a +1 benefit-of-doubt mark, or reset to the AI mark. Literal retry controls exist only for failures: a **Retry local AI** label when the model is unavailable, and a **Retry loading case studies** button on data-load failure. The data path behind that button is deliberately layered: the view first loads `paper2-index` and a single 500-case section; if the gzipped section fails it retries with a raw `fetch`, then falls back to the full `data/paper2.json` and re-splits it into six sections. A 30-second watchdog fails a hung boot cleanly, and the retry button re-runs the whole boot.

### 5. Verify: the verified past-paper archive

The verified archive is deliberately separate from the generated practice banks. It contains **189 questions** — 97 from Paper 1 and 92 from Paper 2 — drawn from inspected Cambridge and Cambridge-branded PDFs (162 on syllabus 0450 and 27 on 0264, spanning 2017 to 2027), each carrying:

- syllabus, year, series, paper and question number;
- the case context;
- a link to the question paper and mark scheme;
- a `verification` field describing how the item was checked;
- `source_status` and `mark_scheme_status` fields;
- a curriculum note explaining where it fits.

There are also **31 verified case studies** — 20 Paper 1 scenarios plus 11 Paper 2 cases — with their original business titles, tables and appendices. You can filter the archive topically across the six sections. This is the part of the platform built directly from inspected past papers rather than generated practice questions.

The Document Archive links to the official 0264 specimen Paper 1 and Paper 2, the mark schemes, the case insert, the 2027–2029 syllabus, and a revision guide. The syllabus and revision guide are served locally; the specimen papers link to Cambridge.

### 6. Perform: the mock exam room

Mock Exam Mode hides the navigation and support widgets. You choose one of five formats:

| Format | Time | Marks | Question mix |
|---|---:|---:|---|
| **Full Paper 1 exam** | 1 h 30 min | 80 | 4 compulsory questions, 4 × (2 + 4 + 6 + 8) |
| **Full Paper 2 exam** | 1 h 30 min | 80 | 4 compulsory questions, 4 × (8 + 12) |
| Paper 1 Mock | 30 min | 20 | 1 × 2, 1 × 4, 1 × 6, 1 × 8 |
| Paper 2 Full Mock | 60 min | 40 | 2 × 8, 2 × 12 |
| Paper 2 Short Mock | 30 min | 20 | 1 × 8, 1 × 12 |

The two full exams follow the real 0264 format from the official syllabus: Paper 1 is short-answer and data response with stimulus material; Paper 2 is four questions on one case-study insert with appendices. The three shorter formats remain for quick practice. The paper keeps a visible countdown and submits automatically when time runs out. The review screen shows the mark scheme and model answer beside each response so you can mark yourself honestly.

### 7. Keep going: the study system around the questions

The question banks generate practice; the study tools around them organise revision.

**Progress ledger.** Every evaluated answer is saved with its question, mark, paper, unit, word count, time spent and full AO breakdown. The dashboard shows questions practised, average mark, AO1–AO4 totals, examiner notes and a submission history. The local progress page gives a compact view of saved work on this device.

**Syllabus checklist.** All 254 statements are browsable and searchable. Rate each one **Hard**, **Moderate** or **Easy**, add a note, reveal the CIE mark scheme, and launch a practice set containing only the points you flagged. The counts for each band update live, so students can choose practice by weakest area.

**Glossary.** 275 terms with a definition, syllabus reference, example context, exam advice and a formula where relevant. Mark terms as mastered to shrink the list.

**Flashcards.** The same 275 terms as a spaced-review deck: recall first, then reveal and rate your confidence, and cards you find hard return sooner. Filters cover All, Due today, New cards and Still learning; cards can be flipped with Space.

**Live models.** Nine interactive simulations — added value, break-even chart, economies and diseconomies of scale, cash-flow forecast, income statement, ratio analysis, product life cycle, business cycle, and exchange rates and trade — with sliders and worked calculations that link back to the notes. The cash-flow forecast carries the whole topic on one screen: opening balance, cash and credit sales, the collection period, materials and running costs, the supplier period, and a machine you can buy or leave alone, with the closing balance drawn month by month. The study-site home also carries a live animated business scene with six selectable ideas (chain of production, cash flow, break-even, product life cycle, stakeholders and global trade) that advances every ten seconds; its figures are explicitly labelled illustrative.

**Advantages and disadvantages.** 165 comparison notes organised by section and topic, written in the "on the one hand / on the other hand" shape that evaluation questions reward. Each entry has a Notes view and a flashcard deck with hints and confidence ratings.

**Chapter summaries.** Six printable A4 sheets containing 28 topic blocks, visuals and exam takeaways on one scrollable document. Reachable from Sections & Chapters, the overview page, and the revision pack. The study site also provides section diagrams for all six sections and consolidation documents for sections 1–5.

**Sections & Chapters.** A syllabus-first view of all six sections that links every topic into the practice studio, the comparison notes or the chapter summary.

### 8. Study tools: points, themes, focus space and the arena

- **GIS Points** are a Fresh-wide wallet (`fresh:gis-points:v1`) with idempotent claims. Business awards 10 for completing a lesson, 10 for a marked Paper 1 or Paper 2 answer, 2 for a checklist rating, 10 per day for a focus session of at least 15 minutes, and 10 or 20 for the daily and weekly challenges. Points are spent on themes, avatar items, focus rooms and arena upgrades.
- **Themes** are pure CSS-variable swaps: Daylight and Midnight are free; Vintage Scholar costs 150 points, Blueprint 200 and Sakura 200.
- **Avatar studio** offers 15 hairstyles and 15 options each for tops, bottoms and shoes, plus nine skin tones (six free, three priced at 150 and 320 points). The outfit is shared with the Boss Battle arena.
- **Study Space** is a focus widget with a Pomodoro timer and durations of 5, 10, 12, 13, 15, 20, 25 and 45 minutes or a custom value. It mixes four ambient sounds (gentle rain, café murmur, cosy hearth, forest air), has three rooms (Midnight Lo-Fi, Emerald Greenhouse at 50 points, Cyberpunk Neon at 100) and a "ghost mode" that keeps the clock visible while hiding the rest.
- **Achievements** define 14 milestones — first submission, AO2 context mastery, merit and full marks, submission counts, checklist triage, focus sessions, arena entry and glossary work — with rewards of 5 to 15 points. The Learn tool lists 13 until the avatar-styling milestone is satisfied.
- **Boss Battle Arena** is a 2D canvas game with six named bosses, from Cash-Flow Kraken (220 HP) to Cambridge Grand Examiner (800 HP), across Foundation, Higher Tier and A* Nightmare difficulties. Questions come from the 12,000-question MCQ bank and can be filtered by unit, subsection and focus (all, previously missed, definitions, calculations, application). The timer starts at 40 seconds per question on Foundation and tightens by stage. Spaced repetition weights questions you missed more heavily; armour has seven tiers up to Grandmaster Mantle, there are nine character skins, a five-step ammo ladder from 20 to 100, and a jetpack costing 200 points for three seconds. A defeated run can be revived by answering ten questions in a row correctly. Wrong answers are banked for Mistake Review.
- **MCQ tab** in the top navigation opens the full 12,000-question drill instantly from any screen.

### 9. Report issues from inside the app

Every question view across Topical Practice, Official Past Papers, Paper 2 case studies and Boss Battle carries a **Flag** button. Tap it and a compact dialog opens with:

- four issue reasons: **Typo in question** · **Mark scheme issue** · **Wrong unit / tag** · **Other**
- a confidence pill selector: **Pretty sure** (default) · **Very confident** · **100% certain**
- an optional note field (up to 240 characters)
- a single-submit guard so the same question cannot be reported twice in one session

Question flags are saved in this browser with the question ID, reason, confidence, note and timestamp. The store tracks at most 500 flagged questions. The purpose-built progress CSV contains submissions, checklist ratings, lessons, Boss Battle review and drafts; a separate generic export route dumps every stored key, including flags and bookmarks. Nothing is transmitted — a link to the external feedback form is offered separately for errors you want me to fix.

### 10. Progressive difficulty and spaced repetition (Boss Battle)

Boss Battle questions ramp by stage: early rounds hit definition and recall questions, later stages hit application and analysis. On higher difficulties the timer tightens further. The question pool respects the unit, subsection and focus filters you pick on the setup screen, and previously missed questions are drawn back into the rotation more often — with even more weight the more you miss them — until you answer them correctly. Finishing a stage offers **Retry Stage N** or **Replay Stage N**, and an incorrect answer can be moved into Mistake Review.

The concept-video library has its own [Concept videos](#concept-videos) section below.

---

## How the marking works

The core design rule: **do not let a language model be the only thing standing between a student and a mark.**

```text
Student answer
      │
      ▼
┌───────────────────────────────────────────────┐
│ 0. Exemplar check                             │
│    Exact or substantial model-answer match?   │
│    → full credit, no model call               │
└───────────────────────────────────────────────┘
      │
      ▼
┌───────────────────────────────────────────────┐
│ 1. Fixed rule scans                           │
│    • case-application keywords → AO2          │
│    • evaluation judgement words → AO4         │
│    Missing required evidence? cap to zero.    │
└───────────────────────────────────────────────┘
      │
      ▼
┌───────────────────────────────────────────────┐
│ 2. Local Qwen 3 0.6B (llama.cpp / WASM)       │
│    temperature 0.0 · adaptive token budget    │
│    strict JSON schema · per-paragraph audit   │
│    diagnostics only — no score arithmetic     │
└───────────────────────────────────────────────┘
      │
      ├── Model unavailable / invalid JSON
      ▼
┌───────────────────────────────────────────────┐
│ 3. Instant (built-in) examiner                │
│    word-count, paragraph, keyword and         │
│    structure signals — never a blank screen   │
└───────────────────────────────────────────────┘
      │
      ▼
┌───────────────────────────────────────────────┐
│ 4. AO totals, strengths, improvements,        │
│    examiner notes, manual override option     │
└───────────────────────────────────────────────┘
```

Why this shape?

- **The rules are visible.** A student can see *why* AO2 was capped: the answer did not mention the case. The feedback states which rule was applied.
- **The model is constrained to a strict output shape.** It gets the question, mark scheme and rubric, and it returns a strict JSON shape. If it returns invalid JSON, the app does not guess; it falls back to the built-in examiner.
- **The fallback covers the common failure paths.** If the local model cannot download, load or generate (including on machines without WebGPU), the app still marks with the Instant examiner. When local AI was explicitly requested, the result screen labels the fallback with the reason; otherwise the active engine is shown in the header. The failure paths are enumerated in [Quality and verification](#quality-and-verification).
- **The human stays in charge.** Manual overrides preserve the original AI score and the reason, so a teacher or student can correct a harsh or generous result without destroying the record.

### What the local model is actually allowed to decide

The model is a **paragraph reader**, not a calculator. It returns a small JSON object per paragraph — `k_score`, `app_score`, `an_score`, `eval_score`, a short `critique`, and the exact quote it judged — and that is all. The code owns every number that reaches the student:

- the per-paragraph subtotal and its maximum;
- the AO1–AO4 totals and their caps;
- the mark totals for 2-, 4-, 6- and 8-mark questions;
- the official Paper 2 Level band and the final mark out of 8 or 12;
- the rule-enforcement record shown in the feedback panel.

That separation is why the engine can be strict even with a small model. The model supplies judgement about *wording and business reasoning*; the code supplies *the maths and the rubric rules*. When the two disagree, the code wins.

### The grading problems I had to solve

Getting a 0.6B (very small) model to behave like a Cambridge examiner was not one task. It was six separate problems, each with its own failure mode, plus repeated revision after the first version passed basic tests but still marked unfairly.

#### 1. Running AI entirely on the device, with no API keys

**The problem.** External APIs meant server cost, rate limits and keys that could be exposed. Supporting a second, larger model also doubled the download and added memory pressure, and in practice the bigger model did not replace the coded marking rules.

**What I changed.** I built a zero-API-key local pipeline and standardised on **Qwen 3 0.6B**. The served default is a quantised GGUF build from `SemiLunarz/qwen3-0.6b-igcse-0264-gguf`, loaded in the browser through `@wllama/wllama@3.13.0` (llama.cpp compiled to WASM) from the jsDelivr ESM CDN, with `n_ctx: 4096`. The loader fetches the repo's `SHA256SUMS`, SHA-256 verifies each `model.part-NN` and caches it with the Cache API under `ecbiz-business-qwen3-gguf-v1`; each part gets three attempts in total, with a two-second wait between them, and a hash mismatch deletes the cached copy and re-fetches. Network fetches use a 600-second timeout, loading has a 20-minute watchdog, and marking has a five-minute absolute cap with a five-minute idle timeout between tokens. The UI labels the download as about 650 MB and shows part-by-part progress; a background banner keeps the Instant examiner available throughout. Returning visitors with a cached-model flag auto-load the model after 1.2 seconds. The exact Qwen3 non-thinking chat template is fetched from the repo, with a verbatim inline fallback if that request fails. A Transformers.js q4 ONNX/WebGPU loader for the separate `...-onnx` repository is still present in the same file, but no call site invokes it in the served build; the default CPU/WASM path needs no WebGPU, shader compile or worker bundle. If the CDN or model cannot load or generate, the deterministic Instant examiner takes over.

**Why it mattered.** One small model, one verified cache and one behaviour to test — and the local marker now works on machines that have no WebGPU at all. Accuracy comes from the coded rules, not from a bigger download; moving the model to CPU/WASM did not change any of the coded marking rules.

#### 2. The small model made arithmetic errors

**The problem.** Asking a 0.6B model to score AO1–AO4 *and* add up the marks in one pass produced erratic totals. Qwen 3 0.6B's default `<think>...</think>` blocks also ate the token budget before the JSON was finished, and the model regularly made small addition errors that turned a fair paragraph into a wrong final score.

**What I changed.** I disabled thinking mode (`enable_thinking: false`), added a step to strip any stray `<think>` tags before `JSON.parse()`, locked generation to `temperature: 0` and `penalty_repeat: 1.1`, and limited `max_new_tokens` to 160–200. Then I removed all of the adding-up from the AI: the model returns per-paragraph judgements, and the app code computes every subtotal, AO total and Level band. The helper that recommends a budget returns roughly 460–1,150 tokens for the prompt, but generation itself is clamped to the shorter output range so the JSON always finishes.

**Why it mattered.** The same answer now produces the same mark far more often. It also fixed a subtler bug: the model could "award" a mark the rubric did not contain. Because the maxima live in code, a hallucinated sixth mark on a 4-mark question is now impossible.

#### 3. The AI over-credited later paragraphs — and students could double-count points

**The problem.** Standard AI marking let strong context or analysis in paragraph 1 bleed into weak later paragraphs. Students could also double-dip by repeating — or lightly rewording — the same syllabus point or case fact in a second paragraph and collect the marks twice.

**What I changed.** I rewrote marking so **each paragraph is checked separately, on its own, so repeating a point cannot earn marks twice.** Each paragraph is audited in isolation with its own quote and its own scores. On top of that, a running **ledger of already-credited points** records signatures, preset concept sets and matched points that have already earned marks. A repeated concept earns zero Knowledge marks; a reused case fact earns zero Application marks; a paragraph more than 70% similar to an earlier paragraph is treated as a duplicate, and case-copy is capped when echo exceeds 60% of the answer's words. The Paper 2 conclusion is also checked against the other paragraphs so a recommendation cannot simply restate them.

**Why it mattered.** Marking later paragraphs too generously was a major source of over-marking. Checking paragraphs separately also made the feedback more useful, because the student can see exactly which paragraph was thin rather than getting one vague overall judgement.

#### 4. Application: keyword lists versus name-dropping

**The problem.** Fixed lists of "valid application words" were sometimes too narrow and capped valid answers at zero. The obvious fix — counting capitalised words as application — created the opposite failure, letting a student earn Application marks just by writing the company's name.

**What I changed.** I built automatic reading of the case stem. It pulls concrete, defensible context: currencies, percentages, ratios, quantities and other figures, plus domain nouns that belong to the case. It also identifies standalone company names, brands and acronyms so name-dropping can be detected and excluded from the evidence pool. Curated keyword lists are still used, but as one signal among several rather than a hard gate.

**Why it mattered.** AO2 is supposed to test whether a student can *use* the case, not whether they can memorise a keyword list. Automatic fact extraction made marking fairer across all 6,000 Paper 1 scenarios and the Paper 2 cases without hand-maintaining a keyword list for every case.

#### 5. Over-crediting wordy "analysis"

**The problem.** Small models — and simple connective-word checks — were fooled by wordy paragraphs that used "because" or "therefore" while merely restating a knowledge point or summarising case facts. The paragraph looked analytical without explaining a commercial consequence.

**What I changed.** I added a strict consequence test. The code requires both a causal link **and** a real business outcome — cash flow, unit costs, risk, efficiency, productivity, revenue, profit, survival or decision-making — before crediting analysis. Restatements, bare cost claims and speed claims without a mechanism are rejected. On Paper 2, the scan distinguishes single-step reasons from developed two-step chains, so a list of six isolated reasons cannot pass as top-band analysis.

**Why it mattered.** AO3 was where the early engine was most generous. Requiring a named consequence made the feedback more specific ("you said it would be cheaper, but not why that matters to the business"). I checked this by marking the same answers by hand against the mark scheme and comparing the engine before and after the change.

#### 6. Evaluation (AO4) and the official Paper 2 Level bands

**The problem.** A 0.6B model struggled to separate a one-sided assertion from a balanced, justified conclusion, and it applied the official Level 1–3 descriptors inconsistently on 8- and 12-mark questions. Adding the AI's paragraph scores together also produced totals that contradicted the Level, and — on 2-mark definitions — it kept trying to award Application marks the question does not assess.

**What I changed.** I moved AO4 evaluation and Paper 2 Level gating out of the AI and into code. The engine isolates the final conclusion and checks for a clear recommendation, two-sided contrast, case-specific justification, comparison against the rejected alternative, and mitigation or contingency reasoning. Level 3 (9–12), Level 2 (5–8), Level 1 (1–4) and Level 0 use the descriptor wording embedded in the engine; the final mark is decided by the Level, not by paragraph addition, and a down-only cross-check can lower an award but never raise it. Maximum AO scores are fixed in code for each question type: `[2,0,0,0]` at 2 marks, `[2,2,0,0]` at 4, `[2,2,2,0]` at 6, `[2,2,2,2]` for a Paper 1 8-marker, `[2,2,4,0]` for a Paper 2 8-marker and `[2,3,4,3]` for a Paper 2 12-marker. I also fixed two marking mismatches:

- **2-mark definitions are pure knowledge.** `evaluateStudentEssay` forces `ao1Max: 2` and Application/Analysis/Evaluation to zero, so "Define…" and "What is meant by…" award one Knowledge mark per distinct accurate characteristic and never ask for application. The results UI hides the non-assessed AO cards for these questions.
- **12-mark results are Levels-based.** The workspace UI shows the Level badge, the exact mark out of 12 and short qualitative paragraph tags. It deliberately does **not** show an AO1–AO4 card grid or per-paragraph mark counters for 12-mark questions, because those numbers would imply a points-based total that Cambridge does not use. The Learn site's result view still renders the AO grid and paragraph subtotals where the engine reports them. Numeric per-paragraph scoring remains appropriate for 4-, 6- and 8-mark questions.

**Why it mattered.** The displayed result now matches the mark scheme the student is being taught. There is no contradiction between "AO4: 0/3" at the top and "Eval: 1/3" below, and no paragraph arithmetic pretending to be a Level.

### How I kept it honest

The first version of the local examiner returned a number. It was not trustworthy. Most of the later work was **subtraction**: removing scoring power from the model, removing the bigger model tier, removing paragraph totals from 12-mark results, removing Application marks from 2-mark definitions, and removing the assumption that a bigger model would fix a marking problem the code should have enforced.

Each fix came from a concrete failure I found while testing: a definition that scored 1/2 despite two correct points, a 12-mark conclusion that showed two different evaluation scores, a repeated case fact earning application twice, a paragraph full of "therefore" with no consequence. These became **231 Node tests across 43 Business test files**, run with `node --test tests/*.test.mjs`. They cover consequence detection, AO maxima, Level gating, paragraph-isolation clamping, 2-mark pure-knowledge scoring, duplicate-paragraph rules, an accuracy baseline of 15 real questions in seven answer shapes with 200 seeded invariants, fallback behaviour and the static-site wiring. The served marking rules live in `js/views/ai-marker.js`.

I relied on the regression checks. A small model will always be a little unpredictable; the checks are what stop that unpredictability from becoming a marking policy. Keeping AO cards off the 12-mark results screen is an example: the Level gating in code, not paragraph addition, decides the displayed mark.

The model runs on the student's device. Once the GGUF shards are cached in the browser, essay text is not uploaded by the app. The first download is large, so the UI treats it as an explicit action, shows per-part progress and caches the result.

One limitation: the AI marker is a practice tool, not an examiner. It can be harsh, generous or just wrong. Use the mark scheme, the model answer and your teacher's judgement.

---

## Concept videos

The library holds **86 narrated videos** in two collections. The **25 topic videos** cover all 25 chapters across six units: **213 scenes**, **3 min 40 s to 4 min 38 s each** (6,131 seconds, about **102 minutes** in total). The **61 syllabus-point videos** add one short animation for each syllabus point, with **612 scenes**; together the two collections contain **825 scenes** and **825 narration clips**. Abstract syllabus definitions become concrete business simulations: animated cost pipes, break-even crosshairs that find the intersection, tall-to-flat org-chart collapses, recruitment funnels, product-life-cycle curves, cash-flow streams, ratio formula substitutions, business-cycle loops and exchange-rate conversion cards.

### What the library looks like

The **Videos** entry in the top navigation opens a library headed "86 narrated, animated videos: 25 topic videos and 61 syllabus point videos". It is grouped by section, with numbered section tabs and a count per section. Each card shows the video ID and chapter code, duration, scene count, a learning objective, tagged syllabus concepts, and a **Watch** button that becomes **Rewatch concept video** once completed. A live counter shows how many videos you have finished on this device. Chapter lessons carry video strips built from 24 small per-lesson JSON slices, and the revision checklist links each syllabus point to its matching video. Hash routes `#films` and `#video/<id>` open the library or a specific player. On the Learn URL, `?id=VID_U1_01` opens the player; an older `Business.html?open=videos&id=…` link lands on the library because `fresh-embed.js` drops the `id` parameter.

### The player

The player draws every scene on a 1280×720 Canvas 2D surface from the JSON timeline — there is no bundled MP4. Each unit has its own visual theme (colour palette, drifting light pools, scene motifs and crossfades). The controls are:

- play/pause and restart, with keyboard shortcuts for play (Space), five-second jumps (arrow keys), full screen (F) and previous/next video (`[` / `]`);
- clickable **scene markers** for scene jumps, plus an accessible seek bar across the whole timeline;
- playback speed cycling through 0.75×, 1×, 1.25× and 1.5×;
- **CC Captions** — on-screen captions pulled from the narration script, with matching WebVTT files for standard players. Captions exist for the 25 topic videos only; the syllabus-point videos show "Captions not available for this video";
- **Voiceover** — a `VOICE · ON` badge shows the state. Each of the 825 scenes has a locally generated narration clip (WebM preferred, WAV fallback), time-fitted to its scene; if a clip is missing, the browser's Web Speech API reads the script instead. There is no voice picker;
- an **end-of-video recap quiz** with four options and a visual explanation, followed by an end card and a "Watch again" action.

Watched seconds, the completed flag and the last scene are saved in `ecbiz_video_progress` in this browser, and a reopened video resumes where it stopped. Captions and narration are served from the same static site — no account or API key is needed for playback.

### How the videos were made and checked

Each video is a scene-by-scene production package: script, on-screen labels, visual directives, narration and a recap quiz. A three-tier pipeline produced them, with the audit tier split into syllabus and visual/technical roles:

| Tier | Role |
|---|---|
| Tier 1 — 6 unit creators | Write 25 isolated shards (`tmp_shards/vid_u*.json`), never approving their own work |
| Tier 2A — syllabus auditors | Check 0264 terminology, blacklist leaks, AO coverage and misleading analogies |
| Tier 2B — visual/technical auditors | Check visual density, pacing, arithmetic, schema and global uniqueness |
| Tier 3 — gatekeeper | Validate, merge, compile captions/render manifests and set `APPROVED` |

The result for the topic-video shards: **25/25 approved, 0 rejected**, **213/213 narration clips present**, **25 WebVTT caption files** and **25 platform-neutral render manifests** (Canvas / Remotion / Manim / FFmpeg mappings). The 61 syllabus-point videos passed the same three tiers and are indexed separately; all 825 clips are present in the audio index. No MP4 encoder is bundled; encoding is delegated to the render manifests. The full rebuild sequence and file contract are in [VIDEO_PIPELINE.md](VIDEO_PIPELINE.md).

### Where the video files live

| Path | What it is |
|---|---|
| `data/videos_manifest.json` | The 25 approved topic-video packages (scenes, scripts, objectives, quizzes, audits) |
| `data/syllabus_videos.json` | The 61 syllabus-point video packages |
| `data/video_validation_report.json` | Per-shard gatekeeper verdicts and mechanical repairs |
| `data/video_audio_index.json` | Per-scene clip lookup and timing for all 86 videos (825 clips) |
| `data/video_captions_index.json` | Caption, render-manifest and duration lookup |
| `data/video-counts.json`, `data/video-slices/`, `data/videos/fragments/` | Counts for lazy loading, 24 per-lesson video lists and 61 syllabus-point fragments |
| `assets/videos/audio/VID_U*/` | 825 local narration clips |
| `assets/videos/captions/`, `assets/videos/render/` | 25 WebVTT files and 25 render manifests for the topic videos |
| `js/views/videos.js`, `learn/site/vplayer.js` | Library UI, Canvas runtime, narration sync and recap quizzes in the two front ends |
| `tools/video_gatekeeper.py`, `tools/video_render.py`, `tools/video_voice.py`, `tools/build-video-slices.mjs` | Production, verification and lazy-slice build scripts |

---

## Architecture

EcBiz is a **plain static site**. The canonical `subjects/business/` URL serves `Business.html`, and `subjects/fresh-embed.js` replaces a standalone visit with the Learn study site at `learn/index.html#start`; the older entry remains usable inside a same-origin embed. The Learn app is hash-routed (`#business`, `#s1`–`#s6`, `#l1-1`–`#l6-4`, `#practice`, `#practice/p2`, `#films`, `#video/<id>`, `#terms`, `#flashcards`, `#models`, `#tools`, `#tool/<name>`, `#pastpapers`, `#record`, `#quiz`); old `?open=` and `?tab=` links are translated to those routes, and sign-in links show a notice that accounts are no longer part of Business.

Both front ends share the same data. A request follows a short chain:

1. the entry HTML loads `js/core.js` (a small router and a namespaced `EC.store` wrapper around localStorage) and `js/fast-load.js`;
2. `fast-load.js` fetches `data/gz/*.json.gz`, decompresses with `DecompressionStream("gzip")` and falls back to plain JSON if a compressed file is missing or the browser lacks that API; it warms 16 small files on idle and the six MCQ banks only on non-slow, non-low-memory devices, and prefetches a view's data on nav hover or focus;
3. `js/app.js` loads a view from `js/views/` on first visit only, with a spinner and a retry button on failure;
4. the large banks are sectioned: Paper 1 loads an index plus one 1,000-case section, and Paper 2 an index plus one 500-case section, with raw-fetch and full-bank fallbacks;
5. writes go to localStorage under `ecbiz_` keys, and GIS Points use the shared `fresh:gis-points:v1` wallet.

In total the 43 precompressed files are about 36 MB; the 18 active bank files go from roughly 97 MB raw to about 19 MB transferred. A best-effort service worker (`sw.js`, version `v1`) caches versioned JS/CSS with a cache-first policy and data JSON with stale-while-revalidate; it never caches HTML navigation, claims clients immediately and is registered from `learn/site/sw-register.js` at `../` scope. The video library renders scenes on a Canvas from JSON and plays locally generated audio; catalogue data is split into 24 per-lesson slices and 61 fragments so boot never downloads both full catalogues. The optional local marker runs Qwen 3 0.6B through llama.cpp/WASM on the device.

No framework, no bundler, no install and no build step are needed. Students can open the site and begin studying immediately; returning to the same browser and device restores saved work. The older compiled React app is preserved in `legacy.html` as a rollback reference only.

---

## Data model

The content is typed and split by purpose rather than stored in a single file.

### MCQ

```ts
interface MCQItem {
  id: string;                 // e.g. "P1_U1_MCQ_001"
  section: string;            // "1".."6"
  unit: string;
  chapter: string;            // e.g. "1.1 Business activity"
  questionNumber: string;
  question: string;
  options: Record<string, string>; // { A, B, C, D }
  correctOption: string;
  correctAnswer: string;
  questionType: string;
  explanation?: {
    correct_reason: string;
    distractor_reasons: Record<string, string>;
  };
}
```

### Paper 1

```ts
interface Paper1ScenarioSet {
  scenario_id: string;
  unit: string;
  scenario_stem: string;
  questions: Paper1Question[]; // a:2, b:4, c:6, d:8
}

interface Paper1Question {
  part: "a" | "b" | "c" | "d";
  mark_value: 2 | 4 | 6 | 8;
  question_text: string;
  model_answer: string;
  mark_scheme: Paper1MarkScheme;
  qwen_marking_keys: {
    valid_app_words: string[];
    deterministic_rules?: {
      if_app_words_missing?: string;
      if_no_eval_word?: string;
    };
  };
}
```

### Paper 2

```ts
interface Paper2Scenario {
  scenario_id: string;
  unit: string;
  case_study_insert: {
    main_stem: string;
    appendix_1_marketing_ops: string | object;
    appendix_2_financial_data: string | object;
    appendix_3_external_environment: string | object;
  };
  questions: Paper2Question[]; // 8-mark and 12-mark pairs
}
```

### Concept video

```ts
interface VideoModule {
  video_id: string;              // e.g. "VID_U1_01"
  unit_number: number;           // 1..6
  chapter_code: string;          // e.g. "1.1"
  video_title: string;
  target_duration_sec: number;   // 220..278
  status: "APPROVED";
  learning_objectives: string[];
  scenes: VideoScene[];          // 8 or 9 scenes per video
  end_of_video_recap_quiz: {
    question: string;
    options: string[];
    correct_index: number;
    visual_explanation: string;
  };
  audits: { syllabus: string; visual_math_render: string; gatekeeper: string };
}

interface VideoScene {
  scene_number: number;
  start_sec: number;
  end_sec: number;
  visual_type: string;           // e.g. "formula_substitution", "evaluation_split"
  on_screen_title: string;
  on_screen_labels: string[];
  animation_directives: {
    layout: string;
    elements: string;
    camera_motion: string;
    visual_beats: string;
  };
  voiceover_script: string;
  word_count: number;
  syllabus_concepts_tagged: string[];
}
```

The audio index is a separate lookup: `data/video_audio_index.json` maps each of the 86 `video_id` values to per-scene `{ file, scene_start, scene_end, words, duration }` clip records under `assets/videos/audio/`. For the Learn app, `tools/build-video-slices.mjs` derives 24 per-lesson slices from the two catalogues with the same `toVideo()` projection used by the library; the slices hold 87 references to 82 distinct videos because five Section 6 videos appear in two lessons.

### Evaluation

```ts
interface EvaluationResult {
  totalScore: number;
  maxMarks: number;
  percentage: number;
  aoBreakdown: {
    ao1: { score: number; max: number; feedback: string };
    ao2: { score: number; max: number; feedback: string };
    ao3: { score: number; max: number; feedback: string };
    ao4: { score: number; max: number; feedback: string };
  };
  strengths: string[];
  improvements: string[];
  examinerNotes: string;
  modelAnswerSnippet: string;
  isAiEvaluated: boolean;
  evaluatedAt: string;
  questionType?: "paper1_2m" | "paper1_4m" | "paper1_6m" | "paper1_8m" | "paper2_8m_a" | "paper2_12m_b";
  paragraphAudits?: ParagraphAuditItem[];
  ruleEnforcement?: RuleEnforcementResult;
  manualOverride?: ManualOverrideData;
}

interface ParagraphAuditItem {
  paragraph_number: number;
  role?: "body_point" | "option" | "conclusion";
  isolated_quote: string;   // the exact paragraph the model judged
  k_score: number;
  app_score: number;
  an_score: number;
  eval_score?: number;      // conclusion paragraph only
  subtotal: number;
  max_subtotal?: number;
  critique: string;
  is_duplicate?: boolean;
  has_detailed_an?: boolean;
}
```

The `ruleEnforcement` object is what makes the marking explainable: it records the required application words, the words found, whether AO2 was capped, whether an evaluation word was required, whether AO4 was capped, and the rule notes shown to the student.

---

## Local progress and privacy

Business Studies and Economics save progress in the current browser. Clearing site data or using another browser or device starts a separate study record.

- Business Studies stores answer drafts, submissions, checklist ratings, lessons, quiz history, Boss Battle mistakes, themes and settings in localStorage. Question flags and bookmarks are local notes; the flag store is capped at 500 items. GIS Points live in the Fresh-wide `fresh:gis-points:v1` wallet.
- Concept-video watch time and completion are stored in `ecbiz_video_progress`. Caption and narration files are served locally; no account or API key is used for playback.
- The Learn site registers `sw.js` to cache versioned JS/CSS and data JSON in the browser. It caches no HTML navigation, so a page reload always fetches a fresh shell, and it never sends answers anywhere.
- Economics stores practice answers and feedback, flashcard positions, checklist tasks, revision activities and game progress in localStorage.
- Question flags in Business Studies are saved as local notes for the student.
- The progress page downloads a CSV of submissions, checklist ratings, lesson progress, Boss Battle review and answer drafts. Economics provides its progress CSV on the syllabus checklist page.
- The legacy compiled app contained cookie-migration code. The served site stores progress in localStorage only and no longer reads old session credentials.
- AI marking runs on the device. The optional Qwen 3 0.6B GGUF shards are downloaded from Hugging Face through the jsDelivr ESM loader, checked against `SHA256SUMS` and cached in the browser's Cache API; downloads need an internet connection but no account or API key.
- The site is hosted on GitHub Pages at [gisfresh.me](https://gisfresh.me/).

The former account screens and Google Sheets connection have been removed. An old `?open=signin` or `?open=signup` link opens the Learn overview with a notice that accounts are no longer part of Business; `?open=dashboard` opens the local progress tool.

Any records previously uploaded to a Google Sheet require separate removal from that Sheet by its owner.

---

## Content and accuracy

### What is official and what is practice

- The **verified archive** links to inspected Cambridge and Cambridge-branded PDFs and records where each item came from. It is the only section built directly from original past papers.
- The **large practice banks** are Cambridge-style questions written for revision. They follow the syllabus, command words and mark-scheme shape, but they are not past papers and should not be quoted as official. Most of this bulk content was generated with Gemini using Cambridge model answers as the basis, then structured, checked and edited by me.
- The **AI examiner** produces practice feedback, not an official grade; its limits are set out in [How the marking works](#how-the-marking-works).
- The **lesson, glossary and chapter summary** material is original teaching copy mapped to the 0264 syllabus and the Sixth Edition textbook sequence. It is a study aid, not a replacement for the textbook or your teacher.
- The **concept videos** are syllabus-checked visual explanations built from the same teaching material. All 25 topic-video packages passed the syllabus audit, the visual/math audit and the deterministic gatekeeper, as did the 61 syllabus-point videos. All 86 have local narration and recap quizzes; only the 25 topic videos have caption tracks. They are a study aid, not official Cambridge content, and no MP4 files are bundled — the player renders each scene live on a Canvas.

The verified archive exists precisely because AI-generated practice should never be confused with a real paper. If you spot an error, use the feedback link at the top of the README.

### Scope

EcBiz covers the six sections of Cambridge IGCSE Business Studies (0264):

1. Understanding business activity
2. People in business
3. Marketing
4. Operations management
5. Financial information and decisions
6. External influences on business activity

The 254 syllabus statements are the scaffold. Not every statement has its own simulation or lesson; the platform is a set of selected learning activities, not a claim of complete outcome-level coverage.

### Copyright

Original source code, interface text and teaching notes are MIT licensed. Official Cambridge syllabi, specimen papers and mark schemes remain the property of Cambridge International and are used here for reference and revision. If you are a rights holder and want a document removed, open an issue.

---

## Run EcBiz locally

EcBiz is now a **plain static site** in the same format as the Economics side of Fresh: HTML entries, ordinary CSS files, ordinary JavaScript files and JSON question banks. There is no framework, no bundler, no install and no build step.

### Run with no build step

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/subjects/business/learn/index.html#start` for the study site, or `http://localhost:8000/subjects/business/Business.html` for the older workspace. Progress is saved in the browser. The previous compiled app is preserved in `legacy.html` inside this folder.

### Files

| Path | What it is |
|---|---|
| `Business.html`, `index.html` | Plain HTML entries that load the CSS and JS files directly |
| `learn/index.html`, `learn/site/` | The Learn study site: hash router, lessons and videos, 33 site modules plus three shared root scripts |
| `style.css`, `site.css`, `learn/site/*.css` | Plain CSS (design tokens, layout and component styles) |
| `js/core.js`, `js/app.js` | Shared helpers and the lazy-view router — vanilla JavaScript |
| `js/views/*.js` | One plain JavaScript file per section (quiz, Paper 1, Paper 2, lessons, progress, …) |
| `data/*.json` | All question banks as static JSON: 11,965 MCQs, 6,000 Paper 1 sets / 24,000 questions, 300 new Paper 2 cases / 2,400 questions (plus 3,000 old machine-made cases kept but hidden), glossary, lessons, verified archive |
| `data/videos_manifest.json`, `data/syllabus_videos.json`, `data/video_audio_index.json`, `data/video_captions_index.json`, `data/video_validation_report.json` | The 25 topic-video packages, 61 syllabus-point packages, 825 narration clips, caption/render lookup and gatekeeper results |
| `data/video-slices/`, `data/videos/fragments/` | 24 per-lesson video lists and 61 syllabus-point fragments for lazy loading |
| `assets/videos/` | Per-scene narration clips, WebVTT captions and render manifests |
| `js/views/videos.js`, `learn/site/vplayer.js` | Video library and Canvas scene renderer, audio sync and recap quizzes |
| `js/fast-load.js`, `data/gz/`, `sw.js` | Gzip loader with plain-JSON fallback, 43 precompressed files (~97 MB raw → ~19 MB for the active banks), and the versioned asset/data service worker |
| `js/views/ai-marker.js` | Instant examiner plus the optional Qwen 3 0.6B local GGUF/WASM model |
| `tools/` | Video gatekeeper, caption/render compiler, narration synthesis, data compression and video-slice scripts (see [VIDEO_PIPELINE.md](VIDEO_PIPELINE.md) and [FAST-LOAD.md](FAST-LOAD.md)) |
| `tests/*.test.mjs` | 43 headless test files (231 tests) for the marker, data integrity, routing, videos and static-site parity |
| `assets/` | Images, local model worker/WASM and the two local PDFs |
| `legacy.html` | The previous compiled app, kept as a rollback reference |

`node ../../build.mjs` optionally assembles a `dist/` mirror of these plain files; it only copies files and compiles nothing. Serve over `http://localhost:8000` or HTTPS — `file://` cannot fetch the JSON banks.

### First run

1. Open `http://localhost:8000/subjects/business/learn/index.html#start` — the same address the live canonical URL redirects to; use `#business` for the lessons view. To inspect the older workspace directly, open `http://localhost:8000/subjects/business/Business.html?open=overview`.
2. Start with **Lessons** if you are learning a topic for the first time, or **Videos** for a narrated animation of the same chapter.
3. Use **Practice** for Paper 1, **Paper 2** for case-study writing, and **Models** for the nine interactive simulations.
4. Use the **quiz** route for fast retrieval and **Tools → Mocks** when you want the clock on.
5. Try **Local AI** on a written answer if you want the optional on-device marker; the Instant examiner works without it.
6. Refresh the page to check that your progress, including watched videos, is restored in the same browser.
7. Run `node --test tests/*.test.mjs` from `subjects/business/` to repeat the 231 local checks.

---

## Deploy EcBiz

EcBiz is a static site. Its canonical entry is [gisfresh.me/subjects/business/](https://gisfresh.me/subjects/business/), which serves `Business.html` and then replaces a standalone visit with the Learn study site at `learn/index.html#start`. `subjects/business/Business.html` and `subjects/business/index.html` are equivalent older entries loading the same plain HTML/CSS/JS files and JSON banks; they remain usable when embedded in a same-origin Fresh frame.

### GitHub Pages (live)

1. Commit the static files: `subjects/business.html` and the whole `subjects/business/` folder (HTML, CSS, `js/`, `data/`, `data/gz/`, `assets/`, `tools/`).
2. GitHub Pages serves from the repo root — no build command, no npm, no Vite.
3. `node build.mjs` from the repo root optionally assembles a `dist/` mirror of the same files for hosts that need a single output folder.

Keep `data/gz/` in sync with `data/*.json` — regenerate it with `node subjects/business/tools/compress-data.mjs` after any bank change. `fast-load.js` falls back to plain JSON if a compressed file is missing, so a stale mirror still works, just more slowly. The content-hashed `assets/main-*.js` files belong to `legacy.html` only; the live entries load the plain `js/` files directly.

### Any static host

Upload the Fresh repo (or `subjects/` plus the root `fresh.svg`). Entry-page references are relative (`./js/…`, `../../fresh.svg`) and work under any path on any domain. Live deep links are hash routes such as `#l1-1`, `#practice/p2`, `#films`, `#video/VID_U1_01` and `#tool/mocks`. On the Learn URL, `?id=VID_U1_01` opens the player and `?open=dashboard` opens the progress tool; from the older `Business.html` entry, `fresh-embed.js` maps `open=videos` to `#films` and drops an `id` parameter, so a saved `?open=videos&id=…` bookmark lands on the library rather than the player. Service-worker scope is relative (`../` from `learn/`), so a subdirectory deploy works as long as `sw.js` stays at the Business root. The `.gz` files are decompressed in the browser with `DecompressionStream`, so no special server configuration is needed and plain `python -m http.server` works; browsers without that API fall back to plain JSON.

The app uses Google Fonts for typography. If you need a fully self-contained deployment, vendor the fonts locally and update the entry pages.

---

## Project structure

Served static site (all committed, no build step):

```text
Fresh/
├── subjects/
│   ├── business.html                 # no-build entry (standalone visits redirect to Learn)
│   ├── business/
│   │   ├── Business.html, index.html # equivalent live entries
│   │   ├── legacy.html               # previous compiled app (rollback only)
│   │   ├── 404.html
│   │   ├── sw.js                     # versioned asset/data service worker
│   │   ├── js/
│   │   │   ├── core.js, app.js       # router, store and lazy view loader
│   │   │   ├── fast-load.js          # gzip data loader with plain-JSON fallback
│   │   │   └── views/*.js            # one file per view, incl. videos.js + ai-marker.js
│   │   ├── learn/
│   │   │   ├── index.html            # canonical study site (hash routes)
│   │   │   └── site/                 # 33 deferred modules, incl. app.js + vplayer.js
│   │   ├── data/
│   │   │   ├── *.json                # question banks, lessons, glossary, video manifests/indices
│   │   │   ├── gz/, paper1.sections/, paper2.sections/   # compressed and sectioned banks
│   │   │   ├── video-slices/         # 24 per-lesson video lists
│   │   │   └── videos/fragments/     # 61 syllabus-point fragments
│   │   ├── assets/
│   │   │   ├── videos/audio/         # 825 narration clips for 86 videos
│   │   │   ├── videos/captions/      # 25 WebVTT files (topic videos)
│   │   │   ├── videos/render/        # 25 render manifests
│   │   │   └── …                     # images, worker, WASM, two local PDFs
│   │   ├── tools/                    # video pipeline + data compression scripts
│   │   ├── tests/                    # 43 headless test files (231 tests)
│   │   ├── VIDEO_PIPELINE.md, FAST-LOAD.md
│   │   └── PARITY-AUDIT-MASTER.md, PARITY-AUDIT-MASTER-v2.md
│   └── economics.html / economics/   # the same plain-file format
└── build.mjs                         # static file assembly (no compiler)
```

The original React/TypeScript authoring source and the audit snapshots are not part of the served app; the plain static site above is what runs at [gisfresh.me/subjects/business/](https://gisfresh.me/subjects/business/).

---

## Quality and verification

EcBiz is checked in layers:

| Gate | What it does |
|---|---|
| Static syntax check | `node --check` across all `js/**` files |
| JSON integrity | Every `data/*.json` and `tmp_shards/*.json` parses cleanly |
| Browser pass | Every tab, filter, quiz size, lesson, mock format, modal and responsive breakpoint is exercised manually |
| Video gates | Syllabus audit, visual/math/timing audit and a deterministic Python gatekeeper; 25/25 topic videos approved, 825/825 narration clips, 25 captions and 25 render manifests present |
| Local test suite | `node --test tests/*.test.mjs` — **231 tests, 231 passing, across 43 Business test files**: 6 engine tests, 6 marker-accuracy tests over 15 real questions × 7 answer shapes with 200 seeded invariants, 4 service-worker/lazy-video tests, 2 key-term highlight tests, 2 hover tests, plus routing, export, progress, flags, video-sync and G1–G23 parity checks |
| Fast-load | 43 precompressed files (31 data-bank copies plus 12 section files); 16 small files warmed on idle, the six MCQ banks only on capable devices; plain-JSON fallback on a missing or broken gzip or a browser without `DecompressionStream` |
| Service worker | Version `v1`: versioned JS/CSS cache-first, data JSON stale-while-revalidate, HTML navigation never cached, clients claimed immediately |
| Content provenance | Verified questions carry source, verification and mark-scheme status fields |
| Failure paths | Local model unavailable (offline/CDN failure/timeout), invalid model JSON, a missing narration clip, hung Paper 2 boot (30-second watchdog) and missing drafts all degrade to a usable state |

The checks cover the failure modes behind the fixes above: consequence chains versus restatements, AO maxima for every paper and mark tier, Level 3 / Level 2 / Level 1 / Level 0 gating, paragraph-by-paragraph clamping when the model over-credits a weak second paragraph, 2-mark pure-knowledge definitions, duplicate-paragraph and repeated-point rejection, and the mock Qwen `paragraphs[]` path. Alongside the 15-question live baseline, the suite replays 61 recorded rows from `tests/fixtures/marker-accuracy-before.json`, so a change that shifts marks on real questions is visible immediately.

The original React/TypeScript authoring source and its larger grading suite are not part of this checkout; the served static site is covered by the 231 Node tests above together with the static syntax, JSON integrity, fast-load, service-worker, browser and video gates. There is also a repo-level `tests/econ-business-sites.test.mjs` with 16 cross-subject checks, nine of which touch Business; at review time four assertions in that file were stale against current wiring, so the reliable Business signal is the local suite.

---

## How this grew

### First release — 129 questions and a Google Sheet

The original build had a hand-written bank, a chapter filter and a simple `localStorage` snapshot pushed to a Sheet. It proved the loop: answer, get feedback, see a record.

### Second release — coins, streaks and a safer sync

Gamification arrived: Study Coins, streaks, a daily challenge, a weekly challenge and a boss battle. The sync layer was hardened with expired-session handling, roster seeding and coin refreshes. This added repeated-use study tools on top of the single drill.

### Third release — the 6,000-question bank

The 129-question bank was replaced with 6,000 Cambridge-style questions across six sections, split into six typed files. Cascading Section → Sub-topic filters, Wrong Only mode, wrong-question tracking and per-student `mcq_errors` arrived at the same time.

### The exam-room build — Paper 1, Paper 2 and mocks

The platform grew a written-answer studio: 1,200 Paper 1 scenario sets, 100 Paper 2 case studies with three appendices, mark-scheme viewers, model answers, drafts, bookmarks, timers and three timed mock formats. This added written-answer practice to the MCQ drill.

### The feedback build — AO rules and a local examiner

The marking engine was rebuilt around AO1–AO4. Keyword scans written in code enforce application and evaluation before the model sees the answer. A local Qwen model provides paragraph-level interpretation with a strict JSON schema and a fallback examiner. Manual overrides with an audit trail keep the human in the loop.

### The examiner-hardening build — paragraph-by-paragraph marking and coded Levels

The first local examiner returned marks; this build made them defensible. Each paragraph is marked separately with its own quote so answers cannot double-count points, the AO4 rules and the Paper 2 Level bands moved entirely into code, and the 2-mark definitions were locked to pure knowledge. The regression checks grew alongside each fix.

### The classroom build — lessons and local progress

Twenty-four interactive lessons, a 254-statement checklist, a 275-term glossary, comparison notes, revision sheets and a verified archive support the study workflow. Progress is saved locally in the current browser.

### The zero-build rewrite — a plain static site

The React/TypeScript app was replaced by plain HTML, CSS, JavaScript and JSON: no framework, bundler, install or build step. The rewrite was checked against the saved original in two parity audits (`PARITY-AUDIT-MASTER.md` and `PARITY-AUDIT-MASTER-v2.md`), no question bank or document was lost, and an enabled gzip loader cut the active bank transfer from roughly 97 MB to 19 MB.

### The video build — 25 animated concept videos

A three-tier production pipeline wrote, audited and merged 25 scene-by-scene video packages covering all 25 chapters of Units 1–6. A Canvas player renders 213 animated scenes with 213 locally generated narration clips and captions, an end-of-video recap quiz and per-unit visual themes. Watch buttons were added to the library and to chapter study lessons, with completion stored in the same browser.

### The CPU/WASM marker build

The optional local examiner moved to a quantised Qwen 3 0.6B GGUF model running through llama.cpp/WASM, with verified, cached shards and a background download banner. The local path no longer depends on WebGPU, and the Instant examiner remains the always-available fallback.

### The Learn study-site build

A second front end was added at `learn/index.html`, with hash routes, tool links and the same 24 lessons presented alongside sheets, revision summaries, flashcards, nine interactive models and the full video library. First mentions of glossary terms in lesson notes were marked up with `[[term]]` tokens and wired to definition popovers; hover was later restored for mouse users with a dwell delay, a leave grace period and no focus steal, while touch kept the tap path. Older `?open=` deep links are translated so saved links keep working.

### The performance build

Views became lazy-loaded, the two large banks were split into indexes plus one section at a time, and the Paper 2 loader gained a raw-fetch retry, a full-bank fallback and a 30-second watchdog with a "Retry loading case studies" button. The video catalogues were split into 24 lesson slices and 61 fragments, deferred until the Videos route is opened, and a versioned service worker began caching JS/CSS and data JSON without caching HTML.

### The verification build

The local suite grew to 231 tests across 43 files, including an accuracy baseline of real questions in seven answer shapes, determinism invariants, marker-engine rules, key-term highlight coverage, hover behaviour, service-worker wiring, routing, progress counts and video sync. The tests now guard the same rules that the earlier, no-longer-checked-in authoring suite was written to enforce.

---

## Roadmap

- [x] Add automated checks for the marking rules, AO caps and Level gating (`node --test tests/*.test.mjs`, 231 tests across 43 files).
- [x] Extend automated coverage to routing, progress counts, local flags, video progress, key-term highlights and hover behaviour.
- [ ] Continue extending coverage to local persistence, the fallback examiner and content integrity.
- [x] Add a review workflow for flagging and correcting a question from inside the app.
- [ ] Add teacher authoring or CSV import for school-specific questions.
- [ ] Vendor the fonts and add optional offline caching for low-connectivity classrooms.
- [ ] Add exportable progress reports for teachers and parents.
- [ ] Run a formal accessibility audit and close the gaps.
- [x] Add a 25-video topic library covering all 25 chapters of Units 1–6, with 213 local narration clips and captions.
- [x] Add 61 syllabus-point videos, bringing the library to 86 videos and 825 narration clips.
- [x] Move the optional local marker to a CPU/WASM GGUF path so it works without WebGPU.
- [x] Add on-demand video slices, a service worker and a retry path for lazy Paper 2 data.
- [x] Paper 2 rebuilt: 300 hand-written cases (50 per syllabus section) replace the old 3,000 machine-made ones in practice.
- [ ] Improve the AI examiner's rubric awareness while keeping the coded marking rules.

---

## Credits

- **Cambridge IGCSE Business Studies (0264)** — syllabus structure, assessment objectives and command-word expectations. EcBiz is independent and not endorsed by Cambridge.
- **Borrington & Stimpson, *Cambridge IGCSE & O Level Business*, Sixth Edition** — chapter sequence used to organise the 24 lessons.
- **Cambridge International and PapaCambridge** — official specimen papers, mark schemes and syllabus documents linked from the archive.
- **Google Gemini** — used to generate the bulk practice question banks (MCQs and Paper 1/2-style practice) from Cambridge model answers, which I then checked and edited.
- **Browser localStorage and Cache API** — save study progress, video watch time and verified model shards on the current device; GIS Points use the Fresh-wide wallet.
- **Local narration and Canvas 2D** — 86 scene-by-scene visual explanations with 825 generated narration clips, WebVTT captions for the 25 topic videos and 25 render manifests, served from the same static site.
- **Plain HTML, CSS and vanilla JavaScript** — the served app has no framework or build step; Lucide-style inline SVG icons are used. A versioned service worker caches assets and data, never HTML.
- **llama.cpp/WASM (wllama 3.13.0) and the Qwen model family** — local, in-browser paragraph interpretation with a single Qwen 3 0.6B decoder; the served default is the SHA-256-verified GGUF build on CPU/WASM. A Transformers.js q4 path remains in the source but is not invoked in the served build.
- **AI coding tools** — used throughout to help write, refactor and debug the code. I made the product decisions, reviewed the code, and tested it.
- **Every classmate who tested an early build** and told me what was confusing. The Wrong Only mode, the 60-second challenge, the confidence ratings and most of the layout fixes all came from those conversations.

---

## Licence

MIT for the original source code, interface text and teaching notes. See [LICENSE](./LICENSE).

Official Cambridge syllabi, specimen papers and mark schemes remain the property of Cambridge International and are included or linked for reference and revision only.

---

Built by a Year 11 IGCSE student for classmates who wanted more exam-style practice. If you find a mistake, flag it in the app or open an issue on GitHub so I can correct it.
