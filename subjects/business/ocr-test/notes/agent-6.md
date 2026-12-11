# agent 6 - line-runner.js

Sequential line loop: detect once, crop each line once, every reader reads that
crop one line at a time. No parallelism, no imports, no globals, no top-level
side effects (ASCII, plain ES module).
## Exports
```js
runSequential({ canvas, boxes, readers, onProgress, signal, padding = 0.06,
                cropMaxWidth = 1600, thumbnailWidth = 320,
                interLineDelay = 0 }) -> Promise<Result>
estimateBoxes(boxes) -> { count, medianHeight }
sortReadingOrder(boxes) -> Array<box>   // new array, same box objects
```
## Result shape (render from this)
```js
{
  lines: [{
    index: 0,                                  // 0-based, array position
    box: { x, y, w, h, score },                // canvas px, score may be null
    thumbnailDataUrl: 'data:image/jpeg;...',   // one per line, shared by both columns
    results: { [readerId]: { text, score, ms, error } }
    // reader threw: { text: '', score: null, ms, error: 'message' }
  }],
  totals: { [readerId]: 1234.5 },              // sum of that reader's per-line ms
  wallMs: 5678.9,                              // whole run, wall clock
  lineCount: 12,                               // boxes.length, even if aborted
  aborted: false
}
```
`lines.length` <= `lineCount`; every returned line has a key for every reader.
`score` is null when the reader reports none (TrOCR) or threw. `ms` is per reader
call; `totals` is a sum, not wall clock. Progress fires after every reader call
(`lines x readers` times), payload:
`{ phase: 'reading', lineIndex, lineCount, readerId, readerIndex, readerCount,
done, total, elapsedMs }` - `done`/`total` count reader calls, `elapsedMs` is
since run start, and `done === total` is the 100% signal (no 'done' event).
## Behaviour / assumptions
- Boxes used in array order. `sortReadingOrder` groups rows by vertical centre
  within 0.6 * median height, then sorts each row left-to-right.
- Crop = box + `padding * box.h` per side, clamped to canvas, min 8 px tall,
  scaled down if wider than `cropMaxWidth`; white underlay before drawing.
  One thumbnail per line, not per reader; thumbnail failure gives ''.
- A throwing reader is recorded, run continues; a throwing `onProgress` is
  swallowed. Reader ids are object keys, so keep them unique. `read` may return
  `{ text, score }`, a bare string, or nothing.
- Abort is checked before each reader and between lines; an incomplete line is
  dropped, never half-filled. `interLineDelay` (default 0) always yields.
