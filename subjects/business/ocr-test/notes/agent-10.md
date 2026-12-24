# Agent 10 notes

Wrote `test/checks.md` only: 11 sections (purpose, serving/cache, browsers,
first load, per-run, expected output, timing, fallback, repeat visit, limits,
sign-off).

Assumptions about the UI the lead should confirm:

- Exact progress strings ("downloading models", "reading line 3 of 12") - the
  checklist quotes them as examples only.
- A visible words-fixed counter with +/- and an auto/manual switch exists.
- Boxes are drawn on a canvas and numbered; canvas is queryable via
  `document.querySelector('canvas')`.
- A Cancel/Stop control may exist; step 8.4 is conditional on it.
- "Last result persists" is conditional - the page may not store it.
- Downscaled preview exposes its size (canvas or img naturalWidth).
- No service worker, so offline reload behaviour is browser-dependent; step 8.3
  says to record which case happened.
