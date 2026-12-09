// Draws the "landscape" of zeta for the film in the background: every pixel is coloured by the direction of zeta(s),
// with faint rings for its size, so zeros (all colours meet) and the pole stand out. Nothing leaves the browser.
importScripts('rh-math.js?v=1');
// A cyclic palette in Fresh's tones (lime, mint, sky, violet, coral, gold), so the map is calm, not a rainbow.
const STOPS = [[220, 239, 159], [127, 224, 192], [142, 197, 255], [185, 164, 255], [255, 143, 122], [243, 199, 122]];
function hue(a) { // a in [0, 1)
  const x = a * STOPS.length, i = Math.floor(x) % STOPS.length, f = x - Math.floor(x), j = (i + 1) % STOPS.length;
  const s = f * f * (3 - 2 * f);
  return [STOPS[i][0] + (STOPS[j][0] - STOPS[i][0]) * s, STOPS[i][1] + (STOPS[j][1] - STOPS[i][1]) * s, STOPS[i][2] + (STOPS[j][2] - STOPS[i][2]) * s];
}
onmessage = (e) => {
  const { s0, s1, t0, t1, pxu } = e.data;
  const w = Math.round((s1 - s0) * pxu), h = Math.round((t1 - t0) * pxu);
  const buf = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    const t = t1 - (y + 0.5) / pxu;
    for (let x = 0; x < w; x++) {
      const s = s0 + (x + 0.5) / pxu;
      const z = RH.zeta(s, t);
      let mod = Math.hypot(z[0], z[1]);
      if (!isFinite(mod)) mod = 1e9;
      const arg = (Math.atan2(z[1], z[0]) / (2 * Math.PI) + 1) % 1;
      const c = hue(arg);
      const lv = Math.log2(mod + 1e-12);
      // soft rings at every doubling of |zeta| (smooth, so the picture stays clean when it is enlarged)
      let shade = 0.66 + 0.14 * Math.cos(2 * Math.PI * lv);
      shade *= 1 - 0.8 * Math.exp(-mod * 2.5);                 // dark at a zero
      shade = Math.min(1, shade + 0.3 * Math.exp(-((s - 1) * (s - 1) + t * t) * 1.2)); // a soft light at the pole
      const i = (y * w + x) * 4;
      buf[i] = c[0] * shade; buf[i + 1] = c[1] * shade; buf[i + 2] = c[2] * shade; buf[i + 3] = 255;
    }
    if (y % 40 === 0) postMessage({ progress: y / h });
  }
  postMessage({ done: true, w, h, buf }, [buf.buffer]);
};
