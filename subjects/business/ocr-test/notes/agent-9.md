# agent 9 - ocr-test.css notes

Single stylesheet: `css/ocr-test.css` (491 lines, ASCII, no @import, no preprocessor syntax).

## Palette custom properties (in :root, not inherited from site.css)
--bk-green #173b2e, --bk-green-deep #0d2a20, --bk-paper #f7f4ec,
--bk-card #fffdf8, --bk-ink #1a2f27, --bk-muted #5e6c63, --bk-line #dedfd3,
--bk-accent #c27c36, --bk-accent-deep #8a4f1c, --bk-accent-soft #f8ead7,
--bk-radius 14px.
Derived: --ocx-error (#b74e45 / dark #ef9587), --ocx-ok (#397653 / dark #8bc4a2),
--ocx-head, --ocx-progress, --ocx-font.

Dark mode: paper/card/ink/muted/line become #0d1613 / #16211c / #eef3ec / #a9bcb0 /
#2d4036, accent #e0a45f, accent-deep #e8b87a, accent-soft #2a2119. Green is lifted to
#24503c (deep #1b4030) in dark only, else primary buttons/badges vanish into the card.

## Breakpoints / media
- Base mobile-first: `.ocx-row` one column; `.ocx-compare-editors` one column; totals one column.
- `max-width: 47.99rem`: cell pseudo-labels ("Paddle only" / "Paddle + TrOCR") because
  `.ocx-compare-head` is hidden while rows are stacked.
- `min-width: 48rem`: head and rows both `7rem / minmax(0,1fr) / minmax(0,1fr)`;
  totals two columns with `.ocx-verdict` spanning; editors two columns; wider padding.
- `pointer: coarse`: buttons/file 44px; fix +/- 44x44.
- `prefers-reduced-motion: reduce`: progress transition off (others <=120ms).
- `print`: hides controls/status/progress/badge/busy/abort/notes and the mobile cell
  labels; forces the two-column compare, totals and editors grids.

## Classes covered (all hooks emitted by index.html + compare.js)
Shell: ocx-page, ocx-header, ocx-title, ocx-sub, ocx-main, ocx-panel, ocx-panel-title.
Controls: ocx-controls, ocx-file (+ input, :focus-within), ocx-btn, ocx-btn-primary,
ocx-btn[disabled], ocx-status (+ error/warn/ok), ocx-progress (+ > i and progress pseudos).
Photo: ocx-photo, ocx-photo canvas, ocx-photo-empty, ocx-badge.
Compare: ocx-compare, ocx-compare-head, ocx-head-gutter, ocx-col-head, ocx-col-label,
ocx-col-time, ocx-col-disabled, ocx-busy, ocx-abort, ocx-compare-body, ocx-row,
ocx-thumb, ocx-thumb-img, ocx-thumb-missing, ocx-cell, ocx-text, ocx-cell-empty,
ocx-cell-error, ocx-meta, ocx-compare-totals, ocx-total, ocx-total-label, ocx-total-ms,
ocx-total-fixed, ocx-verdict (+ [data-verdict]).
Editors: ocx-compare-editors, ocx-editor, ocx-editor-label, ocx-textarea, ocx-fixbar,
ocx-fixlabel, ocx-fixcount, ocx-fix-auto, ocx-fix-minus, ocx-fix-plus, ocx-fixnote.
Misc: ocx-empty, ocx-note, ocx-kv (dt/dd), ocx-sr-only.

## Choices worth knowing
- Header grid includes `.ocx-head-gutter` so labels sit over the text columns.
- `.ocx-text` (not the cell) carries pre-wrap + overflow-wrap:anywhere; `.ocx-cell-empty`
  is muted italic, `.ocx-cell-error` is the only red treatment.
- `.ocx-col-disabled` is opacity .55 only, applied to head/total/editor/cell; nothing hidden.
- Buttons solid 1px, 8px radius, no shadow, hover darkens border. No glass/gradients.
- Fix count 1.6rem tabular-nums; +/- 32px, 44px on coarse pointers.
