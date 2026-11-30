# Business Explore menu — feature inventory

Source of truth checked (read-only): `js/app.js` (`VIEW_SCRIPTS`, 12-35), `js/core.js`
(`TAB_ALIASES`/`current()`, 157-179), `js/views/*.js` (`EC.register` names/titles),
`learn/site/app.js` (router, 567-596), `learn/site/tools.js` (`list` 119-135,
`PAGES` registrations), `learn/site/models.js` (198-207), and the JSON in
`data/`. Every href below is handled by one of those two apps; nothing is
invented. No colours or branding were taken from the chemistry Explore menu.

| Feature | Evidence | Routes (workspace / learn) | Counts used |
| --- | --- | --- | --- |
| Lessons | `js/views/lessons.js:1168` `EC.register('lessons')`; `learn/site/app.js:575` `#business`; `data/lessons.json` | `?open=lessons` / `#business` | 24 lessons (6 sections x 4), verified in `lessons.json` |
| One-page sheets | `js/views/misc.js:1583` `chapter-sheets`; `learn/site/tools.js:626` `PAGES.sheets`; `data/one-page-sheets.json` | `?open=chapter-sheets` / `#tool/sheets` | 6 section sheets |
| Key terms | `js/views/glossary.js:41` `glossary`; `learn/site/app.js:481` `vTerms`; `data/glossary.json` | `?open=glossary` / `#terms` | 275 glossary terms |
| Live models | `learn/site/models.js:199-203` (`NAMES`); `learn/site/app.js:465` `vModels` | learn only: `#models` (no workspace route registered) | 9 interactive models |
| Videos | `js/views/videos.js:5247` `videos`; `learn/site/app.js:466` `vFilms`; `data/video-counts.json:1`; manifest 25 + syllabus 61 | `?open=videos` / `#films` | 86 videos = 25 topic + 61 syllabus |
| Paper 1 practice | `js/views/paper1.js:3441` registers `practice`; `js/app.js:15`; `learn/site/app.js:322` `vPractice(1)`; `data/paper1-index.json` (6 x 1000) | `?open=practice` / `#practice` | 6,000 cases |
| Paper 2 case studies | `js/views/paper2.js:2474` `paper2`; `learn/site/app.js:322` `vPractice(2)`; `data/paper2-index.json:1` `total: 3000` | `?open=paper2` / `#practice/p2` | 3,000 case studies |
| Mock exams | `js/views/mocks.js:1797` `mocks`; `learn/site/tools.js:671` `PAGES.mocks`, exam list 656-662 | `?open=mocks` / `#tool/mocks` | 5 mock formats; no count in desc |
| MCQ drills | `js/views/quiz.js:1306` `drill`; `learn/site/tools.js:935` `PAGES.drill`; `data/mcq-section1..6.json` | `?open=drill` / `#tool/drill` | 12,000 (6 x 2,000, counted from JSON arrays) |
| Boss battle | `js/views/boss.js:2584` `boss-battle`; `learn/site/tools.js:1021` `PAGES.boss`; boss list in `boss-canvas.js:84` | `?open=boss-battle` / `#tool/boss` | 6 bosses |
| Quick quiz | `js/views/quiz.js:1305` `quiz`; `learn/site/app.js:506` `vQuiz` (ten questions) | `?open=quiz` / `#quiz` | 10 questions per round |
| Flashcards | `js/views/misc.js:3448` `flashcards`; `learn/site/app.js:500` `vCards` | `?open=flashcards` / `#flashcards` | one deck per section; no count in desc |
| AI marker (incl. Instant Examiner) | `js/views/ai-marker.js:3366` `ai-marker`; `learn/site/tools.js:825` `PAGES.marker`; header model loader `js/app.js:180-192`, 430-444 | `?open=ai-marker` / `#tool/marker` | Qwen 3 0.6B; no count in desc |
| Syllabus checklist | `js/views/checklist.js:1748` `checklist`; `learn/site/tools.js:326` `PAGES.checklist` | `?open=checklist` / `#tool/checklist` | all syllabus points; no count in desc |
| Review mistakes | `js/views/misc.js:502` `review`; `learn/site/tools.js:432` `PAGES.review` (Wrong Only bank) | `?open=review` / `#tool/review` | no count in desc |
| Past papers | `js/views/misc.js:1642` `archive`; `learn/site/tools.js:547` `PAGES.papers`; `learn/site/app.js:425` `vPastPapers` | `?open=archive` / `#pastpapers` | no count in desc |
| My progress | `js/views/progress.js:777` `progress`; `learn/site/tools.js:267` `PAGES.progress`; CSV download in `tools.js:120` | `?open=progress` / `#tool/progress` | AO1-AO4 breakdown; no count in desc |
| GIS Points & achievements | `js/views/misc.js:2789` `achievements`; `learn/site/tools.js:494` `PAGES.achievements`; `learn/site/tools.js:123` | `?open=achievements` / `#tool/achievements` | 14 milestones |
| Compare notes | `js/views/compare.js:773` `compare`; `learn/site/tools.js:566` `PAGES.compare` | `?open=compare` / `#tool/compare` | no count in desc |
| Study space | `js/views/misc.js:2502` `study-space`; `learn/site/tools.js:1135` `PAGES.focus` | `?open=study-space` / `#tool/focus` | no count in desc |
| Theme shop | `js/views/misc.js:3322` `themes`; `learn/site/tools.js:133`; `learn/site/app.js:398` | `?open=themes` / `#tool/themes` | 5 site themes |
| Avatar studio | `js/views/misc.js:3199` `avatar`; `learn/site/tools.js:134`; `learn/site/app.js:404` | `?open=avatar` / `#tool/avatar` | no count in desc |

## Candidates rejected (and why)

- **Formulas** — no page or route. Formulas are visuals inside
  `data/one-page-sheets.json` and the interactive models; covered by
  *One-page sheets* and *Live models*.
- **Revision notes** — no dedicated route. `data/revision-summaries.json` (29
  entries) is rendered as "Key points" inside lessons; covered by *Lessons*
  and *One-page sheets*.
- **Instant Examiner (separate item)** — a rule engine inside the AI marker
  (`js/views/ai-marker.js`), not an independent link; merged into *AI marker*.
- **GIS Points balance** — a header badge (`js/app.js:194`), not a page; covered
  by *My progress* / *GIS Points & achievements*.
- **Feedback** — only external Google Form links (`js/app.js:174`, `232`,
  `learn/site/feedback-link.js`), no in-app destination.
- **"100-case Paper 2 simulator"** — stale meta text in the HTML headers;
  `data/paper2-index.json` reports 3,000 (6 x 500), so 3,000 was used.
- **Workspace `?open=models`** — never registered in `VIEW_SCRIPTS` or
  `EC.register`; live models are learn-site only, so `sites: ['learn']`.
- **"Study site" header link** (`Business.html:46`) — navigation between the
  two apps, not a feature.
