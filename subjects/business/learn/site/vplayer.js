/* EcBiz Business: the native concept-video player.
 * window.BizVideo.mount(host, videoId, opts) plays one of the 86 Business videos inline in `host`
 * (25 topic videos + 61 syllabus-point videos), drawn on a canvas by this file (no iframe, no js/views/videos.js).
 * Content is read from ../data/videos_manifest.json and ../data/syllabus_videos.json (same schema:
 * scenes, labels, scripts, recap quiz) and ../data/video_audio_index.json
 * (one recorded narration clip per scene). The scene diagrams keep the numbers and labels of the workspace
 * player's teaching diagrams; the look is EcBiz Business's own (forest green, lime and gold).
 * Returns a cleanup function that stops the video and removes the player.
 */
(function () {
  "use strict";
  if (window.BizVideo) return;

  var W = 1280, H = 720;
  var SCRIPT = (document.currentScript && document.currentScript.src) || "";
  var ROOT = SCRIPT ? new URL("../../", SCRIPT).href : new URL("../", location.href).href;
  var REDUCED = false;
  try { REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var FONT = '"Jost","Avenir Next","Century Gothic",system-ui,sans-serif';
  var DARK = "#0b1c16";

  /* ---------------------------------------------------------------- palette */
  var BASE = { bg: "#0b1c16", bg2: "#173b2f", panel: "#12302a", ink: "#f6f1df", muted: "#a9c2b2", good: "#a6dc6e", warn: "#f3d77a", bad: "#f2877a" };
  var UNIT = {
    1: { accent: "#6fd3b0", accent2: "#b79cff" }, 2: { accent: "#f6a96b", accent2: "#86b7f0" },
    3: { accent: "#f08ea6", accent2: "#86b7f0" }, 4: { accent: "#86b7f0", accent2: "#f6bb83" },
    5: { accent: "#6fd3c3", accent2: "#b79cff" }, 6: { accent: "#c3a6ff", accent2: "#f6a96b" }
  };
  var P = {};
  function setUnit(u) {
    var k, t = UNIT[u] || UNIT[1];
    for (k in BASE) P[k] = BASE[k];
    P.accent = t.accent; P.accent2 = t.accent2;
  }
  setUnit(1);
  function C(n) { return P[n] || n; }
  var alphaCache = {};
  function hexA(hex, a) {
    var key = hex + a;
    if (alphaCache[key]) return alphaCache[key];
    var h = String(hex || "#ffffff").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    var out = isNaN(n) ? "rgba(255,255,255," + a + ")" : "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
    alphaCache[key] = out;
    return out;
  }
  function isDarkCol(col) { return col === DARK || /^#0/.test(String(col)); }

  /* ---------------------------------------------------------------- easing */
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function stage(p, i, n) { return ease(p * (n + 1) - i * 0.9 - 0.15); }
  /* Reveal clock for a scene with n elements. The first arrives almost at once, the last
     finishes as the scene ends (REVEAL_TAIL leaves a short hold), so a build never goes
     still in the middle of its own scene. `late` pulls the whole build later, for a scene
     whose voice only reaches its content part way through. */
  var REVEAL_TAIL = .04;
  function staggered(p, i, n, late) {
    var l0 = Math.max(0, Math.min(.5, late || 0));
    if (n <= 1) return ease((p - l0) / (1 - l0 - REVEAL_TAIL));
    var s = l0 + (1 - l0 - REVEAL_TAIL) * i / (n - 1);
    return ease((p - s) / .2);
  }
  /* The camera: one continuous move per scene, from the scene's first frame to its last.
     A scene may name its own in data/video-visuals/<ID>.json ("camera": {move, amount});
     otherwise one is picked by hash so neighbouring scenes differ. Eleven moves, and no
     video has more than eleven scenes, so every scene of a video can have its own. */
  var CAMERA_MOVES = ["push", "pull", "driftLeft", "driftRight", "driftUp", "driftDown", "panLeft", "panRight", "panUp", "panDown", "tilt"];
  var CAMERA_ROTATE = 8;   /* 8 and 11 share no factor, so 11 scenes always get 11 different moves */
  function cameraFor(ov, sceneNo, seed) {
    var m = ov && typeof ov.camera === "object" && ov.camera ? ov.camera : null;
    var move = m && typeof m.move === "string" ? m.move : "";
    var amount = m && isFinite(+m.amount) ? +m.amount : 0;
    if (!move && ov && isFinite(+ov.pushIn)) { move = "push"; amount = Math.max(0, +ov.pushIn - 1); }
    if (CAMERA_MOVES.indexOf(move) < 0) move = CAMERA_MOVES[(hashStr(String(seed)) + (sceneNo | 0) * CAMERA_ROTATE) % CAMERA_MOVES.length];
    amount = Math.max(.02, Math.min(.35, amount || .22));
    return { move: move, amount: amount };
  }
  /* The camera's offset at a scene progress p (0 first frame .. 1 last frame), in frame
     pixels: { z (scale), dx, dy }. Background layers are drawn through the same camera at
     PARALLAX (0.4) of it, so they move slower than the foreground and the frame reads as
     depth instead of one flat card sliding. */
  var PARALLAX = .5;
  function cameraAt(cam, p, W_, H_) {
    /* mostly linear: an eased camera crawls at both ends of every scene, which is exactly
       where a settled build leaves the frame almost still. A third of the ease keeps the
       move from starting and stopping abruptly while the travel stays steady throughout. */
    var q = Math.max(0, Math.min(1, p)), e = q * (2 - q) * .35 + q * .65, amt = cam.amount, dx = 0, dy = 0, z = 1;
    if (cam.move === "push") z = 1 + amt * 2.2 * e;
    else if (cam.move === "pull") z = 1 + amt * 2.2 * (1 - e);
    else if (cam.move === "driftLeft") { z = 1 + amt * .5; dx = W_ * 1.2 * amt * (e - .5); }
    else if (cam.move === "driftRight") { z = 1 + amt * .5; dx = -W_ * 1.2 * amt * (e - .5); }
    else if (cam.move === "driftUp") { z = 1 + amt * .5; dy = H_ * 1.2 * amt * (e - .5); }
    else if (cam.move === "driftDown") { z = 1 + amt * .5; dy = -H_ * 1.2 * amt * (e - .5); }
    else if (cam.move === "panLeft") { z = 1 + amt * .7; dx = W_ * 1.4 * amt * e; }
    else if (cam.move === "panRight") { z = 1 + amt * .7; dx = -W_ * 1.4 * amt * e; }
    else if (cam.move === "panUp") { z = 1 + amt * .7; dy = H_ * 1.4 * amt * e; }
    else if (cam.move === "panDown") { z = 1 + amt * .7; dy = -H_ * 1.4 * amt * e; }
    else { z = 1 + amt * .6; dy = H_ * 1.0 * amt * (e - .5); dx = W_ * 1.0 * amt * (e - .5); }   /* tilt */
    return { z: z, dx: dx, dy: dy };
  }
  function camDepth(c, cx, cy, cam, k) {
    var z = 1 + (cam.z - 1) * k;
    c.translate(cx + cam.dx * k, cy + cam.dy * k); c.scale(z, z); c.translate(-cx, -cy);
  }

  /* The continuous element: one thing moves in every scene for its whole duration, not
     just at its entrance. Each move is a pure function of p, so 1x and 1.5x play alike and
     a seek lands on the same frame. A scene names its own ("motion": "scan"); otherwise one
     is picked by hash from the moves that suit what it draws (see autoMotion). */
  var MOTION_KINDS = ["scan", "count", "grow", "sweep", "orbit", "pulse"];
  /* the motion a scene gets when its file names none: what fits what it draws */
  function autoMotion(spec) {
    if (spec.series) return "grow";
    if (spec.hbars || spec.stat || spec.matrix) return "count";
    if (spec.timeline || spec.flow || spec.reveal || spec.steps) return "scan";
    return "sweep";
  }
  /* Draws the scene's one continuous element at progress p. `items` are where the scene's
     content sits (rects in frame coordinates) so the motion follows it; `accent` is the
     colour. Returns the motion's own description for the debug snapshot. Every branch is a
     function of p alone and moves on every frame, first to last. */
  function drawMotion(c, kind, p, items, accent, seed, accent2) {
    var i, it, n = items.length || 1, cyc = p * n, live = Math.min(n - 1, Math.floor(cyc)), f = cyc - live;
    var h = hashStr(String(seed)) % 360;
    c.save(); c.lineCap = "round"; c.lineJoin = "round";
    if (kind === "count") {
      /* a number counting up beside the live item, and a bar filling under it */
      it = items[live] || items[0] || { x: W / 2, y: H / 2, w: 200, h: 40 };
      var v = Math.round(f * 100);
      var col = accent;
      c.globalAlpha = .9;
      T(c, String(v), it.x + it.w - 8, it.y - 12, 22, col, 850, "right");
      c.fillStyle = hexA(col, .25); rr(c, it.x, it.y + it.h + 4, it.w, 5, 3); c.fill();
      c.fillStyle = col; rr(c, it.x, it.y + it.h + 4, Math.max(2, it.w * f), 5, 3); c.fill();
    } else if (kind === "grow") {
      /* a column rising out of the baseline, then the next, cycling through the scene */
      it = items[live] || items[0] || { x: W / 2, y: H / 2, w: 120, h: 200 };
      var bh = (it.h || 160) * (.25 + .75 * ease(f));
      c.globalAlpha = .85; c.fillStyle = hexA(accent, .8);
      rr(c, it.x + it.w / 2 - 18, it.y + it.h - bh, 36, bh, 8); c.fill();
      c.globalAlpha = .5; dot(c, it.x + it.w / 2, it.y + it.h - bh, 10, accent);
    } else if (kind === "sweep") {
      /* a highlight sweeping across the frame, left to right, once per pass */
      var x = -140 + (W + 280) * ((p * 2) % 1);
      var g = c.createLinearGradient(x - 140, 0, x + 140, 0);
      g.addColorStop(0, hexA(accent, 0)); g.addColorStop(.5, hexA(accent, .16)); g.addColorStop(1, hexA(accent, 0));
      c.fillStyle = g; c.fillRect(x - 140, 126, 280, H - 160);
    } else if (kind === "orbit") {
      /* a small marker circling the live item */
      it = items[live] || items[0] || { x: W / 2, y: H / 2, w: 160, h: 80 };
      var ang = p * Math.PI * 4 + h * Math.PI / 180;
      var rx = Math.max(30, it.w / 2 + 16), ry = Math.max(24, it.h / 2 + 14);
      var ox = it.x + it.w / 2 + Math.cos(ang) * rx, oy = it.y + it.h / 2 + Math.sin(ang) * ry;
      c.globalAlpha = .9; dot(c, ox, oy, 9, accent); dot(c, ox, oy, 18, hexA(accent, .18));
    } else if (kind === "pulse") {
      /* a ring breathing out from the live item */
      it = items[live] || items[0] || { x: W / 2, y: H / 2, w: 160, h: 80 };
      var k = (p * 3) % 1;
      c.globalAlpha = (1 - k) * .7;
      c.strokeStyle = accent; c.lineWidth = 3;
      rr(c, it.x - 8 - k * 26, it.y - 8 - k * 18, it.w + 16 + k * 52, it.h + 16 + k * 36, 16 + k * 10); c.stroke();
    } else {
      /* scan: a solid band running down the scene's content. Hard edges and a real alpha
         mean the whole strip flips between frames as it travels, not just a soft fringe. */
      it = items[live] || { x: 49, y: 130, w: W - 98, h: 546 };
      for (i = 0; i < n; i++) {
        var o = items[i]; if (!o) continue;
        var on = i === live;
        if (on) { c.globalAlpha = .45; c.fillStyle = hexA(accent, .5); rr(c, o.x - 6, o.y - 3, o.w + 12, o.h * f, 10); c.fill(); }
        c.globalAlpha = on ? 1 : .35;
        c.fillStyle = on ? hexA(accent, .9) : hexA(accent, .3);
        rr(c, o.x - 6, o.y - 3 + (o.h || 30) * (on ? f : 1), o.w + 12, on ? 8 : 2, 3); c.fill();
      }
      var sy = 130 + ((H - 190) * ((p * n) % 1)), bandH = 150;
      c.globalAlpha = .26; c.fillStyle = accent; c.fillRect(49, sy - bandH / 2, W - 98, bandH);
      c.globalAlpha = .9; c.fillStyle = accent; c.fillRect(49, sy - 2, W - 98, 4);
      /* and a hard-edged column crossing it the other way, twice per scene */
      var sx = -260 + (W + 520) * ((p * 2) % 1);
      c.globalAlpha = .18; c.fillStyle = accent2 || accent; c.fillRect(sx, 130, 200, H - 190);
      c.globalAlpha = .7; c.fillRect(sx + 98, 130, 4, H - 190);
    }
    /* a travelling accent on the live item's frame: a band running around the perimeter,
       so even a settled scene has a moving mark from first frame to last */
    it = items[live] || items[0] || { x: 49, y: 130, w: W - 98, h: 200 };
    var per = 2 * (it.w + it.h), u0 = (p * 3.5 + h) % 1, ulen = Math.min(per * .35, 260);
    c.globalAlpha = .85; c.strokeStyle = hexA(accent, .5); c.lineWidth = 22; c.setLineDash([ulen, per - ulen]);
    c.lineDashOffset = -u0 * per;
    rr(c, it.x - 4, it.y - 4, it.w + 8, it.h + 8, 14); c.stroke();
    c.globalAlpha = 1; c.strokeStyle = accent; c.lineWidth = 4;
    rr(c, it.x - 4, it.y - 4, it.w + 8, it.h + 8, 14); c.stroke();
    c.setLineDash([]);
    /* a bright marker riding the same perimeter, so the eye has one point to follow */
    var mk = markerAt(it, p, h);
    c.globalAlpha = 1; dot(c, mk.x, mk.y, 6, accent);
    c.restore();
    return kind;
  }
  /* The marker's position on the live item's perimeter at progress p: the one element
     that travels the whole scene long. Shared with the motion check. */
  function markerAt(it, p, h) {
    var per = 2 * (it.w + it.h), u0 = ((p * 3.5) + (h || 0) / 360) % 1, pos = u0 * per, x, y;
    if (pos < it.w) { x = it.x + pos; y = it.y; }
    else if (pos < it.w + it.h) { x = it.x + it.w; y = it.y + pos - it.w; }
    else if (pos < 2 * it.w + it.h) { x = it.x + it.w - (pos - it.w - it.h); y = it.y + it.h; }
    else { x = it.x; y = it.y + it.h - (pos - 2 * it.w - it.h); }
    return { x: x, y: y };
  }
  /* Where a scene's content sits, as rects the motion can follow: one per list row, tile,
     table row or timeline point. Falls back to the whole content box. */
  function motionItems(spec, R, scene) {    var out = [], i, n = 0, listy = spec.reveal || spec.flow || spec.steps;
    if (listy) n = (listy.items || listy.steps || []).length;
    else if (spec.stat) n = (spec.stat.items || []).length;
    else if (spec.matrix) n = (spec.matrix.rows || []).length;
    else if (spec.timeline) n = (spec.timeline.items || []).length;
    else if (spec.hbars) n = (spec.hbars.items || []).length;
    else if (spec.series) n = (spec.series.xlabels || spec.series.x || []).length > 4 ? 4 : 1;
    else if (spec.recap) n = (spec.recap.labels || []).length;
    else if (spec.evalr) n = (spec.evalr.labels || []).length;
    else if (spec.cols) n = spec.cols.length;
    if (!n) n = Math.min(4, Math.max(1, (scene.on_screen_labels || []).length));
    var rowH = Math.min(120, R.h / n);
    for (i = 0; i < n; i++) out.push({ x: R.x, y: R.y + i * rowH + rowH * .15, w: R.w, h: Math.max(72, rowH * .6) });
    return out;
  }
  /* How much of the frame a scene's content can brighten: the share of the frame its
     content rects cover. A scene below DARK_THIN has almost nothing bright in it, so the
     3% window target is reported for it rather than enforced. */
  var DARK_THIN = .25;
  function contentShare(R, items) {
    var area = 0;
    for (var i = 0; i < items.length; i++) area += Math.min(R.w, items[i].w) * Math.min(R.h, items[i].h);
    return Math.min(1, area / (W * H));
  }

  /* ---------------------------------------------------------------- drawing primitives */
  function rr(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function fw(wt) { return wt >= 800 ? 600 : wt >= 600 ? 500 : 400; }
  function setFont(c, size, wt) { c.font = fw(wt || 500) + " " + size + "px " + FONT; }
  function rawText(c, s, x, y, size, col, wt, al, mw) {
    c.fillStyle = col || P.ink; setFont(c, size, wt);
    c.textAlign = al || "left"; c.textBaseline = "middle";
    if (mw) c.fillText(String(s), x, y, mw); else c.fillText(String(s), x, y);
  }
  /* Same legibility floor as the workspace player: nothing smaller than 16px on the 1280 x 720 frame. */
  /* legibility floor: nothing drawn below 10 CSS px on a 390-wide canvas (33 logical at 390) */
  function minFontSize(c) {
    var w = 0;
    try { if (c && c.canvas && c.canvas.getBoundingClientRect) w = c.canvas.getBoundingClientRect().width; } catch (e) {}
    if (!w || w <= 0) return 16;
    var cpl = w / W;
    return Math.max(16, Math.ceil(10 / cpl));
  }
  function T(c, s, x, y, size, col, wt, al, mw) { var lo = minFontSize(c); var z = size < lo ? lo : (size < 18 ? 18 : size); rawText(c, s, x, y, z, col, wt, al, mw); }
  var wrapCache = new Map();
  function wrap(c, str, maxW, size, wt) {
    var key = size + "|" + wt + "|" + Math.round(maxW) + "|" + str;
    var hit = wrapCache.get(key);
    if (hit) return hit;
    setFont(c, size, wt);
    var words = String(str || "").split(/\s+/).filter(Boolean), out = [], cur = "";
    words.forEach(function (w) {
      var test = cur ? cur + " " + w : w;
      if (c.measureText(test).width > maxW && cur) { out.push(cur); cur = w; } else cur = test;
    });
    if (cur) out.push(cur);
    if (wrapCache.size > 3000) wrapCache.clear();
    wrapCache.set(key, out);
    return out;
  }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function () { wrapCache.clear(); });
  function lines(c, str, x, cy, w, size, col, wt, al, maxL) {
    var ls = wrap(c, str, w, size, wt || 750).slice(0, maxL || 4);
    ls.forEach(function (l, i) { T(c, l, x, cy + (i - (ls.length - 1) / 2) * size * 1.22, size, col || P.ink, wt || 750, al || "center", w + 8); });
    return ls.length;
  }
  function line(c, x1, y1, x2, y2, col, w, dash) {
    c.save(); c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = "round"; if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
  }
  function arrow(c, x1, y1, x2, y2, col, w) {
    line(c, x1, y1, x2, y2, col, w || 3);
    var a = Math.atan2(y2 - y1, x2 - x1), s = 9 + (w || 3) * 1.2;
    c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2);
    c.lineTo(x2 - s * Math.cos(a - .42), y2 - s * Math.sin(a - .42));
    c.lineTo(x2 - s * Math.cos(a + .42), y2 - s * Math.sin(a + .42)); c.closePath(); c.fill();
  }
  /* A card: soft drop shadow (no shadowBlur, which is slow), fill, optional outline. */
  function box(c, x, y, w, h, fill, stroke, r, flat) {
    if (h <= 0 || w <= 0) return;
    r = r == null ? 14 : r;
    if (!flat) { c.fillStyle = "rgba(0,0,0,.22)"; rr(c, x + 2, y + 6, w, h, r); c.fill(); }
    c.fillStyle = fill; rr(c, x, y, w, h, r); c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  }
  function cardBox(c, x, y, w, h, col, r) { box(c, x, y, w, h, hexA(P.panel, .95), col, r == null ? 18 : r); }

  /* a value counting up: "£300" -> "£0 ... £300" over k (0..1), keeping the prefix, suffix
     and any grouping so a counted figure reads exactly like the final one. Non-numeric
     values are returned unchanged, so a label like "Low" or "Strong brand" never flickers. */
  function countText(s, k) {
    var str = String(s);
    var m = str.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
    if (!m) return str;
    var dec = (m[2].split(".")[1] || "").length;
    var target = parseFloat(m[2].replace(/,/g, ""));
    if (!isFinite(target)) return str;
    var v = target * Math.max(0, Math.min(1, k));
    var body = dec ? v.toFixed(dec) : String(Math.round(v));
    if (m[2].indexOf(",") >= 0) body = body.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return m[1] + body + m[3];
  }
  function badge(c, x, y, r, col, label, size) {
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
    T(c, label, x, y + 1, size || 18, DARK, 900, "center");
  }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }

  /* ---------------------------------------------------------------- pictures (drawn round 0,0, size s) */
  function cutCol(col) { return isDarkCol(col) ? "rgba(246,241,223,.55)" : "rgba(11,28,22,.78)"; }
  var ICON = {
    person: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, -s * .5, s * .36, 0, 6.283); c.fill(); c.beginPath(); c.arc(0, s * .78, s * .74, Math.PI, 0); c.fill(); },
    people: function (c, s, col) {
      c.fillStyle = hexA(col, .55); c.beginPath(); c.arc(-s * .62, -s * .28, s * .26, 0, 6.283); c.arc(s * .62, -s * .28, s * .26, 0, 6.283); c.fill();
      c.beginPath(); c.arc(-s * .62, s * .62, s * .46, Math.PI, 0); c.arc(s * .62, s * .62, s * .46, Math.PI, 0); c.fill();
      c.fillStyle = col; c.beginPath(); c.arc(0, -s * .42, s * .34, 0, 6.283); c.fill(); c.beginPath(); c.arc(0, s * .8, s * .66, Math.PI, 0); c.fill();
    },
    field: function (c, s, col) {
      c.fillStyle = col; c.beginPath(); c.arc(s * .5, -s * .5, s * .24, 0, 6.283); c.fill();
      c.fillStyle = hexA(col, .65); c.beginPath(); c.moveTo(-s, s * .6); c.quadraticCurveTo(-s * .3, -s * .5, s * .3, s * .1); c.quadraticCurveTo(s * .7, s * .3, s, s * .6); c.closePath(); c.fill();
      c.strokeStyle = col; c.lineWidth = Math.max(2, s * .1); c.lineCap = "round";
      for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * s * .35, s * .66); c.lineTo(i * s * .35, s * .92); c.stroke(); }
    },
    factory: function (c, s, col) {
      c.fillStyle = col; c.beginPath(); c.moveTo(-s, s * .8); c.lineTo(-s, -s * .1); c.lineTo(-s * .45, -s * .4); c.lineTo(-s * .45, -s * .1); c.lineTo(0, -s * .4); c.lineTo(0, -s * .1); c.lineTo(s * .45, -s * .4); c.lineTo(s * .55, -s * .95); c.lineTo(s * .85, -s * .95); c.lineTo(s, s * .8); c.closePath(); c.fill();
      c.fillStyle = cutCol(col); for (var i = 0; i < 4; i++) c.fillRect(-s * .8 + i * s * .44, s * .18, s * .24, s * .24);
    },
    shop: function (c, s, col) {
      c.fillStyle = col; c.fillRect(-s * .88, -s * .1, s * 1.76, s * .9);
      c.beginPath(); c.moveTo(-s, -s * .1); c.lineTo(-s * .78, -s * .78); c.lineTo(s * .78, -s * .78); c.lineTo(s, -s * .1); c.closePath(); c.fill();
      c.fillStyle = cutCol(col); c.fillRect(-s * .22, s * .24, s * .44, s * .56); c.fillRect(-s * .7, s * .1, s * .32, s * .3); c.fillRect(s * .38, s * .1, s * .32, s * .3);
    },
    pin: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, -s * .3, s * .62, Math.PI * .82, Math.PI * 2.18); c.lineTo(0, s * .92); c.closePath(); c.fill(); c.fillStyle = cutCol(col); c.beginPath(); c.arc(0, -s * .3, s * .24, 0, 6.283); c.fill(); },
    coinF: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, s, 0, 6.283); c.fill(); c.strokeStyle = cutCol(col); c.lineWidth = s * .1; c.beginPath(); c.arc(0, 0, s * .74, 0, 6.283); c.stroke(); rawText(c, "£", 0, s * .06, Math.round(s * 1.15), cutCol(col), 900, "center"); },
    tools: function (c, s, col) { c.strokeStyle = col; c.lineWidth = s * .24; c.lineCap = "round"; c.beginPath(); c.moveTo(-s * .8, s * .8); c.lineTo(s * .45, -s * .45); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(s * .58, -s * .58, s * .4, 0, 6.283); c.fill(); c.fillStyle = cutCol(col); c.beginPath(); c.arc(s * .7, -s * .7, s * .16, 0, 6.283); c.fill(); },
    star: function (c, s, col) { c.fillStyle = col; c.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); },
    truckF: function (c, s, col) { c.fillStyle = col; rr(c, -s, -s * .55, s * 1.25, s * 1.05, s * .12); c.fill(); rr(c, s * .3, -s * .15, s * .7, s * .65, s * .14); c.fill(); c.fillStyle = cutCol(col); c.fillRect(s * .45, -s * .02, s * .3, s * .22); c.fillStyle = col; c.beginPath(); c.arc(-s * .5, s * .62, s * .24, 0, 6.283); c.arc(s * .62, s * .62, s * .24, 0, 6.283); c.fill(); c.fillStyle = cutCol(col); c.beginPath(); c.arc(-s * .5, s * .62, s * .1, 0, 6.283); c.arc(s * .62, s * .62, s * .1, 0, 6.283); c.fill(); },
    doc: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(-s * .7, -s); c.lineTo(s * .35, -s); c.lineTo(s * .7, -s * .62); c.lineTo(s * .7, s); c.lineTo(-s * .7, s); c.closePath(); c.fill(); c.fillStyle = cutCol(col); for (var i = 0; i < 4; i++) c.fillRect(-s * .45, -s * .5 + i * s * .36, i === 3 ? s * .55 : s * .9, s * .12); },
    clock: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, s, 0, 6.283); c.fill(); c.strokeStyle = cutCol(col); c.lineWidth = s * .15; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -s * .6); c.lineTo(0, 0); c.lineTo(s * .45, s * .22); c.stroke(); },
    scale: function (c, s, col) { c.strokeStyle = col; c.lineWidth = s * .14; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -s); c.lineTo(0, s); c.moveTo(-s, -s * .5); c.lineTo(s, -s * .5); c.moveTo(-s * .5, s); c.lineTo(s * .5, s); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(-s * .8, s * .1, s * .36, 0, Math.PI); c.arc(s * .8, s * .1, s * .36, 0, Math.PI); c.fill(); },
    check: function (c, s, col) { c.strokeStyle = col; c.lineWidth = s * .3; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-s * .7, 0); c.lineTo(-s * .2, s * .55); c.lineTo(s * .8, -s * .6); c.stroke(); },
    cross: function (c, s, col) { c.strokeStyle = col; c.lineWidth = s * .3; c.lineCap = "round"; c.beginPath(); c.moveTo(-s * .6, -s * .6); c.lineTo(s * .6, s * .6); c.moveTo(s * .6, -s * .6); c.lineTo(-s * .6, s * .6); c.stroke(); },
    quest: function (c, s, col) { rawText(c, "?", 0, s * .1, Math.round(s * 2), col, 900, "center"); },
    gearF: function (c, s, col) { c.fillStyle = col; c.beginPath(); for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, r = i % 2 ? s * .74 : s; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.fillStyle = cutCol(col); c.beginPath(); c.arc(0, 0, s * .3, 0, 6.283); c.fill(); },
    chartF: function (c, s, col) { c.fillStyle = col; rr(c, -s * .9, s * .1, s * .5, s * .8, s * .08); c.fill(); rr(c, -s * .25, -s * .4, s * .5, s * 1.3, s * .08); c.fill(); rr(c, s * .4, -s * .9, s * .5, s * 1.8, s * .08); c.fill(); },
    bars: function (c, s, col) { c.fillStyle = col; for (var i = 0; i < 4; i++) { var h = s * (.5 + i * .45); rr(c, -s + i * s * .52, s - h, s * .36, h, s * .08); c.fill(); } },
    globeF: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, s, 0, 6.283); c.fill(); c.strokeStyle = cutCol(col); c.lineWidth = s * .1; c.beginPath(); c.ellipse(0, 0, s * .45, s, 0, 0, 6.283); c.moveTo(-s, 0); c.lineTo(s, 0); c.moveTo(-s * .86, -s * .5); c.lineTo(s * .86, -s * .5); c.moveTo(-s * .86, s * .5); c.lineTo(s * .86, s * .5); c.stroke(); },
    shieldF: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * .82, -s * .62); c.lineTo(s * .72, s * .3); c.quadraticCurveTo(0, s * 1.12, -s * .72, s * .3); c.lineTo(-s * .82, -s * .62); c.closePath(); c.fill(); c.strokeStyle = cutCol(col); c.lineWidth = s * .2; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-s * .32, 0); c.lineTo(-s * .05, s * .3); c.lineTo(s * .36, -s * .26); c.stroke(); },
    bulbF: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.arc(0, -s * .22, s * .66, 0, 6.283); c.fill(); rr(c, -s * .27, s * .3, s * .54, s * .52, s * .1); c.fill(); c.strokeStyle = cutCol(col); c.lineWidth = s * .09; c.beginPath(); c.moveTo(-s * .27, s * .55); c.lineTo(s * .27, s * .55); c.stroke(); },
    cartF: function (c, s, col) { c.strokeStyle = col; c.lineWidth = s * .14; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-s, -s * .72); c.lineTo(-s * .72, -s * .72); c.lineTo(-s * .5, -s * .4); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(-s * .62, -s * .42); c.lineTo(s * .92, -s * .42); c.lineTo(s * .62, s * .32); c.lineTo(-s * .4, s * .32); c.closePath(); c.fill(); c.beginPath(); c.arc(-s * .26, s * .7, s * .17, 0, 6.283); c.arc(s * .44, s * .7, s * .17, 0, 6.283); c.fill(); },
    bankF: function (c, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(-s, -s * .3); c.lineTo(0, -s); c.lineTo(s, -s * .3); c.closePath(); c.fill(); for (var i = -2; i <= 2; i++) c.fillRect(i * s * .36 - s * .08, -s * .18, s * .16, s * .82); c.fillRect(-s, s * .7, s * 2, s * .22); }
  };
  ICON.coin = ICON.coinF; ICON.bulb = ICON.bulbF; ICON.cart = ICON.cartF; ICON.shield = ICON.shieldF; ICON.truck = ICON.truckF;
  ICON.chart = ICON.chartF; ICON.globe = ICON.globeF; ICON.gear = ICON.gearF;
  function pic(c, name, x, y, s, col) {
    var f = ICON[name] || ICON.bulbF;
    c.save(); c.translate(x, y); f(c, s, col); c.restore();
  }
  /* ---- callout icon cards: one flat vector icon per callout label, drawn on the card
     (replaces the 2.5x magnified crop; the icon is drawn, not cropped) ---- */
  function drawCalloutIcon(ctx, co, R, cw, ch) {
    var label = co.label;
    var cx = R.x + cw / 2, cy = R.y + ch / 2;
    var u = Math.max(10, Math.min(cw, ch) * 0.42);
    ctx.save();
    ctx.translate(cx, cy);
    function F(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); }
    function RR(x, y, w, h, r, col) { rr(ctx, x, y, w, h, r); ctx.fill(); }
    function C(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); }
    function L(x1, y1, x2, y2, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    function T(s, x, y, size, col, wt) { ctx.fillStyle = col; setFont(ctx, size, wt); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y); }
    function icOpenAtSix(ctx, u) {
      F(-0.85 * u, -0.5 * u, 1.7 * u, 0.55 * u, hexA(P.accent, .95));
      L(-0.95 * u, -0.5 * u, 0, -1.0 * u, hexA(P.accent, .95));
      L(0.95 * u, -0.5 * u, 0, -1.0 * u, hexA(P.accent, .95));
      T("OPEN", 0, 0.35 * u, Math.max(0.3 * u, 12), P.ink, 700);
    }
    function icAlreadyStocked(ctx, u) {
      F(-1.2 * u, -0.2 * u, 2.4 * u, 0.14 * u, hexA(P.warn, .95));
      L(-1.0 * u, -0.2 * u, -1.0 * u, 0.3 * u, hexA(P.warn, .95));
      L(1.0 * u, -0.2 * u, 1.0 * u, 0.3 * u, hexA(P.warn, .95));
      C(-0.75 * u, 0.15 * u, 0.2 * u, hexA(P.good, .95));
      C(-0.25 * u, 0.15 * u, 0.2 * u, hexA(P.good, .95));
      C(0.25 * u, 0.15 * u, 0.2 * u, hexA(P.good, .95));
      C(0.75 * u, 0.15 * u, 0.2 * u, hexA(P.good, .95));
    }
    function icThreeSacks(ctx, u) {
      for (var i = 0; i < 3; i++) {
        var x = (i - 1) * 0.9 * u;
        F(x - 0.3 * u, -1.1 * u, 0.6 * u, 1.1 * u, hexA(P.accent, .95));
        F(x - 0.3 * u, -1.1 * u, 0.6 * u, 0.2 * u, hexA(P.good, .95));
      }
    }
    function icNearlyEmpty(ctx, u) {
      F(-0.3 * u, -1.1 * u, 0.6 * u, 1.1 * u, hexA(P.accent, .95));
      F(-0.3 * u, -0.95 * u, 0.6 * u, 0.2 * u, hexA(P.good, .95));
    }
    function icOneSlot(ctx, u) {
      F(-0.9 * u, -0.35 * u, 1.8 * u, 0.7 * u, hexA(P.accent, .95));
      L(-0.9 * u, -0.1 * u, 0.9 * u, -0.1 * u, P.ink, 1.5 * u / 60);
      F(-0.2 * u, 0.15 * u, 0.4 * u, 0.12 * u, P.ink);
    }
    function icTwoOrders(ctx, u) {
      F(-0.95 * u, -0.5 * u, 0.8 * u, 1.0 * u, hexA(P.accent, .95));
      F(0.15 * u, -0.5 * u, 0.8 * u, 1.0 * u, hexA(P.good, .95));
      L(-0.5 * u, -0.2 * u, -0.1 * u, -0.2 * u, P.ink);
      L(0.35 * u, -0.2 * u, 0.8 * u, -0.2 * u, P.ink);
      L(-0.5 * u, 0.2 * u, -0.1 * u, 0.2 * u, P.ink);
      L(0.35 * u, 0.2 * u, 0.8 * u, 0.2 * u, P.ink);
    }
    function icLand(ctx, u) {
      F(-0.6 * u, -0.6 * u, 0.6 * u, 1.2 * u, hexA(P.warn, .95));
      L(-0.5 * u, -0.6 * u, -0.5 * u, -0.1 * u, hexA(P.warn, .95));
      L(0.5 * u, -0.6 * u, 0.5 * u, -0.1 * u, hexA(P.warn, .95));
      L(0.5 * u, -0.55 * u, 0.5 * u, 0.3 * u, hexA(P.good, .95));
      C(0.5 * u, -0.4 * u, 0.12 * u, hexA(P.good, .95));
      C(0.5 * u, -0.2 * u, 0.12 * u, hexA(P.good, .95));
    }
    function icLabour(ctx, u) {
      C(0, -0.75 * u, 0.24 * u, hexA(P.accent, .95));
      RR(-0.34 * u, -0.35 * u, 0.68 * u, 0.7 * u, 0.2 * u, hexA(P.accent, .95));
      L(-0.4 * u, -0.3 * u, -0.6 * u, 0.1 * u, hexA(P.accent, .95));
      L(0.4 * u, -0.3 * u, 0.6 * u, 0.1 * u, hexA(P.accent, .95));
      L(-0.22 * u, 0.0 * u, -0.22 * u, 0.45 * u, hexA(P.accent, .95));
      L(0.22 * u, 0.0 * u, 0.22 * u, 0.45 * u, hexA(P.accent, .95));
    }
    function icCapital(ctx, u) {
      F(-0.9 * u, -0.3 * u, 1.8 * u, 0.6 * u, hexA(P.accent, .95));
      C(0, -0.7 * u, 0.28 * u, hexA(P.good, .95));
      L(0, -0.7 * u, 0, -0.55 * u, P.ink);
      L(-0.9 * u, -0.3 * u, -0.9 * u, 0.05 * u, hexA(P.accent, .95));
      L(0.9 * u, -0.3 * u, 0.9 * u, 0.05 * u, hexA(P.accent, .95));
    }
    function icEnterprise(ctx, u) {
      F(-0.9 * u, -0.7 * u, 1.8 * u, 1.4 * u, hexA(P.accent, .95));
      L(-0.6 * u, -0.5 * u, -0.6 * u, 0.5 * u, P.ink);
      L(0, -0.5 * u, 0, 0.5 * u, P.ink);
      L(0.6 * u, -0.5 * u, 0.6 * u, 0.5 * u, P.ink);
      C(-0.6 * u, 0.1 * u, 0.15 * u, hexA(P.good, .95));
      C(0, 0.1 * u, 0.15 * u, hexA(P.warn, .95));
      C(0.6 * u, 0.1 * u, 0.15 * u, hexA(P.bad, .95));
    }
    function icCombined(ctx, u) {
      F(-1.0 * u, -0.5 * u, 0.5 * u, 1.0 * u, hexA(P.warn, .95));
      F(-0.5 * u, -0.4 * u, 0.5 * u, 0.8 * u, hexA(P.accent, .95));
      F(0, -0.6 * u, 0.5 * u, 0.6 * u, hexA(P.good, .95));
      F(0.5 * u, -0.3 * u, 0.5 * u, 1.2 * u, hexA(P.bad, .95));
      F(0.7 * u, -0.3 * u, 0.3 * u, 0.6 * u, hexA(P.warn, .95));
      L(0.7 * u, -0.3 * u, 1.0 * u, 0, hexA(P.warn, .95));
      L(0.7 * u, 0.0 * u, 1.0 * u, 0, hexA(P.warn, .95));
      L(0.7 * u, -0.3 * u, 0.7 * u, 0, hexA(P.warn, .95));
      L(0.7 * u, -0.15 * u, 1.0 * u, 0.15 * u, hexA(P.warn, .95));
    }
    function icOutput(ctx, u) {
      F(-1.1 * u, -0.15 * u, 2.2 * u, 0.3 * u, hexA(P.warn, .95));
      C(-0.7 * u, 0.1 * u, 0.25 * u, hexA(P.good, .95));
      C(0, 0.1 * u, 0.25 * u, hexA(P.good, .95));
      C(0.7 * u, 0.1 * u, 0.25 * u, hexA(P.good, .95));
    }
    function icSellingPrice(ctx, u) {
      F(-0.7 * u, -0.6 * u, 1.4 * u, 1.2 * u, hexA(P.accent, .95));
      C(-0.4 * u, -0.8 * u, 0.25 * u, P.ink);
      T("£", 0, 0.1 * u, Math.max(0.4 * u, 12), P.ink, 700);
    }
    function icBoughtIn(ctx, u) {
      F(-0.9 * u, -0.6 * u, 1.8 * u, 1.2 * u, hexA(P.accent, .95));
      L(-0.6 * u, -0.3 * u, -0.6 * u, 0.4 * u, P.ink);
      L(0, -0.3 * u, 0, 0.4 * u, P.ink);
      L(0.6 * u, -0.3 * u, 0.6 * u, 0.4 * u, P.ink);
    }
    function icBrand(ctx, u) {
      F(-0.85 * u, -0.5 * u, 1.7 * u, 0.55 * u, hexA(P.accent, .95));
      L(-0.95 * u, -0.5 * u, 0, -1.0 * u, hexA(P.accent, .95));
      L(0.95 * u, -0.5 * u, 0, -1.0 * u, hexA(P.accent, .95));
      T("Fern & Flour", 0, 0.35 * u, Math.max(0.22 * u, 12), P.ink, 700);
    }
    function icQuality(ctx, u) {
      C(0, 0, 0.9 * u, hexA(P.muted, .95));
      C(0, 0, 0.6 * u, hexA(P.accent, .95));
      C(0, 0, 0.3 * u, hexA(P.good, .95));
      L(-0.2 * u, 0, 0.2 * u, 0, P.ink);
      L(0, -0.2 * u, 0, 0.2 * u, P.ink);
      L(-0.2 * u, 0, 0, 0.2 * u, P.ink);
      L(0.2 * u, 0, 0, -0.2 * u, P.ink);
    }
    function icPackaging(ctx, u) {
      F(-0.9 * u, -0.5 * u, 1.8 * u, 1.0 * u, hexA(P.accent, .95));
      L(-0.9 * u, -0.1 * u, 0.9 * u, 0.9 * u, P.ink, 0.08 * u);
      L(-0.9 * u, 0.1 * u, 0.9 * u, -0.9 * u, P.ink, 0.08 * u);
    }
    function icAddedValue(ctx, u) {
      F(-0.5 * u, -0.1 * u, 0.4 * u, 0.4 * u, hexA(P.accent, .95));
      F(0.1 * u, -0.9 * u, 0.4 * u, 1.2 * u, hexA(P.good, .95));
      L(-0.1 * u, -0.5 * u, -0.1 * u, 0.5 * u, hexA(P.muted, .95));
    }
    function icWages(ctx, u) {
      C(-0.9 * u, 0, 0.22 * u, hexA(P.warn, .95));
      C(-0.3 * u, 0, 0.22 * u, hexA(P.bad, .95));
      C(0.3 * u, 0, 0.22 * u, hexA(P.good, .95));
    }
    function icQueue(ctx, u) {
      for (var i = 0; i < 3; i++) {
        var x = -0.8 * u + i * 0.6 * u;
        C(x, -0.6 * u, 0.16 * u, hexA(P.accent, .95));
        F(x - 0.12 * u, -0.4 * u, 0.24 * u, 0.6 * u, hexA(P.accent, .95));
      }
    }
    function icCashIn(ctx, u) {
      F(-0.9 * u, -0.2 * u, 0.8 * u, 1.2 * u, hexA(P.accent, .95));
      L(-0.7 * u, -0.2 * u, -0.7 * u, 0.1 * u, P.ink);
      F(-0.6 * u, -0.9 * u, 0.3 * u, 0.2 * u, hexA(P.good, .95));
      F(-0.2 * u, -0.9 * u, 0.3 * u, 0.2 * u, hexA(P.warn, .95));
      F(0.2 * u, -0.9 * u, 0.3 * u, 0.2 * u, hexA(P.bad, .95));
      L(-0.6 * u, -0.8 * u, -0.6 * u, -0.2 * u, hexA(P.good, .95));
      L(-0.2 * u, -0.8 * u, -0.2 * u, -0.2 * u, hexA(P.warn, .95));
      L(0.2 * u, -0.8 * u, 0.2 * u, -0.2 * u, hexA(P.bad, .95));
    }
    switch (label) {
      case "Open at six": icOpenAtSix(ctx, u); break;
      case "Already stocked": icAlreadyStocked(ctx, u); break;
      case "Three sacks left": icThreeSacks(ctx, u); break;
      case "Nearly empty": icNearlyEmpty(ctx, u); break;
      case "One slot": icOneSlot(ctx, u); break;
      case "Two orders": icTwoOrders(ctx, u); break;
      case "Land": icLand(ctx, u); break;
      case "Labour": icLabour(ctx, u); break;
      case "Capital": icCapital(ctx, u); break;
      case "Enterprise": icEnterprise(ctx, u); break;
      case "Combined": icCombined(ctx, u); break;
      case "Output": icOutput(ctx, u); break;
      case "Selling price": icSellingPrice(ctx, u); break;
      case "Bought in": icBoughtIn(ctx, u); break;
      case "Brand": icBrand(ctx, u); break;
      case "Quality": icQuality(ctx, u); break;
      case "Packaging": icPackaging(ctx, u); break;
      case "Added value": icAddedValue(ctx, u); break;
      case "Wages, rent, energy": icWages(ctx, u); break;
      case "Queue": icQueue(ctx, u); break;
      case "Cash in": icCashIn(ctx, u); break;
      default: break;
    }
    ctx.restore();
  }
  /* label -> concept picture (the same rules as the workspace player) */
  var AUTO_ICON = [
    [/\$|cost|price|revenue|profit|cash|wage|pay\b|salary|fee|loan|overdraft|saving|capital|money|tax|income|budget|finance|invest|dividend/i, "coinF"],
    [/bank|lender|debt|equity|interest rate|borrow/i, "bankF"],
    [/staff|worker|employee|people|customer|owner|team|shareholder|manager|applicant|hire|recruit|union|member|household|buyer|supplier|stakeholder|patient/i, "people"],
    [/factory|production|manufactur|machine|assembly|output|capacity|plant|oven|workshop|lean|kaizen|batch|flow\b/i, "factory"],
    [/truck|transport|deliver|distribution|route|logistic|import|export|supply chain|wholesaler/i, "truckF"],
    [/shop|retail|store|sales|outlet|franchis|grocer|ecommerce|online/i, "shop"],
    [/chart|rise|rises|growth|grow|percent|%|increase|trend|forecast|gdp|inflation|boom|recession|slump/i, "chartF"],
    [/survey|questionnaire|contract|plan|report|statement|record|document|paperwork|form|manual|note|law|legal|rule|regulation|specification|description|cv/i, "doc"],
    [/day|week|month|year|time|hour|delay|speed|quick|fast|period|deadline|schedule/i, "clock"],
    [/global|world|trade|overseas|market|country|countries|abroad|network|international/i, "globeF"],
    [/quality|protect|safety|safe|risk|inspect|check|standard|trust|insur|secure|defect|waste|failure/i, "shieldF"],
    [/idea|brand|new |innovat|creativ|design|product|enterprise|entrepreneur|objective|goal|target|smart|motivat|reward|bonus|praise/i, "bulbF"],
    [/site|location|map|place|pin|region|city|port/i, "pin"],
    [/farm|land|raw|cocoa|harvest|resource|environment|natural|green|sustain/i, "field"],
    [/process|technology|automation|cad|cam|equipment|system|method|step|stage/i, "gearF"],
    [/balance|weigh|judge|compare|versus|trade-off|decision|evaluate/i, "scale"]
  ];
  function autoIcon(label, i) {
    for (var k = 0; k < AUTO_ICON.length; k++) if (AUTO_ICON[k][0].test(String(label))) return AUTO_ICON[k][1];
    return ["bulbF", "chartF", "people", "gearF", "globeF"][i % 5];
  }
  var CYCLE5 = ["accent", "good", "warn", "accent2", "bad"];
  function money(v) { var s = Math.abs(v) >= 1000 ? Math.abs(v).toLocaleString("en-US") : String(Math.abs(v)); return (v < 0 ? "-" : "") + "£" + s; }
  function usd(v) { return "£" + v.toLocaleString("en-US"); }
  function wfBars(steps, fmt, extra) { var o = { steps: steps, fmt: fmt }; if (extra) for (var k in extra) o[k] = extra[k]; return { wf: o }; }
  function splitHead(s) { var m = String(s).match(/^([^:]{2,34}):\s*(.+)$/); return m ? { h: m[1], b: m[2] } : { h: "", b: String(s) }; }
  function fade(c, a, fn) { if (a <= 0) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); }
  function barFill(c, x, y, w, h, col) {
    var g = c.createLinearGradient(x, y, x, y + Math.max(1, h));
    g.addColorStop(0, col); g.addColorStop(1, hexA(col, .55));
    return g;
  }

  /* ================================================================ diagrams
     Each takes (ctx, R region, p scene progress 0..1, options). Numbers and labels come from the scene specs. */

  /* waterfall / stacked bars: steps [{l, v, t:"up"|"down"|"total", c}] */
  function dWaterfall(c, R, p, o) {
    var steps = o.steps, n = steps.length, run = 0, levels = [], maxv = o.max || 0;
    steps.forEach(function (s) {
      var from = run, to;
      if (s.t === "total") { to = s.v != null ? s.v : run; from = 0; run = to; }
      else if (s.t === "down") { to = run - s.v; run = to; }
      else { to = run + s.v; run = to; }
      levels.push([from, to]); maxv = Math.max(maxv, from, to);
    });
    maxv = maxv || 1;
    var L = R.x + 40, B = R.y + R.h - 64, Tp = R.y + 46, Hh = B - Tp, bw = Math.min(120, (R.w - 60) / n - 24), gap = (R.w - 60 - bw * n) / Math.max(1, n);
    for (var g = 1; g <= 4; g++) line(c, L, B - Hh * g / 4, R.x + R.w, B - Hh * g / 4, hexA(P.ink, .07), 1);
    line(c, L, B, R.x + R.w, B, hexA(P.ink, .5), 2);
    if (o.ref) { var ry = B - o.ref.v / maxv * Hh; line(c, L, ry, R.x + R.w, ry, P.warn, 2, [8, 6]); T(c, o.ref.l, R.x + R.w, ry - 14, 14, P.warn, 800, "right"); }
    steps.forEach(function (s, i) {
      var a = stage(p, i, n), x = L + gap / 2 + i * (bw + gap), lo = Math.min(levels[i][0], levels[i][1]), hi = Math.max(levels[i][0], levels[i][1]);
      var yTop = B - hi / maxv * Hh, yBot = B - lo / maxv * Hh, hh = (yBot - yTop) * a, col = C(s.c || (s.t === "total" ? "accent" : s.t === "down" ? "bad" : "good"));
      var y = yBot - hh;
      if (hh > 0.5) { c.fillStyle = "rgba(0,0,0,.2)"; rr(c, x + 3, y + 5, bw, hh, 8); c.fill(); c.fillStyle = barFill(c, x, y, bw, hh, col); rr(c, x, y, bw, hh, 8); c.fill(); }
      else line(c, x, yBot, x + bw, yBot, col, 3);
      if (a > .6) fade(c, (a - .6) / .4, function () {
        var val = s.v != null ? s.v : levels[i][1];
        T(c, (s.t === "down" ? "-" : "") + (o.fmt ? o.fmt(val) : money(val)), x + bw / 2, y - 16, 18, P.ink, 850, "center");
      });
      wrap(c, s.l, bw + gap - 8, 16, 700).slice(0, 3).forEach(function (t2, k) { T(c, t2, x + bw / 2, B + 18 + k * 18, 16, P.muted, 700, "center"); });
      if (i < n - 1 && a > .9) line(c, x + bw, B - levels[i][1] / maxv * Hh, x + bw + gap, B - levels[i][1] / maxv * Hh, hexA(P.ink, .35), 1.5, [4, 4]);
    });
  }

  /* signed column chart (cash balances) vals [{l, v}] */
  function dSigned(c, R, p, o) {
    var vals = o.vals, n = vals.length, mx = 0, mn = 0;
    vals.forEach(function (d) { mx = Math.max(mx, d.v); mn = Math.min(mn, d.v); });
    var span = mx - mn || 1, Tp = R.y + 60, B = R.y + R.h - 56, Hh = B - Tp, zero = Tp + mx / span * Hh, bw = Math.min(110, (R.w - 60) / n - 30), gap = (R.w - 60 - bw * n) / n;
    if (mn < 0) { c.fillStyle = hexA(P.bad, .07); c.fillRect(R.x + 30, zero, R.w - 30, B - zero + 10); }
    line(c, R.x + 30, zero, R.x + R.w, zero, hexA(P.ink, .6), 2); T(c, "£0", R.x + 24, zero - 12, 13, P.muted, 700, "right");
    vals.forEach(function (d, i) {
      var a = stage(p, i, n), x = R.x + 40 + gap / 2 + i * (bw + gap), h = Math.abs(d.v) / span * Hh * a, col = d.v < 0 ? P.bad : P.good;
      var y = d.v >= 0 ? zero - h : zero;
      if (h > .5) { c.fillStyle = barFill(c, x, y, bw, h, col); rr(c, x, y, bw, h, 8); c.fill(); }
      fade(c, a * 1.5, function () { T(c, (d.v < 0 ? "-£" : "£") + Math.abs(d.v / 1000) + "k", x + bw / 2, d.v >= 0 ? y - 16 : y + h + 16, 18, P.ink, 850, "center"); });
      T(c, d.l, x + bw / 2, R.y + R.h - 14, 14, P.muted, 750, "center");
    });
    if (o.note) T(c, o.note, R.x + R.w / 2, R.y + 18, 16, P.warn, 800, "center", R.w - 20);
  }

  /* break-even chart: fixed cost fc, variable cost vc a unit, price pr a unit, output 0..maxQ.
     Options: fc, vc, pr, maxQ, maxV, cur, unit, xlabel, ylabel, static, zones, zoneLabels, profit, mos, actualQ. */
  function dBreakEven(c, R, p, o) {
    var fc = o.fc != null ? o.fc : 2000, vc = o.vc != null ? o.vc : 2, pr = o.pr != null ? o.pr : 6;
    var maxQ = o.maxQ || 1000, maxV = o.maxV || Math.max(6000, fc * 3);
    var cur = o.cur || "£", unit = o.unit || "loaves";
    var L = R.x + 92, Rr = R.x + R.w - 16, Tp = R.y + 42, B = R.y + R.h - 68;
    var bq = fc / (pr - vc), brev = bq * pr, all = !!o.static;
    function X(q) { return L + q / maxQ * (Rr - L); }
    function Y(v) { return B - v / maxV * (B - Tp); }
    function tag(txt, x, y, col, al) {
      setFont(c, 16, 850);
      var w = c.measureText(txt).width + 18, h = 26, tx = al === "right" ? x - w : al === "center" ? x - w / 2 : x;
      c.fillStyle = P.panel; rr(c, tx, y - h / 2, w, h, 9); c.fill();
      if (col) { c.strokeStyle = hexA(col, .5); c.lineWidth = 1.5; c.stroke(); }
      T(c, txt, tx + w / 2, y, 16, col || P.ink, 850, "center");
    }
    var yStep = maxV >= 10000 ? maxV / 4 : 1000;
    for (var gv = 0; gv <= maxV + 1; gv += yStep) {
      line(c, L, Y(gv), Rr, Y(gv), hexA(P.ink, .08), 1);
      T(c, yStep >= 1000 ? cur + Math.round(gv / 1000) + "k" : cur + Math.round(gv), L - 12, Y(gv), 16, P.muted, 700, "right");
    }
    for (var q = 0; q <= 4; q++) T(c, Math.round(maxQ * q / 4).toLocaleString("en-US"), X(maxQ * q / 4), B + 20, 16, P.muted, 700, "center");
    line(c, L, Tp - 6, L, B, P.ink, 2); line(c, L, B, Rr, B, P.ink, 2);
    T(c, o.xlabel || ("Output (" + unit + ")"), (L + Rr) / 2, B + 46, 16, P.muted, 700, "center", Rr - L);
    T(c, o.ylabel || ("Costs and revenue (" + cur + ")"), L, Tp - 26, 16, P.muted, 700, "left", Rr - L);
    c.save(); c.beginPath(); c.rect(L + 1, Tp - 8, Rr - L - 1, B - Tp + 8); c.clip();
    function seg(a, b, f, col) {
      var t = all ? 1 : ease(p * 3 - f); if (t <= 0) return;
      line(c, X(a[0]), Y(a[1]), X(a[0] + (b[0] - a[0]) * t), Y(a[1] + (b[1] - a[1]) * t), col, 5);
    }
    if (o.zones !== false && (all || p > .55)) fade(c, all ? .18 : ease((p - .55) * 4) * .18, function () {
      c.fillStyle = P.good; c.beginPath(); c.moveTo(X(bq), Y(brev)); c.lineTo(X(maxQ), Y(pr * maxQ)); c.lineTo(X(maxQ), Y(fc + vc * maxQ)); c.closePath(); c.fill();
      c.fillStyle = P.bad; c.beginPath(); c.moveTo(X(0), Y(fc)); c.lineTo(X(bq), Y(brev)); c.lineTo(X(0), Y(0)); c.closePath(); c.fill();
    });
    seg([0, fc], [maxQ, fc], 0, P.muted);
    seg([0, fc], [maxQ, fc + vc * maxQ], .7, P.warn);
    seg([0, 0], [maxQ, pr * maxQ], 1.4, P.good);
    if (all || p > .6) fade(c, all ? 1 : ease((p - .6) * 4), function () {
      tag("Fixed cost " + cur + fc.toLocaleString("en-US"), X(maxQ * .04), Y(fc) + 22, P.muted, "left");
      tag("Total cost", X(maxQ) - 6, Y(fc + vc * maxQ) - 22, P.warn, "right");
      tag("Revenue", X(maxQ) - 6, Y(pr * maxQ) + 22, P.good, "right");
    });
    if (o.zoneLabels && (all || p > .55)) fade(c, all ? 1 : ease((p - .55) * 4), function () {
      var ql = bq * .36, yl = (fc + vc * ql + pr * ql) / 2;
      var qm = bq + (maxQ - bq) * .52, ym = (pr * qm + fc + vc * qm) / 2;
      [["LOSS", X(ql), Y(yl), P.bad], ["PROFIT", X(qm), Y(ym), P.good]].forEach(function (z) {
        setFont(c, 24, 900);
        var zw = c.measureText(z[0]).width + 22;
        c.fillStyle = P.panel; rr(c, z[1] - zw / 2, z[2] - 17, zw, 34, 10); c.fill();
        T(c, z[0], z[1], z[2], 24, z[3], 900, "center");
      });
    });
    if (all || p > .55) fade(c, all ? 1 : ease((p - .55) * 4), function () {
      line(c, X(bq), Y(brev), X(bq), B, P.accent, 2, [6, 5]); line(c, L, Y(brev), X(bq), Y(brev), P.accent, 2, [6, 5]);
      dot(c, X(bq), Y(brev), 13, hexA(P.accent, .3)); dot(c, X(bq), Y(brev), 8, P.accent);
      tag("Break-even: " + bq.toLocaleString("en-US") + " " + unit + ", " + cur + brev.toLocaleString("en-US"), X(bq) + 16, Y(brev) + 32, P.accent, "left");
    });
    if (o.profit && (all || p > .3)) fade(c, ease((p - .3) * 3), function () {
      var q = o.profitQ || maxQ, tc = fc + vc * q, rev = pr * q;
      line(c, X(q), Y(tc), X(q), Y(rev), P.good, 6);
      line(c, X(q) - 12, Y(tc), X(q) + 12, Y(tc), P.good, 6);
      line(c, X(q) - 12, Y(rev), X(q) + 12, Y(rev), P.good, 6);
      tag("Profit " + cur + (rev - tc).toLocaleString("en-US"), X(q) - 18, Y((tc + rev) / 2), P.good, "right");
    });
    if (o.mos && (all || p > .3)) fade(c, ease((p - .3) * 3), function () {
      var aq = o.actualQ || Math.round(bq * 1.4), ay = B - 34;
      line(c, X(aq), B, X(aq), Y(pr * aq), P.accent2, 2, [6, 5]);
      arrow(c, X(bq), ay, X(aq), ay, P.accent2, 4); arrow(c, X(aq), ay, X(bq), ay, P.accent2, 4);
      tag("Margin of safety: " + (aq - bq).toLocaleString("en-US") + " " + unit, (X(bq) + X(aq)) / 2, B - 64, P.accent2, "center");
      tag("Actual " + aq.toLocaleString("en-US"), X(aq), Y(pr * aq) - 22, P.accent2, "center");
    });
    c.restore();
  }

  /* a small break-even chart for the "testing decisions" scene: base point ghosted, new point solid */
  function beMini(c, x, y, w, h, o) {
    var fc = o.fc, vc = o.vc, pr = o.pr, maxQ = o.maxQ, maxV = o.maxV, cur = o.cur || "£";
    var L = x + 54, Rr = x + w - 10, Tp = y + 24, B = y + h - 34;
    function X(q) { return L + q / maxQ * (Rr - L); }
    function Y(v) { return B - v / maxV * (B - Tp); }
    var bq = fc / (pr - vc), brev = bq * pr;
    for (var g = 0; g <= 2; g++) line(c, L, Y(maxV * g / 2), Rr, Y(maxV * g / 2), hexA(P.ink, .08), 1);
    line(c, L, Tp - 4, L, B, P.ink, 2); line(c, L, B, Rr, B, P.ink, 2);
    T(c, "0", L, B + 18, 16, P.muted, 700, "center");
    T(c, maxQ.toLocaleString("en-US"), Rr, B + 18, 16, P.muted, 700, "right");
    T(c, cur + "0", L - 8, B, 16, P.muted, 700, "right");
    T(c, cur + Math.round(maxV / 1000) + "k", L - 8, Tp, 16, P.muted, 700, "right");
    c.save(); c.beginPath(); c.rect(L + 1, Tp - 6, Rr - L - 1, B - Tp + 6); c.clip();
    line(c, X(0), Y(fc), X(maxQ), Y(fc), P.muted, 4);
    line(c, X(0), Y(fc), X(maxQ), Y(fc + vc * maxQ), P.warn, 4);
    line(c, X(0), Y(0), X(maxQ), Y(pr * maxQ), P.good, 4);
    if (o.baseQ) {
      c.strokeStyle = hexA(P.muted, .85); c.lineWidth = 2; c.beginPath(); c.arc(X(o.baseQ), Y(o.baseV), 7, 0, 6.283); c.stroke();
      T(c, "was " + o.baseQ.toLocaleString("en-US"), X(o.baseQ) + 11, Y(o.baseV) + 2, 16, P.muted, 700, "left");
    }
    line(c, X(bq), Y(brev), X(bq), B, P.accent, 2, [5, 4]);
    dot(c, X(bq), Y(brev), 10, hexA(P.accent, .3)); dot(c, X(bq), Y(brev), 6, P.accent);
    var txt = bq.toLocaleString("en-US") + " bottles";
    setFont(c, 16, 850);
    var tw = c.measureText(txt).width + 14, tx = X(bq) + 10;
    if (tx + tw > Rr - 4) tx = X(bq) - 10 - tw;
    c.fillStyle = hexA(P.panel, .94); rr(c, tx, Y(brev) - 34, tw, 24, 8); c.fill();
    T(c, txt, tx + tw / 2, Y(brev) - 22, 16, P.accent, 850, "center");
    c.restore();
  }
  function dBreakEvenMoves(c, R, p, o) {
    var fc = o.fc || 24000, vc = o.vc || 9, pr = o.pr || 15, cur = o.cur || "£";
    var gap = 22, w = (R.w - gap) / 2, y = R.y + 46, h = R.h - 116;
    T(c, "Each change moves the lines", R.x + R.w / 2, R.y + 10, 20, P.ink, 850, "center", R.w - 20);
    var panels = [
      { x: R.x, t: "Raise the price to " + cur + "21", fc: fc, pr: 21, mv: 126000, note: "Contribution " + cur + "12: break-even 2,000" },
      { x: R.x + w + gap, t: "Cut fixed costs to " + cur + "18,000", fc: 18000, pr: pr, mv: 90000, note: "Contribution " + cur + "6: break-even 3,000" }
    ];
    panels.forEach(function (pn, i) {
      var t = stage(p, i, 2);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 14);
        cardBox(c, pn.x, y - 8, w, h + 8, C(i ? "warn" : "accent"), 20);
        T(c, pn.t, pn.x + w / 2, y + 18, 18, P.ink, 850, "center", w - 24);
        beMini(c, pn.x + 6, y + 38, w - 12, h - 78, { fc: pn.fc, vc: vc, pr: pn.pr, maxQ: 6000, maxV: pn.mv, cur: cur, baseQ: 4000, baseV: 60000 });
        T(c, pn.note, pn.x + w / 2, y + h - 18, 16, i ? P.warn : P.good, 850, "center", w - 24);
        c.restore();
      });
    });
    T(c, "Lower variable costs would lift contribution again", R.x + R.w / 2, R.y + R.h - 6, 16, P.muted, 700, "center", R.w - 20);
  }

  /* balance scale for the statement of financial position */
  function dBalance(c, R, p, o) {
    var cx = R.x + R.w / 2, py = R.y + 120, tilt = o.tilt0 + (o.tiltEnd - o.tilt0) * ease(p * 1.4), arm = R.w * .36;
    c.fillStyle = hexA(P.ink, .9); c.beginPath(); c.moveTo(cx - 36, R.y + R.h - 34); c.lineTo(cx + 36, R.y + R.h - 34); c.lineTo(cx, py); c.closePath(); c.fill();
    rr(c, cx - 70, R.y + R.h - 36, 140, 12, 6); c.fill();
    c.save(); c.translate(cx, py); c.rotate(tilt);
    line(c, -arm, 0, arm, 0, P.ink, 7);
    [-1, 1].forEach(function (side) {
      var px = side * arm, items = side < 0 ? o.left : o.right, title = side < 0 ? o.lt : o.rt;
      line(c, px, 0, px - 70, 112, hexA(P.ink, .5), 2); line(c, px, 0, px + 70, 112, hexA(P.ink, .5), 2);
      c.save(); c.translate(px, 0); c.rotate(-tilt);
      box(c, -122, 110, 244, 12, P.ink, null, 6, true);
      var y = 110;
      items.forEach(function (it, i) {
        var h = Math.max(26, it.v / o.scale * 200) * stage(p, i, items.length + 1); y -= h;
        if (h > .5) { c.fillStyle = barFill(c, -108, y, 216, h, C(it.c)); rr(c, -108, y, 216, h, 6); c.fill(); }
        if (h > 24) T(c, it.l + " " + money(it.v), 0, y + h / 2, 13, DARK, 850, "center", 206);
      });
      T(c, title, 0, 148, 16, P.ink, 850, "center", 250);
      c.restore();
    });
    c.restore();
    dot(c, cx, py, 12, P.accent);
    if (o.note) T(c, o.note, cx, R.y + R.h - 8, 16, P.warn, 800, "center", R.w - 20);
  }

  /* curves with stage bands */
  function dCurve(c, R, p, o) {
    var L = R.x + 60, Rr = R.x + R.w - 12, Tp = R.y + 56, B = R.y + R.h - 56;
    function X(x) { return L + x * (Rr - L); } function Y(y) { return B - y * (B - Tp); }
    (o.bands || []).forEach(function (b) {
      c.fillStyle = hexA(C(b.c), .1); c.fillRect(X(b.x0), Tp - 16, X(b.x1) - X(b.x0), B - Tp + 16);
      line(c, X(b.x0), Tp - 16, X(b.x0), B, hexA(C(b.c), .3), 1, [3, 5]);
      T(c, b.l, (X(b.x0) + X(b.x1)) / 2, Tp - 2, 14, C(b.c), 850, "center", X(b.x1) - X(b.x0) - 6);
    });
    line(c, L, Tp - 16, L, B, P.ink, 2); line(c, L, B, Rr, B, P.ink, 2);
    T(c, o.xl || "Time", Rr, B + 26, 14, P.muted, 700, "right"); T(c, o.yl || "", L, Tp - 38, 14, P.muted, 700, "left");
    (o.curves || []).forEach(function (cv) {
      var t = Math.min(1, ease(p * 2.2 - (cv.delay || 0)));
      if (t <= 0) return;
      var N = 90, last = Math.floor(N * t), col = C(cv.c);
      c.save(); c.lineJoin = "round"; c.lineCap = "round"; if (cv.dash) c.setLineDash([10, 8]);
      for (var pass = 0; pass < 2; pass++) {
        c.strokeStyle = pass ? col : hexA(col, .22); c.lineWidth = pass ? 5 : 13; c.beginPath();
        for (var i = 0; i <= last; i++) { var u = i / N, y = cv.f(u); if (i) c.lineTo(X(u), Y(y)); else c.moveTo(X(u), Y(y)); }
        c.stroke();
      }
      c.restore();
      if (t > .98 && cv.l) { var lx = cv.lx != null ? cv.lx : .98; T(c, cv.l, X(lx), Y(cv.f(lx)) + (cv.ly || -18), 14, col, 850, "center"); }
    });
    (o.marks || []).forEach(function (m) {
      if (p > m.at) fade(c, ease((p - m.at) * 4), function () {
        dot(c, X(m.x), Y(m.y), 13, hexA(C(m.c || "warn"), .3)); dot(c, X(m.x), Y(m.y), 8, C(m.c || "warn"));
        T(c, m.l, X(m.x), Y(m.y) + (m.dy || -22), 14, C(m.c || "warn"), 850, "center");
      });
    });
  }

  /* hub: centre + satellites */
  function dHub(c, R, p, o) {
    var cx = R.x + R.w / 2, cy = R.y + R.h / 2, n = o.items.length, rx = R.w * .35, ry = R.h * .34;
    var ringA = ease(p * 3);
    c.save(); c.strokeStyle = hexA(P.ink, .12 * ringA); c.lineWidth = 2; c.setLineDash([3, 9]);
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.283); c.stroke(); c.restore();
    o.items.forEach(function (it, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, t = stage(p, i, n);
      var col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        line(c, cx, cy, cx + (x - cx) * t, cy + (y - cy) * t, hexA(col, .7), 3, [8, 6]);
        var bw = n > 5 ? 170 : 184, bh = it.s ? 110 : 100;
        c.save(); c.translate(0, (1 - t) * 12);
        cardBox(c, x - bw / 2, y - bh / 2, bw, bh, col, 18);
        c.fillStyle = col; rr(c, x - bw / 2, y - bh / 2, bw, 6, 3); c.fill();
        pic(c, it.i, x, y - (it.s ? 22 : 16), 19, col);
        T(c, it.l, x, y + (it.s ? 16 : 22), 16, P.ink, 800, "center", bw - 14);
        if (it.s) T(c, it.s, x, y + 38, 12, P.muted, 600, "center", bw - 14);
        c.restore();
      });
    });
    var pulse = REDUCED ? 0 : Math.sin(p * 20) * 2;
    dot(c, cx, cy, 64 + pulse, hexA(C(o.cc || "accent"), .18));
    box(c, cx - 92, cy - 42, 184, 84, C(o.cc || "accent"), null, 42);
    var ls = wrap(c, o.center, 160, 18, 850).slice(0, 2);
    ls.forEach(function (s, i) { T(c, s, cx, cy + (i - (ls.length - 1) / 2) * 21, 18, DARK, 850, "center"); });
  }

  /* chain of pictorial stages */
  function dChain(c, R, p, o) {
    var n = o.items.length, w = Math.min(210, (R.w - 20) / n - 40), gap = (R.w - 20 - w * n) / Math.max(1, n - 1), y = R.y + R.h / 2 - 124;
    o.items.forEach(function (it, i) {
      var x = R.x + 10 + i * (w + gap), t = stage(p, i, n), col = C(it.c || ["accent", "good", "warn", "accent2"][i % 4]), hl = o.hl == null || o.hl === i;
      fade(c, (hl ? 1 : .38) * t, function () {
        c.save(); c.translate(0, (1 - t) * 14);
        cardBox(c, x, y, w, 190, hl ? col : hexA(col, .5), 20);
        dot(c, x + w / 2, y + 54, 38, hexA(col, .16));
        pic(c, it.i, x + w / 2, y + 54, 26, col);
        var ls = wrap(c, it.l, w - 16, 18, 850).slice(0, 2);
        ls.forEach(function (s, k) { T(c, s, x + w / 2, y + 112 + k * 21, 18, P.ink, 850, "center", w - 12); });
        if (it.s) T(c, it.s, x + w / 2, y + 156, 12, P.muted, 650, "center", w - 12);
        if (it.tag) T(c, it.tag, x + w / 2, y + 176, 11, col, 800, "center", w - 12);
        c.restore();
      });
      if (it.price != null && t > .6) fade(c, (t - .6) / .4, function () {
        box(c, x + w / 2 - 50, y + 210, 100, 38, col, null, 19);
        T(c, it.price, x + w / 2, y + 229, 18, DARK, 850, "center");
        if (it.add) T(c, it.add, x + w / 2, y + 270, 16, P.good, 850, "center");
      });
      if (i < n - 1) fade(c, t, function () { arrow(c, x + w + 8, y + 95, x + w + gap - 8, y + 95, hexA(P.ink, .6), 3); });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 20, R.w - 20, P.warn);
  }

  /* pyramid (Maslow) levels bottom -> top; the level being spoken is outlined */
  function dPyramid(c, R, p, o, spoken) {
    var n = o.levels.length, bh = (R.h - 34) / n, cx = R.x + R.w / 2;
    var hit = -1, s = String(spoken || "").toLowerCase();
    o.levels.forEach(function (lv, i) {
      if (hit >= 0 || !s) return;
      var key = String(lv.l || "").toLowerCase().split(/\s+/)[0].replace(/[^a-z\-]/g, "");
      if (key.length > 4 && s.indexOf(key) >= 0) hit = i;
    });
    var active = hit >= 0 ? hit : Math.min(n - 1, Math.floor(p * n));
    /* A small flat top keeps the self-actualisation label readable (a true apex squeezes it). */
    var topW = .20;
    o.levels.forEach(function (lv, i) {
      var t = stage(p, i, n), yb = R.y + R.h - 12 - i * bh, yt = yb - bh + 5;
      var wb = R.w * (topW + (1 - topW) * (1 - i / n)) * .96, wt = R.w * (topW + (1 - topW) * (1 - (i + 1) / n)) * .96;
      var col = C(lv.c), on = i === active && t > .35;
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 16);
        var g = c.createLinearGradient(cx - wb / 2, 0, cx + wb / 2, 0);
        g.addColorStop(0, hexA(col, .8)); g.addColorStop(.5, col); g.addColorStop(1, hexA(col, .8));
        c.fillStyle = g; c.beginPath(); c.moveTo(cx - wb / 2, yb); c.lineTo(cx + wb / 2, yb); c.lineTo(cx + wt / 2, yt); c.lineTo(cx - wt / 2, yt); c.closePath(); c.fill();
        if (on) { c.strokeStyle = P.ink; c.lineWidth = 3; c.lineJoin = "round"; c.stroke(); }
        var my = (yb + yt) / 2, mw = Math.max(120, (wb + wt) / 2 - 18);
        T(c, lv.l, cx, my - 10, 18, DARK, on ? 900 : 850, "center", mw);
        T(c, lv.s, cx, my + 13, 16, DARK, 700, "center", mw);
        c.restore();
      });
    });
  }

  /* seesaw (Herzberg) */
  function dSeesaw(c, R, p, o) {
    var cx = R.x + R.w / 2, py = R.y + R.h * .58, ang = o.a0 + (o.a1 - o.a0) * ease(p * 1.5);
    c.fillStyle = hexA(P.ink, .9); c.beginPath(); c.moveTo(cx - 42, py + 124); c.lineTo(cx + 42, py + 124); c.lineTo(cx, py); c.closePath(); c.fill();
    c.save(); c.translate(cx, py); c.rotate(ang); line(c, -R.w * .45, 0, R.w * .45, 0, P.ink, 9);
    [[-1, o.l], [1, o.r]].forEach(function (s) {
      c.save(); c.translate(s[0] * R.w * .28, 0); c.rotate(-ang);
      box(c, -130, -112, 260, 104, C(s[1].c), null, 16);
      T(c, s[1].t, 0, -86, 20, DARK, 850, "center", 236); T(c, s[1].s, 0, -58, 12, DARK, 750, "center", 240); T(c, s[1].s2 || "", 0, -34, 12, DARK, 750, "center", 240);
      c.restore();
    });
    c.restore();
    dot(c, cx, py, 12, P.accent);
  }

  /* loop diagram */
  function dLoop(c, R, p, o) {
    var cx = R.x + R.w / 2, cy = R.y + R.h / 2, rx = R.w * .33, ry = R.h * .33, n = o.nodes.length, pts = [];
    o.nodes.forEach(function (nd, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); });
    o.nodes.forEach(function (nd, i) {
      var a = pts[i], b = pts[(i + 1) % n], t = stage(p, i, n), col = C(nd.c || "accent");
      fade(c, t, function () {
        var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, fb = (i === n - 1);
        var sx = a[0] + ux * Math.min(84, d * .4), sy = a[1] + uy * Math.min(48, d * .4), ex = b[0] - ux * Math.min(84, d * .4), ey = b[1] - uy * Math.min(48, d * .4);
        arrow(c, sx, sy, ex, ey, fb ? P.good : hexA(P.ink, .6), 3);
        cardBox(c, a[0] - 80, a[1] - 44, 160, 88, col, 16);
        pic(c, nd.i, a[0], a[1] - 15, 15, col);
        T(c, nd.l, a[0], a[1] + 22, 14, P.ink, 800, "center", 146);
      });
    });
    if (o.barrier != null && p > .5) {
      var a = pts[o.barrier], b = pts[(o.barrier + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      fade(c, ease((p - .5) * 3), function () {
        dot(c, mx, my, 26, hexA(P.bad, .2));
        c.strokeStyle = P.bad; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(mx - 13, my - 18); c.lineTo(mx + 13, my + 18); c.moveTo(mx + 13, my - 18); c.lineTo(mx - 13, my + 18); c.stroke();
        T(c, o.barrierLabel || "Barrier", mx + 40, my - 38, 15, P.bad, 850, "left", 240);
      });
    }
  }

  /* org charts: tall vs flat */
  function dOrgPair(c, R, p) {
    function tree(x0, w, levels, counts, col, title, sub) {
      var yTop = R.y + 100, lh = (R.h - 170) / (levels - 1 || 1);
      T(c, title, x0 + w / 2, R.y + 22, 20, col, 850, "center"); T(c, sub, x0 + w / 2, R.y + 50, 13, P.muted, 700, "center", w);
      var prev = [[x0 + w / 2, yTop]];
      for (var l = 0; l < levels; l++) {
        var cnt = counts[l], cur = [];
        for (var k = 0; k < cnt; k++) cur.push([x0 + w * (k + .5) / cnt, yTop + l * lh]);
        var t = stage(p, l, levels);
        cur.forEach(function (cc, k) {
          fade(c, t, function () {
            if (l > 0) { var par = prev[Math.min(prev.length - 1, Math.floor(k * prev.length / cnt))]; line(c, par[0], par[1] + 16, cc[0], cc[1] - 16, hexA(col, .6), 2); }
            dot(c, cc[0], cc[1], 17, hexA(col, .16)); pic(c, "person", cc[0], cc[1], 11, col);
          });
        });
        prev = cur;
      }
    }
    tree(R.x + 10, R.w / 2 - 30, 5, [1, 2, 2, 2, 2], C("accent"), "TALL structure", "Narrow span, many layers");
    tree(R.x + R.w / 2 + 20, R.w / 2 - 30, 3, [1, 3, 9], C("good"), "FLAT structure", "Wide span, few layers");
    line(c, R.x + R.w / 2, R.y + 10, R.x + R.w / 2, R.y + R.h - 20, hexA(P.ink, .2), 2, [6, 6]);
  }
  function dSpan(c, R, p) {
    var cx = R.x + R.w / 2, sy = R.y + 78;
    box(c, cx - 96, sy - 32, 192, 64, P.warn, null, 16); T(c, "1 supervisor", cx, sy, 18, DARK, 850, "center");
    var n = 8, w = R.w - 40;
    for (var i = 0; i < n; i++) {
      var x = R.x + 20 + w * (i + .5) / n, t = stage(p, i, n), y = sy + 200;
      (function (x, y, i) { fade(c, t, function () {
        line(c, cx, sy + 32, x, y - 30, hexA(C("accent"), .7), 2);
        dot(c, x, y, 26, hexA(P.accent, .15)); pic(c, "person", x, y, 15, C("accent"));
        T(c, "Loader " + (i + 1), x, y + 46, 12, P.muted, 700, "center");
      }); })(x, y, i);
    }
    T(c, "Span of control = 8 subordinates to one manager", cx, R.y + R.h - 30, 16, P.warn, 800, "center", R.w - 20);
  }

  /* funnel with named stages */
  function dFunnel(c, R, p, o) {
    var n = o.stages.length, h = (R.h - 20) / n, cx = R.x + R.w * .42;
    o.stages.forEach(function (s, i) {
      var t = stage(p, i, n), w1 = R.w * .8 * (1 - i / (n + 1)), w2 = R.w * .8 * (1 - (i + 1) / (n + 1)), y = R.y + 6 + i * h, col = C(["accent", "accent2", "good", "warn"][i % 4]);
      fade(c, t, function () {
        c.save(); c.translate((1 - t) * -20, 0);
        c.fillStyle = barFill(c, 0, y, 0, h, col); c.beginPath(); c.moveTo(cx - w1 / 2, y); c.lineTo(cx + w1 / 2, y); c.lineTo(cx + w2 / 2, y + h - 5); c.lineTo(cx - w2 / 2, y + h - 5); c.closePath(); c.fill();
        T(c, s.l, cx, y + h / 2 - 2, 15, DARK, 850, "center", w2 - 20);
        if (s.n) { box(c, cx + w1 / 2 + 14, y + h / 2 - 17, 18 + String(s.n).length * 11, 34, hexA(col, .22), col, 17, true); T(c, s.n, cx + w1 / 2 + 23, y + h / 2, 17, col, 850, "left"); }
        c.restore();
      });
    });
  }

  /* donut */
  function dDonut(c, R, p, o) {
    var cx = R.x + R.w * .34, cy = R.y + R.h / 2, r = Math.min(R.h / 2 - 50, 150), t = ease(p * 1.6);
    c.lineWidth = 50; c.strokeStyle = hexA(P.ink, .1); c.beginPath(); c.arc(cx, cy, r, 0, 6.283); c.stroke();
    c.save(); c.strokeStyle = C("accent"); c.lineCap = "round"; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * o.share * t); c.stroke(); c.restore();
    T(c, Math.round(o.share * 100 * t) + "%", cx, cy - 8, 52, P.ink, 900, "center"); T(c, o.sub, cx, cy + 36, 14, P.muted, 700, "center");
    var lx = cx + r + 60;
    cardBox(c, lx, cy - 70, 240, 52, C("accent"), 12); T(c, o.a, lx + 120, cy - 44, 15, P.ink, 800, "center", 226);
    cardBox(c, lx, cy + 14, 240, 52, P.muted, 12); T(c, o.b, lx + 120, cy + 40, 15, P.ink, 800, "center", 226);
  }

  /* liability: owners vs business, with or without a legal wall */
  function dLiability(c, R, p, o) {
    var cy = R.y + R.h / 2 - 34, bx = R.x + R.w * .56, t = ease(p * 2);
    box(c, bx, cy - 104, 270, 208, hexA(C("accent"), .14), C("accent"), 20); T(c, o.biz, bx + 135, cy - 76, 16, C("accent"), 850, "center", 250);
    pic(c, "factory", bx + 135, cy - 8, 34, C("accent")); T(c, "Business debts: £100,000", bx + 135, cy + 74, 15, P.bad, 850, "center", 250);
    for (var i = 0; i < o.owners; i++) {
      var oy = cy - (o.owners - 1) * 56 + i * 112, ox = R.x + 84;
      dot(c, ox, oy - 10, 34, hexA(P.warn, .15)); pic(c, "person", ox, oy - 10, 22, C("warn")); T(c, o.ownerLabel, ox, oy + 40, 13, P.muted, 700, "center", 150);
      if (!o.wall) arrow(c, ox + 52, oy, bx - 8, cy, hexA(C("warn"), .85), 3);
      else line(c, ox + 52, oy, bx - 72, cy, hexA(C("warn"), .5), 2, [6, 6]);
    }
    if (o.wall) fade(c, t, function () {
      var wx = bx - 54; c.fillStyle = barFill(c, wx, cy - 124, 16, 248, C("good")); rr(c, wx, cy - 124, 16, 248, 6); c.fill();
      T(c, "legal wall", wx + 8, cy + 144, 14, C("good"), 850, "center");
    });
    var col = o.wall ? C("good") : C("bad");
    box(c, R.x + 10, R.y + R.h - 68, R.w - 20, 50, hexA(col, .16), col, 14, true);
    T(c, o.result, R.x + R.w / 2, R.y + R.h - 43, 16, P.ink, 850, "center", R.w - 50);
  }

  /* map with two sites */
  function dMap(c, R, p, o) {
    box(c, R.x, R.y, R.w, R.h, hexA(C("good"), .08), hexA(C("good"), .35), 20, true);
    c.save(); rr(c, R.x, R.y, R.w, R.h, 20); c.clip();
    c.fillStyle = hexA("#86b7f0", .22); c.beginPath(); c.moveTo(R.x, R.y + R.h * .1); c.quadraticCurveTo(R.x + R.w * .2, R.y + R.h * .2, R.x + R.w * .15, R.y + R.h * .55); c.quadraticCurveTo(R.x + R.w * .1, R.y + R.h * .85, R.x, R.y + R.h); c.closePath(); c.fill();
    c.strokeStyle = hexA(P.ink, .06); c.lineWidth = 1;
    for (var gx = R.x + 60; gx < R.x + R.w; gx += 60) { c.beginPath(); c.moveTo(gx, R.y); c.lineTo(gx, R.y + R.h); c.stroke(); }
    for (var gy = R.y + 60; gy < R.y + R.h; gy += 60) { c.beginPath(); c.moveTo(R.x, gy); c.lineTo(R.x + R.w, gy); c.stroke(); }
    c.restore();
    T(c, "SEA", R.x + 34, R.y + R.h * .4, 16, hexA("#86b7f0", .95), 850, "center");
    c.save(); c.strokeStyle = hexA(P.ink, .22); c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(R.x + R.w * .2, R.y + R.h * .55); c.quadraticCurveTo(R.x + R.w * .5, R.y + R.h * .3, R.x + R.w * .8, R.y + R.h * .4); c.stroke(); c.restore();
    var pts = [[[R.x + R.w * .24, R.y + R.h * .55], "Site A", "near the port", "accent"], [[R.x + R.w * .8, R.y + R.h * .4], "Site B", "near the capital", "warn"]];
    pts.forEach(function (s, i) {
      var t = stage(p, i, 2), col = C(s[3]), by = REDUCED ? 0 : Math.sin(p * 9 + i) * 3;
      fade(c, t, function () {
        if (o.chosen === i) { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(s[0][0], s[0][1] - 20, 44, 0, 6.283); c.stroke(); }
        pic(c, "pin", s[0][0], s[0][1] - 24 + by, 26, col);
        cardBox(c, s[0][0] - 74, s[0][1] + 18, 148, 52, col, 12);
        T(c, s[1], s[0][0], s[0][1] + 35, 16, P.ink, 850, "center"); T(c, s[2], s[0][0], s[0][1] + 56, 12, P.muted, 650, "center");
      });
    });
    [[R.x + R.w * .5, R.y + R.h * .16, "Customers", "people", "good"], [R.x + R.w * .14, R.y + R.h * .84, "Raw materials", "field", "warn"]].forEach(function (m, i) {
      fade(c, ease(p * 3 - .5 - i * .3), function () { pic(c, m[3], m[0], m[1], 18, C(m[4])); T(c, m[2], m[0], m[1] + 36, 13, C(m[4]), 800, "center"); });
    });
    if (o.note) { box(c, R.x + 40, R.y + R.h - 46, R.w - 80, 34, hexA(DARK, .7), null, 17, true); T(c, o.note, R.x + R.w / 2, R.y + R.h - 29, 16, P.warn, 800, "center", R.w - 100); }
  }

  /* currency exchange */
  function dFx(c, R, p, o) {
    var cx = R.x + R.w / 2, y = R.y + 160, t = ease(p * 2);
    function card(x, cur, amt, col) { cardBox(c, x - 104, y - 74, 208, 148, col, 20); dot(c, x, y - 34, 24, hexA(col, .2)); pic(c, "coinF", x, y - 34, 18, col); T(c, cur, x, y + 4, 16, P.muted, 800, "center"); T(c, amt, x, y + 42, 24, P.ink, 900, "center", 194); }
    card(R.x + 124, "US dollars", o.a, C("accent")); card(R.x + R.w - 124, "UK pounds", o.b, C("warn"));
    fade(c, t, function () {
      arrow(c, R.x + 246, y - 14, R.x + R.w - 246, y - 14, C("good"), 5); arrow(c, R.x + R.w - 246, y + 24, R.x + 246, y + 24, C("accent2"), 5);
      T(c, o.rate, cx, y - 48, 19, P.ink, 850, "center", 280); T(c, o.rate2 || "", cx, y + 58, 14, P.muted, 700, "center", 280);
    });
    if (o.note) { var nc = C(o.nc || "good"); box(c, R.x + 20, R.y + R.h - 140, R.w - 40, 64, hexA(nc, .14), nc, 14, true); T(c, o.note, cx, R.y + R.h - 108, 16, P.ink, 800, "center", R.w - 70); }
  }

  /* border gate: tariff or quota */
  function dGate(c, R, p, o) {
    var y = R.y + R.h / 2 - 40, gx = R.x + R.w / 2;
    box(c, R.x, y - 72, R.w * .42, 144, hexA(C("accent"), .1), hexA(C("accent"), .5), 16, true); T(c, "Overseas supplier", R.x + R.w * .21, y - 50, 14, C("accent"), 800, "center");
    box(c, R.x + R.w * .58, y - 72, R.w * .42, 144, hexA(C("warn"), .1), hexA(C("warn"), .5), 16, true); T(c, "Home market", R.x + R.w * .79, y - 50, 14, C("warn"), 800, "center");
    c.fillStyle = P.ink; rr(c, gx - 8, y - 104, 16, 208, 6); c.fill();
    box(c, gx - 46, y - 104, 92, 28, C("bad"), null, 8, true); T(c, "BORDER", gx, y - 90, 12, DARK, 900, "center");
    for (var i = 0; i < o.trucks; i++) {
      var ph = (p * 1.3 + i * .17) % 1, x = R.x + 30 + ph * (R.w - 140), blocked = o.mode === "quota" && i >= o.pass && x > gx - 70;
      if (blocked) x = gx - 60 - (i - o.pass) * 36;
      pic(c, "truckF", x, y + 26, 16, blocked ? C("bad") : C("good"));
    }
    cardBox(c, R.x + 10, y + 114, R.w - 20, 80, C("bad"), 16);
    T(c, o.l1, R.x + R.w / 2, y + 140, 17, P.ink, 850, "center", R.w - 40); T(c, o.l2, R.x + R.w / 2, y + 170, 15, P.warn, 800, "center", R.w - 40);
  }

  /* pillars */
  function dPillars(c, R, p, o) {
    var n = 3, w = 160, gap = (R.w - 30 - w * n) / (n - 1), base = R.y + R.h - 44;
    o.items.forEach(function (it, i) {
      var x = R.x + 15 + i * (w + gap), t = stage(p, i, n), h = 236 * t, col = C(it.c);
      if (h > .5) { c.fillStyle = barFill(c, x, base - h, w, h, col); rr(c, x, base - h, w, h, 10); c.fill(); }
      if (t > .8) fade(c, (t - .8) * 5, function () { pic(c, it.i, x + w / 2, base - h + 50, 22, DARK); T(c, it.l, x + w / 2, base - h + 110, 18, DARK, 850, "center", w - 12); T(c, it.s, x + w / 2, base - h + 136, 13, DARK, 700, "center", w - 12); });
    });
    c.fillStyle = hexA(P.ink, .88); rr(c, R.x, base - 264, R.w, 26, 8); c.fill(); rr(c, R.x - 10, base, R.w + 20, 14, 6); c.fill();
    T(c, o.roof, R.x + R.w / 2, base - 251, 14, DARK, 850, "center");
  }

  /* before / after paired bars: pairs [{l, a, b, pre, suf}] */
  function dPairs(c, R, p, o) {
    var items = o.pairs, n = items.length, gw = R.w / n, B = R.y + R.h - 76, Tp = R.y + 66, Hh = B - Tp;
    c.fillStyle = P.muted; rr(c, R.x + 10, R.y + 8, 20, 20, 5); c.fill(); T(c, o.la || "Before", R.x + 40, R.y + 18, 18, P.muted, 800, "left");
    var la = wrap(c, o.la || "Before", 400, 18, 800)[0] || "";
    setFont(c, 18, 800); var off = Math.max(170, 40 + c.measureText(la).width + 30);
    c.fillStyle = P.good; rr(c, R.x + off, R.y + 8, 20, 20, 5); c.fill(); T(c, o.lb || "After", R.x + off + 30, R.y + 18, 18, P.good, 800, "left");
    items.forEach(function (it, i) {
      var gx = R.x + i * gw + gw / 2, mx = Math.max(it.a, it.b) * 1.12, bw = Math.min(110, gw / 3), a = stage(p, i, n);
      [[it.a, -bw * .6, "muted"], [it.b, bw * .6, "good"]].forEach(function (b) {
        var h = b[0] / mx * Hh * a, x = gx + b[1] - bw / 2, col = C(b[2]);
        if (h > .5) { c.fillStyle = barFill(c, x, B - h, bw, h, col); rr(c, x, B - h, bw, h, 8); c.fill(); }
        if (a > .6) fade(c, (a - .6) / .4, function () { T(c, (it.pre || "") + b[0].toLocaleString("en-US") + (it.suf || ""), x + bw / 2, B - h - 18, 20, P.ink, 850, "center"); });
      });
      lines(c, it.l, gx, B + 32, gw - 20, 18, P.muted, 750, "center", 2);
    });
    line(c, R.x, B, R.x + R.w, B, hexA(P.ink, .5), 2);
  }

  /* fraction / ratio card */
  function dFrac(c, R, p, o) {
    var cx = R.x + R.w * .34, t = ease(p * 2), y0 = R.y + 30;
    function cell(y, it, col) { cardBox(c, cx - 214, y, 428, 114, col, 20); T(c, it.l, cx, y + 34, 20, P.muted, 800, "center", 404); T(c, it.v, cx, y + 80, 38, P.ink, 900, "center", 404); }
    cell(y0, o.top, C("accent")); line(c, cx - 232, y0 + 140, cx + 232, y0 + 140, P.ink, 5); cell(y0 + 166, o.bottom, C("warn"));
    T(c, o.op || "divided by", cx + 256, y0 + 140, 18, P.muted, 750, "left");
    var rx = R.x + R.w * .79, ry = y0 + 140;
    fade(c, t, function () {
      dot(c, rx, ry, 138, hexA(P.good, .16)); dot(c, rx, ry, 120, C("good"));
      T(c, "= " + o.res, rx, ry - 8, o.res.length > 8 ? 30 : 40, DARK, 900, "center", 220); T(c, o.rl || "result", rx, ry + 44, 18, DARK, 800, "center", 200);
    });
    if (o.bar) {
      var by = R.y + R.h - 116, bw = R.w - 40, a = o.bar[0], b = o.bar[1], mx = Math.max(a, b);
      T(c, o.barTitle || "Compared to scale", R.x + 20, by - 26, 18, P.muted, 800, "left");
      box(c, R.x + 20, by, Math.max(10, bw * (b / mx) * t), 32, C("warn"), null, 8, true); T(c, o.bar[3] || "", R.x + 32, by + 16, 17, DARK, 850, "left");
      box(c, R.x + 20, by + 44, Math.max(10, bw * (a / mx) * t), 32, C("accent"), null, 8, true); T(c, o.bar[2] || "", R.x + 32, by + 60, 17, DARK, 850, "left");
    }
  }

  function dSampling(c, R, p, o) {
    var cols = 14, rows = 6, gx = 54, gy = 54, x0 = R.x + 30, y0 = R.y + 80, picks = [], i;
    if (o.mode === "random") picks = [3, 9, 17, 22, 30, 38, 41, 49, 57, 63, 70, 78];
    else if (o.mode === "quota") picks = [0, 1, 14, 15, 5, 6, 19, 20, 9, 10, 23, 24, 28, 29, 42, 43, 33, 34, 47, 48];
    else picks = [0, 1, 2, 14, 15, 16, 28, 29, 30, 42, 43, 44];
    T(c, o.title, R.x + R.w / 2, R.y + 30, 22, P.ink, 850, "center", R.w - 20);
    for (i = 0; i < cols * rows; i++) {
      var cc = i % cols, r = Math.floor(i / cols), x = x0 + cc * gx, y = y0 + r * gy, k = picks.indexOf(i), on = k >= 0 && stage(p, k / 3, 8) > .3;
      var grp = o.mode === "quota" ? (cc < 5 ? 0 : cc < 10 ? 1 : 2) : 0, col = o.mode === "quota" ? C(["accent", "warn", "good"][grp]) : C("accent");
      if (on) { dot(c, x, y, 23, hexA(col, .28)); pic(c, "person", x, y - 2, 11, col); }
      else pic(c, "person", x, y - 2, 9, hexA(P.muted, .45));
    }
    if (o.mode === "bias") {
      c.save(); c.strokeStyle = C("bad"); c.lineWidth = 4; c.setLineDash([10, 8]); rr(c, x0 - 28, y0 - 28, 3 * gx + 8, 3 * gy + 6, 14); c.stroke(); c.restore();
      T(c, "One gym only", x0 + 3 * gx + 40, y0 + 40, 20, C("bad"), 850, "left"); T(c, "everyone else is missed", x0 + 3 * gx + 40, y0 + 70, 18, P.muted, 700, "left");
    }
    T(c, o.note, R.x + R.w / 2, R.y + R.h - 40, 20, C("warn"), 850, "center", R.w - 40);
  }

  function dSmart(c, R, p, o) {
    var n = o.items.length, gap = 24, w = (R.w - gap * (n - 1)) / n, h = R.h - 40;
    o.items.forEach(function (it, i) {
      var x = R.x + i * (w + gap), y = R.y + 20, t = staggered(p, i, n), col = C(["accent", "good", "warn", "accent2"][i % 4]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 20);
        cardBox(c, x, y, w, h, col, 24);
        dot(c, x + w / 2, y + 96, 66, hexA(col, .14));
        T(c, it.k, x + w / 2, y + 98, 100, col, 900, "center"); T(c, it.h, x + w / 2, y + 196, 24, P.ink, 900, "center", w - 20);
        lines(c, it.t, x + w / 2, y + 290, w - 36, 21, P.muted, 700, "center", 4);
        c.restore();
      });
    });
  }

  function dQC(c, R, p) {
    function row(y, title, col, every) {
      T(c, title, R.x + 10, y - 60, 22, col, 900, "left");
      var n = 4, w = 160, gap = (R.w - 20 - w * n) / (n - 1);
      ["Design", "Make", "Assemble", "Final product"].forEach(function (s, i) {
        var x = R.x + 10 + i * (w + gap), t = staggered(p, i, n);
        fade(c, t, function () {
          cardBox(c, x, y - 36, w, 72, col, 16); T(c, s, x + w / 2, y, 20, P.ink, 800, "center", w - 12);
          if (i < n - 1) arrow(c, x + w + 6, y, x + w + gap - 6, y, hexA(P.ink, .6), 3);
          if (every ? i < 3 : i === 3) { dot(c, x + w - 4, y - 36, 19, C("good")); pic(c, "check", x + w - 4, y - 36, 9, DARK); }
        });
      });
    }
    row(R.y + 120, "QUALITY CONTROL: one gate at the end", C("warn"), false);
    row(R.y + 320, "QUALITY ASSURANCE: a check at every stage", C("good"), true);
    T(c, "The gate catches defects; the loop prevents them", R.x + R.w / 2, R.y + R.h - 34, 22, C("accent"), 850, "center", R.w - 40);
  }

  function dParent(c, R, p) {
    var cx = R.x + R.w / 2, t = ease(p * 2);
    cardBox(c, cx - 196, R.y + 20, 392, 106, C("accent"), 20); pic(c, "factory", cx - 134, R.y + 73, 26, C("accent"));
    T(c, "Parent company", cx + 30, R.y + 56, 20, P.muted, 800, "center"); T(c, "Vantara Devices", cx + 30, R.y + 92, 24, P.ink, 900, "center", 250);
    cardBox(c, cx - 196, R.y + R.h - 146, 392, 106, C("warn"), 20); pic(c, "factory", cx - 134, R.y + R.h - 93, 26, C("warn"));
    T(c, "Subsidiary", cx + 30, R.y + R.h - 110, 20, P.muted, 800, "center"); T(c, "Vantara Assembly Works", cx + 30, R.y + R.h - 74, 20, P.ink, 900, "center", 250);
    fade(c, t, function () {
      arrow(c, cx - 90, R.y + 134, cx - 90, R.y + R.h - 154, C("good"), 8); T(c, "£2m capital flows down", cx - 114, R.y + R.h / 2, 22, C("good"), 900, "right");
      arrow(c, cx + 90, R.y + R.h - 154, cx + 90, R.y + 134, C("warn"), 8); T(c, "£600,000 profit returns", cx + 114, R.y + R.h / 2, 22, C("warn"), 900, "left");
    });
  }

  function dIconRatio(c, R, p, o) {
    o.rows.forEach(function (rw, k) {
      var y = R.y + 80 + k * 236, col = C(k ? "good" : "warn"), n = rw.people + rw.machines, w = Math.min(46, (R.w - 40) / n);
      T(c, rw.title, R.x + 10, y - 44, 22, col, 900, "left");
      var a = ease(p * 2 - k * .4);
      fade(c, a, function () { for (var i = 0; i < n; i++) { var x = R.x + 30 + i * w; if (i < rw.people) pic(c, "person", x, y, 15, C("accent")); else pic(c, "gearF", x, y, 16, col); } });
      T(c, rw.people + " workers, " + rw.machines + " machines  =  " + rw.ratio, R.x + 10, y + 72, 20, P.ink, 850, "left");
    });
    dot(c, R.x + R.w - 120, R.y + 50, 14, C("accent")); T(c, "worker", R.x + R.w - 96, R.y + 50, 18, P.muted, 750, "left");
  }

  /* the scene 2 choice in VID_U1_01: one batch of resin, two uses */
  function dChoice(c, R, p, o) {
    var cy = R.y + R.h / 2;
    box(c, R.x + 10, cy - 64, 210, 128, C("warn"), null, 18); pic(c, "tools", R.x + 115, cy - 24, 22, DARK); T(c, o.from, R.x + 115, cy + 26, 16, DARK, 850, "center", 194);
    [[R.y + 24, o.chosen, "good", true], [R.y + R.h - 196, o.forgone, "bad", false]].forEach(function (it, i) {
      var t = stage(p, i, 2), x = R.x + R.w - 260, col = C(it[2]);
      fade(c, t, function () {
        arrow(c, R.x + 226, cy, x - 10, it[0] + 64, hexA(col, .9), 4); cardBox(c, x, it[0], 250, 128, col, 20);
        T(c, it[1][0], x + 125, it[0] + 30, 18, P.ink, 850, "center"); T(c, it[1][1], x + 125, it[0] + 72, 38, col, 900, "center");
        T(c, it[3] ? "CHOSEN" : "FORGONE", x + 125, it[0] + 108, 13, col, 850, "center");
      });
    });
    if (p > .6) fade(c, ease((p - .6) * 3), function () {
      var cx = R.x + R.w / 2;
      box(c, cx - 200, R.y + R.h - 58, 400, 46, hexA(C("bad"), .18), C("bad"), 14, true); T(c, o.note, cx, R.y + R.h - 35, 15, P.ink, 850, "center", 376);
    });
  }

  /* ---------------- generic layouts for scenes without a concept diagram ---------------- */
  /* numbered step cards with concept pictures (one row, or two for 6+) */
  function dSteps(c, R, p, o) {
    var items = o.items, n = items.length, rows = n > 5 ? 2 : 1, per = Math.ceil(n / rows), gap = 34;
    var w = Math.min(300, (R.w - gap * (per - 1)) / per), h = rows === 2 ? (R.h - 40) / 2 - 10 : Math.min(R.h - 40, 340);
    items.forEach(function (it, i) {
      var r = Math.floor(i / per), cc = i % per, rowN = Math.min(per, n - r * per), totalW = rowN * w + (rowN - 1) * gap;
      var x = R.x + (R.w - totalW) / 2 + cc * (w + gap), y = R.y + (rows === 2 ? r * (h + 20) : (R.h - h) / 2 - 10), t = staggered(p, i, n), col = C(CYCLE5[i % 5]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 14);
        cardBox(c, x, y, w, h, col, 22);
        c.fillStyle = col; rr(c, x + 22, y, w - 44, 5, 3); c.fill();
        badge(c, x + 30, y + 32, 18, col, i + 1, 19);
        var iy = y + h * (rows === 2 ? .3 : .28), is = rows === 2 ? 30 : 42;
        dot(c, x + w / 2, iy, is * 1.5, hexA(col, .13));
        pic(c, it.i || autoIcon(it.t, i), x + w / 2, iy, is, col);
        lines(c, it.t, x + w / 2, y + h * (rows === 2 ? .7 : .67), w - 32, 21, P.ink, 800, "center", 5);
        c.restore();
      });
      if (cc < rowN - 1) fade(c, t, function () { arrow(c, x + w + 5, y + h / 2, x + w + gap - 5, y + h / 2, hexA(P.ink, .55), 3); });
    });
  }

  /* heading + text columns (split screens) */
  function dCols(c, R, p, o) {
    var items = o.items, n = items.length, cols = n <= 3 ? n : 2, rows = Math.ceil(n / cols), gap = 26;
    var w = (R.w - gap * (cols - 1)) / cols, h = (R.h - 20 - gap * (rows - 1)) / rows, oy = 0;
    if (rows === 1 && h > 320) { oy = (h - 320) / 2; h = 320; }
    items.forEach(function (it, i) {
      var cc = i % cols, r = Math.floor(i / cols), x = R.x + cc * (w + gap), y = R.y + 10 + oy + r * (h + gap), t = staggered(p, i, n), col = C(["accent", "warn", "good", "accent2"][i % 4]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 14);
        cardBox(c, x, y, w, h, col, 22);
        c.save(); rr(c, x, y, w, h, 22); c.clip(); c.fillStyle = col; c.fillRect(x, y, w, 64); c.restore();
        pic(c, it.i || autoIcon(it.h + " " + it.b, i), x + 38, y + 32, 17, DARK);
        T(c, it.h || "Key point", x + 68, y + 32, 22, DARK, 900, "left", w - 86);
        lines(c, it.b, x + w / 2, y + 64 + (h - 64) / 2, w - 44, 22, P.ink, 700, "center", 5);
        c.restore();
      });
    });
  }

  /* evaluation: weigh two sides on a beam */
  function classify(labels) {
    var pro = [], con = [], ver = [];
    labels.forEach(function (l) {
      var s = String(l);
      if (/^(judge|weigh|start niche|mixed economy|neutral|coherent|numbers|judgement|rebalance|state|name|pick|choose)/i.test(s)) ver.push(s);
      else if (/limit|^cost\b|cost:|^con\b|con:| minus|risk|slow|assum|misses|historic|unlimited|administration|against|extra|retaliation|stretched|dear|danger|only \d|jobs lost|price war|but small|costly|diluted|interest due/i.test(s)) con.push(s);
      else pro.push(s);
    });
    if (!pro.length || !con.length) { var all = pro.concat(con), half = Math.ceil(all.length / 2); pro = all.slice(0, half); con = all.slice(half); }
    return { pro: pro, con: con, ver: ver };
  }
  function dEval(c, R, p, o) {
    var cl = classify(o.labels), cx = R.x + R.w / 2, t = ease(p * 1.6), tilt = (cl.con.length - cl.pro.length) * .03 * t;
    var panelW = (R.w - 140) / 2, top = R.y + 92, hh = R.h - 196;
    [[0, cl.pro, "good", "FOR", "check"], [1, cl.con, "bad", "AGAINST", "cross"]].forEach(function (sd) {
      var x = sd[0] ? cx + 70 : R.x, items = sd[1], col = C(sd[2]);
      c.save(); c.translate(0, tilt * (sd[0] ? 1 : -1) * 60);
      cardBox(c, x, top, panelW, hh, col, 22);
      c.save(); rr(c, x, top, panelW, hh, 22); c.clip(); c.fillStyle = col; c.fillRect(x, top, panelW, 56); c.restore();
      T(c, sd[3], x + panelW / 2, top + 28, 22, DARK, 900, "center");
      var each = (hh - 66) / Math.max(1, items.length);
      items.forEach(function (it, i) {
        var a = stage(p, i + (sd[0] ? 1 : 0), items.length + 2), cy = top + 66 + each * i + each / 2;
        fade(c, a, function () {
          dot(c, x + 36, cy, 17, hexA(col, .18)); pic(c, sd[4], x + 36, cy, 11, col);
          lines(c, it.replace(/^(advantage|benefit|limitation|cost|pro|con|useful):\s*/i, ""), x + 62 + (panelW - 84) / 2, cy, panelW - 94, 20, P.ink, 700, "center", 3);
        });
      });
      c.restore();
    });
    c.save(); c.translate(cx, R.y + 40); c.rotate(tilt); line(c, -R.w * .42, 0, R.w * .42, 0, P.ink, 7); c.restore();
    dot(c, cx, R.y + 40, 13, P.accent);
    var vy = R.y + R.h - 54;
    box(c, R.x + 60, vy - 30, R.w - 120, 60, hexA(C("accent"), .18), C("accent"), 18, true);
    if (cl.ver.length) lines(c, "Verdict: " + cl.ver.join("  |  "), cx, vy, R.w - 160, 20, P.ink, 850, "center", 1);
    else T(c, "Judge both sides, then justify your choice", cx, vy, 20, P.ink, 850, "center");
  }

  /* recap quiz scene */
  function dRecap(c, R, p, o) {
    var n = o.labels.length, cx = R.x + 190, cy = R.y + R.h / 2 - 10, t = ease(p * 2);
    fade(c, t, function () { dot(c, cx, cy, 142, hexA(P.accent, .14)); dot(c, cx, cy, 120, C("accent")); });
    pic(c, "quest", cx, cy, 70, DARK); T(c, "RECAP", cx, cy + 162, 22, C("accent"), 900, "center");
    var x0 = R.x + 370, w = R.w - 370, h = Math.min(130, (R.h - 30 - 18 * (n - 1)) / n), top = R.y + (R.h - (h * n + 18 * (n - 1))) / 2;
    o.labels.forEach(function (l, i) {
      var y = top + i * (h + 18), a = staggered(p, i, n), col = C(["accent", "good", "warn", "accent2"][i % 4]);
      fade(c, a, function () {
        c.save(); c.translate((1 - a) * 30, 0);
        cardBox(c, x0, y, w, h, col, 18);
        badge(c, x0 + 40, y + h / 2, 21, col, i + 1, 22);
        lines(c, l, x0 + 74 + (w - 94) / 2, y + h / 2, w - 104, 22, P.ink, 800, "center", 2);
        c.restore();
      });
    });
  }

  /* ================================================================ the visual kit (opt-in)
     Every diagram below is reached only when a video's own data/video-visuals/<ID>.json
     asks for it, so the 86 existing videos keep exactly the picture they had before.
     Text never drops below the 16px legibility floor, every label is measured before
     it is drawn, and all reveal timing comes from the scene progress p (never a clock),
     so 1x and 1.5x playback look the same. */

  /* plain declarative number formatting for data files (no functions in JSON) */
  function numFmt(v, o) {
    o = o || {};
    if (typeof v === "string") return v;
    var n = Number(v) || 0, d = o.decimals || 0, neg = n < 0;
    var fixed = d ? Math.abs(n).toFixed(d) : String(Math.round(Math.abs(n)));
    var parts = fixed.split(".");
    if (o.thousands !== false) parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var s = (neg ? "-" : "") + parts.join(".");
    return (o.prefix || "") + s + (o.suffix || "");
  }
  function niceMax(v) {
    v = Math.abs(Number(v) || 0);
    if (v <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / p;
    var step = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
    return step * p;
  }
  function fitSize(c, s, maxW, size, min, wt) {
    var z = size;
    setFont(c, z, wt || 800);
    while (z > min && c.measureText(String(s)).width > maxW) { z -= 1; setFont(c, z, wt || 800); }
    return z;
  }
  /* wrap, then shrink the type until the text fits the given number of lines (never below min) */
  function fitLines(c, str, maxW, maxLines, maxSize, minSize, wt) {
    var size = maxSize, ls = [];
    for (; size >= minSize; size -= 1) {
      ls = wrap(c, String(str), maxW, size, wt || 750);
      if (ls.length <= maxLines) break;
    }
    if (size < minSize) size = minSize;
    return { size: size, lines: ls.slice(0, maxLines) };
  }
  function blockH(nl, size, sub) { return nl * (size + 4) + (sub ? 20 : 0); }
  /* a takeaway line under a diagram: wraps to two lines instead of squashing the type */
  function noteText(c, s, cx, y, maxW, col) {
    if (!s) return;
    var ls = wrap(c, String(s), maxW, 16, 800).slice(0, 2);
    var top = y - (ls.length - 1) * 20;
    ls.forEach(function (t, i) { T(c, t, cx, top + i * 20, 16, col || P.warn, 800, "center", maxW); });
  }
  function drawBlock(c, ls, x, cy, w, size, col, wt, al, sub, subCol) {
    var h = blockH(ls.length, size, sub), y = cy - h / 2 + size * .78;
    ls.forEach(function (s, i) { T(c, s, x, y + i * (size + 4), size, col, wt, al, w); });
    if (sub) T(c, sub, x, y + ls.length * (size + 4) + 2, 16, subCol || P.muted, 650, al, w);
  }

  /* horizontal bars: a ranked, labelled comparison (market share, costs, sales) */
  /* { items:[{l, v, sub?, c?, hl?}], max?, prefix?, suffix?, decimals?, note?, ref?:{v,l}, labelW? } */
  function dHBars(c, R, p, o) {
    var items = o.items || [], n = items.length;
    if (!n) return;
    var maxv = Number(o.max) || 0, i;
    for (i = 0; i < n; i++) maxv = Math.max(maxv, Math.abs(Number(items[i].v) || 0));
    maxv = maxv || 1;
    var noteH = o.note ? 42 : 0;
    var labelW = Math.min(o.labelW || 220, R.w * .4);
    var x0 = R.x + labelW + 16, x1 = R.x + R.w - 92;
    var top = R.y + 16, bottom = R.y + R.h - 12 - noteH;
    var rowH = Math.min(n <= 2 ? 132 : 84, (bottom - top) / n), span = rowH * n;
    top += Math.max(0, (bottom - top - span) / 2);
    c.fillStyle = hexA(P.ink, .06); rr(c, x0, top + 4, x1 - x0, span - 8, 10); c.fill();
    if (o.ref) {
      var rx = x0 + Math.min(1, Math.abs(Number(o.ref.v) || 0) / maxv) * (x1 - x0);
      line(c, rx, top - 4, rx, top + span + 4, P.warn, 2, [7, 5]);
      T(c, o.ref.l, rx, top - 18, 16, P.warn, 800, "center", 220);
    }
    items.forEach(function (d, k) {
      var y = top + k * rowH, cy = y + rowH / 2, t = stage(p, k, n);
      var col = C(d.c || CYCLE5[k % 5]), val = Number(d.v) || 0;
      fade(c, t, function () {
        var lf = fitLines(c, d.l, labelW - 10, 2, 18, 16, d.hl ? 850 : 750);
        drawBlock(c, lf.lines, R.x, cy, labelW - 10, lf.size, d.hl ? P.ink : P.ink, d.hl ? 850 : 750, "left", d.sub, P.muted);
      });
      var bh = Math.max(22, Math.min(38, rowH * .42));
      var bw = Math.max(4, Math.abs(val) / maxv * (x1 - x0) * ease(Math.min(1, t * 1.15)));
      c.fillStyle = hexA(P.ink, .1); rr(c, x0, cy - bh / 2, x1 - x0, bh, bh / 2); c.fill();
      if (bw > 2) { c.fillStyle = barFill(c, x0, cy - bh / 2, bw, bh, col); rr(c, x0, cy - bh / 2, bw, bh, bh / 2); c.fill(); }
      if (d.hl && bw > 2) { c.strokeStyle = P.ink; c.lineWidth = 2; rr(c, x0, cy - bh / 2, bw, bh, bh / 2); c.stroke(); }
      /* a highlight running along the bar for the whole scene, so a bar keeps moving after it grows */
      if (bw > 24) {
        var hx = x0 + ((p * 3 + k * .37) % 1) * bw;
        var hg = c.createLinearGradient(hx - 60, 0, hx + 60, 0);
        hg.addColorStop(0, hexA(P.ink, 0)); hg.addColorStop(.5, hexA(P.ink, .38)); hg.addColorStop(1, hexA(P.ink, 0));
        c.save(); rr(c, x0, cy - bh / 2, bw, bh, bh / 2); c.clip();
        c.fillStyle = hg; c.fillRect(hx - 60, cy - bh / 2, 120, bh); c.restore();
      }
      if (t > .4) fade(c, (t - .4) / .6, function () {
        var shown = numFmt(val, o), txt = countText(shown, Math.min(1, (t - .4) / .6));
        T(c, txt, x1 + 14, cy, fitSize(c, shown, 84, 20, 16, 850), d.hl ? col : P.ink, 850, "left", 84);
      });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 16, R.w - 20, P.warn);
  }

  /* real-axis line chart with a legend and annotations (trends, cash flow, sales) */
  /* { series:[{l, c?, dash?, delay?, values:[..]}], xlabels:[..], ymax?, ymin?,
       yprefix?, ysuffix?, ydecimals?, xl?, yl?, values?:false, marks:[{s,i,l,c?,dy?}], note? } */
  function dSeries(c, R, p, o) {
    var series = o.series || [], xs = o.xlabels || o.x || [], n = xs.length, i, k;
    if (!series.length || n < 2) return;
    var all = [];
    for (i = 0; i < series.length; i++) for (k = 0; k < series[i].values.length; k++) all.push(Number(series[i].values[k]) || 0);
    var mn = o.ymin != null ? o.ymin : 0, mx = o.ymax != null ? o.ymax : niceMax(Math.max.apply(null, all));
    if (mx <= mn) mx = mn + 1;
    var yTitleH = o.yl ? 30 : 0, legendH = series.length > 1 ? 28 : 0;
    var L = R.x + 70, Rr = R.x + R.w - 18, Tp = R.y + 10 + yTitleH + legendH + 8, B = R.y + R.h - (o.note ? 74 : 50);
    function X(j) { return L + (j / (n - 1)) * (Rr - L); }
    function Y(v) { return B - (Math.max(mn, Math.min(mx, v)) - mn) / (mx - mn) * (B - Tp); }
    for (var g = 0; g <= 4; g++) {
      var gv = mn + (mx - mn) * g / 4;
      line(c, L, Y(gv), Rr, Y(gv), hexA(P.ink, .07), 1);
      T(c, numFmt(gv, { prefix: o.yprefix, suffix: o.ysuffix, decimals: o.ydecimals }), L - 12, Y(gv), 16, P.muted, 700, "right");
    }
    line(c, L, Tp - 6, L, B, P.ink, 2); line(c, L, B, Rr, B, P.ink, 2);
    if (o.yl) T(c, o.yl, R.x, R.y + 12, 17, P.ink, 800, "left", Rr - L);
    if (o.xl) T(c, o.xl, R.x, B + 42, 16, P.muted, 700, "left", Rr - L);
    var lx = R.x;
    for (i = 0; i < series.length && series.length > 1; i++) {
      var lc = C(series[i].c || CYCLE5[i % 5]);
      c.fillStyle = lc; rr(c, lx, R.y + 8 + yTitleH, 18, 8, 4); c.fill();
      setFont(c, 16, 800);
      T(c, series[i].l || "", lx + 25, R.y + 13 + yTitleH, 16, P.muted, 800, "left");
      lx += c.measureText(series[i].l || "").width + 46;
    }
    setFont(c, 16, 700);
    var widest = 0;
    xs.forEach(function (s) { widest = Math.max(widest, c.measureText(String(s)).width); });
    var every = Math.max(1, Math.ceil((widest + 16) / Math.max(1, (Rr - L) / (n - 1))));
    xs.forEach(function (s, j) { if (j % every === 0 || j === n - 1) T(c, s, X(j), B + 20, 16, P.muted, 700, "center", 120); });
    series.forEach(function (sv, si) {
      var col = C(sv.c || CYCLE5[si % 5]), t = ease(Math.min(1, p * 2.6 - (sv.delay || si * .12)));
      if (t <= 0) return;
      var lastJ = (n - 1) * t, whole = Math.floor(lastJ), frac = lastJ - whole;
      c.save(); c.lineJoin = "round"; c.lineCap = "round"; if (sv.dash) c.setLineDash([10, 7]);
      for (var pass = 0; pass < 2; pass++) {
        c.strokeStyle = pass ? col : hexA(col, .2); c.lineWidth = pass ? 4 : 12; c.beginPath();
        for (var j = 0; j <= whole; j++) {
          var vx = X(j), vy = Y(Number(sv.values[j]) || 0);
          if (j) c.lineTo(vx, vy); else c.moveTo(vx, vy);
        }
        if (frac > 0 && whole + 1 < n) {
          var a0 = Number(sv.values[whole]) || 0, a1 = Number(sv.values[whole + 1]) || 0;
          c.lineTo(X(whole + 1), Y(a0 + (a1 - a0) * frac));
        }
        c.stroke();
      }
      c.restore();
      if (o.dots && t > .98) for (var dj = 0; dj < n; dj++) dot(c, X(dj), Y(Number(sv.values[dj]) || 0), 5, col);
      if (t > .97 && o.values !== false && series.length <= 2) {
        var lv = Number(sv.values[n - 1]) || 0;
        T(c, numFmt(lv, { prefix: o.yprefix, suffix: o.ysuffix, decimals: o.ydecimals }), Rr, Y(lv) - 18, 16, col, 850, "right", 130);
      }
    });
    (o.marks || []).forEach(function (m) {
      var s = series[m.s || 0]; if (!s || m.i == null) return;
      var mv = Number(s.values[m.i]) || 0, col = C(m.c || s.c || "accent"), mw = 200;
      setFont(c, 16, 850);
      var lw = Math.min(mw - 10, c.measureText(String(m.l || "")).width);
      var lx = Math.max(L + lw / 2, Math.min(Rr - lw / 2, X(m.i)));
      if (p > (m.at == null ? 0 : m.at)) fade(c, ease((p - (m.at == null ? 0 : m.at)) * 4), function () {
        dot(c, X(m.i), Y(mv), 12, hexA(col, .3)); dot(c, X(m.i), Y(mv), 7, col);
        T(c, m.l, lx, Math.max(Tp + 12, Math.min(B - 12, Y(mv) + (m.dy || -24))), 16, col, 850, "center", lw + 6);
      });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 14, R.w - 20, P.warn);
  }

  /* comparison table: first column is the row label, one column per option */
  /* { cols:["Criterion","Site A","Site B"], rows:[{l, cells:["£450k",{t:"Low",c:"good",hl:true}]}], note? } */
  function dMatrix(c, R, p, o) {
    var cols = (o.cols || []).map(function (x) { return typeof x === "string" ? { h: x } : x; });
    var rows = o.rows || [], nC = cols.length, nR = rows.length;
    if (nC < 2 || !nR) return;
    var noteH = o.note ? 42 : 0;
    var firstW = Math.min(o.firstW || 250, R.w * .36), colW = (R.w - firstW) / (nC - 1);
    var headH = 52, rowH = Math.min(92, (R.h - 16 - noteH - headH) / nR);
    var top = R.y + 10 + Math.max(0, (R.h - 16 - noteH - (headH + rowH * nR)) / 2);
    fade(c, ease(p * 3), function () { c.fillStyle = hexA(P.accent, .13); rr(c, R.x, top, R.w, headH, 12); c.fill(); });
    T(c, cols[0].h || "", R.x + 18, top + headH / 2, 17, P.muted, 800, "left", firstW - 32);
    cols.forEach(function (cl, j) {
      if (!j) return;
      var cx = R.x + firstW + (j - .5) * colW, col = C(cl.c || "accent");
      T(c, cl.h || "", cx, top + headH / 2, fitSize(c, cl.h || "", colW - 18, 18, 16, 850), col, 850, "center", colW - 18);
    });
    rows.forEach(function (r, i) {
      var y = top + headH + i * rowH, t = staggered(p, i, nR);
      if (i % 2 === 0) { c.fillStyle = hexA(P.ink, .035); c.fillRect(R.x, y, R.w, rowH); }
      line(c, R.x, y + rowH, R.x + R.w, y + rowH, hexA(P.ink, .1), 1);
      /* a fill sweeping across the row, repeating for the whole scene, and the row's
         own text counting up: a table is thin and dark, so its content moves too */
      var sw = ((p * nR * 2) - i) % 1; if (sw < 0) sw += 1;
      var fw = R.w * Math.max(0, Math.min(1, sw * 1.4));
      c.fillStyle = hexA(P.accent, .07 + .05 * (1 - Math.abs(sw - .5) * 2));
      c.fillRect(R.x, y + 2, fw, rowH - 4);
      fade(c, t, function () {
        var lf = fitLines(c, r.l, firstW - 28, 2, 18, 16, 800);
        drawBlock(c, lf.lines, R.x + 18, y + rowH / 2, firstW - 34, lf.size, P.ink, 800, "left");
        (r.cells || []).forEach(function (cell, j) {
          var obj = typeof cell === "string" ? { t: cell } : (cell || {}), cx = R.x + firstW + (j + .5) * colW;
          var col = obj.c ? C(obj.c) : P.ink;
          if (obj.hl) {
            fade(c, Math.min(1, t * 1.3), function () {
              c.fillStyle = hexA(obj.c ? C(obj.c) : P.accent, .18);
              rr(c, cx - colW / 2 + 8, y + 8, colW - 16, rowH - 16, 10); c.fill();
            });
          }
          var shown = countText(obj.t || "", t);
          var cf = fitLines(c, shown, colW - 26, 2, 17, 16, obj.hl ? 850 : 700);
          drawBlock(c, cf.lines, cx, y + rowH / 2, colW - 26, cf.size, col, obj.hl ? 850 : 700, "center");
        });
      });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 14, R.w - 20, P.warn);
  }

  /* big-number tiles: three or four figures at a glance */
  /* { items:[{v, l, s?, c?, delta?}], note? } */
  function dStat(c, R, p, o) {
    var items = o.items || [], n = items.length;
    if (!n) return;
    var noteH = o.note ? 42 : 0, cols = n === 3 ? 3 : n <= 2 ? n : 2, rows2 = Math.ceil(n / cols), gap = 20;
    var w = (R.w - gap * (cols - 1)) / cols;
    var h = Math.min(300, (R.h - 18 - noteH - gap * (rows2 - 1)) / rows2);
    var top = R.y + 9 + Math.max(0, (R.h - 18 - noteH - (h * rows2 + gap * (rows2 - 1))) / 2);
    items.forEach(function (it, i) {
      var cc = i % cols, rw = Math.floor(i / cols), x = R.x + cc * (w + gap), y = top + rw * (h + gap);
      var t = staggered(p, i, n), col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 14);
        cardBox(c, x, y, w, h, col, 20);
        /* the card's own number counts up with its reveal, and a fill sweeps across the
           card for the rest of the scene: a stat tile is mostly empty panel, so it moves */
        var vs = fitSize(c, String(it.v), w - 48, 62, 28, 900);
        T(c, countText(it.v, t), x + w / 2, y + h * .38, vs, col, 900, "center", w - 38);
        lines(c, it.l, x + w / 2, y + h * .62, w - 44, 19, P.ink, 800, "center", 2);
        if (it.s) T(c, it.s, x + w / 2, y + h - 24, 16, P.muted, 650, "center", w - 36);
        if (it.delta) T(c, it.delta, x + w - 18, y + 20, 16, C(it.deltac || (it.c === "bad" ? "bad" : "good")), 850, "right", w / 2);
        var sw2 = ((p * 2.5) - i * .25) % 1; if (sw2 < 0) sw2 += 1;
        c.save(); rr(c, x + 1, y + 1, w - 2, h - 2, 19); c.clip();
        c.globalAlpha = .1; c.fillStyle = col; c.fillRect(x, y, w * sw2, h);
        c.globalAlpha = .5; c.fillRect(x + w * sw2 - 2, y, 4, h);
        c.restore();
        c.restore();
      });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 14, R.w - 20, P.warn);
  }

  /* timeline: dated milestones on a rail */
  /* { items:[{when, l, s?, c?}], note? } */
  function dTimeline(c, R, p, o) {
    var items = o.items || [], n = items.length;
    if (!n) return;
    var noteH = o.note ? 38 : 0, gap = 18, w = (R.w - gap * (n - 1)) / n;
    var lfs = items.map(function (it) { return fitLines(c, it.l, w - 28, 3, 20, 16, 850); });
    var sfs = items.map(function (it) { return it.s ? fitLines(c, it.s, w - 32, 3, 17, 16, 650) : null; });
    var inner = 0;
    lfs.forEach(function (lf, k) { inner = Math.max(inner, lf.lines.length * (lf.size + 4) + (sfs[k] ? 10 + sfs[k].lines.length * (sfs[k].size + 4) : 0)); });
    var h = Math.min(230, Math.max(120, inner + 76), R.y + R.h - noteH - 12 - (R.y + 132));
    /* centre the rail + card block so a short timeline does not hug the header */
    var off = Math.max(0, (R.h - noteH - 12 - (h + 78)) / 2);
    var railY = R.y + 34 + off, cardY = railY + 44;
    line(c, R.x + 12, railY, R.x + R.w - 12, railY, hexA(P.ink, .2), 3);
    items.forEach(function (it, i) {
      var cx = R.x + w / 2 + i * (w + gap), t = staggered(p, i, n), col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        dot(c, cx, railY, 12, col);
        dot(c, cx, railY, 5, DARK);
        T(c, it.when, cx, railY - 26, 17, col, 850, "center", w - 8);
        cardBox(c, cx - w / 2, cardY, w, h, col, 16);
        var lf = lfs[i], sf = sfs[i];
        var total = lf.lines.length * (lf.size + 4) + (sf ? 10 + sf.lines.length * (sf.size + 4) : 0);
        var y = cardY + (h - total) / 2 + lf.size * .78;
        lf.lines.forEach(function (ln, j) { T(c, ln, cx, y + j * (lf.size + 4), lf.size, P.ink, 850, "center", w - 28); });
        if (sf) sf.lines.forEach(function (ln, j) { T(c, ln, cx, y + lf.lines.length * (lf.size + 4) + 10 + j * (sf.size + 4), sf.size, P.muted, 650, "center", w - 32); });
        /* a fill sweeping across the card, repeating all scene long */
        var sw3 = ((p * n * 1.5) - i) % 1; if (sw3 < 0) sw3 += 1;
        c.save(); rr(c, cx - w / 2, cardY, w, h, 16); c.clip();
        c.globalAlpha = .08; c.fillStyle = col; c.fillRect(cx - w / 2, cardY, w, h * sw3);
        c.globalAlpha = .6; c.fillRect(cx - w / 2, cardY + h * sw3 - 1.5, w, 3);
        c.restore();
      });
      if (i) fade(c, t, function () {
        var px = R.x + w / 2 + (i - 1) * (w + gap), mx = (px + cx) / 2;
        line(c, mx - 9, railY - 7, mx, railY, hexA(P.ink, .5), 2);
        line(c, mx - 9, railY + 7, mx, railY, hexA(P.ink, .5), 2);
      });
    });
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 14, R.w - 20, P.warn);
  }

  /* ================================================================ the numbered-list family
     Every list scene (the old `flow` and `reveal` diagrams) is drawn by this one family, so the
     number, the title, the subtitle and the tag can never collide. The geometry contract:
       - the number owns a fixed-width slot and never shrinks; the text block starts at least
         LIST_GAP px after the circle's edge, so a title can never creep under the circle;
       - the text block is a min-width-0 column: it wraps inside its own width and never pushes
         the slot, at 1280 px and at 360 px alike (the canvas scales, the geometry does not);
       - wherever a rail is drawn, the rail, the dots and the badge centres share one x, and
         every badge sits exactly on its row's vertical centre;
       - cards keep a visible gap between them and the down-chevron lives in that gap, never on
         a card border.
     Seven treatments. The treatment is picked per scene from the scene's own content (item
     count, frame width, a stable hash of the scene id) and then de-duplicated against the
     previous scene, so two neighbouring scenes never share a look and a scene never changes
     look between renders or between 1x and 1.5x. Only `cards` draws a box: about one scene in
     five, down from every one of them. */
  var LIST_GAP = 22;         /* circle edge -> first letter (16..24 px by design) */
  var LIST_RAIL = 24;        /* rail x, measured from R.x */
  var LIST_R = 17;           /* number circle radius */
  var LIST_TAG = 150;        /* widest tag column */
  var LIST_SUB = 18;         /* the T() legibility floor: nothing renders smaller */

  /* one item shape for both authored diagrams: flow.steps and reveal.items */
  function listItems(o) {
    var raw = (o && (o.steps || o.items)) || [], out = [], i;
    for (i = 0; i < raw.length; i++) {
      var it = raw[i] || {};
      out.push({ l: it.l || it.t || "", s: it.s || "", tag: it.tag || "", c: it.c || "" });
    }
    return out;
  }
  function listHash(s) {
    var h = 2166136261, i;
    s = String(s);
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  /* the treatments a list may take; `cards` is the only one that draws a box */
  function listPool(n, full) {
    var p = ["plain", "stair", "focus"];
    if (n >= 4) p.push("twocol");
    if (n <= 4) { p.push("rail"); if (full) p.push("chain"); }
    p.push("cards", "plain", "stair");
    if (n >= 4) p.push("twocol");
    return p;
  }
  function listPick(seed, n, full) {
    var p = listPool(n, full);
    return p[listHash(seed) % p.length];
  }
  /* pick while avoiding the previous scene's look and, when the next scene is an authored
     vertical chain, the card look that scene is written for */
  function listPickAvoid(seed, n, full, a, b) {
    var all = listPool(n, full), p = [], i;
    for (i = 0; i < all.length; i++) if (all[i] !== a && all[i] !== b) p.push(all[i]);
    if (!p.length) p = all;
    return p[listHash(seed) % p.length];
  }
  /* the next treatment in the pool that is not `cur`, so neighbours never match */
  function listNext(cur, seed, n, full) {
    var p = listPool(n, full), k = p.indexOf(cur);
    if (k < 0) k = listHash(seed) % p.length;
    for (var j = 1; j <= p.length; j++) { var c2 = p[(k + j) % p.length]; if (c2 !== cur) return c2; }
    return cur;
  }
  function listTagW(c, items, max) {
    var w = 0, i;
    setFont(c, LIST_SUB, 850);
    for (i = 0; i < items.length; i++) if (items[i].tag) w = Math.max(w, Math.min(max, c.measureText(items[i].tag).width));
    return w ? w + 14 : 0;
  }
  /* the largest common title size whose tallest block still fits maxH. Subtitles sit on the
     18 px floor, so the size difference and the muted colour carry the hierarchy. */
  function listPlan(c, items, tw, maxH, tMax) {
    var i, t, tl, sl, out, need, ok, lf, sf, h, nl, ns;
    for (t = tMax || 24; t >= 18; t -= 2) {
      for (tl = 3; tl >= 1; tl--) {
        for (sl = 3; sl >= 1; sl--) {
          out = []; need = 0; ok = true;
          for (i = 0; i < items.length; i++) {
            /* never accept a size that would drop a word: count the real wrapped lines first */
            nl = wrap(c, items[i].l, tw, t, 850).length;
            ns = items[i].s ? wrap(c, items[i].s, tw, LIST_SUB, 650).length : 0;
            if (nl > tl || ns > sl) { ok = false; break; }
            lf = { size: t, lines: wrap(c, items[i].l, tw, t, 850) };
            sf = ns ? { size: LIST_SUB, lines: wrap(c, items[i].s, tw, LIST_SUB, 650) } : null;
            h = lf.lines.length * (lf.size + 5) + (sf ? 4 + sf.lines.length * (sf.size + 4) : 0);
            if (h > maxH) { ok = false; break; }
            if (h > need) need = h;
            out.push({ lf: lf, sf: sf, h: h });
          }
          if (ok) return { rows: out, need: need, size: t };
        }
      }
    }
    /* nothing fits: the smallest legal type, every word kept, height reported honestly */
    out = []; need = 0;
    for (i = 0; i < items.length; i++) {
      var ll = wrap(c, items[i].l, tw, 18, 850), ls = items[i].s ? wrap(c, items[i].s, tw, 18, 650) : [];
      h = ll.length * 23 + (ls.length ? 4 + ls.length * 22 : 0);
      out.push({ lf: { size: 18, lines: ll }, sf: ls.length ? { size: 18, lines: ls } : null, h: h });
      if (h > need) need = h;
    }
    return { rows: out, need: need, size: 18 };
  }
  /* On a narrow column a right-hand tag steals the room the title needs, so the tag drops
     under the subtitle instead. Returns the reserved width, whether it hangs below, and the
     extra height that costs. */
  function listTagPlan(c, items, wTot, max) {
    var tw = listTagW(c, items, max);
    if (tw && wTot - tw < 300) return { tagW: 0, below: true, extra: 22 };
    return { tagW: tw, below: false, extra: 0 };
  }
  function listRowH(row, it, tagBelow) { return row.h + ((it.tag && tagBelow) ? 22 : 0); }
  /* one row's text block: x = left edge of the column, cy = vertical centre, tw = title width,
     tagW = the width reserved to its right (0 = draw the tag under the subtitle instead) */
  function listDraw(c, row, it, x, cy, tw, col, tagW, tagBelow) {
    var lf = row.lf, sf = row.sf, j;
    var hh = listRowH(row, it, tagBelow), y = cy - hh / 2 + lf.size * .78;
    for (j = 0; j < lf.lines.length; j++) T(c, lf.lines[j], x, y + j * (lf.size + 5), lf.size, P.ink, 850, "left", tw);
    var yy = y + lf.lines.length * (lf.size + 5) + 4;
    if (sf) for (j = 0; j < sf.lines.length; j++) T(c, sf.lines[j], x, yy + j * (sf.size + 4), sf.size, P.muted, 650, "left", tw);
    if (!it.tag) return;
    if (tagBelow) T(c, it.tag, x, yy + (sf ? sf.lines.length * (sf.size + 4) : 0) + 9, LIST_SUB, col, 850, "left", tw);
    else if (tagW) T(c, it.tag, x + tw + tagW, y, LIST_SUB, col, 850, "right", tagW - 4);
  }

  /* 1. cards: the reference look. Number on the rail, generous padding, tag on the right,
     a chevron in the gap between cards. The only treatment that draws a box. */
  function listCards(c, R, p, items, o, active, seed) {
    var n = items.length, noteH = o.note ? 36 : 0;
    var gap = 12, avail = R.h - 10 - noteH;
    var rowH = Math.max(46, Math.min(124, (avail - gap * (n - 1)) / n));
    var totalH = rowH * n + gap * (n - 1);
    var top = R.y + 5 + Math.max(0, (avail - totalH) / 2);
    var railX = R.x + LIST_RAIL;
    var cardX = railX + LIST_R + 7, cardW = R.x + R.w - cardX - 2;
    var padL = 16, padR = 18, wTot = cardW - padL - padR;
    var tp = listTagPlan(c, items, wTot, LIST_TAG), tagW = tp.tagW;
    var plan = listPlan(c, items, wTot - tagW, rowH - 16 - tp.extra, 22);
    var style = seed % 3, rad = [10, 14, 18][style];
    var c0 = top + rowH / 2, c1 = top + (n - 1) * (rowH + gap) + rowH / 2;
    line(c, railX, c0, railX, c1, hexA(P.ink, .14), 3);
    line(c, railX, c0, railX, c0 + (c1 - c0) * Math.min(1, (active + .5) / n), P.accent, 3);
    items.forEach(function (it, i) {
      var y = top + i * (rowH + gap), cy = y + rowH / 2, t = stage(p, i, n), on = i === active;
      var col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        c.save(); c.translate((1 - t) * 14, 0);
        if (style === 0) box(c, cardX, y, cardW, rowH, hexA(col, on ? .17 : .07), on ? col : hexA(col, .3), rad);
        else if (style === 1) box(c, cardX, y, cardW, rowH, hexA(P.panel, .95), on ? col : hexA(P.ink, .12), rad);
        else {
          box(c, cardX, y, cardW, rowH, hexA(P.panel, .95), hexA(P.ink, on ? .2 : .09), rad);
          c.fillStyle = on ? col : hexA(col, .5); rr(c, cardX + 1, y + 9, 5, rowH - 18, 3); c.fill();
        }
        listDraw(c, plan.rows[i], it, cardX + padL, cy, wTot - tagW, col, tagW, tp.below);
        c.restore();
      });
      fade(c, t, function () { badge(c, railX, cy, LIST_R, col, i + 1, 16); });
      if (i < n - 1) fade(c, t, function () {
        var gy = y + rowH + gap / 2;
        line(c, railX - 5, gy - 5, railX, gy, hexA(P.ink, .55), 2);
        line(c, railX + 5, gy - 5, railX, gy, hexA(P.ink, .55), 2);
      });
    });
  }

  /* 2. plain: no box at all. Big numerals, hairline dividers, an accent tick on the live row. */
  function listPlain(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 34 : 0;
    var gap = 8, avail = R.h - 8 - noteH;
    var rowH = (avail - gap * (n - 1)) / n;
    var numX = R.x + 46, textX = R.x + 68;
    var wTot = R.x + R.w - textX - 10;
    var tp = listTagPlan(c, items, wTot, LIST_TAG), tagW = tp.tagW;
    var plan = listPlan(c, items, wTot - tagW, rowH - 14 - tp.extra, 24);
    items.forEach(function (it, i) {
      var y = R.y + 4 + i * (rowH + gap), cy = y + rowH / 2, t = staggered(p, i, n), on = i === active;
      var col = C(it.c || CYCLE5[i % 5]);
      if (i < n - 1) line(c, R.x + 4, y + rowH + gap / 2, R.x + R.w - 6, y + rowH + gap / 2, hexA(P.ink, .1), 1);
      fade(c, t, function () {
        c.save(); c.translate((1 - t) * 12, 0);
        if (on) { c.fillStyle = col; rr(c, R.x + 2, cy - 13, 4, 26, 2); c.fill(); }
        T(c, String(i + 1), numX, cy, Math.max(24, Math.min(42, rowH * .58)), on ? col : hexA(col, .42), 900, "right", 44);
        listDraw(c, plan.rows[i], it, textX, cy, wTot - tagW, col, tagW, tp.below);
        c.restore();
      });
    });
  }

  /* 3. stair: a stepped staircase. Each row is indented a little further, joined by a thin
     riser and a chevron, so the order is read from the shape rather than a box. */
  function listStair(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 34 : 0;
    var gap = 10, avail = R.h - 10 - noteH;
    var rowH = (avail - gap * (n - 1)) / n;
    var step = n > 1 ? Math.min(30, (R.w * .13) / (n - 1)) : 0;
    var wMin = R.x + R.w - (R.x + 6 + (n - 1) * step + 20) - 8;
    var tp = listTagPlan(c, items, wMin, LIST_TAG), tagW = tp.tagW;
    var plan = listPlan(c, items, wMin - tagW, rowH - 14 - tp.extra, 22);
    items.forEach(function (it, i) {
      var x = R.x + 6 + i * step, y = R.y + 5 + i * (rowH + gap), cy = y + rowH / 2;
      var t = staggered(p, i, n), on = i === active, col = C(it.c || CYCLE5[i % 5]);
      var textX = x + 20, wTot = R.x + R.w - textX - 8;
      fade(c, t, function () {
        c.save(); c.translate((1 - t) * 12, 0);
        c.fillStyle = on ? col : hexA(col, .45);
        rr(c, x, cy - rowH / 2 + 7, 4, rowH - 14, 2); c.fill();
        listDraw(c, plan.rows[i], it, textX, cy, wTot - tagW, col, tagW, tp.below);
        c.restore();
      });
      if (i < n - 1) fade(c, t, function () {
        var ry = y + rowH + gap / 2, nx = x + step;
        line(c, x + 2, y + rowH + 1, x + 2, ry, hexA(P.ink, .18), 2);
        line(c, x + 2, ry, nx + 2, ry, hexA(P.ink, .18), 2);
        line(c, nx - 3, ry - 5, nx + 2, ry, hexA(P.ink, .45), 2);
        line(c, nx + 7, ry - 5, nx + 2, ry, hexA(P.ink, .45), 2);
      });
    });
  }

  /* 4. twocol: a two-column compare, read left to right, split by a dashed rule. */
  function listTwoCol(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 34 : 0;
    var rows = Math.ceil(n / 2), gap = 10, avail = R.h - 10 - noteH;
    var rowH = (avail - gap * (rows - 1)) / rows;
    var colW = (R.w - 56) / 2, wTot = colW - 50;
    var tp = listTagPlan(c, items, wTot, LIST_TAG), tagW = tp.tagW;
    var plan = listPlan(c, items, wTot - tagW, rowH - 14 - tp.extra, 22);
    var divX = R.x + colW + 28;
    line(c, divX, R.y + 8, divX, R.y + R.h - 8 - noteH, hexA(P.ink, .14), 2, [8, 7]);
    items.forEach(function (it, i) {
      var x = R.x + (i % 2) * (colW + 56), rw = Math.floor(i / 2);
      var y = R.y + 5 + rw * (rowH + gap), cy = y + rowH / 2;
      var t = staggered(p, i, n), on = i === active, col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 12);
        badge(c, x + 16, cy, 15, col, i + 1, 16);
        listDraw(c, plan.rows[i], it, x + 48, cy, wTot - tagW, col, tagW, tp.below);
        c.restore();
      });
    });
  }

  /* 5. rail: a horizontal timeline. One rail, the numbers on it, the text hanging below. */
  function listRail(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 30 : 0;
    var gap = 18, colW = (R.w - gap * (n - 1)) / n;
    var tw = colW - 12, avail = R.h - 8 - noteH;
    var plan = listPlan(c, items, tw, avail - 78, 22);
    var off = Math.max(0, (avail - (78 + plan.need)) / 2);
    var railY = R.y + 30 + off, textTop = railY + 26;
    var cx0 = R.x + colW / 2, cxN = R.x + colW / 2 + (n - 1) * (colW + gap);
    line(c, cx0, railY, cxN, railY, hexA(P.ink, .16), 3);
    line(c, cx0, railY, cx0 + (cxN - cx0) * Math.min(1, (active + .5) / n), railY, P.accent, 3);
    items.forEach(function (it, i) {
      var cx = R.x + colW / 2 + i * (colW + gap), t = staggered(p, i, n), on = i === active;
      var col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 12);
        if (on) dot(c, cx, railY, 20, hexA(col, .2));
        badge(c, cx, railY, 16, col, i + 1, 16);
        listDraw(c, plan.rows[i], it, cx - colW / 2 + 5, textTop + listRowH(plan.rows[i], it, true) / 2, tw, col, 0, true);
        c.restore();
      });
    });
  }

  /* 6. chain: arrows and flow with no boxes: numbered chips, an arrow into the next one. */
  function listChain(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 30 : 0;
    var gap = 46, colW = (R.w - gap * (n - 1)) / n;
    var tw = colW - 12, avail = R.h - 8 - noteH;
    var plan = listPlan(c, items, tw, avail - 92, 22);
    var off = Math.max(0, (avail - (92 + plan.need)) / 2);
    var chipY = R.y + 36 + off, textTop = chipY + 34;
    items.forEach(function (it, i) {
      var cx = R.x + colW / 2 + i * (colW + gap), t = staggered(p, i, n), on = i === active;
      var col = C(it.c || CYCLE5[i % 5]);
      if (i < n - 1) fade(c, t, function () {
        arrow(c, cx + 26, chipY, cx + colW / 2 + gap - 22, chipY, hexA(P.ink, .45), 3);
      });
      fade(c, t, function () {
        c.save(); c.translate(0, (1 - t) * 12);
        box(c, cx - 21, chipY - 21, 42, 42, on ? col : hexA(P.panel, .95), on ? col : hexA(col, .55), 11, true);
        T(c, String(i + 1), cx, chipY + 1, 18, on ? DARK : col, 900, "center");
        listDraw(c, plan.rows[i], it, cx - colW / 2 + 5, textTop + listRowH(plan.rows[i], it, true) / 2, tw, col, 0, true);
        c.restore();
      });
    });
  }

  /* 7. focus: a big-number highlight with the rest small. Row centres are fixed, so the live
     row only changes size: nothing moves, nothing replays. */
  function listFocus(c, R, p, items, o, active) {
    var n = items.length, noteH = o.note ? 34 : 0;
    var gap = 8, avail = R.h - 8 - noteH;
    var rowH = (avail - gap * (n - 1)) / n;
    var numX = R.x + 46, textX = R.x + 70;
    var wTot = R.x + R.w - textX - 10;
    var tp = listTagPlan(c, items, wTot, 140), tagW = tp.tagW;
    var small = listPlan(c, items, wTot - tagW, rowH - 10 - tp.extra, 22);
    var big = listPlan(c, [items[active]], wTot - tagW, rowH - 10 - tp.extra, 28);
    items.forEach(function (it, i) {
      var y = R.y + 4 + i * (rowH + gap), cy = y + rowH / 2, t = staggered(p, i, n), on = i === active;
      var col = C(it.c || CYCLE5[i % 5]);
      fade(c, t, function () {
        var ns = on ? Math.max(26, Math.min(58, rowH * .5)) : 24;
        T(c, String(i + 1), numX, cy, ns, on ? col : hexA(col, .38), 900, "right", 46);
        listDraw(c, on ? big.rows[0] : small.rows[i], it, textX, cy, wTot - tagW, col, tagW, tp.below);
      });
    });
  }

  /* Safety net for content no scene has ever carried: if six long items still do not fit a
     single column at the 18px floor, the rows would have to overlap to be drawn at all. Plain
     is the widest column of the seven, so "plain does not fit" means none of them do, and the
     two-column treatment halves the row count and does. Never fires on the real 200 scenes. */
  function listSingleOverflows(c, items, o, R, n) {
    var noteH = o.note ? 34 : 0, gap = 8, avail = R.h - 8 - noteH;
    var rowH = (avail - gap * (n - 1)) / n;
    var wTot = R.x + R.w - (R.x + 68) - 10;
    var tp = listTagPlan(c, items, wTot, LIST_TAG);
    var room = rowH - 14 - tp.extra;
    return listPlan(c, items, wTot - tp.tagW, room, 24).need > room + .5;
  }
  /* the dispatcher: one list, one treatment, chosen once and never re-animated */
  function listScene(c, R, p, items, o, layout, seed) {
    var n = items.length;
    if (!n) return;
    var active = Math.min(n - 1, Math.floor(p * (n + .35)));
    var v = layout || listPick(n + ":" + Math.round(R.w), n, R.w > 1000);
    if (v === "twocol" && n < 4) v = "plain";
    if ((v === "rail" || v === "chain") && n > 4) v = "plain";
    if (v !== "twocol" && n >= 4 && listSingleOverflows(c, items, o, R, n)) v = "twocol";
    if (v === "cards") listCards(c, R, p, items, o, active, seed == null ? listHash(v + ":" + n) : seed);
    else if (v === "stair") listStair(c, R, p, items, o, active);
    else if (v === "twocol") listTwoCol(c, R, p, items, o, active);
    else if (v === "rail") listRail(c, R, p, items, o, active);
    else if (v === "chain") listChain(c, R, p, items, o, active);
    else if (v === "focus") listFocus(c, R, p, items, o, active);
    else listPlain(c, R, p, items, o, active);
    if (o.note) noteText(c, o.note, R.x + R.w / 2, R.y + R.h - 14, R.w - 20, P.warn);
  }
  /* One treatment per list scene, fixed for the life of the video: a stable hash of the scene id,
     then rotated away from the previous list scene so neighbours never match. Authored vertical
     chains keep the card look the scene was written for. */
  function listLayoutsFor(videoId, scenes, vis) {
    var out = [], info = [], prev = "", i, q, pick;
    /* pass 1: what each scene needs (item count, frame width, whether the author wrote it vertical) */
    for (i = 0; i < scenes.length; i++) {
      var key = videoId + ":" + i, spec = SPECS[key] || autoSpec(scenes[i]);
      var ov = vis && vis.scenes ? vis.scenes[String(i)] : null;
      if (ov && ov.spec) spec = ov.spec;
      var full = (ov && ov.layout) ? ov.layout === "full"
        : (ov && ov.spec) ? fullWidth(spec)
        : (!SPECS[key] || !!spec.cols || !!spec.recap || !!spec.evalr || !!spec.steps);
      var fo = spec.flow || spec.reveal, n = fo ? listItems(fo).length : 0;
      info.push(fo && n ? { n: n, full: full, forced: !!(spec.flow && spec.flow.vertical), seed: key } : null);
    }
    /* pass 2: assign, one look per scene, never the same as the scene before it */
    for (i = 0; i < info.length; i++) {
      q = info[i];
      if (!q) { out.push(""); continue; }   /* a non-list scene in between does not license a repeat */
      pick = q.forced ? "cards"
        : listPickAvoid(q.seed, q.n, q.full, prev, (info[i + 1] && info[i + 1].forced) ? "cards" : "");
      if (pick === prev) pick = listNext(pick, q.seed, q.n, q.full);
      out.push(pick); prev = pick;
    }
    /* repair: two neighbouring list scenes never share a look. An authored card chain keeps
       its boxes and its neighbour moves instead; a hash pick rotates away on its own. */
    for (var pass = 0; pass < 4; pass++) {
      var moved = false;
      for (i = 1; i < out.length; i++) {
        if (!out[i] || !out[i - 1] || out[i] !== out[i - 1]) continue;
        if (info[i].forced && !info[i - 1].forced) {
          out[i - 1] = listPickAvoid(info[i - 1].seed, info[i - 1].n, info[i - 1].full, out[i - 2] || "", "cards");
          moved = true; i--; continue;
        }
        out[i] = listNext(out[i], info[i].seed, info[i].n, info[i].full);
        moved = true; i = Math.max(0, i - 1);
      }
      if (!moved) break;
    }
    return out;
  }
  function dFlow(c, R, p, o, layout, seed) { listScene(c, R, p, listItems(o), o, layout, seed); }
  function dReveal(c, R, p, o, layout, seed) { listScene(c, R, p, listItems(o), o, layout, seed); }

  /* ================================================================ scene specs
     Concept diagrams keyed "VIDEO_ID:sceneIndex", with the numbers from each scene's script (ported from the workspace player). */
  var TEACH = {
    "VID_U1_01:1": { choice: { from: "One batch of resin", chosen: ["Custom deck", "£480"], forgone: ["Tail-pads", "£180"], note: "Opportunity cost = £180 (the forgone option)" } },
    "VID_U1_01:2": { hub: { center: "Factors of production", items: [{ l: "Land", s: "natural resources", i: "field", c: "good" }, { l: "Labour", s: "human effort", i: "person", c: "accent" }, { l: "Capital", s: "man-made resources", i: "factory", c: "warn" }, { l: "Enterprise", s: "risk-taking organiser", i: "bulb", c: "accent2" }] } },
    "VID_U1_01:4": { wf: { steps: [{ l: "Selling price", v: 480, t: "total", c: "accent" }, { l: "Bought-in materials", v: 170, t: "down", c: "bad" }, { l: "Added value", t: "total", c: "good" }], fmt: function (v) { return "£" + v; } } },
    "VID_U1_02:0": { chain: { items: [{ l: "Primary", s: "extract resources", i: "field", c: "good" }, { l: "Secondary", s: "make goods", i: "factory", c: "warn" }, { l: "Tertiary", s: "provide services", i: "shop", c: "accent" }] } },
    "VID_U1_02:1": { chain: { hl: 0, items: [{ l: "Primary: Bramblefield Farms", s: "raw milk", i: "field", c: "good", tag: "farming, mining, forestry" }, { l: "Secondary", s: "manufacturing", i: "factory", c: "warn" }, { l: "Tertiary", s: "services", i: "shop", c: "accent" }] } },
    "VID_U1_02:2": { chain: { hl: 1, items: [{ l: "Primary", s: "raw milk", i: "field", c: "good" }, { l: "Secondary: Meadowline Dairy", s: "milk to cheese, yoghurt", i: "factory", c: "warn", tag: "goods are tangible" }, { l: "Tertiary", s: "services", i: "shop", c: "accent" }] } },
    "VID_U1_02:3": { chain: { hl: 2, items: [{ l: "Primary", s: "raw milk", i: "field", c: "good" }, { l: "Secondary", s: "cheese made", i: "factory", c: "warn" }, { l: "Tertiary: Harbourmart", s: "retail, banking, transport", i: "shop", c: "accent", tag: "services are intangible" }] } },
    "VID_U1_02:4": { chain: { note: "Value is added at every stage: £2.00, £3.20, £4.50", items: [{ l: "Farm milk", i: "field", c: "good", price: "£2.00" }, { l: "Dairy sells cheese", i: "factory", c: "warn", price: "£3.20", add: "+£1.20" }, { l: "Shop sells", i: "shop", c: "accent", price: "£4.50", add: "+£1.30" }] } },
    "VID_U1_04:1": { liab: { biz: "Sole trader business", owners: 1, ownerLabel: "The owner", wall: false, result: "Unlimited liability: debts can reach the owner's savings" } },
    "VID_U1_04:2": { liab: { biz: "Partnership", owners: 2, ownerLabel: "Partner", wall: false, result: "Partners share skills, profit and unlimited liability" } },
    "VID_U1_04:3": { liab: { biz: "Private limited company (Ltd)", owners: 2, ownerLabel: "Shareholder", wall: true, result: "Limited liability: shareholders risk only their investment" } },
    "VID_U1_04:4": { liab: { biz: "Public limited company (Plc)", owners: 3, ownerLabel: "Shareholder", wall: true, result: "Shares sold to the public; liability is limited" } },
    "VID_U1_05:2": { hub: { center: "Internal stakeholders", cc: "accent", items: [{ l: "Owners", s: "want profit", i: "coinF", c: "warn" }, { l: "Managers", s: "want growth", i: "bulb", c: "accent" }, { l: "Employees", s: "want pay, security", i: "person", c: "good" }] } },
    "VID_U1_05:3": { hub: { center: "External stakeholders", cc: "accent2", items: [{ l: "Customers", s: "quality, price", i: "cart", c: "good" }, { l: "Suppliers", s: "prompt payment", i: "truckF", c: "warn" }, { l: "Government", s: "tax, laws", i: "shield", c: "accent" }, { l: "Community", s: "jobs, environment", i: "people", c: "accent2" }, { l: "Lenders", s: "repayment", i: "coinF", c: "bad" }] } },
    "VID_U1_03:5": { chain: { note: "Horizontal integration: same stage, bigger market share", items: [{ l: "Firm A", s: "retailer", i: "shop", c: "accent" }, { l: "Firm B", s: "retailer", i: "shop", c: "warn" }, { l: "Merged firm", s: "larger market share", i: "shop", c: "good" }] } },
    "VID_U1_03:6": { chain: { note: "Vertical integration: join a different stage of the chain", items: [{ l: "Supplier", s: "backward", i: "field", c: "good" }, { l: "Manufacturer", s: "your firm", i: "factory", c: "warn" }, { l: "Retailer", s: "forward", i: "shop", c: "accent" }] } },
    "VID_U2_01:1": { pyr: { levels: [{ l: "Physiological", s: "pay and rest", c: "bad" }, { l: "Safety", s: "contract, safe machines", c: "warn" }, { l: "Social", s: "team and belonging", c: "good" }, { l: "Esteem", s: "praise and status", c: "accent" }, { l: "Self-actualisation", s: "skill growth", c: "accent2" }] } },
    "VID_U2_01:3": { see: { a0: 0.0, a1: -0.2, l: { t: "Hygiene", s: "pay, conditions, security", s2: "stop dissatisfaction", c: "warn" }, r: { t: "Motivators", s: "achievement, responsibility", s2: "recognition: adds motivation", c: "good" } } },
    "VID_U2_02:1": { org: true },
    "VID_U2_02:2": { span: true },
    "VID_U2_03:1": { funnel: { stages: [{ l: "Job analysis" }, { l: "Job description" }, { l: "Person specification" }, { l: "Advertise" }, { l: "Applications", n: "48" }, { l: "Shortlist", n: "4" }, { l: "Interview" }, { l: "Offer", n: "1 hire" }] } },
    "VID_U2_04:1": { loop: { barrier: 1, barrierLabel: "Barrier: noise, jargon, overload", nodes: [{ l: "Sender encodes", i: "person", c: "accent" }, { l: "Message via channel", i: "bars", c: "warn" }, { l: "Receiver decodes", i: "person", c: "good" }, { l: "Feedback", i: "bulb", c: "accent2" }] } },
    "VID_U2_04:4": { loop: { barrier: 1, barrierLabel: "Barriers break the loop", nodes: [{ l: "Sender", i: "person", c: "accent" }, { l: "Message", i: "bars", c: "warn" }, { l: "Receiver", i: "person", c: "good" }, { l: "Feedback", i: "bulb", c: "accent2" }] } },
    "VID_U3_01:2": { donut: { share: 0.2, sub: "market share", a: "Verdant Crunch £1.6m", b: "Total market £8m" } },
    "VID_U3_01:4": { hub: { center: "Segmenting a market", items: [{ l: "Age", i: "people", c: "accent" }, { l: "Gender", i: "person", c: "accent2" }, { l: "Income", i: "coinF", c: "warn" }, { l: "Location", i: "pin", c: "good" }, { l: "Lifestyle", i: "star", c: "bad" }] } },
    "VID_U3_03:0": { hub: { center: "The marketing mix", items: [{ l: "Product", s: "design, brand, packaging", i: "bulb", c: "accent" }, { l: "Price", s: "what customers pay", i: "coinF", c: "warn" }, { l: "Place", s: "distribution", i: "truckF", c: "good" }, { l: "Promotion", s: "advertising, offers", i: "star", c: "accent2" }] } },
    "VID_U3_04:2": { hub: { center: "The four Ps", items: [{ l: "Product", i: "bulb", c: "accent" }, { l: "Price", i: "coinF", c: "warn" }, { l: "Place", i: "truckF", c: "good" }, { l: "Promotion", i: "star", c: "accent2" }] } },
    "VID_U3_03:2": { curve: { yl: "Sales (units)", xl: "Time", bands: [{ x0: 0, x1: .22, l: "Introduction", c: "accent" }, { x0: .22, x1: .5, l: "Growth", c: "good" }, { x0: .5, x1: .76, l: "Maturity", c: "warn" }, { x0: .76, x1: 1, l: "Decline", c: "bad" }], curves: [{ c: "accent", f: function (u) { return .95 * Math.exp(-Math.pow((u - .58) / .27, 2)) + .03; } }], marks: [{ x: .1, y: .1, l: "2k", c: "accent", at: .4, dy: -18 }, { x: .38, y: .6, l: "9k", c: "good", at: .5, dy: -18 }, { x: .6, y: .95, l: "14k", c: "warn", at: .6, dy: -18 }, { x: .88, y: .38, l: "6k", c: "bad", at: .7, dy: -18 }] } },
    "VID_U3_03:3": { curve: { yl: "Sales (units)", xl: "Time", bands: [{ x0: 0, x1: .22, l: "Introduction", c: "accent" }, { x0: .22, x1: .5, l: "Growth", c: "good" }, { x0: .5, x1: .76, l: "Maturity", c: "warn" }, { x0: .76, x1: 1, l: "Decline", c: "bad" }], curves: [{ c: "muted", dash: 1, f: function (u) { return .95 * Math.exp(-Math.pow((u - .58) / .27, 2)) + .03; }, l: "without action", lx: .92, ly: 22 }, { c: "good", delay: .4, f: function (u) { var b = .95 * Math.exp(-Math.pow((u - .58) / .27, 2)) + .03; return u < .66 ? b : Math.max(b, Math.min(.9, b + .45 * ease((u - .66) / .1))); }, l: "with extension strategy", lx: .86, ly: -20 }] } },
    "VID_U3_03:5": { curve: { yl: "Price", xl: "Time after launch", bands: [{ x0: 0, x1: .5, l: "Launch", c: "accent" }, { x0: .5, x1: 1, l: "Later", c: "good" }], curves: [{ c: "accent", f: function (u) { return .22 + .25 * u; }, l: "Penetration: low start, share", lx: .7, ly: 22 }, { c: "warn", delay: .3, f: function (u) { return .88 - .38 * ease(u * 1.1); }, l: "Skimming: high start", lx: .3, ly: -20 }] } },
    "VID_U4_02:1": { wf: { steps: [{ l: "Fixed cost", v: 2000, t: "up", c: "muted" }, { l: "Variable: 1,000 x £2", v: 2000, t: "up", c: "warn" }, { l: "Total cost", t: "total", c: "accent" }] } },
    "VID_U4_02:2": { curve: { yl: "Average cost per unit", xl: "Output (scale of production)", bands: [{ x0: 0, x1: .5, l: "Economies of scale", c: "good" }, { x0: .5, x1: 1, l: "Diseconomies of scale", c: "bad" }], curves: [{ c: "accent", f: function (u) { return .2 + 2.2 * Math.pow(u - .5, 2); } }], marks: [{ x: .5, y: .2, l: "lowest average cost", c: "accent", at: .7, dy: 26 }] } },
    "VID_U4_02:3": { wf: { steps: [{ l: "Variable cost", v: 2, t: "up", c: "warn" }, { l: "Contribution", v: 4, t: "up", c: "good" }, { l: "Selling price", t: "total", c: "accent" }], fmt: function (v) { return "£" + v; } } },
    "VID_U4_02:4": { be: { fc: 2000, vc: 2, pr: 6, maxQ: 1000, maxV: 6000, cur: "£", unit: "loaves", xlabel: "Loaves sold (output)" } },
    "VID_U4_02:5": { be: { fc: 2000, vc: 2, pr: 6, maxQ: 1000, maxV: 6000, cur: "£", unit: "loaves", xlabel: "Loaves sold (output)", static: true, profit: true } },
    "VID_U4_02:6": { be: { fc: 2000, vc: 2, pr: 6, maxQ: 1000, maxV: 6000, cur: "£", unit: "loaves", xlabel: "Loaves sold (output)", static: true, mos: true, actualQ: 700 } },
    "VID_U4_0403:2": { be: { fc: 24000, vc: 9, pr: 15, maxQ: 8000, maxV: 120000, cur: "£", unit: "bottles", xlabel: "Output (bottles)", zones: false } },
    "VID_U4_0403:4": { be: { fc: 24000, vc: 9, pr: 15, maxQ: 8000, maxV: 120000, cur: "£", unit: "bottles", xlabel: "Output (bottles)", static: true, zones: true, zoneLabels: true } },
    "VID_U4_0403:5": { be: { fc: 24000, vc: 9, pr: 15, maxQ: 8000, maxV: 120000, cur: "£", unit: "bottles", xlabel: "Output (bottles)", static: true, mos: true, actualQ: 5500 } },
    "VID_U4_0403:7": { bemoves: { fc: 24000, vc: 9, pr: 15, cur: "£", unit: "bottles" } },
    "VID_U4_04:0": { map: { note: "Which site minimises total annual cost?" } },
    "VID_U4_04:2": { map: { note: "Qualitative: skills, reputation, quality of life" } },
    "VID_U4_04:3": { wf: { max: 520000, steps: [{ l: "Labour", v: 300000, t: "up", c: "accent" }, { l: "Transport", v: 80000, t: "up", c: "warn" }, { l: "Materials", v: 40000, t: "up", c: "accent2" }, { l: "Utilities", v: 60000, t: "up", c: "good" }, { l: "Incentive", v: 30000, t: "down", c: "bad" }, { l: "Site A total", t: "total", c: "accent" }] } },
    "VID_U4_04:4": { wf: { max: 520000, ref: { v: 450000, l: "Site A: £450,000" }, steps: [{ l: "Labour", v: 360000, t: "up", c: "accent" }, { l: "Transport", v: 20000, t: "up", c: "warn" }, { l: "Materials", v: 70000, t: "up", c: "accent2" }, { l: "Utilities", v: 50000, t: "up", c: "good" }, { l: "Site B total", t: "total", c: "accent" }] } },
    "VID_U4_04:5": { wf: { max: 560000, ref: { v: 500000, l: "Site B: £500,000" }, steps: [{ l: "Labour", v: 300000, t: "up", c: "accent" }, { l: "Transport now 140k", v: 140000, t: "up", c: "bad" }, { l: "Materials", v: 40000, t: "up", c: "accent2" }, { l: "Utilities", v: 60000, t: "up", c: "good" }, { l: "Incentive", v: 30000, t: "down", c: "muted" }, { l: "Site A now", t: "total", c: "accent" }] } },
    "VID_U5_02:2": { signed: { vals: [{ l: "Month 1", v: 16000 }, { l: "Month 2", v: 11000 }], note: "Closing cash balance each month" } },
    "VID_U5_02:3": { signed: { vals: [{ l: "Month 1", v: 16000 }, { l: "Month 2", v: 11000 }, { l: "Month 3", v: 1000 }, { l: "Month 4", v: -4000 }], note: "Month 4 goes negative: a cash shortfall" } },
    "VID_U5_03:1": { wf: { steps: [{ l: "Revenue", v: 120000, t: "total", c: "accent" }, { l: "Cost of sales", v: 45000, t: "down", c: "bad" }, { l: "Gross profit", t: "total", c: "good" }] } },
    "VID_U5_03:2": { wf: { steps: [{ l: "Gross profit", v: 75000, t: "total", c: "good" }, { l: "Expenses", v: 38000, t: "down", c: "bad" }, { l: "Profit", t: "total", c: "accent" }] } },
    "VID_U5_03:3": { wf: { steps: [{ l: "Profit", v: 37000, t: "total", c: "accent" }, { l: "Tax", v: 7000, t: "down", c: "bad" }, { l: "Dividends", v: 10000, t: "down", c: "warn" }, { l: "Retained profit", t: "total", c: "good" }] } },
    "VID_U5_04:1": { bal: { lt: "Assets", rt: "Liabilities + equity", left: [{ l: "Non-current", v: 180000, c: "accent" }, { l: "Current", v: 50000, c: "good" }], right: [], tilt0: -0.16, tiltEnd: -0.16, scale: 230000, note: "Total assets £230,000" } },
    "VID_U5_04:2": { bal: { lt: "Assets £230k", rt: "Liabilities £110k", left: [{ l: "Non-current", v: 180000, c: "accent" }, { l: "Current", v: 50000, c: "good" }], right: [{ l: "Non-current liab.", v: 70000, c: "warn" }, { l: "Current liab.", v: 40000, c: "bad" }], tilt0: -0.16, tiltEnd: -0.12, scale: 230000, note: "Gap of £120,000: equity still to be added" } },
    "VID_U5_04:3": { bal: { lt: "Total assets £230k", rt: "Liabilities + equity £230k", left: [{ l: "Non-current", v: 180000, c: "accent" }, { l: "Current", v: 50000, c: "good" }], right: [{ l: "Non-current liab.", v: 70000, c: "warn" }, { l: "Current liab.", v: 40000, c: "bad" }, { l: "Equity", v: 120000, c: "accent2" }], tilt0: -0.12, tiltEnd: 0, scale: 230000, note: "Balanced: assets = liabilities + equity" } },
    "VID_U6_01:1": { curve: { yl: "Output (GDP)", xl: "Time", bands: [{ x0: 0, x1: .25, l: "Growth", c: "good" }, { x0: .25, x1: .5, l: "Boom", c: "warn" }, { x0: .5, x1: .75, l: "Recession", c: "bad" }, { x0: .75, x1: 1, l: "Slump", c: "accent2" }], curves: [{ c: "muted", dash: 1, f: function () { return .5; }, l: "trend", lx: .05, ly: -14 }, { c: "accent", f: function (u) { return .5 + .36 * Math.sin(u * 6.283 - .8); } }] } },
    "VID_U6_02:1": { wf: { steps: [{ l: "Private cost: treatment", v: 150000, t: "up", c: "accent" }, { l: "External cost: harm to town", v: 400000, t: "up", c: "bad" }, { l: "Social cost", t: "total", c: "accent2" }] } },
    "VID_U6_02:3": { pillars: { roof: "SUSTAINABLE DEVELOPMENT", items: [{ l: "Economic", s: "profit", i: "coin", c: "warn" }, { l: "Social", s: "fairness", i: "people", c: "accent" }, { l: "Environmental", s: "care", i: "field", c: "good" }] } },
    "VID_U6_03:3": { fx: { a: "$400", b: "300 pounds", rate: "$1 = 0.75 pounds", rate2: "pounds to dollars: divide by 0.75", note: "$400 x 0.75 = 300 pounds   |   300 / 0.75 = $400" } },
    "VID_U6_03:4": { fx: { a: "$500 export", b: "240 pound import", rate: "$1 = 0.60 pounds", rate2: "the dollar depreciates", note: "Weaker dollar: exports cheaper abroad, imports dearer at home", nc: "warn" } },
    "VID_U6_03:5": { gate: { mode: "tariff", trucks: 5, l1: "Tariff = 10% of $400 = $40 tax", l2: "Landed cost $440 (330 pounds at 0.75)" } },
    "VID_U6_03:6": { gate: { mode: "quota", trucks: 6, pass: 4, l1: "Quota: 12,000 wanted, only 8,000 allowed in", l2: "4,000 unit gap pushes the price up to 330 pounds" } }
  };
  var TEACH2 = {
    "VID_U1_01:3": { chain: { note: "Output rises from 4 to 10 decks a week", items: [{ l: "Shape", i: "tools", c: "accent" }, { l: "Resin", i: "factory", c: "warn" }, { l: "Sand", i: "gearF", c: "good" }, { l: "Pack", i: "cartF", c: "accent2" }] } },
    "VID_U1_01:5": { pairs: { la: "Before", lb: "After", pairs: [{ l: "Added value per deck", a: 310, b: 360, pre: "£" }] } },
    "VID_U1_01:7": wfBars([{ l: "Price", v: 520, t: "total", c: "accent" }, { l: "Bought-in materials", v: 200, t: "down", c: "bad" }, { l: "Added value", t: "total", c: "good" }], function (v) { return "£" + v; }),
    "VID_U1_01:0": { cols: [{ h: "Need", b: "Essential for survival", i: "shieldF" }, { h: "Want", b: "Not essential for survival", i: "bulbF" }, { h: "Scarcity", b: "Unlimited wants, scarce resources", i: "scale" }] },
    "VID_U1_02:5": { curve: { yl: "Share of jobs", xl: "Time", bands: [{ x0: 0, x1: .4, l: "Industrialisation", c: "warn" }, { x0: .4, x1: 1, l: "De-industrialisation", c: "accent2" }], curves: [{ c: "good", f: function (u) { return .55 - .4 * ease(u * 1.2); }, l: "Primary", lx: .9, ly: 20 }, { c: "warn", delay: .3, f: function (u) { return .15 + .32 * Math.sin(Math.min(1, u * 1.2) * 3.0); }, l: "Secondary", lx: .5, ly: -22 }, { c: "accent", delay: .5, f: function (u) { return .2 + .5 * ease(u); }, l: "Tertiary (services)", lx: .88, ly: -20 }] } },
    "VID_U1_03:2": { hub: { center: "Business size", items: [{ l: "Employees", s: "number of staff", i: "people", c: "accent" }, { l: "Output / sales", s: "value or volume", i: "chartF", c: "good" }, { l: "Capital employed", s: "money invested", i: "coinF", c: "warn" }] } },
    "VID_U1_03:3": { pairs: { la: "Launch", lb: "Later", pairs: [{ l: "Staff", a: 40, b: 120 }, { l: "Sales", a: 1.2, b: 3.8, pre: "£", suf: "m" }, { l: "Capital employed", a: 0.4, b: 1.1, pre: "£", suf: "m" }] } },
    "VID_U1_04:0": { hub: { center: "Business forms", items: [{ l: "Sole trader", i: "person", c: "accent" }, { l: "Partnership", i: "people", c: "warn" }, { l: "Private Ltd", i: "shop", c: "good" }, { l: "Public Plc", i: "bankF", c: "accent2" }, { l: "Franchise", i: "cartF", c: "bad" }, { l: "Joint venture", i: "globeF", c: "accent" }, { l: "Public corporation", i: "factory", c: "warn" }] } },
    "VID_U1_05:0": { hub: { center: "Objectives", items: [{ l: "Survival", i: "shieldF", c: "accent" }, { l: "Profit", i: "coinF", c: "warn" }, { l: "Growth", i: "chartF", c: "good" }, { l: "Market share", i: "globeF", c: "accent2" }, { l: "CSR", i: "people", c: "bad" }] } },
    "VID_U1_05:1": { smart: [{ k: "S", h: "Specific", t: "patient meal rating" }, { k: "M", h: "Measurable", t: "70% to 85%" }, { k: "A", h: "Achievable", t: "train the team, two menus" }, { k: "T", h: "Time-bound", t: "twelve months" }] },
    "VID_U1_05:5": { chain: { note: "Objectives change as the firm matures", items: [{ l: "Start: survival", i: "shieldF", c: "accent" }, { l: "Next: growth", i: "chartF", c: "good" }, { l: "Later: market share", i: "globeF", c: "warn" }] } },
    "VID_U2_01:0": wfBars([{ l: "Target tops per day", v: 200, t: "total", c: "accent" }, { l: "Missing (absence 12%)", v: 40, t: "down", c: "bad" }, { l: "Actual tops per day", t: "total", c: "good" }], function (v) { return String(v); }),
    "VID_U2_01:2": { chain: { note: "160 tops x £0.40 = £64 a day", items: [{ l: "Time the seam", i: "clock", c: "accent" }, { l: "Standard: 20 tops/hour", i: "chartF", c: "warn" }, { l: "Piece rate £0.40", i: "coinF", c: "good" }, { l: "160 tops = £64", i: "cartF", c: "accent2" }] } },
    "VID_U2_01:5": { chain: { items: [{ l: "Because: repetitive seams", i: "gearF", c: "bad" }, { l: "Therefore: rotation and recognition", i: "people", c: "warn" }, { l: "So: higher effort and output", i: "chartF", c: "good" }] } },
    "VID_U2_01:6": { pairs: { la: "Before", lb: "After trial", pairs: [{ l: "Output (tops)", a: 160, b: 215 }, { l: "Absence", a: 12, b: 7, suf: "%" }, { l: "Waste", a: 8, b: 4, suf: "%" }] } },
    "VID_U2_02:0": { org: true },
    "VID_U2_02:3": { chain: { note: "Responsibility stays with the manager", items: [{ l: "Plan", i: "doc", c: "accent" }, { l: "Organise", i: "people", c: "good" }, { l: "Coordinate", i: "gearF", c: "warn" }, { l: "Command", i: "bulbF", c: "accent2" }, { l: "Control", i: "shieldF", c: "bad" }] } },
    "VID_U2_02:4": { pairs: { la: "Before", lb: "After", pairs: [{ l: "Staff", a: 40, b: 32 }] } },
    "VID_U2_02:6": { pairs: { la: "Before union", lb: "After agreement", pairs: [{ l: "Hourly pay", a: 12.0, b: 12.6, pre: "£" }] } },
    "VID_U2_02:8": { pairs: { la: "Start of year", lb: "End of year", pairs: [{ l: "Approval days", a: 6, b: 1 }, { l: "Staff", a: 40, b: 32 }, { l: "Daily consignments", a: 120, b: 134 }] } },
    "VID_U2_03:2": { pairs: { la: "Internal hire", lb: "External hire", pairs: [{ l: "Days to fill", a: 12, b: 35 }, { l: "Training cost", a: 600, b: 2400, pre: "£" }] } },
    "VID_U2_03:3": { funnel: { stages: [{ l: "48 CVs received", n: "48" }, { l: "Shortlisted", n: "12" }, { l: "References and tests", n: "" }, { l: "Interviews", n: "4" }, { l: "Offer matched to person spec", n: "1" }] } },
    "VID_U2_03:5": wfBars([{ l: "Induction", v: 200, t: "total", c: "accent" }, { l: "On-the-job", v: 600, t: "total", c: "warn" }, { l: "Off-the-job", v: 2400, t: "total", c: "bad" }], usd),
    "VID_U2_03:6": { pairs: { la: "External route", lb: "Internal route (Priya)", pairs: [{ l: "Training cost", a: 2400, b: 600, pre: "£" }, { l: "Days to start", a: 35, b: 12 }] } },
    "VID_U2_04:3": wfBars([{ l: "Meeting", v: 0, t: "total", c: "good" }, { l: "Email", v: 0.02, t: "total", c: "accent" }, { l: "Text", v: 0.05, t: "total", c: "warn" }, { l: "Letter", v: 0.85, t: "total", c: "bad" }], function (v) { return "£" + v.toFixed(2); }),
    "VID_U2_04:6": { pairs: { la: "Before", lb: "After new handover", pairs: [{ l: "Missed callbacks a day", a: 18, b: 4 }, { l: "Complaints", a: 6, b: 2, suf: "%" }, { l: "Resolution", a: 58, b: 74, suf: "%" }] } },
    "VID_U3_01:1": { loop: { nodes: [{ l: "Customer need", i: "people", c: "accent" }, { l: "Product made", i: "factory", c: "warn" }, { l: "Satisfaction", i: "check", c: "good" }, { l: "Loyalty", i: "star", c: "accent2" }] } },
    "VID_U3_01:5": { hub: { center: "Spending shifts", items: [{ l: "Income, age, tech", i: "coinF", c: "accent" }, { l: "Fashion, climate", i: "chartF", c: "warn" }, { l: "Rivals respond", i: "people", c: "bad" }] } },
    "VID_U3_01:6": { donut: { share: 0.2, sub: "of packs sold", a: "400,000 sold = £1.6m", b: "2,000,000 in market" } },
    "VID_U3_02:1": { cols: [{ h: "Primary", b: "Original, direct data (fieldwork)", i: "people" }, { h: "Secondary", b: "Data already collected (desk research)", i: "doc" }] },
    "VID_U3_02:4": { samp: { mode: "random", title: "Random sample: everyone has an equal chance", note: "Quota sampling instead fixes the mix by group" } },
    "VID_U3_02:5": { samp: { mode: "bias", title: "A biased sample", note: "Bias ruins reliability: check size and data age" } },
    "VID_U3_02:6": wfBars([{ l: "Prefer lunch", v: 240, t: "total", c: "accent" }, { l: "Prefer dinner", v: 96, t: "total", c: "warn" }, { l: "Unsure", v: 64, t: "total", c: "muted" }], function (v) { return String(v); }),
    "VID_U3_03:1": { hub: { center: "Product", items: [{ l: "Brand image", s: "distinguishes rivals", i: "star", c: "accent" }, { l: "Packaging", s: "protects and promotes", i: "cartF", c: "warn" }, { l: "New products", s: "win buyers", i: "bulbF", c: "good" }] } },
    "VID_U3_03:6": { chain: { note: "Direct keeps control; indirect widens reach", items: [{ l: "Producer", i: "factory", c: "accent" }, { l: "Wholesaler", i: "truckF", c: "warn" }, { l: "Retailer", i: "shop", c: "good" }, { l: "Buyer", i: "people", c: "accent2" }] } },
    "VID_U3_04:1": { funnel: { stages: [{ l: "Target: eco-focused households" }, { l: "Positioning: affordable, trustworthy" }, { l: "Awareness", n: "" }, { l: "Interest", n: "" }, { l: "Loyalty", n: "" }] } },
    "VID_U3_04:3": wfBars([{ l: "Home revenue", v: 2000000, t: "up", c: "accent" }, { l: "New country adds", v: 600000, t: "up", c: "good" }, { l: "Total", t: "total", c: "accent2" }], function (v) { return "£" + (v / 1000000).toFixed(1) + "m"; }),
    "VID_U4_01:1": { frac: { top: { l: "Total output", v: "1,200 frames" }, bottom: { l: "Number of workers", v: "20 workers" }, op: "divided by", res: "60", rl: "frames per worker" } },
    "VID_U4_01:2": { iconr: { rows: [{ title: "LABOUR-INTENSIVE", people: 20, machines: 2, ratio: "10 workers per machine" }, { title: "CAPITAL-INTENSIVE", people: 8, machines: 16, ratio: "0.5 workers per machine" }] } },
    "VID_U4_01:3": { chain: { items: [{ l: "Lean: fewer inputs, less waste", i: "shieldF", c: "accent" }, { l: "Just in time: stock arrives when needed", i: "truckF", c: "warn" }, { l: "Kaizen: continuous improvement", i: "chartF", c: "good" }] } },
    "VID_U4_01:4": { hub: { center: "Seven wastes", items: [{ l: "Overproduction", i: "factory", c: "bad" }, { l: "Waiting", i: "clock", c: "warn" }, { l: "Transport", i: "truckF", c: "accent" }, { l: "Over-processing", i: "gearF", c: "accent2" }, { l: "Inventory", i: "cartF", c: "good" }, { l: "Motion", i: "people", c: "warn" }, { l: "Defects", i: "cross", c: "bad" }] } },
    "VID_U4_01:5": { chain: { items: [{ l: "Job: one bespoke frame", i: "tools", c: "accent" }, { l: "Batch: ten red, then ten blue", i: "cartF", c: "warn" }, { l: "Flow: continuous high-volume line", i: "factory", c: "good" }] } },
    "VID_U4_01:6": { chain: { items: [{ l: "CAD: design on screen", i: "doc", c: "accent" }, { l: "CAM: computer-controlled machines", i: "gearF", c: "warn" }, { l: "Automation: minimal human control", i: "factory", c: "good" }] } },
    "VID_U4_02:0": wfBars([{ l: "Rent a month (fixed)", v: 2000, t: "total", c: "muted" }, { l: "Flour and energy per loaf", v: 2, t: "total", c: "warn" }, { l: "Price per loaf", v: 6, t: "total", c: "good" }], function (v) { return "£" + v.toLocaleString("en-US"); }, { max: 2400 }),
    "VID_U4_02:8": { be: { fc: 2400, vc: 2, pr: 6, maxQ: 1000, maxV: 7200, cur: "£", unit: "loaves", xlabel: "Loaves sold (output)", static: true } },
    "VID_U4_03:1": { qc: true },
    "VID_U4_03:2": { chain: { items: [{ l: "TQM: quality is everyone's job", i: "people", c: "accent" }, { l: "Kaizen loops every week", i: "chartF", c: "warn" }, { l: "Quality circles fix defects at source", i: "shieldF", c: "good" }] } },
    "VID_U4_03:3": wfBars([{ l: "Northgate defects", v: 5, t: "total", c: "bad" }, { l: "Gap to close", v: 4, t: "down", c: "warn" }, { l: "Industry leader", t: "total", c: "good" }], function (v) { return v + "%"; }),
    "VID_U4_03:4": { frac: { top: { l: "Defective units a week (5% of 2,000)", v: "100 units" }, bottom: { l: "Rework cost each", v: "£12" }, op: "multiplied by", res: "£1,200", rl: "failure cost a week" } },
    "VID_U4_03:5": wfBars([{ l: "Before (100 defects)", v: 1200, t: "total", c: "bad" }, { l: "Saving", v: 720, t: "down", c: "good" }, { l: "After (40 defects)", t: "total", c: "accent" }], usd),
    "VID_U4_03:6": { cols: [{ h: "Internal failure", b: "Scrap and rework", i: "factory" }, { h: "External failure", b: "Returns and lost goodwill", i: "people" }, { h: "Prevention", b: "Stops defects upstream", i: "shieldF" }] },
    "VID_U4_04:1": wfBars([{ l: "Labour", v: 300000, t: "up", c: "accent" }, { l: "Transport", v: 80000, t: "up", c: "warn" }, { l: "Materials", v: 40000, t: "up", c: "accent2" }, { l: "Utilities", v: 60000, t: "up", c: "good" }, { l: "Site A before incentive", t: "total", c: "muted" }], usd, { max: 520000 }),
    "VID_U4_04:6": { map: { chosen: 1, note: "Buyers cluster near the capital: the cheaper site changes" } },
    "VID_U4_04:8": wfBars([{ l: "Labour", v: 300000, t: "up", c: "accent" }, { l: "Transport now 160k", v: 160000, t: "up", c: "bad" }, { l: "Materials", v: 40000, t: "up", c: "accent2" }, { l: "Utilities", v: 60000, t: "up", c: "good" }, { l: "Incentive", v: 30000, t: "down", c: "muted" }, { l: "Site A now", t: "total", c: "accent" }], usd, { max: 600000, ref: { v: 500000, l: "Site B: £500,000" } }),
    "VID_U5_01:1": { hub: { center: "Why finance?", items: [{ l: "Start-up capital", i: "coinF", c: "accent" }, { l: "Expansion, new technology", i: "factory", c: "warn" }, { l: "Short term: under a year", i: "clock", c: "good" }, { l: "Long term: over a year", i: "bankF", c: "accent2" }] } },
    "VID_U5_01:2": wfBars([{ l: "Moulding machine", v: 50000, t: "up", c: "accent" }, { l: "Stock", v: 12000, t: "up", c: "warn" }, { l: "Total need", t: "total", c: "bad" }], usd),
    "VID_U5_01:3": wfBars([{ l: "Owner's savings", v: 10000, t: "up", c: "accent" }, { l: "Retained profit", v: 12000, t: "up", c: "good" }, { l: "Sale of trailer", v: 3000, t: "up", c: "warn" }, { l: "Internal total", t: "total", c: "accent2" }], usd),
    "VID_U5_01:4": wfBars([{ l: "Five-year loan", v: 25000, t: "up", c: "accent" }, { l: "Three-month overdraft", v: 12000, t: "up", c: "warn" }, { l: "External total", t: "total", c: "accent2" }], usd),
    "VID_U5_01:5": { cols: [{ h: "Debt", b: "Control kept, but interest is due", i: "bankF" }, { h: "Equity", b: "No repayment, but control is diluted", i: "people" }] },
    "VID_U5_02:1": { chain: { note: "Net flow = inflows minus outflows", items: [{ l: "Inflows in", i: "coinF", c: "good" }, { l: "Outflows out", i: "cartF", c: "bad" }, { l: "Net flow", i: "scale", c: "accent" }] } },
    "VID_U5_02:5": { loop: { nodes: [{ l: "Inventory", i: "cartF", c: "accent" }, { l: "Production", i: "factory", c: "warn" }, { l: "Receivables", i: "doc", c: "accent2" }, { l: "Cash", i: "coinF", c: "good" }] } },
    "VID_U5_03:5": wfBars([{ l: "Revenue", v: 120000, t: "total", c: "accent" }, { l: "Costs take", v: 83000, t: "down", c: "bad" }, { l: "Profit", t: "total", c: "good" }], usd),
    "VID_U5_03:7": wfBars([{ l: "Revenue", v: 120000, t: "total", c: "accent" }, { l: "Cost of sales", v: 45000, t: "down", c: "bad" }, { l: "Expenses", v: 38000, t: "down", c: "bad" }, { l: "Tax", v: 7000, t: "down", c: "warn" }, { l: "Dividends", v: 10000, t: "down", c: "warn" }, { l: "Retained profit", t: "total", c: "good" }], usd),
    "VID_U5_04:0": { bal: { lt: "Assets", rt: "Liabilities + equity", left: [], right: [], tilt0: 0, tiltEnd: 0, scale: 230000, note: "Assets on the left, liabilities and equity on the right" } },
    "VID_U5_04:4": { frac: { top: { l: "Total assets", v: "£230,000" }, bottom: { l: "Current liabilities", v: "£40,000" }, op: "minus", res: "£190,000", rl: "capital employed" } },
    "VID_U5_04:5": { frac: { top: { l: "Current assets", v: "£50,000" }, bottom: { l: "Current liabilities", v: "£40,000" }, op: "divided by", res: "1.25 : 1", rl: "current ratio", barTitle: "Acid-test: remove inventory (£24,000)", bar: [26000, 50000, "Without inventory £26,000", "Current assets £50,000"] } },
    "VID_U5_04:7": { bal: { lt: "Total assets £230k", rt: "Liabilities + equity £230k", left: [{ l: "Non-current", v: 180000, c: "accent" }, { l: "Current", v: 50000, c: "good" }], right: [{ l: "Non-current liab.", v: 70000, c: "warn" }, { l: "Current liab.", v: 40000, c: "bad" }, { l: "Equity", v: 120000, c: "accent2" }], tilt0: 0, tiltEnd: 0, scale: 230000, note: "Assets = liabilities + equity" } },
    "VID_U5_05:0": wfBars([{ l: "Revenue", v: 200000, t: "total", c: "accent" }, { l: "Cost of sales", v: 120000, t: "down", c: "bad" }, { l: "Expenses", v: 50000, t: "down", c: "warn" }, { l: "Profit", t: "total", c: "good" }], usd),
    "VID_U5_05:1": { frac: { top: { l: "Current assets", v: "£90,000" }, bottom: { l: "Current liabilities", v: "£60,000" }, op: "divided by", res: "1.50 : 1", rl: "current ratio", barTitle: "Assets cover liabilities 1.5 times", bar: [60000, 90000, "Liabilities £60,000", "Assets £90,000"] } },
    "VID_U5_05:2": { frac: { top: { l: "Current assets minus stock", v: "£90,000 - £18,000" }, bottom: { l: "Current liabilities", v: "£60,000" }, op: "divided by", res: "1.20 : 1", rl: "acid-test ratio", barTitle: "Stock removed", bar: [60000, 72000, "Liabilities £60,000", "Assets without stock £72,000"] } },
    "VID_U5_05:3": { frac: { top: { l: "Gross profit", v: "£80,000" }, bottom: { l: "Revenue", v: "£200,000" }, op: "divided by, x 100", res: "40.00%", rl: "gross profit margin", barTitle: "40% of each sales pound", bar: [80000, 200000, "Gross profit", "Revenue"] } },
    "VID_U5_05:4": { frac: { top: { l: "Profit", v: "£30,000" }, bottom: { l: "Revenue", v: "£200,000" }, op: "divided by, x 100", res: "15.00%", rl: "profit margin", barTitle: "15% of each sales pound", bar: [30000, 200000, "Profit", "Revenue"] } },
    "VID_U5_05:5": { frac: { top: { l: "Profit", v: "£30,000" }, bottom: { l: "Capital employed", v: "£240,000" }, op: "divided by, x 100", res: "12.50%", rl: "ROCE", barTitle: "Return on every pound invested", bar: [30000, 240000, "Profit", "Capital employed"] } },
    "VID_U5_05:6": { pairs: { la: "Liquidity (ratio)", lb: "Profitability (%)", pairs: [{ l: "Current 1.50 | Acid-test 1.20", a: 1.5, b: 1.2 }, { l: "Margins 40% and 15%", a: 40, b: 15, suf: "%" }, { l: "ROCE", a: 12.5, b: 12.5, suf: "%" }] } },
    "VID_U6_01:0": { curve: { yl: "Output (GDP)", xl: "Time", bands: [{ x0: 0, x1: .25, l: "Growth", c: "good" }, { x0: .25, x1: .5, l: "Boom", c: "warn" }, { x0: .5, x1: .75, l: "Recession", c: "bad" }, { x0: .75, x1: 1, l: "Slump", c: "accent2" }], curves: [{ c: "accent", f: function (u) { return .5 + .36 * Math.sin(u * 6.283 - .8); } }] } },
    "VID_U6_01:4": { chain: { items: [{ l: "Corporation tax cut: more retained profit", i: "bankF", c: "accent" }, { l: "Income tax cut: more disposable income", i: "coinF", c: "warn" }, { l: "Spending creates demand", i: "chartF", c: "good" }] } },
    "VID_U6_01:5": { chain: { items: [{ l: "Interest rate 3% to 7%", i: "chartF", c: "bad" }, { l: "Borrowing costs rise", i: "bankF", c: "warn" }, { l: "Consumer spending falls", i: "cartF", c: "accent" }, { l: "Workshop plans postponed", i: "factory", c: "accent2" }] } },
    "VID_U6_01:7": { hub: { center: "Downturn response", items: [{ l: "Cut overtime, delay expansion", i: "clock", c: "accent" }, { l: "Change product mix", i: "bulbF", c: "warn" }, { l: "Negotiate supplier terms", i: "doc", c: "good" }, { l: "Keep training for recovery", i: "people", c: "accent2" }] } },
    "VID_U6_02:0": { cols: [{ h: "Private costs", b: "Paid by the factory", i: "coinF" }, { h: "Third-party harms", b: "Pollution, noise, congestion", i: "cross" }, { h: "Third-party gains", b: "Jobs, skills, local trade", i: "check" }] },
    "VID_U6_02:2": wfBars([{ l: "Private benefit: productivity", v: 120000, t: "up", c: "accent" }, { l: "External benefit: community skills", v: 200000, t: "up", c: "good" }, { l: "Social benefit", t: "total", c: "accent2" }], usd),
    "VID_U6_02:4": wfBars([{ l: "Wages £8 to £10 (50 weeks)", v: 480000, t: "up", c: "accent" }, { l: "Cocoa £1,800 to £2,100 a tonne", v: 600000, t: "up", c: "warn" }, { l: "Extra cost of the ethical choice", t: "total", c: "bad" }], usd),
    "VID_U6_02:5": wfBars([{ l: "Annual sales", v: 5000000, t: "total", c: "accent" }, { l: "8% lost to boycott", v: 400000, t: "down", c: "bad" }, { l: "Sales after campaign", t: "total", c: "warn" }], function (v) { return "£" + (v / 1000000).toFixed(1) + "m"; }),
    "VID_U6_03:2": { parent: true },
    "VID_U6_03:8": { fx: { a: "$400", b: "? pounds", rate: "$1 = 0.75, then 0.60", rate2: "recalculate the bill", note: "At 0.75: 300 pounds. At 0.60: 240 pounds", nc: "accent" } }
  };

  /* Batch 1 specs win over batch 2, exactly as in the workspace player. */
  var SPECS = {};
  Object.keys(TEACH2).forEach(function (k) { SPECS[k] = TEACH2[k]; });
  Object.keys(TEACH).forEach(function (k) { SPECS[k] = TEACH[k]; });

  function autoSpec(scene) {
    var labels = scene.on_screen_labels || [], vt = scene.visual_type || "";
    if (/recap/.test(vt)) return { recap: { labels: labels } };
    if (/evaluation/.test(vt)) return { evalr: { labels: labels } };
    if (/split_screen/.test(vt)) { var it = labels.map(splitHead); if (it.length <= 4) return { cols: it }; }
    return { steps: { items: labels.map(function (l) { return { t: l }; }) } };
  }
  function drawSpec(c, spec, R, p, spoken, layout, seed) {
    /* an optional diagram heading (opt-in; no existing spec carries one) */
    if (spec.title) {
      T(c, spec.title, R.x + R.w / 2, R.y + 12, fitSize(c, spec.title, R.w - 20, 22, 17, 850), P.ink, 850, "center", R.w - 20);
      R = { x: R.x, y: R.y + 40, w: R.w, h: Math.max(80, R.h - 40) };
    }
    if (spec.choice) dChoice(c, R, p, spec.choice);
    else if (spec.wf) dWaterfall(c, R, p, spec.wf);
    else if (spec.signed) dSigned(c, R, p, spec.signed);
    else if (spec.be) dBreakEven(c, R, p, spec.be);
    else if (spec.bemoves) dBreakEvenMoves(c, R, p, spec.bemoves);
    else if (spec.bal) dBalance(c, R, p, spec.bal);
    else if (spec.curve) dCurve(c, R, p, spec.curve);
    else if (spec.hub) dHub(c, R, p, spec.hub);
    else if (spec.chain) dChain(c, R, p, spec.chain);
    else if (spec.pyr) dPyramid(c, R, p, spec.pyr, spoken);
    else if (spec.see) dSeesaw(c, R, p, spec.see);
    else if (spec.loop) dLoop(c, R, p, spec.loop);
    else if (spec.org) dOrgPair(c, R, p);
    else if (spec.span) dSpan(c, R, p);
    else if (spec.funnel) dFunnel(c, R, p, spec.funnel);
    else if (spec.donut) dDonut(c, R, p, spec.donut);
    else if (spec.liab) dLiability(c, R, p, spec.liab);
    else if (spec.map) dMap(c, R, p, spec.map);
    else if (spec.fx) dFx(c, R, p, spec.fx);
    else if (spec.gate) dGate(c, R, p, spec.gate);
    else if (spec.pillars) dPillars(c, R, p, spec.pillars);
    else if (spec.pairs) dPairs(c, R, p, spec.pairs);
    else if (spec.frac) dFrac(c, R, p, spec.frac);
    else if (spec.samp) dSampling(c, R, p, spec.samp);
    else if (spec.smart) dSmart(c, R, p, { items: spec.smart });
    else if (spec.qc) dQC(c, R, p);
    else if (spec.parent) dParent(c, R, p);
    else if (spec.iconr) dIconRatio(c, R, p, spec.iconr);
    else if (spec.recap) dRecap(c, R, p, spec.recap);
    else if (spec.evalr) dEval(c, R, p, spec.evalr);
    else if (spec.cols) dCols(c, R, p, { items: Array.isArray(spec.cols) ? spec.cols : [] });
    else if (spec.steps) dSteps(c, R, p, spec.steps);
    /* the opt-in visual kit (see data/video-visuals/<ID>.json) */
    else if (spec.hbars) dHBars(c, R, p, spec.hbars);
    else if (spec.series) dSeries(c, R, p, spec.series);
    else if (spec.flow) dFlow(c, R, p, spec.flow, layout, seed);
    else if (spec.matrix) dMatrix(c, R, p, spec.matrix);
    else if (spec.stat) dStat(c, R, p, spec.stat);
    else if (spec.timeline) dTimeline(c, R, p, spec.timeline);
    else if (spec.reveal) dReveal(c, R, p, spec.reveal, layout, seed);
    else return false;
    return true;
  }
  /* diagrams whose content reads best across the full frame (no label column) */
  function fullWidth(spec) {
    return !!(spec.cols || spec.recap || spec.evalr || spec.steps || spec.reveal || spec.matrix || spec.stat || spec.timeline);
  }
  /* on-screen labels beside a concept diagram; the one being spoken lights up */
  function labelCards(c, labels, x, y, w, p, active, fit) {
    if (!labels || !labels.length) return;
    var yy = y, fs = 18, maxL = 4, step = 23, pad = 24;
    /* opt-in safety for labels that would run past the bottom of the frame (long syllabus labels) */
    if (fit) {
      var avail = 700 - y;
      function needFor(sz, ml) {
        var n = 0;
        labels.slice(0, 5).forEach(function (l) { n += 24 + Math.min(wrap(c, l, w - 34, sz, 700).length, ml) * (sz + 5) + 10; });
        return n;
      }
      while (needFor(fs, maxL) > avail && (maxL > 2 || fs > 16)) {
        if (maxL > 2) maxL -= 1; else fs -= 1;
      }
      step = fs + 5;
    }
    labels.slice(0, 5).forEach(function (l, i) {
      var a = Math.max(0, Math.min(1, (p * 5 - i * .6) * 2.5)), ls = wrap(c, l, w - 34, fs, 700).slice(0, maxL), h = pad + ls.length * step, on = active === l;
      if (a > 0) fade(c, a, function () {
        c.save(); c.translate((1 - a) * 18, 0);
        box(c, x, yy, w, h, on ? hexA(P.accent, .2) : hexA(P.panel, .95), on ? P.accent : hexA(P.accent, .45), 14);
        c.fillStyle = on ? P.warn : P.accent; rr(c, x, yy + 9, 5, h - 18, 2); c.fill();
        ls.forEach(function (s, k) { T(c, s, x + 20, yy + 24 + k * step, fs, P.ink, k ? 600 : 750, "left", w - 30); });
        c.restore();
      });
      yy += h + 10;
    });
  }
  function activeLabel(scene, spoken) {
    var labels = scene.on_screen_labels || [];
    spoken = String(spoken || "").toLowerCase();
    if (!spoken) return "";
    for (var i = 0; i < labels.length; i++) {
      var l = String(labels[i]).toLowerCase().replace(/^(the|a|an)\s+/, "");
      /* "Esteem: praise and status" must match the spoken word "esteem", so drop the colon and its tail. */
      var key = l.split(":")[0].split(/\s+/).slice(0, 2).join(" ");
      if (key.length > 4 && spoken.indexOf(key.slice(0, 10)) >= 0) return String(labels[i]);
    }
    return "";
  }

  /* ---------------------------------------------------------------- backdrop and frame chrome */
  var EPISODE_ART = {
    VID_U1_01: ["tools", "factory", "cartF"], VID_U1_02: ["field", "factory", "shop"], VID_U1_03: ["truckF", "cartF", "chartF"],
    VID_U1_04: ["shop", "shop", "people"], VID_U1_05: ["star", "people", "chartF"], VID_U2_01: ["people", "people", "star"],
    VID_U2_02: ["truckF", "people", "globeF"], VID_U2_03: ["doc", "doc", "people"], VID_U2_04: ["doc", "people", "clock"],
    VID_U3_01: ["cartF", "shop", "star"], VID_U3_02: ["people", "pin", "doc"], VID_U3_03: ["bulbF", "coinF", "cartF"],
    VID_U3_04: ["globeF", "cartF", "shieldF"], VID_U4_01: ["gearF", "factory", "clock"], VID_U4_02: ["shop", "chartF", "coinF"],
    VID_U4_03: ["shieldF", "shieldF", "factory"], VID_U4_04: ["pin", "factory", "truckF"], VID_U5_01: ["tools", "bankF", "coinF"],
    VID_U5_02: ["people", "coinF", "clock"], VID_U5_03: ["doc", "coinF", "chartF"], VID_U5_04: ["scale", "doc", "shop"],
    VID_U5_05: ["doc", "chartF", "coinF"], VID_U6_01: ["gearF", "chartF", "factory"], VID_U6_02: ["field", "factory", "globeF"],
    VID_U6_03: ["gearF", "globeF", "truckF"]
  };
  /* The 61 syllabus-point videos have no hand-picked artwork. Derive a stable trio from the point code
     and the first scene's labels (same idea as the workspace player) so each has its own visual identity. */
  var ART_POOL = ["shop", "factory", "people", "chartF", "coinF", "doc", "globeF", "truckF", "pin", "clock", "gearF", "shieldF", "field", "bankF", "scale", "bulbF"];
  function hashStr(s) {
    var h = 2166136261, i;
    for (i = 0; i < String(s).length; i++) { h ^= String(s).charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function episodeArt(video) {
    if (EPISODE_ART[video.video_id]) return EPISODE_ART[video.video_id];
    var labels = (video.scenes && video.scenes[0] && video.scenes[0].on_screen_labels) || [];
    var out = [];
    labels.forEach(function (l) { var k = autoIcon(l, out.length); if (out.indexOf(k) < 0) out.push(k); });
    out = out.slice(0, 3);
    var h = hashStr(video.chapter_code || video.video_id), n = 0;
    while (out.length < 3 && n < ART_POOL.length * 2) {
      var k = ART_POOL[(h + n * 7) % ART_POOL.length];
      if (out.indexOf(k) < 0) out.push(k);
      n++;
    }
    while (out.length < 3) out.push(ART_POOL[out.length % ART_POOL.length]);
    return out;
  }
  function makeBackdrop(video) {
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var c = cv.getContext("2d"), art = episodeArt(video);
    var g = c.createLinearGradient(0, 0, W * .4, H * 1.2);
    g.addColorStop(0, "#0b1c16"); g.addColorStop(.55, "#11291f"); g.addColorStop(1, "#1d3b30");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var r1 = c.createRadialGradient(W * .9, -40, 0, W * .9, -40, W * .55);
    r1.addColorStop(0, "rgba(228,238,178,.13)"); r1.addColorStop(1, "rgba(228,238,178,0)");
    c.fillStyle = r1; c.fillRect(0, 0, W, H);
    var r2 = c.createRadialGradient(W * .05, H * 1.05, 0, W * .05, H * 1.05, W * .5);
    r2.addColorStop(0, hexA(P.accent, .13)); r2.addColorStop(1, hexA(P.accent, 0));
    c.fillStyle = r2; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(246,241,223,.05)";
    for (var y = 20; y < H; y += 32) for (var x = 20; x < W; x += 32) c.fillRect(x, y, 2, 2);
    /* bottom-left motif sits in the corner gutter, clear of the chart's axis
       labels and the "Fixed cost" tag that occupy x 80-340, y 460-660 */
    c.globalAlpha = .06; pic(c, art[1], 56, 714, 72, P.ink); pic(c, art[2], 1150, 300, 130, P.ink); c.globalAlpha = 1;
    var top = c.createLinearGradient(0, 0, 0, 126);
    top.addColorStop(0, "rgba(8,22,17,.92)"); top.addColorStop(1, "rgba(8,22,17,0)");
    c.fillStyle = top; c.fillRect(0, 0, W, 126);
    return cv;
  }
  /* Heading inside the canvas. Below 700 px wide (phones) the heading and kicker shrink so the
     picture below them gets more of the stage height; the caption band outside is unchanged. */
  var HEADER_H = 112, HEADER_H_SMALL = 84;
  function compactHeader(cssW) { return cssW > 0 && cssW < 700; }
  function drawHeader(c, video, scene, idx, p, local, stillOn, cssW) {
    var compact = compactHeader(cssW);
    var kickY = compact ? 20 : 30, titleY = compact ? 50 : 70, progY = compact ? 72 : 104;
    var kickS = compact ? 12 : 15, titleS = compact ? 29 : 40;
    var chipY = compact ? 9 : 16, chipH = compact ? 24 : 30, chipS = compact ? 11 : 15;
    var reveal = REDUCED ? 1 : ease(local / .5);
    c.save(); c.globalAlpha = reveal; c.translate((1 - reveal) * -14, 0);
    var kick = ((video.chapter_code ? video.chapter_code + "  ·  " : "") + (video.chapter_title || "")).toUpperCase();
    if ("letterSpacing" in c) c.letterSpacing = compact ? "1.2px" : "2px";
    rawText(c, kick, 49, kickY, kickS, "#f3d77a", 600, "left", 900);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    rawText(c, scene.on_screen_title || video.video_title, 47, titleY, titleS, P.ink, 500, "left", W - 300);
    c.restore();
    var label = "Scene " + (idx + 1) + " of " + video.scenes.length;
    setFont(c, chipS, 600); var lw = c.measureText(label).width + (compact ? 24 : 30);
    box(c, W - 49 - lw, chipY, lw, chipH, stillOn ? "rgba(8,22,17,.5)" : "rgba(246,241,223,.08)", stillOn ? "rgba(246,241,223,.28)" : "rgba(246,241,223,.16)", chipH / 2, true);
    rawText(c, label, W - 49 - lw / 2, chipY + chipH / 2 + 1, chipS, P.muted, 600, "center");
    if (stillOn) { c.fillStyle = "rgba(8,22,17,.42)"; rr(c, 49, progY, W - 98, 4, 2); c.fill(); }
    c.fillStyle = stillOn ? "rgba(246,241,223,.34)" : "rgba(246,241,223,.12)"; rr(c, 49, progY, W - 98, 4, 2); c.fill();
    var g = c.createLinearGradient(49, 0, W - 49, 0); g.addColorStop(0, P.accent); g.addColorStop(1, "#e4eeb2");
    c.fillStyle = g; rr(c, 49, progY, Math.max(4, (W - 98) * p), 4, 2); c.fill();
  }
  function drawEndCard(c, video, bg, elapsed) {
    c.drawImage(bg, 0, 0, W, H);
    var a = REDUCED ? 1 : ease(elapsed / .6);
    c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 16);
    dot(c, W / 2, 210, 62, hexA(P.good, .18)); dot(c, W / 2, 210, 46, P.good); pic(c, "check", W / 2, 212, 22, DARK);
    if ("letterSpacing" in c) c.letterSpacing = "3px";
    rawText(c, "VIDEO COMPLETE", W / 2, 312, 16, "#f3d77a", 600, "center");
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    var ls = wrap(c, video.video_title, W - 240, 44, 500).slice(0, 2);
    ls.forEach(function (l, i) { rawText(c, l, W / 2, 372 + i * 54, 44, P.ink, 500, "center", W - 200); });
    var y = 372 + ls.length * 54 + 6;
    var lw = 420 * (REDUCED ? 1 : ease((elapsed - .3) / .6));
    var g = c.createLinearGradient(W / 2 - 210, 0, W / 2 + 210, 0); g.addColorStop(0, P.accent); g.addColorStop(1, "#e4eeb2");
    c.fillStyle = g; rr(c, W / 2 - lw / 2, y, lw, 4, 2); c.fill();
    rawText(c, "Recap question below the video", W / 2, y + 44, 20, P.muted, 500, "center");
    c.restore();
  }

  /* ---------------------------------------------------------------- data */
  var dataPromise = null;
  function getJSON(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); }); }
  function loadData(root) {
    if (dataPromise) return dataPromise;
    /* Captions exist only for the 25 topic videos. Keep the captions index on its own promise so a missing
       or slow track can never hold up the manifest, syllabus videos or narration. */
    var captionsP = getJSON(root + "data/video_captions_index.json").catch(function () { return null; });
    dataPromise = Promise.all([
      getJSON(root + "data/videos_manifest.json"),
      getJSON(root + "data/syllabus_videos.json").catch(function () { return { videos: [] }; }),
      getJSON(root + "data/video_audio_index.json").catch(function () { return null; })
    ]).then(function (res) {
      var by = {}, i, list;
      for (i = 0; i < res.length - 1; i++) {
        list = (res[i] && res[i].videos) || [];
        list.forEach(function (v) { if (v && v.video_id && !by[v.video_id]) by[v.video_id] = v; });
      }
      return { by: by, audio: res[2], captionsP: captionsP };
    });
    dataPromise.catch(function () { dataPromise = null; });
    return dataPromise;
  }
  /* ---------- per-video visual files (data/video-visuals/<ID>.json) ----------
     A video's own scene data can now point at the new diagrams without touching the
     renderer, the timing, the words, the captions or the narration. A missing file
     means exactly the picture the video had before, so all 86 stay backward compatible. */
  var VIS_CACHE = {}, VIS_MISS = {};
  function loadVisuals(root, id) {
    if (VIS_CACHE[id]) return Promise.resolve(VIS_CACHE[id]);
    if (VIS_MISS[id]) return Promise.resolve(null);
    return getJSON(root + "data/video-visuals/" + encodeURIComponent(id) + ".json").then(function (v) {
      var ok = v && typeof v === "object" && v.scenes && typeof v.scenes === "object" && (!v.video_id || v.video_id === id);
      if (!ok) { VIS_MISS[id] = 1; return null; }
      VIS_CACHE[id] = v; return v;
    }, function () { VIS_MISS[id] = 1; return null; });
  }
  /* ---------- per-scene background stills ----------
     A scene entry in a video's visual file may name a still ("still": "scene-01.jpg"). It is drawn
     behind the scene content with a 45% dark scrim over it, fades in over 400 ms at the scene start
     and holds to the scene end. A missing, invalid or not-yet-loaded still draws nothing, so the
     video never waits on an image and videos without stills render exactly as before. */
  var STILL_IMG = {};
  function stillName(ov) {
    var n = ov && typeof ov.still === "string" ? ov.still : "";
    return /^[A-Za-z0-9_.-]+\.jpg$/.test(n) ? n : "";
  }
  function stillUrl(root, id, name) {
    return root + "data/video-visuals/" + encodeURIComponent(id) + "/" + encodeURIComponent(name);
  }
  function stillImage(url) {
    var img = STILL_IMG[url];
    if (!img) {
      img = new Image();
      img.decoding = "async";
      img.src = url;
      STILL_IMG[url] = img;
    }
    return img;
  }
  function preloadStills(root, id, vis) {
    var sc = vis && vis.scenes;
    if (!sc) return;
    for (var k in sc) {
      var n = stillName(sc[k]);
      if (n) stillImage(stillUrl(root, id, n));
    }
  }
  /* ---------- per-scene callouts ----------
     A scene entry in a video's visual file may list short callouts that point at objects in the still:
     [{ "label": "Open at six", "x": 0.68, "y": 0.215, "side": "right", "cue": 0 }]. x and y are fractions
     of the image (0..1); side is the outer third the card sits in (left or right); cue is the zero-based
     caption line of the scene the callout belongs to. The card appears with that caption line: a 250 ms
     scale from 0.9 to 1, then a 200 ms fade when the line changes. The card is a small drawn
     icon card (flat vector art for the label, ~120 CSS px at 1440, scaled down on phone) with a hairline
     border, a soft shadow, the label underneath in the
     site font, and a thin leader line from the card to the anchor dot. Nothing is baked into the image.
     A label has one to four words; a scene shows up to four cards. Cards sit in the outer thirds of the
     frame, inside the 4% inset and below the heading, so they never cover the caption band or the
     progress bar (both sit outside the canvas). */
  function calloutList(ov) {
    var raw = ov && Array.isArray(ov.callouts) ? ov.callouts : [], out = [], i;
    for (i = 0; i < raw.length && out.length < 4; i++) {
      var co = raw[i];
      if (!co || typeof co.label !== "string") continue;
      var label = co.label.replace(/\s+/g, " ").trim().split(" ").slice(0, 4).join(" ");
      var x = Number(co.x), y = Number(co.y), cue = Math.floor(Number(co.cue));
      if (!label || !isFinite(x) || !isFinite(y)) continue;
      x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
      if (!isFinite(cue) || cue < 0) cue = 0;
      var side = (co.side === "right" || (co.side !== "left" && x >= .5)) ? "right" : "left";
      out.push({ label: label, x: x, y: y, side: side, cue: cue });
    }
    return out;
  }
  var CAN_OPUS = false;
  try { CAN_OPUS = !!document.createElement("audio").canPlayType('audio/webm; codecs="opus"'); } catch (e) {}
  function fetchBlob(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + " " + r.status); return r.blob(); }); }
  function sentences(text) { return String(text || "").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean); }
  function wordCount(s) { var m = String(s || "").match(/\S+/g); return m ? m.length : 0; }

  /* best English voice for speech synthesis (used only where a scene has no recorded clip) */
  var voices = [];
  function refreshVoices() {
    if (!window.speechSynthesis) return;
    var raw = [];
    try { raw = speechSynthesis.getVoices() || []; } catch (e) { return; }
    voices = raw.map(function (v, i) {
      var name = String(v.name || ""), lang = String(v.lang || "").replace("_", "-"), s = 0;
      if (!/^en/i.test(lang)) return null;
      if (/natural|neural|online|premium|enhanced/i.test(name)) s += 120;
      if (/sonia|libby|ryan|thomas|maisie|hazel|serena|daniel|kate|arthur|google uk english/i.test(name)) s += 40;
      if (/espeak|compact|robot/i.test(name)) s -= 200;
      if (/^en-gb/i.test(lang)) s += 60; else if (/^en-(ie|au|nz)/i.test(lang)) s += 25; else if (/^en-us/i.test(lang)) s += 15;
      return { v: v, s: s, i: i };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.v; });
  }
  if (window.speechSynthesis) {
    refreshVoices();
    try { speechSynthesis.addEventListener("voiceschanged", refreshVoices); } catch (e) { speechSynthesis.onvoiceschanged = refreshVoices; }
  }

  var prefs = { voice: true, cc: true, speed: 1 };
  try { var sp = JSON.parse(localStorage.getItem("bizvideo.prefs") || "null"); if (sp) { prefs.voice = sp.voice !== false; prefs.cc = sp.cc !== false; prefs.speed = [0.75, 1, 1.25, 1.5].indexOf(sp.speed) >= 0 ? sp.speed : 1; } } catch (e) {}
  function savePrefs() { try { localStorage.setItem("bizvideo.prefs", JSON.stringify(prefs)); } catch (e) {} }
  /* same record the workspace player keeps, so finished videos count in both places */
  function saveProgress(video, sceneNo, watched, completed) {
    try {
      var all = JSON.parse(localStorage.getItem("ecbiz_video_progress") || "{}") || {};
      var pr = all[video.video_id] || {};
      pr.watched_sec = Math.max(pr.watched_sec || 0, Math.round(watched));
      pr.last_scene = sceneNo;
      if (completed) pr.completed = true;
      all[video.video_id] = pr;
      localStorage.setItem("ecbiz_video_progress", JSON.stringify(all));
    } catch (e) {}
  }

  var PLAYERS = [];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  var SVG = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7 6 12l5 5"/><path d="M18 7l-5 5 5 5"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 7 5 5-5 5"/><path d="m6 7 5 5-5 5"/></svg>',
    /* Previous / next *video* (not the ±5 s chevrons above). */
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-6 6 6 6"/><path d="M6 6v12"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l6 6-6 6"/><path d="M18 6v12"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    exit: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ================================================================ the player */
  function mount(host, videoId, opts) {
    opts = opts || {};
    var root = String(opts.root || ROOT); if (!/\/$/.test(root)) root += "/";
    var el = document.createElement("div");
    el.className = "bv";
    el.tabIndex = 0;
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Concept video");
    el.innerHTML =
      '<div class="bv-head"><div class="bv-titles"><span class="bv-kicker"></span><b class="bv-title">Concept video</b></div>' +
        (opts.onClose ? '<button type="button" class="bv-btn bv-icon bv-close" aria-label="Close video" title="Close">' + SVG.close + '</button>' : '') + '</div>' +
      '<div class="bv-stage"><canvas class="bv-canvas" aria-hidden="true"></canvas>' +
        '<button type="button" class="bv-big" aria-label="Play" hidden>' + SVG.play + '</button>' +
        '<div class="bv-msg" role="status">Loading the video…</div></div>' +
      '<p class="bv-cap" aria-live="off"></p>' +
      '<div class="bv-bar">' +
        '<div class="bv-seek" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0">' +
          '<div class="bv-track"><div class="bv-fill"></div></div><div class="bv-marks"></div><div class="bv-thumb"></div><div class="bv-tip" hidden></div></div>' +
        '<div class="bv-ctrl"><div class="bv-grp">' +
          '<button type="button" class="bv-btn bv-icon bv-play" aria-label="Play" title="Play (space)">' + SVG.play + '</button>' +
          '<button type="button" class="bv-btn bv-icon bv-back" aria-label="Back 5 seconds" title="Back 5 seconds (left arrow)">' + SVG.back + '</button>' +
          '<button type="button" class="bv-btn bv-icon bv-fwd" aria-label="Forward 5 seconds" title="Forward 5 seconds (right arrow)">' + SVG.fwd + '</button>' +
          '<span class="bv-time">0:00 / 0:00</span><span class="bv-scene"></span></div>' +
        '<div class="bv-grp bv-grp-r">' +
          '<button type="button" class="bv-btn bv-icon bv-prev" aria-label="Previous video" title="Previous video ([ or Up arrow)" style="display:none">' + SVG.prev + '</button>' +
          '<button type="button" class="bv-btn bv-icon bv-next" aria-label="Next video" title="Next video (] or Down arrow)" style="display:none">' + SVG.next + '</button>' +
          '<button type="button" class="bv-btn bv-voice" aria-pressed="true">Voice: on</button>' +
          '<button type="button" class="bv-btn bv-cc" aria-pressed="true" aria-label="Captions" title="Captions">CC</button>' +
          '<button type="button" class="bv-btn bv-speed" aria-label="Playback speed" title="Playback speed">1×</button>' +
          '<button type="button" class="bv-btn bv-icon bv-full" aria-label="Full screen" title="Full screen (F)">' + SVG.full + '</button>' +
        '</div></div></div>' +
      '<div class="bv-quiz" hidden></div>';
    host.appendChild(el);
    function q(s) { return el.querySelector(s); }
    var canvas = q(".bv-canvas"), ctx = canvas.getContext("2d", { alpha: false }) || canvas.getContext("2d");
    var snap = document.createElement("canvas"), sctx = snap.getContext("2d");
    var stageEl = q(".bv-stage"), msgEl = q(".bv-msg"), bigBtn = q(".bv-big"), capEl = q(".bv-cap"), quizEl = q(".bv-quiz");
    var seekEl = q(".bv-seek"), fillEl = q(".bv-fill"), thumbEl = q(".bv-thumb"), marksEl = q(".bv-marks"), tipEl = q(".bv-tip");
    var playBtn = q(".bv-play"), voiceBtn = q(".bv-voice"), ccBtn = q(".bv-cc"), speedBtn = q(".bv-speed"), fullBtn = q(".bv-full"), timeEl = q(".bv-time"), sceneEl = q(".bv-scene");
    var prevBtn = q(".bv-prev"), nextBtn = q(".bv-next");
    var aud = new Audio(); aud.preload = "auto";
    try { aud.preservesPitch = true; } catch (e) {}

    var self = { pause: function () { pause(); }, el: el };
    /* test hook: render the scene at an exact moment (t = seconds from the video start)
       into the canvas, without playing, so the motion check can sample frames at any
       spacing. Read-only for the video: it sets the clock, draws, and returns. */
    el.bizRenderAt = function (t) {
      if (!video || !pxW) return null;
      var at = locate(Math.max(0, Math.min(total - .01, t)));
      if (at.i !== idx || !sents.length) setScene(at.i, -1e9);
      idx = at.i; local = at.local; started = true; playing = false;
      fitCanvas(); draw(performance.now());
      return { scene: idx + 1, local: +local.toFixed(2), progress: +(local / L[idx]).toFixed(3) };
    };
    /* read-only snapshot for debugging: document.querySelector(".bv").bizVideoState() */
    el.bizVideoState = function () {
      return { video: video && video.video_id, scene: idx + 1, local: +local.toFixed(2), sceneLength: L[idx] && +L[idx].toFixed(2), position: video ? +pos().toFixed(2) : 0, total: +total.toFixed(2),
        playing: playing, ended: ended, voice: voiceOn, speed: speed, narration: narr.mode + ":" + narr.state, audioTime: +aud.currentTime.toFixed(2), audioPaused: aud.paused, caption: capText,
        layout: (LAYOUTS && LAYOUTS[idx]) || "",
        still: stillName(VIS && VIS.scenes ? VIS.scenes[String(idx)] : null),
        callouts: calloutList(VIS && VIS.scenes ? VIS.scenes[String(idx)] : null).map(function (co) { return co.label; }),
        captionLine: ended ? -1 : captionIdx(),
        activeCallouts: ended ? [] : calloutList(VIS && VIS.scenes ? VIS.scenes[String(idx)] : null).filter(function (co) { return co.cue === captionIdx(); }).map(function (co) { return co.label; }),
        cards: lastCards.slice() };
    };
    /* Resume / playlist state. `currentId` changes when Next/Previous swaps the video in place, so the
       cleanup returned to the caller stays valid (we never re-mount a second player). */
    var currentId = videoId, loadToken = 0, neighbours = { prev: null, next: null }, resumeCtl = null, saveTimer = 0;
    var dead = false, video = null, audioIndex = null, bg = null, scenes = [], sents = [], weights = [];
    var VIS = null;   /* this video's own visual file, when it has one */
    var idx = 0, local = 0, playing = false, ended = false, endStart = 0, visible = true, scrubbing = false;
    var L = [], O = [], total = 0, measured = {}, clipBad = {}, blobs = {}, fadeAt = 0, stillAt = -1e9;
    var raf = 0, lastTick = 0, lastFrame = 0, capText = null, quizShown = false, started = false, seenOnScreen = false, playStart = 0;
    var narr = { token: 0, idx: -1, mode: "none", state: "idle", sent: 0, waitStart: 0, src: "", guard: 0 };
    var pxW = 0, pxH = 0, cssW = 0, cssH = 0;
    var cardAnim = [], cardAnimScene = -1, lastCards = [];   /* per-callout cue state and the last drawn card rects */
    var LAYOUTS = null, layoutSig = "";   /* per-scene numbered-list treatment, built once per video */
    var voiceOn = prefs.voice, ccOn = prefs.cc, speed = prefs.speed, ccAllowed = true;

    /* ---------- clips ---------- */
    function clipMeta(i) {
      var v = audioIndex && audioIndex.videos && audioIndex.videos[video.video_id];
      var c = v && v.clips && v.clips[String(scenes[i].scene_number)];
      return c && c.file && c.duration ? c : null;
    }
    function hasClip(i) { return !!clipMeta(i) && !clipBad[i]; }
    function clipDur(i) { return measured[i] || (clipMeta(i) ? clipMeta(i).duration : 0); }
    function clipUrls(i) {
      var f = String(clipMeta(i).file), wav = f.replace(/\.(webm|wav)$/i, ".mp3") /* every clip is one .mp3 now */
        .replace(/^(\.\.?\/)?assets\/videos\/audio\//, "https://junyi-chai.github.io/fresh-media/subjects/business/assets/videos/audio/"); /* MP3 narration lives in the fresh-media repo (keeps Fresh under the GitHub Pages 1 GB limit) */
      return { webm: new URL(wav, root).href, wav: new URL(wav, root).href };
    }
    /* Clips are fetched whole and played from blob: URLs, so seeking works even on a static server that ignores
       byte ranges. The compressed .webm (Opus) is preferred; the .wav is the fallback. */
    var blobUrls = {};
    function cachedClipUrl(i) { return blobUrls["" + i] || null; }
    function getClip(i, wavOnly) {
      var key = i + (wavOnly ? "w" : "");
      if (blobs[key]) return blobs[key];
      var u = clipUrls(i), first = (CAN_OPUS && !wavOnly) ? u.webm : u.wav;
      var pr = fetchBlob(first).catch(function (e) { if (first === u.wav) throw e; return fetchBlob(u.wav); })
        .then(function (b) { var ou = URL.createObjectURL(b); blobUrls[key] = ou; return ou; });
      blobs[key] = pr;
      pr.catch(function () { delete blobs[key]; delete blobUrls[key]; });
      return pr;
    }

    /* ---------- timeline: a scene lasts as long as its line ---------- */
    function sceneDur(i) { return Math.max(1, scenes[i].end_sec - scenes[i].start_sec); }
    function speechEst(i) { return wordCount(scenes[i].voiceover_script) / 2.5 + .6; }
    function computeTimeline() {
      total = 0;
      scenes.forEach(function (s, i) {
        var d = sceneDur(i);
        if (voiceOn) d = hasClip(i) ? clipDur(i) + .6 : Math.max(d, speechEst(i));
        L[i] = d; O[i] = total; total += d;
      });
      marksEl.innerHTML = scenes.map(function (s, i) { return i ? '<i style="left:' + (O[i] / total * 100).toFixed(3) + '%"></i>' : ""; }).join("");
      seekEl.setAttribute("aria-valuemax", String(Math.round(total)));
    }
    function pos() { return ended ? total : O[idx] + Math.min(local, L[idx]); }
    function locate(t) {
      t = Math.max(0, Math.min(total - .01, t));
      for (var i = scenes.length - 1; i >= 0; i--) if (t >= O[i]) return { i: i, local: t - O[i] };
      return { i: 0, local: 0 };
    }

    /* ---------- narration ---------- */
    function stopNarr() {
      narr.token++;
      clearTimeout(narr.guard);
      try { aud.pause(); } catch (e) {}
      if (narr.mode === "speech" && window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
      narr.state = "idle"; narr.idx = -1;
    }
    function startNarr(offset, fromSentence) {
      stopNarr();
      var tok = narr.token, i = idx;
      narr.idx = i; narr.sent = 0;
      if (!voiceOn) { narr.mode = "none"; narr.state = "done"; return; }
      if (hasClip(i)) {
        narr.mode = "clip";
        if (offset >= clipDur(i) - .15) { narr.state = "done"; return; }
        narr.state = "loading"; narr.waitStart = performance.now();
        var cached = cachedClipUrl(i);
        if (cached) playClip(cached, offset, tok, i);
        else getClip(i).then(function (url) {
          if (tok !== narr.token || dead) return;
          playClip(url, offset, tok, i);
        }, function () { if (tok === narr.token) clipFailed(i, offset); });
        if (i + 1 < scenes.length && hasClip(i + 1)) getClip(i + 1).catch(function () {});
        return;
      }
      startSpeech(offset, fromSentence, tok);
    }
    function playClip(url, offset, tok, i) {
      var switched = narr.src !== url;
      if (switched) { narr.src = url; aud.src = url; }
      aud.defaultPlaybackRate = speed; aud.playbackRate = speed;
      function measure() {
        if (isFinite(aud.duration) && aud.duration > 0 && Math.abs((measured[i] || 0) - aud.duration) > .05) { measured[i] = aud.duration; computeTimeline(); }
      }
      function go() {
        if (tok !== narr.token) return;
        measure();
        try { if (Math.abs(aud.currentTime - offset) > .05) aud.currentTime = offset; } catch (e) {}
        if (!playing) { narr.state = "paused"; return; }
        var pr = aud.play();
        if (pr && pr.catch) pr.catch(function (err) {
          if (tok !== narr.token) return;
          if (err && err.name === "NotAllowedError") { narr.state = "paused"; pause(); }
          else if (err && err.name !== "AbortError") clipFailed(i, offset);
        });
      }
      if (switched && offset <= .05) {
        /* fresh clip, no seek needed: start in this same tick instead of waiting on loadedmetadata.
           The one-shot listener keeps the duration measurement up to date once metadata arrives. */
        aud.addEventListener("loadedmetadata", function once() { aud.removeEventListener("loadedmetadata", once); measure(); });
        go();
        return;
      }
      if (aud.readyState >= 1) { go(); return; }
      /* need metadata to seek: attach the one-shot before any state check can miss the event */
      aud.addEventListener("loadedmetadata", function once() { aud.removeEventListener("loadedmetadata", once); go(); });
    }
    function clipFailed(i, offset) {
      /* a .webm that will not decode gets one more try as .wav, then speech synthesis takes the scene */
      if (!blobs[i + "w"] && CAN_OPUS && !clipBad[i + "w"]) {
        clipBad[i + "w"] = true;
        var tok = narr.token;
        getClip(i, true).then(function (url) { if (tok === narr.token && !dead) playClip(url, offset, tok, i); }, function () { if (tok === narr.token) clipFailed(i, offset); });
        return;
      }
      clipBad[i] = true;
      computeTimeline();
      if (i === idx && playing) startNarr(offset);
    }
    aud.addEventListener("playing", function () { if (narr.mode === "clip" && narr.idx === idx) narr.state = "playing"; });
    aud.addEventListener("waiting", function () { if (narr.mode === "clip" && narr.state === "playing") { narr.state = "loading"; narr.waitStart = performance.now(); } });
    aud.addEventListener("ended", function () { if (narr.mode === "clip" && narr.idx === idx) narr.state = "done"; });
    aud.addEventListener("error", function () { if (narr.mode === "clip" && narr.idx === idx && narr.state !== "idle" && aud.getAttribute("src")) { var i = idx, off = local; narr.src = ""; clipFailed(i, off); } });

    function startSpeech(offset, fromSentence, tok) {
      narr.mode = "speech";
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") { narr.state = "done"; return; }
      var list = sents, start = fromSentence;
      if (start == null) {
        var tot = weights.reduce(function (a, b) { return a + b; }, 0) || 1, acc = 0, est = L[idx];
        start = list.length;
        for (var k = 0; k < list.length; k++) { if ((acc + weights[k] * .5) / tot * est >= offset) { start = k; break; } acc += weights[k]; }
      }
      narr.state = "playing"; narr.sent = Math.min(start, list.length - 1);
      (function say(k, first) {
        if (tok !== narr.token) return;
        if (first) { narr.guard = setTimeout(function () { say(k, false); }, 90); return; }   // Chrome drops speech queued straight after cancel()
        if (k >= list.length) { narr.state = "done"; return; }
        var u = new SpeechSynthesisUtterance(list[k]), v = voices[0];
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
        u.rate = Math.max(.5, Math.min(2, speed)); u.pitch = 1; u.volume = 1;
        var next = function () { if (tok !== narr.token) return; clearTimeout(narr.guard); say(k + 1); };
        u.onstart = function () { if (tok === narr.token) { narr.sent = k; } };
        u.onend = next; u.onerror = next;
        narr.sent = k;
        clearTimeout(narr.guard);
        narr.guard = setTimeout(next, (wordCount(list[k]) / 2.2 / speed + 4) * 1000);
        try { speechSynthesis.speak(u); } catch (e) { next(); }
      })(start, true);
    }
    function narrBusy() {
      if (narr.idx !== idx) return false;
      if (narr.mode === "clip") return narr.state === "loading" || narr.state === "playing";
      if (narr.mode === "speech") return narr.state === "playing";
      return false;
    }

    /* ---------- captions ---------- */
    function setScene(i, t) {
      idx = i;
      stillAt = t == null ? -1e9 : t;   /* instant when loading or seeking, 400 ms fade at a scene cut */
      sents = sentences(scenes[i].voiceover_script);
      weights = sents.map(function (s) { return Math.max(1, wordCount(s)); });
    }
    function captionIdx() {
      if (!sents.length) return -1;
      if (narr.mode === "speech" && narr.idx === idx && narr.state === "playing") return narr.sent;
      var span = (voiceOn && hasClip(idx)) ? clipDur(idx) : L[idx];
      var tot = weights.reduce(function (a, b) { return a + b; }, 0), f = Math.min(1, local / Math.max(.1, span)) * tot, acc = 0;
      for (var k = 0; k < weights.length; k++) { acc += weights[k]; if (f < acc) return k; }
      return weights.length - 1;
    }
    function updateCaption() {
      var t = (!ccOn || ended) ? "" : (sents[captionIdx()] || "");
      if (t !== capText) { capText = t; capEl.textContent = t; }
      return t;
    }

    /* ---------- drawing ---------- */
    function fitCanvas() {
      var sw = stageEl.clientWidth, sh = stageEl.clientHeight;
      if (!sw || !sh) return false;
      var w = Math.min(sw, sh * 16 / 9), h = w * 9 / 16;
      if (Math.abs(w - cssW) > .5 || Math.abs(h - cssH) > .5) { cssW = w; cssH = h; canvas.style.width = w + "px"; canvas.style.height = h + "px"; }
      /* 3x on high-DPI phones keeps fine chart labels crisp; the 2560px budget still bounds memory. */
      var dpr = Math.min(window.devicePixelRatio || 1, 3), pw = Math.round(Math.min(2560, w * dpr)), ph = Math.round(pw * 9 / 16);
      if (pw !== pxW || ph !== pxH) { pxW = canvas.width = snap.width = pw; pxH = canvas.height = snap.height = ph; return true; }
      return false;
    }
    /* ---------- camera ----------
       Every scene gets a continuous camera move across its whole duration, so no scene
       is ever a still picture: a slow push in, a slow pull out, a drift along one axis
       or a slow pan. The move for a scene is its own "camera" in data/video-visuals/<ID>.json
       ({"move":"push","amount":.06}) or, when the file does not name one, is picked from the
       scene's content: one of the moves below, rotated by a stable hash of the video id and
       the scene number, so no two scenes of a video share a move (CAMERA_ROTATE). The old
       "pushIn" entry is read as a push of that amount, so older files mean what they did.
       The math lives at module scope (cameraFor) so the motion check reads the same code. */
    function drawStill(now) {
      var ov = VIS && VIS.scenes ? VIS.scenes[String(idx)] : null;
      var name = stillName(ov);
      if (!name) return;
      var img = stillImage(stillUrl(root, currentId, name));
      if (!img.complete || !img.naturalWidth) return;
      var a = REDUCED ? 1 : ease((now - stillAt) / 400);
      if (a <= 0) return;
      /* cover-fit: fills the frame without stretching if the aspect differs */
      var s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      var dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      /* the camera: one transform tweened from the scene's first frame to its last */
      var cam = cameraFor(ov, idx, video ? video.video_id : currentId);
      var pp = (started || playing) ? Math.max(0, Math.min(1, local / L[idx])) : 0;
      var at = cameraAt(cam, pp, W, H);
      if (REDUCED) at = { z: 1, dx: 0, dy: 0 };
      ctx.save();
      ctx.globalAlpha = a;
      camDepth(ctx, W / 2, H * .5, at, 1);
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.restore();
      /* Light scrim: 22% across the whole frame, a soft bottom fade behind the caption band and a
         small soft gradient behind the scene heading, so text keeps its contrast without dimming
         the whole picture. Drawn in the background layer's depth so it shares its parallax. */
      ctx.save();
      if (!REDUCED) camDepth(ctx, W / 2, H * .5, at, PARALLAX);
      ctx.globalAlpha = a * .22; ctx.fillStyle = "#000000"; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = a;
      var bot = ctx.createLinearGradient(0, H - 190, 0, H);
      bot.addColorStop(0, "rgba(8,22,17,0)"); bot.addColorStop(.55, "rgba(8,22,17,.36)"); bot.addColorStop(1, "rgba(8,22,17,.7)");
      ctx.fillStyle = bot; ctx.fillRect(0, H - 190, W, 190);
      ctx.save();
      ctx.translate(330, 50); ctx.scale(1, .26);
      var hd = ctx.createRadialGradient(0, 0, 0, 0, 0, 520);
      hd.addColorStop(0, "rgba(8,22,17,.8)"); hd.addColorStop(.55, "rgba(8,22,17,.42)"); hd.addColorStop(1, "rgba(8,22,17,0)");
      ctx.fillStyle = hd; ctx.fillRect(-560, -560, 1120, 1120);
      ctx.restore();
      ctx.restore();
    }
    function coversPoint(x, y, w, h, px, py, pad) {
      return px > x - pad && px < x + w + pad && py > y - pad && py < y + h + pad;
    }
    function drawCallouts(now) {
      lastCards = [];
      var ov = VIS && VIS.scenes ? VIS.scenes[String(idx)] : null;
      var list = calloutList(ov);
      if (!list.length) return;
      var a = REDUCED ? 1 : ease((now - stillAt) / 400);
      if (a <= 0) return;
      if (cardAnimScene !== idx || cardAnim.length !== list.length) {
        cardAnim = list.map(function () { return { on: false, start: 0, hideAt: 0 }; });
        cardAnimScene = idx;
      }
      var line = captionIdx();
      var instant = !playing || !started || REDUCED;
      /* card geometry: 220x150 CSS px on a 1244 px stage (1440 viewport), 130x92 on 389 px (390 viewport) */
      var cpl = cssW > 0 ? cssW / W : 1;
      var t01 = Math.max(0, Math.min(1, (cssW - 389) / (1244 - 389)));
      /* one small square icon card: ~120 CSS px at 1440, scaled down on phone */
      var cardCss = Math.round(120 * (0.5 + 0.5 * t01));
      var cw = cardCss / cpl, ch = cardCss / cpl;
      var fsCss = cssW > 0 && cssW < 480 ? 11.5 : 11.5 + 5.5 * t01;
      var fs = Math.round(fsCss / cpl);
      var M = Math.ceil(W * .04), XMAX = W - M;
      var headH = compactHeader(cssW) ? HEADER_H_SMALL : HEADER_H;
      var YMIN = headH + 10, YMAX = Math.floor(H - H * .04) - 8;
      var colPad = 12, thirdW = W / 3;
      var labGap = Math.round(fs * .42), labH = Math.round(fs * 1.75), bh = ch + labGap + labH;
      var dotR = Math.max(5.5, 4.5 / cpl * .8);
      var px1 = 1 / cpl;   /* one CSS pixel in logical units */
      /* 1. which cards are visible: matches the caption line (cue), 250 ms scale in, 200 ms fade out */
      var vis = [], placed = [], i;
      for (i = 0; i < list.length; i++) {
        var co = list[i], st = cardAnim[i], on = line >= 0 && co.cue === line;
        /* a card stays once it has appeared: a later line does not take the earlier points away */
        if (on) st.seen = true;
        var v = 0, sc = 1;
        if (on || (st.seen && line >= 0)) {
          if (!st.on || instant) { st.on = true; st.start = instant ? now - 1000 : now; }
          st.hideAt = 0;
          var k = instant ? 1 : ease((now - st.start) / 250);
          v = k; sc = .9 + .1 * k;
        } else {
          if (st.on) { st.on = false; st.hideAt = instant ? now - 1000 : now + 400; }
          if (st.hideAt && !instant && now - st.hideAt < 200) v = 1 - ease((now - st.hideAt) / 200);
          else { st.hideAt = 0; v = 0; st.seen = false; }
        }
        vis.push({ co: co, v: v, sc: sc });
      }
      /* 2. placement: outer thirds only, below the heading and inside the 4% inset; prefer a slot
            that does not cover the anchor, then the other outer third; never overlap another card */
      function colX(left, co) {
        var gapPx = 30 * px1, ax = co.x * W, x;
        if (left) x = Math.min(thirdW - colPad - cw, ax - cw - gapPx);
        else x = Math.max(2 * thirdW + colPad, ax + gapPx);
        return Math.max(M, Math.min(XMAX - cw, x));
      }
      function tryPlace(co, left, placed) {
        var ax = co.x * W, ay = co.y * H, x = colX(left, co);
        var ys = [YMIN, YMAX - bh, Math.max(YMIN, Math.min(YMAX - bh, ay - ch / 2))];
        var pad = dotR + 26 * px1, best = null;
        for (var j = 0; j < ys.length; j++) {
          var y = ys[j], clash = false;
          for (var q = 0; q < placed.length; q++) {
            var p = placed[q];
            if (x < p.x + p.w + 8 && x + cw + 8 > p.x && y < p.y + p.h + 8 && y + bh + 8 > p.y) { clash = true; break; }
          }
          if (clash) continue;
          if (!coversPoint(x, y, cw, bh, ax, ay, pad)) return { x: x, y: y };
          if (!best) best = { x: x, y: y };
        }
        return best;
      }
      var live = [];
      for (i = 0; i < vis.length; i++) if (vis[i].v > 0.001) live.push(vis[i]);
      var padA = dotR + 26 * px1;
      for (i = 0; i < live.length; i++) {
        var co2 = live[i].co, pref = co2.side !== "right";
        var p1 = tryPlace(co2, pref, placed);
        if (p1 && coversPoint(p1.x, p1.y, cw, bh, co2.x * W, co2.y * H, padA)) {
          var p2 = tryPlace(co2, !pref, placed);
          if (p2 && !coversPoint(p2.x, p2.y, cw, bh, co2.x * W, co2.y * H, padA)) p1 = p2;
        } else if (!p1) {
          p1 = tryPlace(co2, !pref, placed);
        }
        if (!p1) continue;
        placed.push({ x: p1.x, y: p1.y, w: cw, h: bh });
        live[i].rect = p1;
      }
      /* 3. leaders and anchor dots first, so the cards sit above the line ends */
      ctx.save();
      for (i = 0; i < live.length; i++) {
        var lc = live[i], rc = lc.rect;
        if (!rc) continue;
        var cxc = rc.x + cw / 2, cyc = rc.y + ch / 2, ax = lc.co.x * W, ay = lc.co.y * H;
        lc.ax = ax; lc.ay = ay;
        var dx = ax - cxc, dy = ay - cyc, tl = 1;
        if (Math.abs(dx) > 1e-3) tl = Math.min(tl, (cw / 2) / Math.abs(dx));
        if (Math.abs(dy) > 1e-3) tl = Math.min(tl, (ch / 2) / Math.abs(dy));
        var sx0 = cxc + dx * tl, sy0 = cyc + dy * tl;
        var dl = Math.sqrt(dx * dx + dy * dy) || 1;
        var ex = ax - dx / dl * (dotR + 3 * px1), ey = ay - dy / dl * (dotR + 3 * px1);
        ctx.globalAlpha = a * lc.v;
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(11,28,22,.55)"; ctx.lineWidth = Math.max(2.4, 2.6 * px1);
        ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.strokeStyle = hexA(P.accent, .98); ctx.lineWidth = Math.max(1.2, 1.4 * px1);
        ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(ex, ey); ctx.stroke();
        dot(ctx, ax, ay, dotR * 2.2, hexA(P.accent, .22));
        dot(ctx, ax, ay, dotR + Math.max(1.2, 1.6 * px1), "rgba(11,28,22,.85)");
        dot(ctx, ax, ay, dotR, P.accent);
      }
      /* 4. cards: hairline border, soft shadow, drawn icon, label underneath */
      ctx.globalAlpha = 1;
      for (i = 0; i < live.length; i++) {
        var L2 = live[i], R = L2.rect;
        if (!R) continue;
        var ca = a * L2.v;
        if (ca <= 0.001) continue;
        var ccx = R.x + cw / 2, ccy = R.y + ch / 2, rad = 14 * px1;
        ctx.save();
        ctx.globalAlpha = ca;
        if (L2.sc !== 1) { ctx.translate(ccx, ccy); ctx.scale(L2.sc, L2.sc); ctx.translate(-ccx, -ccy); }
        ctx.fillStyle = "rgba(8,20,15,.10)"; rr(ctx, R.x - 7 * px1, R.y + 9 * px1, cw + 14 * px1, ch + 10 * px1, rad + 7 * px1); ctx.fill();
        ctx.fillStyle = "rgba(8,20,15,.16)"; rr(ctx, R.x - 2.5 * px1, R.y + 5 * px1, cw + 5 * px1, ch + 7 * px1, rad + 2.5 * px1); ctx.fill();
        ctx.fillStyle = "#10251f"; rr(ctx, R.x, R.y, cw, ch, rad); ctx.fill();
        /* the card shows a drawn icon for its label, not a piece of the still */
        ctx.save();
        rr(ctx, R.x, R.y, cw, ch, rad); ctx.clip();
        drawCalloutIcon(ctx, L2.co, R, cw, ch);
        ctx.restore();
        ctx.strokeStyle = "rgba(11,28,22,.55)"; ctx.lineWidth = Math.max(1, 1.3 * px1);
        rr(ctx, R.x, R.y, cw, ch, rad); ctx.stroke();
        ctx.strokeStyle = "rgba(246,241,223,.42)"; ctx.lineWidth = Math.max(.8, .8 * px1);
        rr(ctx, R.x + 1.2 * px1, R.y + 1.2 * px1, cw - 2.4 * px1, ch - 2.4 * px1, Math.max(1, rad - 1.2 * px1)); ctx.stroke();
        setFont(ctx, Math.round(fs), 700);
        var tw = Math.min(cw - 10 * px1, ctx.measureText(L2.co.label).width);
        var lwid = Math.min(cw, Math.ceil(tw) + Math.round(fs * 1.05));
        var lx = R.x + (cw - lwid) / 2, ly = R.y + ch + labGap;
        ctx.fillStyle = "rgba(11,28,22,.92)"; rr(ctx, lx, ly, lwid, labH, labH / 2); ctx.fill();
        ctx.strokeStyle = hexA(P.accent, .7); ctx.lineWidth = Math.max(1, 1.1 * px1); rr(ctx, lx, ly, lwid, labH, labH / 2); ctx.stroke();
        ctx.fillStyle = P.ink; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(L2.co.label, lx + lwid / 2, ly + labH / 2 + fs * .04, lwid - Math.round(fs * .7));
        ctx.restore();
      }
      ctx.restore();
      /* record the drawn cards for the read-only debug snapshot */
      for (i = 0; i < live.length; i++) {
        if (!live[i].rect) continue;
        lastCards.push({ label: live[i].co.label, cue: live[i].co.cue, x: +live[i].rect.x.toFixed(1), y: +live[i].rect.y.toFixed(1),
          w: +cw.toFixed(1), h: +bh.toFixed(1), alpha: +live[i].v.toFixed(2), scale: +live[i].sc.toFixed(2) });
      }
    }
    function draw(now) {
      if (!video || !pxW) return;
      ctx.setTransform(pxW / W, 0, 0, pxH / H, 0, 0);
      ctx.globalAlpha = 1;
      setUnit(video.unit_number);
      if (ended) { drawEndCard(ctx, video, bg, (now - endStart) / 1000); fadeAt = 0; lastCards = []; }
      else {
        var scene = scenes[idx], p = Math.max(0, Math.min(1, local / L[idx])), lt = local;
        if (!started && !playing) { p = 1; lt = 9; }   // poster: the first scene fully drawn until play is pressed
        /* the backdrop is the far layer: it takes the same camera at PARALLAX of its strength */
        var camNow = cameraFor(VIS && VIS.scenes ? VIS.scenes[String(idx)] : null, idx, video.video_id);
        var camAt = cameraAt(camNow, started || playing ? p : 0, W, H);
        ctx.save();
        if (!REDUCED) camDepth(ctx, W / 2, H / 2, camAt, PARALLAX);
        ctx.drawImage(bg, 0, 0, W, H);
        ctx.restore();
        drawStill(now);
        if (!REDUCED) {
          var t = pos(), gx = W * (.62 + .2 * Math.sin(t * .05)), gy = H * (.55 + .18 * Math.cos(t * .041));
          var gl = ctx.createRadialGradient(gx, gy, 0, gx, gy, 520);
          gl.addColorStop(0, hexA(P.accent, .1)); gl.addColorStop(1, hexA(P.accent, 0));
          ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
          /* a second, faster-moving glow, and a slow third: the frame itself never sits still */
          var gx2 = W * (.3 + .2 * Math.cos(t * .11)), gy2 = H * (.4 + .2 * Math.sin(t * .09));
          var gl2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, 380);
          gl2.addColorStop(0, hexA(P.accent2, .07)); gl2.addColorStop(1, hexA(P.accent2, 0));
          ctx.fillStyle = gl2; ctx.fillRect(0, 0, W, H);
          var gx3 = W * (.5 + .25 * Math.sin(t * .03 + 1)), gy3 = H * (.5 + .22 * Math.cos(t * .023 + 2));
          var gl3 = ctx.createRadialGradient(gx3, gy3, 0, gx3, gy3, 460);
          gl3.addColorStop(0, hexA(P.accent, .08)); gl3.addColorStop(1, hexA(P.accent, 0));
          ctx.fillStyle = gl3; ctx.fillRect(0, 0, W, H);
        }
        var spoken = updateCaption(), key = video.video_id + ":" + idx, spec = SPECS[key] || autoSpec(scene);
        /* the video's own visual file may replace this scene's diagram; with no file (or no
           entry for this scene) every line below is the untouched original behaviour */
        var ov = VIS && VIS.scenes ? VIS.scenes[String(idx)] : null;
        if (ov && ov.spec) spec = ov.spec;
        var callouts = calloutList(ov);
        var full = (ov && ov.layout) ? ov.layout === "full"
          : (ov && (ov.spec || ov.specRegion)) ? fullWidth(spec)
          : (!SPECS[key] || !!spec.cols || !!spec.recap || !!spec.evalr || !!spec.steps);
        if (callouts.length) full = true;   /* the still and its callouts carry the frame: no label column */
        var sig = currentId + "|" + scenes.length + "|" + (VIS ? 1 : 0);
        if (sig !== layoutSig) { layoutSig = sig; LAYOUTS = listLayoutsFor(currentId, scenes, VIS); }
        var lay = LAYOUTS && LAYOUTS[idx] || "";
        var labelFit = !!(ov && (ov.labelFit === true || (ov.spec && ov.spec.labelFit === true)));
        var R = { x: 49, y: 130, w: full ? W - 98 : W - 400, h: 546 };
        if (ov && ov.specRegion) {
          var sr = ov.specRegion;
          R = { x: Math.max(0, +sr.x || 0), y: Math.max(0, +sr.y || 0), w: Math.max(80, +sr.w || W - 98), h: Math.max(60, +sr.h || 200) };
        }
        ctx.save();
        var z = REDUCED ? 1 : 1 + .035 * p;
        if (z !== 1) { ctx.translate(W / 2, H * .56); ctx.scale(z, z); ctx.translate(-W / 2, -H * .56); }
        /* hideSpec: a callout makes the point, so the generic bullet card that repeats it is not drawn;
           numbers stay canvas-drawn as before, in the scene's own specRegion when the file gives one */
        if (!(ov && ov.hideSpec === true)) {
          try { if (!drawSpec(ctx, spec, R, p, spoken, lay, listHash(video.video_id + ":" + idx)) && !callouts.length) dSteps(ctx, R, p, autoSpec(scene).steps || { items: [] }); }
          catch (e) { ctx.restore(); ctx.save(); if (window.console) console.warn("BizVideo scene", key, e); }
          if (!full && !callouts.length) labelCards(ctx, scene.on_screen_labels, W - 340, 132, 300, p, activeLabel(scene, spoken), labelFit);
        }
        ctx.restore();
        /* the continuous element: always moving, over the diagram and under the cards */
        var motion = (ov && typeof ov.motion === "string" && MOTION_KINDS.indexOf(ov.motion) >= 0) ? ov.motion : autoMotion(spec);
        drawMotion(ctx, motion, started || playing ? p : (lt / Math.max(1, L[idx])), motionItems(spec, R, scene), P.accent, video.video_id + ":" + idx, P.accent2);
        drawCallouts(now);
        drawHeader(ctx, video, scene, idx, started || playing ? p : 0, lt, !!(ov && stillName(ov)), cssW);
        rawText(ctx, "EcBiz Business", W - 49, H - 24, 14, "rgba(246,241,223,.32)", 500, "right");
      }
      if (fadeAt) {
        var a = (now - fadeAt) / 450;
        if (a >= 1 || REDUCED) fadeAt = 0;
        else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - ease(a); ctx.drawImage(snap, 0, 0); ctx.restore(); }
      }
    }
    function render() { if (!video) return; fitCanvas(); draw(performance.now()); updateUI(); }
    var uiPos = -1, uiScene = -1;
    function updateUI() {
      if (!video) return;
      var t = pos(), f = total ? t / total : 0;
      if (Math.abs(t - uiPos) > .04) {
        uiPos = t;
        fillEl.style.transform = "scaleX(" + f.toFixed(4) + ")";
        thumbEl.style.left = (f * 100).toFixed(3) + "%";
        timeEl.textContent = fmt(t) + " / " + fmt(total);
        seekEl.setAttribute("aria-valuenow", String(Math.round(t)));
        seekEl.setAttribute("aria-valuetext", fmt(t) + " of " + fmt(total) + ", scene " + (idx + 1) + " of " + scenes.length);
      }
      if (uiScene !== idx + (ended ? 1000 : 0)) {
        uiScene = idx + (ended ? 1000 : 0);
        sceneEl.textContent = ended ? "Recap" : (idx + 1) + "/" + scenes.length + " · " + (scenes[idx].on_screen_title || "");
      }
      updateCaption();
    }
    function setPlayUI() {
      var label = playing ? "Pause" : (ended ? "Watch again" : "Play");
      playBtn.innerHTML = playing ? SVG.pause : (ended ? SVG.replay : SVG.play);
      playBtn.setAttribute("aria-label", label); playBtn.title = label + " (space)";
      bigBtn.hidden = playing || ended || !video;
      bigBtn.innerHTML = ended ? SVG.replay : SVG.play;
      bigBtn.setAttribute("aria-label", label);
      el.classList.toggle("bv-playing", playing);
      el.classList.toggle("bv-ended", ended);
      el.classList.toggle("bv-started", started);
    }

    /* ---------- the clock ---------- */
    function loop(now) {
      raf = 0;
      if (dead || !playing || !visible) return;
      raf = requestAnimationFrame(loop);
      if (now - lastFrame < 31) return;          // 30 fps cap
      var dt = lastTick ? Math.min(.5, (now - lastTick) / 1000) : 0;
      lastTick = now; lastFrame = now;
      step(dt * speed, now);
      if (!playing && !ended) return;
      draw(now); updateUI();
    }
    function step(dt, now) {
      if (narr.idx !== idx) startNarr(local);
      if (narr.mode === "clip" && narr.state === "loading") {
        if (now - narr.waitStart > 8000) { narr.state = "done"; }   // give up waiting for a stalled clip
        dt = 0;
      }
      local += dt;
      if (narr.mode === "clip" && narr.state === "playing" && !aud.paused) {
        var at = aud.currentTime;
        if (Math.abs(local - at) > .25) local = at;               // the picture follows the voice
      }
      if (local >= L[idx]) {
        if (narrBusy()) { local = L[idx] - .001; return; }       // a scene waits for its line to finish
        next(now);
      }
    }
    function next(now) {
      if (pxW) { sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.drawImage(canvas, 0, 0); fadeAt = REDUCED ? 0 : now; }
      saveProgress(video, scenes[idx].scene_number, pos(), false);
      if (idx + 1 >= scenes.length) { finish(now); return; }
      setScene(idx + 1, now); local = 0; capText = null;
      startNarr(0);
    }
    function finish(now) {
      stopNarr();
      ended = true; playing = false; endStart = now;
      saveProgress(video, scenes[scenes.length - 1].scene_number, total, true);
      setPlayUI(); showQuiz(); updateUI();
      var frames = 0;
      (function endAnim(t) { if (dead || !ended || playing) return; draw(t); if (++frames < 40) requestAnimationFrame(endAnim); })(now);
      if (typeof opts.onEnd === "function") { try { opts.onEnd(); } catch (e) {} }
    }
    function play() {
      if (!video || dead) return;
      PLAYERS.forEach(function (pl) { if (pl !== self) pl.pause(); });
      if (ended) { seekTo(0); }
      playing = true; started = true; lastTick = 0; lastFrame = 0; playStart = performance.now();
      if (!visible) visible = true;   // pressing play means it is being looked at
      setPlayUI();
      var resume = narr.idx === idx && narr.mode === "speech" ? narr.sent : null;
      if (narr.idx === idx && narr.mode === "clip" && narr.state === "paused" && narr.src) {
        aud.playbackRate = speed;
        var pr = aud.play(); narr.state = "playing";
        if (pr && pr.catch) pr.catch(function (err) { if (err && err.name === "NotAllowedError") pause(); });
      } else startNarr(local, resume);
      if (!raf && visible) raf = requestAnimationFrame(loop);
    }
    function pause() {
      if (!playing) return;
      playing = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (narr.mode === "clip") {
        var was = narr.state;
        try { aud.pause(); } catch (e) {}
        if (was === "playing") { narr.state = "paused"; if (isFinite(aud.currentTime) && aud.currentTime > 0) local = Math.min(aud.currentTime, L[idx] - .001); }
        else if (was === "loading") stopNarr();
      }
      else if (narr.mode === "speech") { var s = narr.sent, i = narr.idx; stopNarr(); narr.idx = i; narr.mode = "speech"; narr.sent = s; narr.state = "paused"; }
      setPlayUI(); render();
    }
    function toggle() { if (playing) pause(); else play(); }
    function seekTo(t, keepNarr) {
      var at = locate(t); started = true;
      ended = false; quizHide(); fadeAt = 0;
      if (at.i !== idx || !sents.length) setScene(at.i);
      local = at.local; capText = null;
      if (!keepNarr) { stopNarr(); if (playing) startNarr(local); }
      render();
    }
    function nudge(d) { seekTo(pos() + d); }
    function jumpScene(d) { var i = Math.max(0, Math.min(scenes.length - 1, idx + d)); if (d < 0 && local > 3) i = idx; seekTo(O[i] + .001); }

    /* ---------- quiz ---------- */
    function showQuiz() {
      var qz = video.end_of_video_recap_quiz;
      if (!qz || !qz.question) return;
      quizShown = true; quizEl.hidden = false;
      quizEl.innerHTML = '<p class="bv-qk">Recap question</p><h4>' + esc(qz.question) + '</h4><div class="bv-opts">' +
        (qz.options || []).map(function (o, i) { return '<button type="button" class="bv-opt" data-i="' + i + '"><span>' + String.fromCharCode(65 + i) + '</span>' + esc(o) + '</button>'; }).join("") +
        '</div><p class="bv-exp" hidden></p><div class="bv-qa"><button type="button" class="bv-btn bv-again">' + SVG.replay + ' Watch again</button>' +
        (opts.onClose ? '<button type="button" class="bv-btn bv-done">Close video</button>' : '') + '</div>';
    }
    function quizHide() { if (quizShown) { quizShown = false; quizEl.hidden = true; quizEl.innerHTML = ""; } }
    quizEl.addEventListener("click", function (e) {
      var b = e.target.closest(".bv-opt");
      if (b && !quizEl.querySelector(".bv-opt[data-res]")) {
        var qz = video.end_of_video_recap_quiz, i = +b.dataset.i, ok = i === qz.correct_index;
        if (window.BizMcq) window.BizMcq.record({ correct: ok, source: "video", qid: currentId + ":recap" });
        quizEl.querySelectorAll(".bv-opt").forEach(function (x) { var xi = +x.dataset.i; if (xi === qz.correct_index) x.dataset.res = "right"; else if (xi === i) x.dataset.res = "wrong"; x.disabled = true; });
        var ex = quizEl.querySelector(".bv-exp"); ex.hidden = false;
        ex.innerHTML = "<strong>" + (ok ? "Correct." : "Not quite: the answer is " + String.fromCharCode(65 + qz.correct_index) + ".") + "</strong> " + esc(qz.visual_explanation || "");
        return;
      }
      if (e.target.closest(".bv-again")) { seekTo(0); play(); el.focus({ preventScroll: true }); return; }
      if (e.target.closest(".bv-done") && opts.onClose) opts.onClose();
    });

    /* ---------- controls ---------- */
    function setVoice(on) {
      voiceOn = on; prefs.voice = on; savePrefs();
      voiceBtn.textContent = on ? "Voice: on" : "Voice: off"; voiceBtn.setAttribute("aria-pressed", String(on));
      if (!video) return;
      var keep = local; stopNarr(); computeTimeline(); local = Math.min(keep, L[idx] - .01);
      if (playing) startNarr(local);
      render();
    }
    function setCC(on) {
      ccOn = !!on && ccAllowed;
      ccBtn.hidden = !ccAllowed; ccBtn.disabled = !ccAllowed;
      ccBtn.style.display = ccAllowed ? "" : "none";   /* .bv-btn sets display, so hide explicitly too */
      ccBtn.setAttribute("aria-pressed", String(ccOn));
      ccBtn.setAttribute("aria-label", ccAllowed ? "Captions" : "Captions not available for this video");
      if (ccAllowed) { prefs.cc = ccOn; savePrefs(); }
      el.classList.toggle("bv-nocc", !ccOn);
      if (!ccOn) { capText = ""; capEl.textContent = ""; }
    }
    function setSpeed(s) {
      speed = s; prefs.speed = s; savePrefs(); speedBtn.textContent = (s === 1 ? "1" : String(s)) + "×";
      speedBtn.setAttribute("aria-label", "Playback speed " + s + "×");
      try { aud.playbackRate = s; aud.defaultPlaybackRate = s; } catch (e) {}
    }
    setVoice(voiceOn); setCC(ccOn); setSpeed(speed);
    playBtn.addEventListener("click", toggle);
    bigBtn.addEventListener("click", function () { play(); el.focus({ preventScroll: true }); });
    canvas.addEventListener("click", function () { toggle(); el.focus({ preventScroll: true }); });
    q(".bv-back").addEventListener("click", function () { nudge(-5); });
    q(".bv-fwd").addEventListener("click", function () { nudge(5); });
    prevBtn.addEventListener("click", function () { goAdjacent(-1); });
    nextBtn.addEventListener("click", function () { goAdjacent(1); });
    voiceBtn.addEventListener("click", function () { setVoice(!voiceOn); });
    ccBtn.addEventListener("click", function () { setCC(!ccOn); });
    speedBtn.addEventListener("click", function () { var list = [0.75, 1, 1.25, 1.5]; setSpeed(list[(list.indexOf(speed) + 1) % list.length]); });
    if (opts.onClose) q(".bv-close").addEventListener("click", function () { opts.onClose(); });

    /* seek bar: drag to scrub, scene markers, hover tip */
    function frac(e) { var r = seekEl.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width))); }
    function showTip(e) {
      if (!video) return;
      var f = frac(e), at = locate(f * total);
      tipEl.hidden = false; tipEl.textContent = fmt(f * total) + " · " + (scenes[at.i].on_screen_title || "Scene " + (at.i + 1));
      var r = seekEl.getBoundingClientRect(), tw = tipEl.offsetWidth, x = f * r.width;
      tipEl.style.left = Math.max(tw / 2, Math.min(r.width - tw / 2, x)) + "px";
    }
    var wasPlaying = false, scrubRaf = 0, scrubT = 0;
    seekEl.addEventListener("pointerdown", function (e) {
      if (!video || e.button > 0) return;
      e.preventDefault(); scrubbing = true; wasPlaying = playing; seekEl.setPointerCapture(e.pointerId);
      if (playing) { playing = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } stopNarr(); }
      el.classList.add("bv-scrub"); scrubT = frac(e) * total; seekTo(scrubT, true); showTip(e);
    });
    seekEl.addEventListener("pointermove", function (e) {
      showTip(e);
      if (!scrubbing) return;
      scrubT = frac(e) * total;
      if (!scrubRaf) scrubRaf = requestAnimationFrame(function () { scrubRaf = 0; seekTo(scrubT, true); });
    });
    function endScrub() {
      if (!scrubbing) return;
      scrubbing = false; el.classList.remove("bv-scrub"); tipEl.hidden = true;
      stopNarr(); seekTo(scrubT, true);
      if (wasPlaying) play(); else setPlayUI();
    }
    seekEl.addEventListener("pointerup", endScrub);
    seekEl.addEventListener("pointercancel", endScrub);
    seekEl.addEventListener("pointerleave", function () { if (!scrubbing) tipEl.hidden = true; });

    el.addEventListener("keydown", function (e) {
      if (!video || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest && e.target.closest(".bv-quiz, .bv-resume")) return;
      var k = e.key;
      if (k === " " || k === "Spacebar" || k === "k" || k === "K") { e.preventDefault(); if (!e.repeat) toggle(); }
      else if (k === "ArrowRight") { e.preventDefault(); if (e.shiftKey) jumpScene(1); else nudge(5); }
      else if (k === "ArrowLeft") { e.preventDefault(); if (e.shiftKey) jumpScene(-1); else nudge(-5); }
      /* '[' / ']' and Up/Down are free: the existing keys above use Space/K, Left/Right, PageUp/Down,
         Home/End, F and Escape, and Left/Right with Shift already jumps scenes. */
      else if (k === "[" || k === "ArrowUp") { e.preventDefault(); if (!e.repeat) goAdjacent(-1); }
      else if (k === "]" || k === "ArrowDown") { e.preventDefault(); if (!e.repeat) goAdjacent(1); }
      else if (k === "PageDown") { e.preventDefault(); jumpScene(1); }
      else if (k === "PageUp") { e.preventDefault(); jumpScene(-1); }
      else if (k === "Home") { e.preventDefault(); seekTo(0); }
      else if (k === "End") { e.preventDefault(); seekTo(total - .02); }
      else if (k === "f" || k === "F") { e.preventDefault(); toggleFull(); }
      else if (k === "Escape" && el.classList.contains("bv-fs")) { e.preventDefault(); toggleFull(); }
    });
    el.addEventListener("keyup", function (e) { if ((e.key === " " || e.key === "Spacebar") && !(e.target.closest && e.target.closest(".bv-quiz, .bv-resume"))) e.preventDefault(); });

    /* fullscreen, with a CSS fallback for phones that cannot full-screen an element (iPhone Safari) */
    function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
    function isFull() { return fsEl() === el || el.classList.contains("bv-fs"); }
    function toggleFull() {
      if (isFull()) {
        if (el.classList.contains("bv-fs")) { el.classList.remove("bv-fs"); document.documentElement.classList.remove("bv-lock"); onFs(); }
        else if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      var req = el.requestFullscreen || el.webkitRequestFullscreen;
      var pseudo = function () { el.classList.add("bv-fs"); document.documentElement.classList.add("bv-lock"); onFs(); };
      if (!req) { pseudo(); return; }
      var settled = false, fallback = function () { if (!settled) { settled = true; if (fsEl() !== el) pseudo(); } };
      try {
        var r = req.call(el);
        if (r && r.then) r.then(function () { settled = true; try { screen.orientation.lock("landscape").catch(function () {}); } catch (e) {} }, fallback);
        setTimeout(fallback, 800);   // some embedded browsers neither enter full screen nor reject
      } catch (e) { fallback(); }
    }
    function onFs() {
      if (fsEl() === el && el.classList.contains("bv-fs")) { el.classList.remove("bv-fs"); document.documentElement.classList.remove("bv-lock"); }
      var on = isFull();
      el.classList.toggle("bv-full-on", on);
      fullBtn.innerHTML = on ? SVG.exit : SVG.full;
      fullBtn.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
      fullBtn.title = on ? "Exit full screen (F)" : "Full screen (F)";
      requestAnimationFrame(function () { if (!dead) render(); });
    }
    fullBtn.addEventListener("click", toggleFull);
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);

    /* draw only while on screen: pause when scrolled away or when the tab is hidden */
    var io = null, ro = null;
    if (window.IntersectionObserver) {
      /* A player that has not been on screen yet (it may still be scrolling into view) keeps going for a moment. */
      io = new IntersectionObserver(function (es) {
        var e = es[es.length - 1], v = e.isIntersecting && (e.intersectionRatio >= .3 || isFull());
        if (v) seenOnScreen = true;
        if (!v && playing && (seenOnScreen || performance.now() - playStart > 3000)) { visible = false; pause(); return; }
        visible = v || !seenOnScreen;
        if (visible && playing && !raf) raf = requestAnimationFrame(loop);
      }, { threshold: [0, .3, .6] });
      io.observe(el);
    }
    function onVis() { if (document.hidden && playing) { saveNow(); pause(); } }
    document.addEventListener("visibilitychange", onVis);
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (!dead && fitCanvas() && !playing) render(); }); ro.observe(stageEl); }
    else window.addEventListener("resize", render);

    /* ---------- progress (additive: existing saveProgress() on scene change/finish is untouched) ---------- */
    function saveNow() {
      if (!video || dead) return;
      var payload = { seconds: pos(), scene: (scenes[idx] && scenes[idx].scene_number) || idx + 1, completed: !!ended };
      if (window.BizVideoResume && typeof window.BizVideoResume.write === "function") {
        try { window.BizVideoResume.write(currentId, payload); return; } catch (e) {}
      }
      saveProgress(video, payload.scene, payload.seconds, payload.completed);  /* fallback keeps the same re-read-and-merge path */
    }

    /* Show the inline chooser only for a real, unfinished watch position. It blocks autoplay until the
       viewer picks; no stored value is changed here. */
    function offerResume() {
      var R = window.BizVideoResume;
      if (!R || typeof R.read !== "function" || typeof R.shouldOffer !== "function" || typeof R.choice !== "function") return false;
      var rec;
      try { rec = R.read(currentId); } catch (e) { return false; }
      if (!R.shouldOffer(rec)) return false;
      var at = Math.max(0, Math.min(rec.watched_sec, Math.max(0, total - .02)));
      resumeCtl = R.choice(el, rec, {
        before: q(".bv-bar"),
        onPick: function (seconds) {
          if (dead || !video) return;
          seekTo(seconds);
          play();
          el.focus({ preventScroll: true });
        }
      });
      resumeCtl.show();
      return true;
    }

    /* ---------- next / previous video in the same unit ---------- */
    function showAdjacent(nb) {
      [[prevBtn, nb.prev], [nextBtn, nb.next]].forEach(function (pair) {
        var btn = pair[0], other = pair[1];
        btn.disabled = !other;
        btn.style.display = other ? "" : "none";   /* .bv-icon sets display, so [hidden] is not enough */
        if (other) btn.setAttribute("aria-label", (other === nb.prev ? "Previous" : "Next") + " video: " + (other.video_title || other.video_id || other.id || ""));
      });
    }
    function localNeighbours(id, list, unit) {
      var scoped = list.filter(function (v) { return v && (v.unit_number || v.unit) === unit; }), i;
      for (i = 0; i < scoped.length; i++) if ((scoped[i].video_id || scoped[i].id) === id) break;
      if (i >= scoped.length) return { prev: null, next: null };
      return { prev: i > 0 ? scoped[i - 1] : null, next: i < scoped.length - 1 ? scoped[i + 1] : null };
    }
    function goAdjacent(dir) {
      if (dead) return;
      var other = dir < 0 ? neighbours.prev : neighbours.next;
      if (!other) return;
      var id = other.video_id || other.id;
      if (id && id !== currentId) { saveNow(); loadInto(id); }   /* switching is a close for the old video */
    }

    /* ---------- load / reload the merged 86-video list ---------- */
    function loadInto(id) {
      currentId = id;
      var tok = ++loadToken;
      stopNarr();
      try { aud.removeAttribute("src"); aud.load(); } catch (e) {}
      Object.keys(blobs).forEach(function (k) { blobs[k].then(function (u) { URL.revokeObjectURL(u); }, function () {}); });
      blobs = {}; blobUrls = {}; measured = {}; clipBad = {};
      playing = false; ended = false; started = false; seenOnScreen = false;
      idx = 0; local = 0; capText = null; uiPos = -1; uiScene = -1; fadeAt = 0; stillAt = -1e9; playStart = 0; endStart = 0;
      VIS = null;
      /* the video's own visual file is fetched alongside the data; it can only change the
         picture, never a start/end time, the voiceover, captions or the narration clips */
      loadVisuals(root, currentId).then(function (v) {
        if (dead || tok !== loadToken || !v) return;
        VIS = v;
        preloadStills(root, currentId, v);
        if (playing) stillAt = performance.now();
        if (!playing) render();
      });
      quizHide();
      if (resumeCtl) { resumeCtl.destroy(); resumeCtl = null; }
      showAdjacent({ prev: null, next: null });
      ccAllowed = true; setCC(ccOn);
      msgEl.textContent = "Loading the video…"; msgEl.hidden = false;
      setPlayUI();

      loadData(root).then(function (d) {
        if (dead || tok !== loadToken) return;
        video = d.by[currentId];
        if (!video) { msgEl.textContent = "That video was not found."; return; }
        audioIndex = d.audio;
        var list = Object.keys(d.by).map(function (k) { return d.by[k]; });   /* manifest first, then syllabus points */
        if (opts.playlist && opts.playlist.length) {
          list = opts.playlist.map(function (x) { return (typeof x === "string" && d.by[x]) ? d.by[x] : x; });
        }
        var group = opts.group != null ? opts.group : video.unit_number;
        var R = window.BizVideoResume;
        neighbours = (R && typeof R.neighbours === "function")
          ? R.neighbours(currentId, list, group)
          : localNeighbours(currentId, list, group);
        showAdjacent(neighbours);
        /* Only the 25 topic videos have an indexed caption track. A syllabus-point video stays fully playable:
           narration comes from the audio index (all 86), and the CC control is hidden rather than left waiting. */
        d.captionsP.then(function (capIdx) {
          if (dead || tok !== loadToken || !video) return;
          ccAllowed = !!(capIdx && capIdx[video.video_id]);
          setCC(ccOn);
        }).catch(function () { });
        scenes = video.scenes || [];
        el.setAttribute("aria-label", "Concept video: " + video.video_title);
        q(".bv-kicker").textContent = "Unit " + video.unit_number + " · " + video.chapter_code + " · " + (video.chapter_title || "");
        q(".bv-title").textContent = video.video_title;
        setUnit(video.unit_number);
        el.style.setProperty("--bv-accent", P.accent);
        bg = makeBackdrop(video);
        computeTimeline(); setScene(0); local = 0;
        msgEl.hidden = true;
        setPlayUI(); render();
        if (!offerResume() && opts.autoplay !== false) play();
      }).catch(function () { if (!dead && tok === loadToken) msgEl.textContent = "The video did not load. Check your connection and try again."; });
    }

    PLAYERS.push(self);
    saveTimer = setInterval(saveNow, 10000);
    loadInto(videoId);

    return function cleanup() {
      if (dead) return;
      saveNow();   /* final position on close/cleanup */
      if (saveTimer) { clearInterval(saveTimer); saveTimer = 0; }
      dead = true; playing = false;
      if (raf) cancelAnimationFrame(raf);
      stopNarr();
      try { aud.removeAttribute("src"); aud.load(); } catch (e) {}
      Object.keys(blobs).forEach(function (k) { blobs[k].then(function (u) { URL.revokeObjectURL(u); }, function () {}); });
      blobUrls = {};
      if (io) io.disconnect(); if (ro) ro.disconnect(); else window.removeEventListener("resize", render);
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
      if (fsEl() === el) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
      document.documentElement.classList.remove("bv-lock");
      var k = PLAYERS.indexOf(self); if (k >= 0) PLAYERS.splice(k, 1);
      if (el.parentNode) el.parentNode.removeChild(el);
    };
  }

  window.BizVideo = {
    mount: mount,
    stopAll: function () { PLAYERS.forEach(function (p) { p.pause(); }); },
    /* read-only hook for the repo's diagram check (tests/): draws one spec, no UI use */
    _diagram: {
      draw: function (ctx, spec, R, p, spoken, unit, layout, seed) { setUnit(unit || 1); return drawSpec(ctx, spec, R, p, spoken, layout, seed); },
      auto: autoSpec,
      specs: SPECS,
      full: fullWidth,
      layouts: listLayoutsFor,
      /* the camera is pure math over the scene progress, so the motion check can read it */
      camera: cameraFor,
      cameraAt: cameraAt,
      parallax: PARALLAX,
      cameraMoves: CAMERA_MOVES,
      motions: MOTION_KINDS,
      autoMotion: autoMotion,
      motionItems: motionItems,
      contentShare: contentShare,
      darkThin: DARK_THIN,
      countText: countText,
      markerAt: markerAt,
      stagger: staggered
    }
  };
})();
