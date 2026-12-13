# Physics Bites black and white look: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Physics Bites' purple Quilio look with an Elements-style black look plus a white screen switch.

**Architecture:** One set of CSS colour tokens in pb.css: black by default, `html[data-theme="light"]` overrides them. The page head sets the theme from `localStorage['pb-theme']` before drawing; a sun/moon button in the top bar flips it (`PB.theme` in js/app.js). Canvases (video, sims, intro, home model) keep a dark screen on both themes, so only their colour tables change.

**Tech Stack:** plain CSS/JS, Playwright for checks.

**Spec:** docs/superpowers/specs/2026-12-13-physics-bites-black-white-design.md

## Global Constraints
- No purple anywhere (hue 245–300 with saturation above 25 %), except where a simulation colour means something.
- Course dots: IGCSE blue, A Level pink, Olympiad amber. Green/red for right/wrong.
- Fonts: SF Pro on Apple, else Inter from ../elements/fonts/inter-latin-wght-normal.woff2.
- Do not touch the Fresh header (fresh-subject-header.css), Freshly or GIS Points.
- Bump every `?v=6` in index.html and `V` in js/app.js to 7.

## Review Focus
- White screen: canvases, the home model and the video stage must stay readable (dark panels), and inputs, chat bubbles and options must not be white-on-white.
- Phone widths (390 px): top bar with the new theme button must still fit.
- Right/wrong feedback still clearly green/red on both themes.
- Demo sims inside videos still readable (check.js still passes).
- Theme set before first paint (no black flash on the white screen).

---

### Task 1: theme check script (the failing test)
**Files:** Create `subjects/physics-bites/tools/theme/check.js`
- [ ] Playwright: for routes `#home #igcse #t/gcse-suvat #v/gcse-suvat #exam #level #sims` in both themes, scan computed `color`, `background-color`, `border-color` of every visible element; fail on purple (rule above). Also: clicking `#pb-theme` flips `html[data-theme]` and saves `pb-theme`; reload keeps it.
- [ ] Run it: expected FAIL (purple found, no #pb-theme).

### Task 2: tokens, pb.css, theme switch
**Files:** Modify `pb.css`, `index.html`, `js/app.js`
- [ ] Rewrite pb.css colours as tokens (dark default, light override); black page, grey sections, soft buttons; Inter @font-face.
- [ ] Head script sets theme; `#pb-theme` button in `.tools`; `PB.theme.get/set/toggle`, event `pb-theme`.
- [ ] Run check.js for pb pages.

### Task 3: video.css and the canvases
**Files:** Modify `video.css`, `js/video.js`, `js/sim-kit.js`, `js/art.js`, `js/sims-a.js`, `js/sims-b.js`, `js/sim-plot.js`, `js/app.js` (thumb), `js/home-model.js`, `js/intro.js`
- [ ] Neutral black screen (#000/#0b0b0c), white/grey ink; accent purple → white or meaningful colour.
- [ ] Run check.js and `node tools/demo/check.js` (All 92 passed).

### Task 4: look, bump, ship
- [ ] Screenshots of every route, both themes, desktop and phone; fix what looks off.
- [ ] Bump v=7; commit; push.
