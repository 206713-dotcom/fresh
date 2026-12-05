# agent-7 - js/compare.js (side-by-side comparison view)

One ES module, no imports, no build step, ASCII only. Owns `js/compare.js` only.

## API
```js
import { mountCompare, countWordDiff } from './js/compare.js';

const api = mountCompare(rootEl, { onScoreChange(scores) {} });
api.render(result);        // { lines, totals, wallMs, lineCount, aborted }
api.setBusy('reading...'); // null or '' clears
api.reset();               // back to the empty placeholder
api.getScores();           // { paddle:{fixed,lines,chars}, trocr:{...}, verdict }
api.setColumnEnabled('trocr', false); // dim a pipeline that failed to load
api.destroy();
```

`countWordDiff(original, edited) -> number`: whitespace-token Levenshtein (insert, delete or
substitute each cost 1, so "a b" -> "a c" is 1 fix). Common prefix and suffix are stripped
first; two-row Int32 DP; deterministic.

## Scoring
- `fixed` = the number in `.ocx-fixcount`. Auto mode: `countWordDiff(original, textarea.value)`.
  Tapping +/- sets `manual` on that column and freezes auto-counting (starts from the current
  auto value, clamped at 0).
- `chars` = `textarea.value.length` of the edited transcript; `lines` = aligned row count.
- `verdict`: 'paddle' / 'trocr' when that fixed count is strictly lower, else 'tie'.
- `onScoreChange` fires on render, reset, keystroke and +/- tap; listener errors are swallowed.

## Class names emitted
- Shell: `ocx-compare`, `ocx-empty`, `ocx-busy`, `ocx-abort`
- Header: `ocx-compare-head`, `ocx-head-gutter` (empty thumb-width spacer, aria-hidden),
  `ocx-col-head`, `ocx-col-label`, `ocx-col-time`
- Rows: `ocx-compare-body`, `ocx-row`, `ocx-thumb`, `ocx-thumb-img`, `ocx-thumb-missing`,
  `ocx-cell`, `ocx-cell-error`, `ocx-cell-empty`, `ocx-text`, `ocx-meta`
- Totals: `ocx-compare-totals`, `ocx-total`, `ocx-total-label`, `ocx-total-ms`,
  `ocx-total-fixed`, `ocx-verdict`
- Editors: `ocx-compare-editors`, `ocx-editor`, `ocx-editor-label`, `ocx-textarea`,
  `ocx-fixbar`, `ocx-fixlabel`, `ocx-fix-minus`, `ocx-fixcount`, `ocx-fix-auto`,
  `ocx-fix-plus`, `ocx-fixnote`
- State: `ocx-col-disabled` (head, total, editor and cells of a dimmed pipeline)

## Data attributes
`data-pipeline="paddle"|"trocr"` on `.ocx-col-head`, `.ocx-cell`, `.ocx-total`, `.ocx-editor`;
`data-index="0..n"` on `.ocx-row`; `data-manual="true"|"false"` on `.ocx-editor`;
`data-verdict="paddle"|"trocr"|"tie"` on `.ocx-verdict`.

## Layout contract for the CSS agent
Rows and the header are 3-column grids: thumb | paddle | trocr. `.ocx-head-gutter` is the
empty first header cell, so the two labels sit over the two text columns. Stack at narrow
widths; the only inline styles are `display:none` toggling and `width:100%` on the crop image.

## Safety
Model output goes through `textContent` only, never innerHTML. Failed lines render
`.ocx-cell-error` with the error text; missing results and empty text are labelled, never blank.
