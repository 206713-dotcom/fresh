# Fresh Geography Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Geography site for Cambridge IGCSE 0460 (exams 2027–2029): ten topics of notes and 48 sourced case studies (three choices for each of the 16 detailed specific examples).

**Architecture:** A small hash-routed app (subjects/geography/) whose content is data files: one per topic, one per case study, listed in data/index.js. A Node checker proves every case study claim has a source and every syllabus point has notes. Content is written and then independently checked by parallel helpers using web search.

**Tech Stack:** Plain HTML, CSS and JavaScript (no build, no libraries), Node for the checker, Playwright for the browser check.

**Spec:** docs/superpowers/specs/2026-12-13-geography-site-design.md

## Global Constraints
- Syllabus: Cambridge IGCSE Geography 0460 for 2027, 2028 and 2029 (version 2). Ten topics, 16 "One detailed specific example" points: 1.3.8, 1.3.9, 2.3.7, 2.3.8, 3.4.4, 4.4.3, 4.4.4, 5.3.3, 6.2.3, 6.3.5, 7.3.2, 8.3.4, 9.2.6, 9.3.5, 10.3.6, 10.6.4.
- Examples from 2000 onwards (the syllabus's recommendation).
- Every case study fact, part item and recall answer cites at least one source; sources are https URLs from reputable bodies.
- Fresh rules: back-to-Fresh button, GIS Points and Freshly float over it, light effects only, no `${` in content, the Planner updated in the same change (AGENTS.md).

## Review Focus
- A case study file missing or failing to load: the page says so and links back; the checker fails first.
- A student with no saved choices: Case studies shows all three options per example, none hidden.
- Phones at 360 px: cards, fact boxes and the map fit with no sideways scroll.
- Old links to subjects/geography.html#topic-1..3 (Planner, GIS Points): they still land on Geography.
- Sources that disagree: the page states the range and date rather than one number (checked in review of each case).

---

### Task 1: Data format, checker and app shell
**Files:** Create subjects/geography/index.html, css/geo.css, js/app.js, js/world.js, data/index.js, data/topics/t1.js (sample), data/cases/<one>.js (sample), tools/check.js.
**Interfaces (Produces):**
- data/index.js: `window.GEO = { topics:[{n, title, paper, blurb, sections:[{ref, title}]}], dse:[{ref, topic, title, need:[bullet text]}], meta:{<caseId>:{dse, title, place, when, lat, lon, blurb}}, notes:{}, cases:{} }`
- data/topics/t<n>.js: `GEO.notes[n] = { sections:[{ ref, points:[{ ref, h, body:[html], terms:[[term, meaning]] }], qs:[{q, a}] }] }`
- data/cases/<id>.js: `GEO.cases[id] = { facts:[{k, v, s:[i]}], parts:[{h, items:[{t, s:[i]}]}], recall:[{q, a, s:[i]}], exam:{q, m, levels:[[label, text]], model}, sources:[{t, org, url, date}], checked:'' }` (parts follow the dse `need` list in order)
- Routes: #home, #t/<n>, #t/<n>/<ref>, #cases, #c/<id>. Storage: `geo-mine` {dseRef: caseId}, `geo-q` {sectionRef: answered}.
- [ ] Write tools/check.js (fails on: missing file, bad source index, no source, non-https url, parts not matching need, missing syllabus point, `${`).
- [ ] Run it on the samples: PASS. Break a sample: FAIL with the file named.
- [ ] Build the app; open every route in Playwright at 1440 and 390: no errors, no sideways scroll.
- [ ] Commit.

### Task 2: Topic notes (10 files), by two helpers in parallel (topics 1–5, 6–10)
- [ ] Each writes data/topics/t<n>.js for every syllabus point, plain and exam-accurate; `node tools/check.js` passes.

### Task 3: Case studies (48 files), by six helpers in parallel, each with web search
- [ ] Each writes its 8 case files with a source for every claim; check.js passes.

### Task 4: Independent fact check, by four helpers
- [ ] Each re-checks 12 case studies against their sources with fresh searches, fixes or removes anything unsupported, sets `checked`. check.js passes and reports 48/48 checked.

### Task 5: Fresh wiring
**Files:** subjects/geography.html (forward), planner-links.js, planner.html (?v), tests/planner-sites.test.mjs (geography entry), gis-points.js not changed (the app calls `FreshPoints.earn`).
- [ ] Planner geography topics link to `subjects/geography/?from=planner#t/<n>/<ref>`; count reads `geo-q`. `node --test tests/planner*.test.mjs` passes.
- [ ] Commit, push to the branch and, as asked, to main.
