# agent-5 - photo input

`js/image-input.js` - one ES module, no imports, no side effects, ASCII only.

## Exports

- `MAX_EDGE = 1280`
- `prepareImage(file, { maxEdge = MAX_EDGE } = {}) -> Promise<Result>`
- `bindImageInput(inputEl, { onImage, onError, onStatus } = {}) -> { destroy() }`
- `drawToCanvas(canvas, source, { maxEdge } = {}) -> { width, height } | null`

## Result shape

```
{
  canvas: HTMLCanvasElement,   // detached, final working image
  width, height,               // canvas size, long edge <= maxEdge
  sourceWidth, sourceHeight,   // original visual size, AFTER EXIF orientation
  orientationApplied,          // EXIF orientation was not 1 and got corrected
  scaled                       // true only if we actually downscaled
}
```

`sourceWidth/Height` are oriented (iPhone portrait reads 3024x4032, not 4032x3024).

## EXIF order

1. Parse the first 128 KB for APP1 `Exif\0\0`, the TIFF header, tag `0x0112`, and
   the SOF segment for raw pixel size. Both endiannesses. Non-JPEG => orientation 0.
2. `createImageBitmap(file, { imageOrientation: 'from-image' })` - modern engines apply EXIF.
   Fallback: `URL.createObjectURL` + `<img>` (current browsers apply EXIF too).
3. Last resort: if EXIF is 5-8 (axis swap) and decoded size still equals raw SOF
   size, the engine ignored the tag; rotate/flip by hand on the downscaled canvas.
   For 2/3/4 (mirror or 180, no axis swap) detection is unreliable, so we trust
   the engine - phone cameras essentially never emit those values.

## Downscale

Stepwise halving until within 2x of target, then one final draw; smoothing high;
never upscales. The output canvas is filled white first so transparent areas do
not read as black. No full-resolution canvas is allocated, only half-size steps.

## Assumptions for the lead

- Bind `#ocr-file` (`input[type=file][accept=image/*][capture=environment]`).
  `capture` only affects phones; desktop still gets a picker.
- Drop zone is `input.closest('label')` (here `#ocr-file-label`), else
  `input.parentElement`; skipped if neither exists.
- `onStatus` receives exactly `'preparing photo'`.
- `input.value` is reset right after `onImage`, so use the `file` argument, not
  `input.files`. Re-picking the same file fires again.
- A second pick during decode is ignored (busy flag); `onImage` itself is not awaited.
- Errors: `'not an image file'` for non-images, `'could not decode image'` for
  undecodable files (e.g. HEIC in Chrome).
- `drawToCanvas` sets canvas pixel size; scale with CSS so boxes stay sharp.
