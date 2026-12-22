/* Literature video lessons, built the same way as Chemistry's: one video for every chapter of the novel and
   every scene of the play. Each frame is drawn live on a canvas from a script of scenes (a cold open, the
   illustrated story, part cards, key points, a quotation to learn, pause-and-think questions, exam tips and a
   checklist), so a video costs a few kilobytes and can be scrubbed. One narrator, the Kokoro af_heart voice
   used across Literature, reads the whole video: each video's MP3 and scene timings are rendered by
   .lit-narration (GitHub Actions) and kept outside the main branch. Until a recording matches the script,
   the illustrated story plays its own recording and the device's voice reads the rest.
   Routes: #videos · #video/<text>/<number>                                                                   */
const LitVideo = (() => {
  const W = 960, H = 540, TAU = Math.PI * 2;
  // Recorded narration for whole videos (set once .lit-narration has published a matching recording).
  const AUDIO_BASE = "https://raw.githubusercontent.com/206713-dotcom/fresh/4190438099958a35fcbc7dd76a97c139a2cd11d4/lit-video-audio/";
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, sg = (u, a, b) => ez((u - a) / (b - a));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const COL = {ink: "#f1fbf3", dim: "#b4d6c0", gold: "#ffd84a", leaf: "#8fe0a8", pink: "#ff8fc2", green: "#55dc92", blue: "#8ccaff", line: "rgba(200,255,220,.2)"};
  const SERIF = '"Source Serif 4", Georgia, serif', SANS = "Jost, sans-serif";
  const TEXTS = ["hullabaloo", "midsummer"];
  const words = s => String(s).split(/\s+/).filter(Boolean).length;
  const sentences = s => String(s).trim().split(/(?<=[.!?])\s+/).filter(Boolean);

  /* ---------- the script for one chapter or scene ---------- */
  function script(id, i) {
    const guide = setTextGuides[id], entry = guide.entries[i];
    if (!entry) return null;
    const [key, title, , subtitle, summary, phrase, analysis, speaker] = entry;
    const data = setTextPath[id]?.units?.[key] || {};
    const shots = setTextStoryboards[id]?.[key] || [];
    const rec = typeof setTextRecordings === "object" ? setTextRecordings[id]?.[key] : null;
    const label = setTextLabel(guide, entry);
    const next = guide.entries[i + 1];
    const whole = guide.unit === "Chapter" ? "novel" : "play";
    const goal = (data.goal || "").replace(/^After this (chapter|scene),? you can /i, "");
    const quote = data.quote ? {k: "quote", q: data.quote[0], who: data.quote[1], p: data.quote[2]} :
      phrase ? {k: "quote", q: phrase, who: speaker || "", p: analysis} : null;
    const chapters = [
      {t: "The story", sub: subtitle, noTitle: true, s: [
        {k: "intro", n: `${guide.title}. ${label}: ${title}.${goal ? " By the end of this video, you will be able to " + goal.replace(/\.$/, "") + "." : ""}`, min: 7},
        ...shots.map((shot, j) => ({k: "art", h: shot[2], n: shot[3], j, cue: shot[4], fixed: rec?.points[j]?.duration, starts: rec?.points[j]?.starts})),
      ]},
      {t: "What matters", sub: "The points to remember" + (quote ? ", and a quotation to learn" : ""), s: [
        {k: "pts", h: "Key points", p: data.points?.length ? data.points : [summary]},
        ...(quote ? [quote] : []),
      ]},
    ];
    if (data.check?.length) chapters.push({t: "Your turn", sub: `${data.check.length} questions. Pause the video and decide before the answer appears.`,
      s: data.check.map(([q, opts, ai, why]) => ({k: "q", q, opts, ai, w: why ? String(why).replace(/^Why:\s*/i, "").replace(/^./, c => c.toUpperCase()) : ""}))});
    const exam = [];
    if (data.think) exam.push({k: "tip", h: "Plan this exam question", p: data.think});
    if (data.link) exam.push({k: "tip", link: 1, h: "Link it to the whole " + whole, p: data.link});
    exam.push({k: "sum", h: "Checklist", p: [
      goal ? "I can " + goal.replace(/\.$/, "") + "." : "I can retell what happens in " + label + ".",
      quote ? "I know the key points and the quotation." : "I know the key points.",
      data.check?.length ? "I can answer the quick-check questions." : "I have read the summary.",
    ], next: next ? setTextLabel(guide, next) + " · " + next[1] : "Whole-text essays on the " + whole});
    chapters.push({t: "Exam focus", sub: "Turn what you know into marks", s: exam});
    return prepare({id, i, key, label, title, book: guide.title, drama: guide.unit === "Scene", intro: data.goal || summary, summary,
      audio: rec ? setTextMedia + rec.key + ".mp3" : null, chapters});
  }

  // As in Chemistry: every part opens with a title card; a question becomes two scenes, the question with a
  // countdown and then the answer with the reason.
  function prepare(v) {
    const scenes = [], chapters = []; let qn = 0;
    const total = v.chapters.reduce((a, c) => a + c.s.filter(x => x.k === "q").length, 0);
    v.chapters.forEach((c, ci) => {
      chapters.push({t: c.t, at: scenes.length});
      if (!c.noTitle) scenes.push({k: "title", ch: ci, n: `Part ${ci + 1}: ${c.t}. ${c.sub || ""}`.trim(), t: c.t, sub: c.sub || "", min: 4});
      c.s.forEach(x => {
        if (x.k === "q") {
          qn++;
          const letters = x.opts.map((o, j) => "ABCD"[j] + ": " + o.replace(/[.?!]$/, "") + ".").join(" ");
          scenes.push(Object.assign({}, x, {ch: ci, phase: 0, qi: qn, qt: total, n: `Question ${qn}. ${x.q} ${letters} Pause the video and choose.`, min: 10}));
          scenes.push(Object.assign({}, x, {ch: ci, phase: 1, qi: qn, qt: total, n: `The answer is ${"ABCD"[x.ai]}: ${x.opts[x.ai].replace(/[.?!]$/, "")}. ${x.w}`.trim()}));
        } else if (x.k === "pts") scenes.push(Object.assign({ch: ci, n: x.h + ". " + x.p.join(" ")}, x));
        else if (x.k === "sum") scenes.push(Object.assign({ch: ci, n: "Before you move on, check you can say yes to each of these. " + x.p.join(" ") + " Next up: " + x.next + "."}, x));
        else if (x.k === "quote") scenes.push(Object.assign({ch: ci, n: `A quotation to learn${x.who ? ", from " + x.who : ""}. ${x.q.replace(/\s*\/\s*/g, " ")}. ${x.p}`}, x));
        else if (x.k === "tip") scenes.push(Object.assign({ch: ci, n: x.h + ". " + x.p}, x));
        else scenes.push(Object.assign({ch: ci}, x));
      });
    });
    return time(Object.assign({}, v, {scenes, chapters, questions: qn}));
  }
  function time(v) {
    let at = 0; v.artStart = v.artEnd = null;
    v.scenes.forEach(s => {
      s.d = s.rd || s.fixed || Math.max(s.min || 4, words(s.n) / 2.9 + 1.1);
      s.t0 = at;
      if (s.k === "art") { if (v.artStart === null) v.artStart = at; v.artEnd = at + s.d; }
      at += s.d;
    });
    v.chapters.forEach(c => { c.t0 = v.scenes[c.at].t0; });
    v.dur = at;
    return v;
  }
  // The recording belongs to this exact script: a hash of every scene's spoken words and shortest length.
  const cueList = v => v.scenes.map(s => [s.n, s.k === "art" ? 0 : s.min || 0]);
  const sig = v => { let h = 0x811c9dc5; const str = "lit1" + JSON.stringify(cueList(v)); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); };
  const trackId = v => v.id + "-" + v.key;
  async function withTrack(v) {
    if (v.track !== undefined || !AUDIO_BASE) return v;
    v.track = null;
    try {
      const r = await fetch(AUDIO_BASE + trackId(v) + ".json"); if (!r.ok) return v;
      const j = await r.json(), h = sig(v);
      if (j.sig !== h || !Array.isArray(j.d) || j.d.length !== v.scenes.length) return v;
      v.scenes.forEach((s, i) => { s.rd = j.d[i]; s.starts = j.st?.[i] || [0]; s.spoken = j.sp?.[i]; s._cap = null; });
      time(v);
      v.track = AUDIO_BASE + trackId(v) + ".mp3?h=" + h;
    } catch {}
    return v;
  }
  const cache = new Map();
  const get = (id, i) => { const k = id + "/" + i; if (!cache.has(k)) cache.set(k, script(id, i)); return cache.get(k); };

  /* ---------- drawing ---------- */
  function wrap(g, s, maxW) {
    const out = [];
    String(s).split("\n").forEach(par => { let line = ""; par.split(" ").forEach(w => { const t = line ? line + " " + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); });
    return out;
  }
  const font = o => `${o.it ? "italic " : ""}${o.wt || 400} ${o.px || 24}px ${o.serif ? SERIF : SANS}`;
  function text(g, s, x, y, o = {}) {
    const px = o.px || 24, a = o.a == null ? 1 : o.a; if (a <= 0.01) return y + (o.max ? measure(g, s, o) : px * 1.32);
    g.save(); g.globalAlpha *= cl(a); g.fillStyle = o.col || COL.ink; g.font = font(o); g.textAlign = o.al || "left"; g.textBaseline = "top";
    if (o.shadow) { g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 14; }
    const L = o.max ? wrap(g, s, o.max) : [String(s)], lh = o.lh || px * 1.32;
    L.forEach((l, i) => g.fillText(l, x, y + i * lh)); g.restore();
    return y + L.length * lh;
  }
  function measure(g, s, o) { g.save(); g.font = font(o); const n = wrap(g, s, o.max).length; g.restore(); return n * (o.lh || (o.px || 24) * 1.32); }
  function fit(g, items, o, room) {   // the largest size ≤ o.px at which the items fit in the room
    for (let px = o.px; px > 13; px -= 1) {
      const h = items.reduce((a, s) => a + measure(g, s, Object.assign({}, o, {px, lh: px * (o.k || 1.35)})) + (o.gap || 0), 0);
      if (h <= room) return px;
    }
    return 14;
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  function glass(g, x, y, w, h, a = 1, o = {}) {
    g.save(); g.globalAlpha *= cl(a); rr(g, x, y, w, h, o.r || 20);
    g.fillStyle = o.fill || "rgba(7,26,15,.66)"; g.fill();
    g.lineWidth = o.lw || 1.5; g.strokeStyle = o.stroke || COL.line; g.stroke(); g.restore();
  }
  const rnd = i => ((Math.sin(i * 91.341) * 17289.529) % 1 + 1) % 1;

  // the illustrated plates: one live canvas for the story, small stills for backgrounds and side panels
  const art = document.createElement("canvas"); art.width = 1080; art.height = 540;
  let plates = 0;
  const stills = new Map();
  function still(v, j, size = "s") {
    const k = v.id + v.key + j + size + plates;
    if (stills.has(k)) return stills.get(k);
    if (stills.size > 40) stills.clear();
    const c = document.createElement("canvas");
    c.width = size === "s" ? 96 : 480; c.height = size === "s" ? 54 : 270;
    try {
      setTextArt.paint(art, v.drama, 2, 0.55, v.key, j, 0.7, 0);
      const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(art, 60, 0, 960, 540, 0, 0, c.width, c.height);
    } catch {}
    stills.set(k, c); return c;
  }
  const storyCount = v => v.scenes.filter(x => x.k === "art").length;
  // every slide sits on a blurred, slowly drifting plate from this chapter, tinted green
  function backdrop(g, v, s, T) {
    const n = Math.max(1, storyCount(v)), j = (s.ch + (s.qi || 0)) % n;
    const img = still(v, j, "s"), z = 1.12 + Math.sin(T * 0.07) * 0.04, dx = Math.sin(T * 0.05) * 24;
    g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(img, (W - W * z) / 2 + dx, (H - H * z) / 2, W * z, H * z); g.restore();
    const tint = g.createLinearGradient(0, 0, W, H); tint.addColorStop(0, "rgba(5,24,13,.84)"); tint.addColorStop(1, "rgba(8,38,21,.74)");
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(W * 0.75, H * 0.2, 20, W * 0.75, H * 0.2, 520); glow.addColorStop(0, "rgba(255,216,74,.10)"); glow.addColorStop(1, "rgba(255,216,74,0)");
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) {   // drifting motes of light
      g.save(); g.globalAlpha = 0.1 + rnd(i + 5) * 0.16; g.fillStyle = i % 3 ? COL.leaf : COL.gold;
      const x = ((rnd(i) * 960 + T * 8 * (rnd(i + 3) - 0.3)) % 960 + 960) % 960, y = 40 + rnd(i + 7) * 460 + Math.sin(T * 0.5 + i) * 10;
      g.beginPath(); g.arc(x, y, 1.2 + rnd(i + 2) * 2.4, 0, TAU); g.fill(); g.restore();
    }
  }
  // top bar: where you are in the book, and which of the four parts you are in
  function topbar(g, v, s, u) {
    const a = sg(u, 0, 0.1), label = (v.drama ? "MIDSUMMER" : "HULLABALOO") + " · " + v.label.toUpperCase();
    g.save(); g.font = font({px: 13, wt: 600}); const w = g.measureText(label).width + 28; g.restore();
    glass(g, 40, 26, w, 30, a, {r: 15, fill: "rgba(7,26,15,.55)"});
    text(g, label, 54, 34, {px: 13, wt: 600, col: COL.gold, a});
    const n = v.chapters.length, x0 = W - 40 - n * 34;
    v.chapters.forEach((c, i) => {
      g.save(); g.globalAlpha = a; g.fillStyle = i === s.ch ? COL.gold : i < s.ch ? COL.leaf : "rgba(255,255,255,.22)";
      rr(g, x0 + i * 34, 38, 28, 6, 3); g.fill(); g.restore();
    });
  }
  function numberBadge(g, x, y, r, label, fill, ink, a) {
    g.save(); g.globalAlpha *= cl(a); g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
    text(g, label, x, y - r * 0.62, {px: r * 1.1, wt: 700, al: "center", col: ink, a});
  }
  function ring(g, u, d, col, x, y, r) {
    const k = 1 - u;
    g.save(); g.strokeStyle = "rgba(255,255,255,.15)"; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    g.strokeStyle = col; g.lineCap = "round"; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.stroke(); g.restore();
    text(g, String(Math.ceil(k * d)), x, y - 13, {px: 22, al: "center", wt: 600});
  }
  // the four answer cards for a question, laid out once per scene
  function qLayout(g, s) {
    if (s._q) return s._q;
    const qpx = s.q.length > 120 ? 26 : 30, qo = {px: qpx, max: 820, lh: qpx * 1.28};
    const qh = measure(g, s.q, qo);
    let px = 24, cardH = 0, whyPx = 21, whyH = 0;
    for (; px > 14; px--) {
      cardH = Math.max(76, Math.max(...s.opts.map(o => measure(g, o, {px, max: 330, lh: px * 1.3}))) + 30);
      whyPx = Math.min(21, px);
      whyH = s.w ? measure(g, s.w, {px: whyPx, max: 790, lh: whyPx * 1.35}) + 52 : 0;
      if (qh + 24 + cardH * 2 + 12 + (whyH ? whyH + 16 : 0) <= H - 104) break;
    }
    const block = qh + 24 + cardH * 2 + 12 + (whyH ? whyH + 16 : 0);
    const qy = Math.max(106, 84 + (H - 104 - block) / 2), top = qy + qh + 24;
    s._q = {qo, qy, top, px, cardH, whyPx, whyH, cards: s.opts.map((o, j) => ({x: j % 2 ? 490 : 60, y: top + Math.floor(j / 2) * (cardH + 12), w: 410, h: cardH, o}))};
    return s._q;
  }

  const DRAW = {
    intro(g, s, u, t, T, v) {
      try { setTextArt.paint(art, v.drama, t, cl(u * 0.5), v.key, 0, cl(u * 0.4), 0); g.drawImage(art, 60, 0, 960, 540, 0, 0, W, H); } catch {}
      const fade = g.createLinearGradient(0, H * 0.25, 0, H); fade.addColorStop(0, "rgba(5,22,12,0)"); fade.addColorStop(1, "rgba(5,22,12,.94)");
      g.fillStyle = fade; g.fillRect(0, 0, W, H);
      const bar = 46 * sg(u, 0, 0.12); g.fillStyle = "#020a05"; g.fillRect(0, 0, W, bar); g.fillRect(0, H - bar, W, bar);
      text(g, v.book.toUpperCase(), 60, 272, {px: 15, wt: 600, col: COL.gold, a: sg(u, 0.05, 0.2), shadow: 1});
      text(g, v.label, 60, 298, {px: 26, wt: 400, col: COL.dim, a: sg(u, 0.08, 0.24), shadow: 1});
      text(g, v.title, 60, 334, {px: 56, wt: 600, serif: true, max: 840, lh: 62, a: sg(u, 0.12, 0.3), shadow: 1});
      const steps = v.chapters.map(c => c.t), a = sg(u, 0.45, 0.6);
      let x = 60;
      steps.forEach((st, i) => {
        g.save(); g.font = font({px: 15, wt: 500}); const w = g.measureText(st).width + 44; g.restore();
        glass(g, x, H - bar - 52, w, 34, a * sg(u, 0.45 + i * 0.05, 0.55 + i * 0.05), {r: 17, fill: "rgba(255,255,255,.08)"});
        text(g, (i + 1) + "  " + st, x + 16, H - bar - 44, {px: 15, wt: 500, a: a * sg(u, 0.45 + i * 0.05, 0.55 + i * 0.05)});
        x += w + 10;
      });
    },
    title(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const a = sg(u, 0, 0.15);
      g.save(); g.globalAlpha = a * 0.9; g.font = `700 230px ${SANS}`; g.lineWidth = 2.5; g.strokeStyle = COL.gold; g.textBaseline = "top";
      g.strokeText(String(s.ch + 1).padStart(2, "0"), 70 - 20 * (1 - a), 120); g.restore();
      text(g, `PART ${s.ch + 1} OF ${v.chapters.length}`, 420, 170, {px: 16, wt: 600, col: COL.gold, a});
      text(g, s.t, 420, 198, {px: 58, wt: 300, a: sg(u, 0.05, 0.22), max: 500, lh: 64});
      g.save(); g.globalAlpha = sg(u, 0.1, 0.25); g.fillStyle = COL.gold; g.fillRect(420, 286, 90 * sg(u, 0.1, 0.35), 3); g.restore();
      if (s.sub) text(g, s.sub, 420, 306, {px: 22, col: COL.dim, a: sg(u, 0.15, 0.35), max: 480, lh: 30});
    },
    art(g, s, u, t, T, v) {
      const dur = s.d, starts = s.starts || [0], cue = s.cue;
      const pivot = cue === undefined ? dur / 2 : (starts[cue] + (starts[cue + 1] ?? dur)) / 2;
      const progress = t <= pivot ? 0.5 * t / pivot : 0.5 + 0.5 * (t - pivot) / (dur - pivot);
      const c0 = starts[cue] ?? 0, c1 = starts[cue + 1] ?? dur;
      const effect = cue === undefined ? progress : (t - c0) / (c1 - c0);
      const second = starts[1] === undefined ? 0 : cl((t - starts[1]) / ((starts[2] ?? dur) - starts[1]));
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      try {
        setTextArt.paint(art, v.drama, still ? 0 : t, still ? 0.58 : cl(progress), v.key, s.j, still ? 0.67 : cl(effect), still ? 0 : second);
        g.drawImage(art, 60, 0, 960, 540, 0, 0, W, H);
      } catch {}
      const shade = g.createLinearGradient(0, H - 150, 0, H); shade.addColorStop(0, "rgba(4,18,10,0)"); shade.addColorStop(1, "rgba(4,18,10,.75)");
      g.fillStyle = shade; g.fillRect(0, H - 150, W, 150);
      const a = sg(u, 0, 0.06);
      g.save(); g.font = font({px: 26}); const w = Math.min(860, g.measureText(s.h).width + 48); g.restore();
      glass(g, 36, H - 100, Math.max(w, 200), 70, a, {r: 16, fill: "rgba(5,22,12,.7)"});
      text(g, `THE STORY · ${s.j + 1} OF ${storyCount(v)}`, 58, H - 90, {px: 12, wt: 600, col: COL.gold, a});
      text(g, s.h, 58, H - 70, {px: 26, a});
      g.save(); g.globalAlpha = a; g.fillStyle = COL.gold; g.fillRect(36, H - 100 + 70 - 3, Math.max(w, 200) * cl(t / dur), 3); g.restore();
    },
    pts(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const n = Math.max(1, storyCount(v)), a = sg(u, 0, 0.1);
      glass(g, 40, 84, 300, 420, a, {r: 22, fill: "rgba(0,0,0,.25)"});
      g.save(); rr(g, 46, 90, 288, 408, 18); g.clip();
      const k = Math.min(n - 1, Math.floor(u * n)), img = still(v, k, "l"), z = 408 / 270 * 1.06, iw = 480 * z;
      g.globalAlpha = a; g.drawImage(img, 46 - (iw - 288) * (0.5 + 0.4 * Math.sin(T * 0.08)), 90 - 408 * 0.03, iw, 408 * 1.06);
      const sh = g.createLinearGradient(0, 300, 0, 498); sh.addColorStop(0, "rgba(4,18,10,0)"); sh.addColorStop(1, "rgba(4,18,10,.85)"); g.fillStyle = sh; g.fillRect(46, 300, 288, 198);
      g.restore();
      text(g, v.label, 66, 456, {px: 15, wt: 600, col: COL.gold, a});
      text(g, s.h, 380, 84, {px: 38, wt: 300, a});
      g.save(); g.globalAlpha = a; g.fillStyle = COL.gold; g.fillRect(380, 136, 70 * sg(u, 0, 0.15), 3); g.restore();
      const px = fit(g, s.p, {px: 23, max: 500, k: 1.35, gap: 20}, H - 170 - 40);
      let y = 162;
      s.p.forEach((p, i) => {
        const r = sg(u, 0.05 + i * 0.7 / s.p.length, 0.12 + i * 0.7 / s.p.length);
        numberBadge(g, 396, y + px * 0.68, 15, String(i + 1), COL.gold, "#0b2416", r);
        y = text(g, p, 426, y + (1 - r) * 10, {px, max: 500, lh: px * 1.35, a: r}) + 20;
      });
    },
    quote(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const a = sg(u, 0, 0.1), big = s.q.length > 90, qo = {px: big ? 30 : 38, serif: true, it: true, max: 720, lh: big ? 42 : 52};
      g.save(); g.font = font(qo); const lines = wrap(g, s.q, qo.max); g.restore();
      const px = fit(g, [s.p], {px: 21, max: 700, k: 1.42}, 150), ph = measure(g, s.p, {px, max: 700, lh: px * 1.42});
      const h = 70 + lines.length * qo.lh + (s.who ? 34 : 0) + 22 + ph + 40, top = Math.max(80, (H - h) / 2 + 12);
      glass(g, 60, top, 840, h, a, {r: 26});
      text(g, "QUOTATION TO LEARN", 100, top + 24, {px: 14, wt: 600, col: COL.gold, a});
      text(g, "“", 92, top + 34, {px: 130, serif: true, col: COL.gold, a: a * 0.5});
      let y = top + 70; const sweep = sg(u, 0.12, 0.34);
      lines.forEach((line, i) => {   // the highlighter sweeps under each line, as in Chemistry's notes
        g.save(); g.font = font(qo); const lw = g.measureText(line).width; g.restore();
        const p = cl(sweep * lines.length - i);
        g.save(); g.globalAlpha = a * 0.85; g.fillStyle = "rgba(255,216,74,.3)"; g.fillRect(150, y + qo.lh * 0.52, lw * p, qo.lh * 0.36); g.restore();
        text(g, line, 150, y, Object.assign({}, qo, {max: 0, a: sg(u, 0.03, 0.15)}));
        y += qo.lh;
      });
      if (s.who) y = text(g, "— " + s.who, 150, y + 6, {px: 20, wt: 500, col: COL.gold, a: sg(u, 0.1, 0.22)});
      text(g, s.p, 150, y + 22, {px, max: 700, lh: px * 1.42, col: COL.dim, a: sg(u, 0.18, 0.32)});
    },
    q(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const L = qLayout(g, s), answer = !!s.phase;
      text(g, answer ? `QUESTION ${s.qi} OF ${s.qt} · THE ANSWER` : `YOUR TURN · QUESTION ${s.qi} OF ${s.qt}`, 60, L.qy - 26, {px: 14, wt: 600, col: answer ? COL.green : COL.pink});
      text(g, s.q, 60, L.qy, L.qo);
      L.cards.forEach((c, j) => {
        const right = j === s.ai, enter = answer ? 1 : sg(u, 0.04 + j * 0.05, 0.12 + j * 0.05);
        const dim = answer && !right ? 1 - 0.62 * sg(u, 0, 0.12) : 1;
        const glow = answer && right ? sg(u, 0, 0.12) : 0;
        g.save(); g.globalAlpha = dim;
        glass(g, c.x, c.y + (1 - enter) * 12, c.w, c.h, enter, {r: 16, fill: glow ? `rgba(85,220,146,${0.1 + glow * 0.16})` : "rgba(7,26,15,.62)", stroke: glow ? COL.green : answer ? COL.line : "rgba(255,143,194,.4)", lw: glow ? 2.5 : 1.5});
        const th = measure(g, c.o, {px: L.px, max: 330, lh: L.px * 1.3}), ty = c.y + (c.h - th) / 2 + (1 - enter) * 12;
        numberBadge(g, c.x + 30, c.y + c.h / 2 + (1 - enter) * 12, 16, glow ? "✓" : "ABCD"[j], glow ? COL.green : answer ? "rgba(255,255,255,.18)" : COL.pink, "#0b2416", enter);
        text(g, c.o, c.x + 60, ty, {px: L.px, max: 330, lh: L.px * 1.3, a: enter});
        g.restore();
      });
      if (!answer) { ring(g, u, s.d, COL.pink, W - 74, L.qy - 8, 26); return; }
      if (s.w) {
        const y = L.cards[3].y + L.cardH + 16, a = sg(u, 0.12, 0.25);
        glass(g, 60, y, 840, L.whyH, a, {r: 16, fill: "rgba(85,220,146,.1)", stroke: "rgba(85,220,146,.4)"});
        text(g, "WHY", 84, y + 14, {px: 13, wt: 600, col: COL.green, a});
        text(g, s.w, 84, y + 34, {px: L.whyPx, max: 790, lh: L.whyPx * 1.35, a});
      }
    },
    tip(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const col = s.link ? COL.blue : COL.green, a = sg(u, 0, 0.1);
      const hh = measure(g, s.h, {px: 32, max: 680}), px = fit(g, [s.p], {px: 30, max: 680, serif: !s.link, k: 1.4}, 300), ph = measure(g, s.p, {px, max: 680, serif: !s.link, lh: px * 1.4});
      const h = Math.max(150, 44 + 22 + hh + 22 + ph + 40), top = Math.max(84, (H - h) / 2 + 14);
      glass(g, 60, top, 840, h, a, {r: 26});
      const cx = 128, cy = top + 70;
      g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, 36, 0, TAU); g.fill(); g.restore();
      g.save(); g.globalAlpha = a; g.strokeStyle = "#0b2416"; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
      if (s.link) { g.arc(cx - 10, cy, 10, Math.PI * 0.5, Math.PI * 1.5); g.moveTo(cx - 10, cy - 10); g.lineTo(cx + 10, cy - 10); g.arc(cx + 10, cy, 10, -Math.PI * 0.5, Math.PI * 0.5); g.lineTo(cx - 10, cy + 10); }
      else { g.moveTo(cx - 16, cy + 16); g.lineTo(cx + 12, cy - 12); g.moveTo(cx - 20, cy + 20); g.lineTo(cx - 14, cy + 14); }
      g.stroke(); g.restore();
      text(g, s.link ? "THE BIG PICTURE" : "EXAM TIP", 186, top + 44, {px: 14, wt: 600, col, a});
      const y = text(g, s.h, 186, top + 66, {px: 32, wt: 400, max: 680, a: sg(u, 0.03, 0.15)});
      text(g, s.p, 186, y + 22, {px, max: 680, lh: px * 1.4, serif: !s.link, a: sg(u, 0.1, 0.25)});
    },
    sum(g, s, u, t, T, v) {
      backdrop(g, v, s, T); topbar(g, v, s, u);
      const a = sg(u, 0, 0.1);
      text(g, s.h, 60, 84, {px: 38, wt: 300, a});
      g.save(); g.globalAlpha = a; g.fillStyle = COL.green; g.fillRect(60, 136, 70 * sg(u, 0, 0.15), 3); g.restore();
      let y = 168;
      s.p.forEach((p, i) => {
        const r = sg(u, 0.08 + i * 0.16, 0.2 + i * 0.16);
        g.save(); g.globalAlpha = r; g.strokeStyle = COL.green; g.lineWidth = 3; g.beginPath(); g.arc(80, y + 16, 15, -Math.PI / 2, -Math.PI / 2 + TAU * r); g.stroke();
        if (r > 0.8) { g.lineCap = "round"; g.beginPath(); g.moveTo(73, y + 16); g.lineTo(79, y + 22); g.lineTo(89, y + 10); g.stroke(); }
        g.restore();
        y = text(g, p, 112, y + 2, {px: 24, max: 760, lh: 32, a: r}) + 22;
      });
      const r = sg(u, 0.65, 0.78);
      g.save(); g.font = font({px: 22, wt: 500}); const w = Math.min(840, g.measureText("Next up: " + s.next).width + 60); g.restore();
      glass(g, 60, H - 104, w, 56, r, {r: 28, fill: "rgba(255,216,74,.14)", stroke: "rgba(255,216,74,.55)"});
      text(g, "Next up: " + s.next + "  →", 88, H - 89, {px: 22, wt: 500, col: COL.gold, a: r});
    },
  };

  /* ---------- the device voice, used until a recording matches the script ---------- */
  const SS = "speechSynthesis" in window ? window.speechSynthesis : null;
  let VOICE = null;
  function pickVoice() {   // a clear female English voice, as close as possible to the recorded narrator
    if (!SS) return null; if (VOICE) return VOICE; let vs = []; try { vs = SS.getVoices() || []; } catch {}
    const en = vs.filter(v => /^en([-_]|$)/i.test(v.lang || "")); if (!en.length) return null;
    const sc = v => { const n = v.name || ""; let k = 0;
      if (/female|woman|samantha|serena|kate|susan|hazel|libby|sonia|emma|aria|jenny|zira|karen|moira|tessa|fiona|victoria|allison|ava|olivia|maisie|natasha|clara|amy|joanna|salli|kimberly|google uk english female|google us english/i.test(n)) k += 14;
      if (/\bmale\b|daniel|arthur|oliver|ryan|george|alex|fred|thomas|david|mark|guy|james|tom\b/i.test(n) && !/female/i.test(n)) k -= 12;
      if (v.localService) k += 3; if (/en[-_]GB/i.test(v.lang)) k += 3; else if (/en[-_](US|AU|IE|NZ)/i.test(v.lang)) k += 2;
      if (/premium|enhanced|natural|neural/i.test(n)) k += 5; if (/compact|novelty|whisper|bells|bubbles|cellos|zarvox|trinoids|jester|organ|bad news|good news|boing|albert|junior|ralph|superstar|wobble/i.test(n)) k -= 8; return k; };
    en.sort((a, b) => sc(b) - sc(a)); VOICE = en[0]; return VOICE;
  }
  if (SS) try { SS.addEventListener("voiceschanged", () => { VOICE = null; }); } catch {}
  const unlock = () => { if (!SS || unlock.done) return; unlock.done = true; try { const u = new SpeechSynthesisUtterance("."); u.volume = 0; SS.speak(u); } catch {} };
  const say = s => String(s).replace(/[‘’“”]/g, "").replace(/·/g, ",").replace(/—|–/g, ", ").replace(/\s+/g, " ").trim();
  const VOX = SS ? {
    speak: (s, r) => new Promise(ok => { try { SS.cancel(); const u = new SpeechSynthesisUtterance(say(s)), v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB"; u.rate = cl(r, 0.5, 2); u.pitch = 1.05; u.onend = ok; u.onerror = ok; if (SS.paused) SS.resume(); SS.speak(u); } catch { ok(); } }),
    stop: () => { try { SS.cancel(); } catch {} },
  } : null;

  /* ---------- the player ---------- */
  let stopActive = null, current = null;
  function player(root, v) {
    const S = v.scenes;
    root.innerHTML = `<div class="vl-player film"><div class="film-stage"><canvas width="${W}" height="${H}" role="img" aria-label="Video lesson: ${esc(v.label)}, ${esc(v.title)}"></canvas><button type="button" class="film-big" aria-label="Play the video"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="vl-flash" aria-hidden="true"><svg viewBox="0 0 24 24"></svg></div></div><div class="vl-cap" aria-hidden="true"><span></span></div>
      <div class="vl-bar"><div class="vl-track"><i class="vl-fill"></i>${v.chapters.slice(1).map(c => `<b style="left:${c.t0 / v.dur * 100}%"></b>`).join("")}</div><input type="range" min="0" max="${v.dur}" step="0.1" value="0" aria-label="Position in the video"></div>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><button type="button" class="chip vl-sk" data-sk="-1" aria-label="Previous scene">⏮</button><button type="button" class="chip vl-sk" data-sk="1" aria-label="Next scene">⏭</button><span class="film-time">0:00 / ${mmss(v.dur)}</span><span class="vl-sp"></span><button type="button" class="chip film-rate" aria-label="Playback speed">1×</button><button type="button" class="chip vl-cc" aria-pressed="true" title="Captions">CC</button><button type="button" class="chip vl-voice" aria-pressed="true">Voice: on</button><button type="button" class="chip vl-fs" aria-label="Full screen">⛶</button></div></div>`;
    const c = root.querySelector("canvas"), g = c.getContext("2d"), big = root.querySelector(".film-big"), pp = root.querySelector(".film-pp"), bar = root.querySelector("input[type=range]"),
      fill = root.querySelector(".vl-fill"), time = root.querySelector(".film-time"), rateB = root.querySelector(".film-rate"), voiceB = root.querySelector(".vl-voice"), flashEl = root.querySelector(".vl-flash");
    const saved = setTextPathStore.read(v.id);
    let T = cl(saved.pos[v.key] || 0, 0, v.dur - 1), playing = false, last = 0, raf = 0, dead = false, rate = 1, speaking = false, spoken = -1, token = 0, spokeAt = 0, saveAt = 0, kickAt = 0, lastCh = -1, maxSeen = 0;
    let narr = true; try { narr = JSON.parse(localStorage.getItem("fresh-workspace:literature:video-voice") ?? "true"); } catch {}
    let cc = true; try { cc = JSON.parse(localStorage.getItem("fresh-workspace:literature:video-cc") ?? "true"); } catch {}
    const remember = (name, value) => { try { localStorage.setItem("fresh-workspace:literature:" + name, JSON.stringify(value)); } catch {} };
    const persist = () => setTextPathStore.update(v.id, st => { st.pos[v.key] = T >= v.dur - 1 ? 0 : Math.round(T * 10) / 10; st.seen[v.key] = Math.max(st.seen[v.key] || 0, Math.round(maxSeen * 100) / 100); });

    // captions: timed sentence by sentence where there is a recording, one short phrase at a time
    const capEl = root.querySelector(".vl-cap"), capTx = capEl.firstChild, ccB = root.querySelector(".vl-cc");
    let capNow = null;
    const pieces = sen => { const w = sen.split(" "); if (w.length <= 14) return [sen]; const n = Math.ceil(w.length / 12), size = Math.ceil(w.length / n), out = []; for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(" ")); return out; };
    const capOf = sc => {
      if (sc._cap) return sc._cap;
      const list = sentences(String(sc.n || "").replace(/\s+/g, " "));
      const timed = sc.starts && (sc.k === "art" ? (v.track || sc.fixed) : v.track) && sc.starts.length >= list.length;
      const speak = timed ? sc.d : Math.max(0.5, Math.min(sc.d - 0.3, words(sc.n) / 2.9 + 0.3));
      const spans = timed ? list.map((x, j) => [sc.starts[j], sc.starts[j + 1] ?? (sc.spoken || sc.d)]) : (() => { const tot = list.reduce((a, x) => a + x.length, 0) || 1; let acc = 0.08; return list.map(x => { const st = acc; acc += x.length / tot * (speak - 0.08); return [st, acc]; }); })();
      sc._cap = [];
      list.forEach((sen, j) => { const parts = pieces(sen), [a, b] = spans[j], len = parts.reduce((x, p) => x + p.length, 0) || 1; let at = a; parts.forEach(p => { sc._cap.push([at, p]); at += (b - a) * p.length / len; }); });
      sc._capEnd = timed ? sc.d : speak + 1.2; return sc._cap;
    };
    const caption = (sc, t) => {
      let txt = "";
      if (cc) { const L = capOf(sc); if (t <= sc._capEnd) for (const q of L) { if (t >= q[0]) txt = q[1]; else break; } }
      if (txt !== capNow) { capNow = txt; capTx.textContent = txt; capEl.classList.toggle("on", !!txt); }
    };
    const setCC = () => { ccB.setAttribute("aria-pressed", cc); ccB.classList.toggle("off", !cc); capEl.hidden = !cc; };
    setCC();
    ccB.addEventListener("click", () => { cc = !cc; remember("video-cc", cc); setCC(); capNow = null; draw(); });
    const flash = on => { flashEl.firstChild.innerHTML = on ? '<path d="M8 5v14l11-7z" fill="currentColor"/>' : '<path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/>'; flashEl.classList.remove("on"); void flashEl.offsetWidth; flashEl.classList.add("on"); };

    // the recording: a whole-video track drives the picture throughout; otherwise the story's own recording
    // drives the illustrated part and the device voice reads the rest
    const full = !!v.track;
    let au = null;
    if (full || (v.audio && v.artStart !== null)) {
      au = new Audio(); au.preload = full ? "auto" : "metadata"; au.src = full ? v.track : v.audio; au.muted = full && !narr;
      au.addEventListener("error", () => { const was = playing; au = null; if (full && was) { set(false); set(true); } });
    }
    const base = () => full ? 0 : v.artStart;
    const inAudio = t => full ? !!au : v.artStart !== null && t >= v.artStart && t < v.artEnd - 0.05 && narr;
    const kick = () => {
      if (!au || !playing) return;
      try { au.playbackRate = rate; } catch {}
      const want = T - base();
      if (au.readyState > 0 && Math.abs(au.currentTime - want) > 0.3) { try { au.currentTime = want; } catch {} }
      else if (au.readyState === 0) au.addEventListener("loadedmetadata", () => { if (au && inAudio(T)) { try { au.currentTime = T - base(); } catch {} } }, {once: true});
      try { const p = au.play(); if (p && p.catch) p.catch(err => { if (err && err.name === "NotAllowedError" && playing) { set(false); big.hidden = false; } }); } catch {}
    };
    const setVoice = () => { voiceB.textContent = "Voice: " + (narr ? "on" : "off"); voiceB.setAttribute("aria-pressed", narr); voiceB.hidden = !VOX && !au; if (full && au) au.muted = !narr; };
    setVoice();
    const at = t => { let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
    const hush = () => { token++; speaking = false; spoken = -1; if (VOX) VOX.stop(); if (au) au.pause(); };
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, Math.round(c.clientWidth * dpr)); if (c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } }
    function draw() {
      size(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#08190f"); bg.addColorStop(1, "#12351f"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      const i = at(T), s = S[i], t = Math.min(s.d, T - s.t0), u = t / s.d;
      g.save(); try { (DRAW[s.k] || DRAW.pts)(g, s, u, t, T, v); } catch {} g.restore();
      const fade = Math.min(1, t / 0.35, (s.d - t) / 0.3 + 0.001); if (fade < 1) { g.fillStyle = `rgba(4,16,9,${(1 - cl(fade)) * 0.65})`; g.fillRect(0, 0, W, H); }
      caption(s, t);
      if (s.ch !== lastCh) { lastCh = s.ch; root.dispatchEvent(new CustomEvent("vl-chapter", {detail: s.ch})); }
      maxSeen = Math.max(maxSeen, T / v.dur);
      bar.value = T; fill.style.width = (T / v.dur * 100) + "%"; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
    }
    function finish() { T = v.dur; maxSeen = 1; set(false); persist(); draw(); root.dispatchEvent(new CustomEvent("vl-ended")); }
    function tick(now) {
      if (dead || !playing) return; const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (au && inAudio(T)) {
        if (au.ended) T = full ? v.dur : v.artEnd;
        else if (au.paused) { if (now - kickAt > 700) { kickAt = now; kick(); } }
        else if (!au.seeking) T = full ? Math.min(v.dur, au.currentTime) : Math.max(T, Math.min(v.artEnd, v.artStart + au.currentTime));
      } else {
        if (au && !au.paused) au.pause();
        const i = at(T), s = S[i], end = s.t0 + s.d;
        if (narr && VOX && s.k !== "art" && spoken !== i) { spoken = i; speaking = true; spokeAt = now; const my = ++token, done = () => { if (my === token) speaking = false; }; try { VOX.speak(s.n, rate).then(done, done); } catch { speaking = false; } }
        if (speaking && now - spokeAt > (s.d * 1.6 / rate + 4) * 1000) speaking = false;   // a voice that never reports the end must not freeze the video
        if (speaking && T + dt * rate >= end - 0.05) { T = end - 0.05; draw(); raf = requestAnimationFrame(tick); return; }   // the picture waits for the voice
        T += dt * rate;
      }
      if (T >= v.dur - 0.02) return finish();
      if (now - saveAt > 3000) { saveAt = now; persist(); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function set(on) {
      playing = on;
      if (on) { if (stopActive && stopActive !== stopMe) stopActive(); stopActive = stopMe; big.hidden = true; if (T >= v.dur - 0.05) T = 0; last = performance.now(); kickAt = last; cancelAnimationFrame(raf); if (inAudio(T)) kick(); raf = requestAnimationFrame(tick); }
      else { hush(); persist(); }
      pp.textContent = on ? "❚❚" : "▶"; pp.setAttribute("aria-label", on ? "Pause" : "Play");
    }
    function stopMe() { if (playing) set(false); }
    const seek = t => { T = cl(t, 0, v.dur - 0.01); hush(); if (playing && inAudio(T)) { kickAt = performance.now(); kick(); } persist(); draw(); };
    big.addEventListener("click", () => { unlock(); set(true); });
    pp.addEventListener("click", () => { unlock(); set(!playing); flash(playing); });
    c.addEventListener("click", () => { unlock(); set(!playing); flash(playing); });
    bar.addEventListener("input", () => seek(+bar.value));
    root.querySelectorAll(".vl-sk").forEach(b => b.addEventListener("click", () => { const i = at(T), j = cl(i + +b.dataset.sk, 0, S.length - 1); seek(+b.dataset.sk < 0 && T - S[i].t0 > 2 ? S[i].t0 : S[j].t0); }));
    rateB.addEventListener("click", () => { rate = {1: 1.25, 1.25: 1.5, 1.5: 2, 2: 0.75, 0.75: 1}[rate]; rateB.textContent = rate + "×"; if (au) au.playbackRate = rate; if (speaking) { const keep = T; hush(); T = keep; } });
    voiceB.addEventListener("click", () => { narr = !narr; remember("video-voice", narr); setVoice(); if (!full) { if (!narr) hush(); else if (playing && inAudio(T)) kick(); } });
    root.querySelector(".vl-fs").addEventListener("click", () => { const el = root.querySelector(".vl-player"); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); });
    const onKey = e => { if (!root.isConnected || /input|textarea|select|button/i.test(e.target.tagName || "")) return; if (e.key === " " || e.key === "k") { e.preventDefault(); set(!playing); flash(playing); } else if (e.key === "ArrowRight") seek(T + 10); else if (e.key === "ArrowLeft") seek(T - 10); };
    document.addEventListener("keydown", onKey);
    const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener("visibilitychange", onVis);
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { if (!playing) draw(); }); ro.observe(c); }
    if (T > 5) big.setAttribute("aria-label", "Carry on from " + mmss(T));
    setTextArt.preload(v.drama, () => { plates++; if (!dead && !playing) draw(); });
    draw();
    return {seek, play: () => { unlock(); set(true); }, stop: () => { dead = true; if (playing) hush(); if (au) { au.pause(); au.removeAttribute("src"); try { au.load(); } catch {} au = null; } persist(); cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onVis); if (ro) ro.disconnect(); }};
  }

  /* ---------- pages ---------- */
  const unitName = id => setTextGuides[id].unit === "Chapter" ? "chapter" : "scene";
  const bookName = id => setTextGuides[id].unit === "Chapter" ? "Novel" : "Play";

  function partsOf(id) {
    const guide = setTextGuides[id], parts = setTextPath[id]?.parts;
    const indexOf = value => guide.entries.findIndex(entry => entry[0] === String(value));
    if (!parts?.length) return [["All " + unitName(id) + "s", 0, guide.entries.length - 1, ""]];
    // a part of one unit may give just its start: [name, from, about]
    return parts.map(([name, from, to, about]) => indexOf(to) < 0 && about === undefined ? [name, indexOf(from), indexOf(from), to] : [name, indexOf(from), indexOf(to), about]);
  }

  // A topic card, as on Chemistry's video hub: number, title and where you are with it.
  function topicCard(id, i, state, next) {
    const guide = setTextGuides[id], entry = guide.entries[i], key = entry[0], v = get(id, i);
    const seen = state.seen[key] || 0, done = state.done[key], score = state.scores[key], total = setTextPath[id]?.units?.[key]?.check?.length;
    const status = done ? "✓ Done" : seen > 0.02 ? "Watched " + Math.round(seen * 100) + "%" : i === next ? "▶ Up next" : "🎬 Ready";
    return `<a class="panel ps-topic vl-topic${done ? " is-done" : ""}${i === next ? " is-next" : ""}" href="#video/${id}/${i + 1}">
      <span class="ps-n">${esc(setTextLabel(guide, entry))} · ${mmss(v.dur)}</span><b>${esc(entry[1])}</b>
      <small>${status}${score !== undefined && total ? " · " + score + "/" + total : ""}</small>
      <i class="vl-topic-bar" style="--seen:${done ? 1 : seen}"></i></a>`;
  }

  function pathView(id) {
    const guide = setTextGuides[id], state = setTextPathStore.read(id);
    const next = guide.entries.findIndex(entry => !state.done[entry[0]]);
    return partsOf(id).map(([name, from, to, about], i) => {
      const slice = guide.entries.slice(from, to + 1), done = slice.filter(entry => state.done[entry[0]]).length;
      return `<section class="ps-stage vl-part"><header>${LitLook.book((id === "hullabaloo" ? "hb-" : "md-") + (i + 1))}<h3>${esc(name)}</h3><span>${done}/${slice.length} done</span></header>${about ? `<p>${esc(about)}</p>` : ""}
        <div class="ps-topics">${slice.map((_, k) => topicCard(id, from + k, state, next)).join("")}</div></section>`;
    }).join("");
  }

  function heroView(id) {
    const guide = setTextGuides[id], state = setTextPathStore.read(id), total = guide.entries.length;
    const done = guide.entries.filter(entry => state.done[entry[0]]).length, next = guide.entries.findIndex(entry => !state.done[entry[0]]);
    const target = next < 0 ? 0 : next, entry = guide.entries[target];
    const minutes = Math.round(guide.entries.reduce((sum, _, i) => sum + get(id, i).dur, 0) / 60);
    const questions = guide.entries.reduce((sum, _, i) => sum + get(id, i).questions, 0);
    return `<a class="vl-banner" href="#video/${id}/${target + 1}"><span class="vl-play">▶</span><span>
      <b>${next < 0 ? "Path complete · watch again from the start" : (done ? "Carry on: " : "Start the path: ") + esc(setTextLabel(guide, entry)) + " · " + esc(entry[1])}</b>
      <small>${total} ${unitName(id)} videos · ${minutes} min · ${questions} pause-and-think questions · ${done} of ${total} done</small></span>
      <span class="vl-ring" style="--done:${Math.round(done / total * 100)}" aria-hidden="true"></span></a>`;
  }

  // #videos/<text> puts that text's videos first
  function hub(first) {
    return `<header class="page-head vl-head"><p class="kicker">Watch · one video for every chapter and scene</p>
      <p>Work through the novel and the play in order. Each Hullabaloo chapter has a teacher talking you through it on the board (the illustrated story version is one tap away); the play's videos tell the story with illustrated scenes. All of them give you the key points, a quotation to learn, questions to pause and think about, and an exam tip. Mark each one done as you go.</p></header>
      ${TEXTS.filter(id => setTextGuides[id]).sort((a, b) => (b === first) - (a === first)).map(id => `<section class="vl-text" data-pick="${id === "hullabaloo" ? "novel" : "play"}"><h2><small>${bookName(id)}</small>${esc(setTextGuides[id].title)}</h2><p class="vl-text-more"><a href="#texts/${id}">Characters, themes and essays →</a></p>${heroView(id)}${pathView(id)}</section>`).join("")}`;
  }

  function checkView(id, key) {
    const check = setTextPath[id]?.units?.[key]?.check;
    if (!check?.length) return "";
    const best = setTextPathStore.read(id).scores[key];
    return `<section class="panel vl-check" data-check="${esc(key)}"><h2>Check yourself</h2>
      <p>The same questions as the video. Tap an answer to see if you were right.${best !== undefined ? ` <b>Your best: ${best}/${check.length}</b>` : ""}</p>
      <ol>${check.map(([q, options, answer, why]) => `<li class="vl-q" data-answer="${answer}"><p>${esc(q)}</p>
        <div class="vl-q-options">${options.map((o, j) => `<button type="button" data-o="${j}"><span>${"ABCD"[j]}</span>${esc(o)}</button>`).join("")}</div>
        <p class="vl-q-why" hidden><b></b> ${esc(why || "")}</p></li>`).join("")}</ol>
      <p class="vl-q-score" role="status"></p></section>`;
  }

  function lessonView(id, n) {
    const guide = setTextGuides[id], i = n - 1, v = get(id, i);
    if (!v) return "";
    const state = setTextPathStore.read(id), prev = guide.entries[i - 1], next = guide.entries[i + 1], entry = guide.entries[i];
    const shots = setTextStoryboards[id][v.key] || [];
    return `<header class="page-head vl-head"><p class="kicker">${esc(guide.title)} · ${esc(v.label)} · video lesson</p><p>${esc(v.intro)}</p>
        <p class="vl-meta">${mmss(v.dur)} · ${v.chapters.length} parts · ${shots.length} illustrated scenes · ${v.questions} questions</p></header>
      <div class="vl-wrap"><div class="vl-main"></div><aside class="vl-side panel"><h4>In this video</h4><ol>${v.chapters.map((c, k) => `<li><button type="button" data-ch="${k}"><span>${esc(c.t)}</span><small>${mmss(c.t0)}</small></button></li>`).join("")}</ol>
        <button type="button" class="${state.done[v.key] ? "secondary" : "primary"} vl-done" data-done>${state.done[v.key] ? "Done ✓" : "Mark " + unitName(id) + " done"}</button></aside></div>
      ${checkView(id, v.key)}
      <section class="panel vl-summary"><h2>${esc(v.label)} in brief</h2><p>${esc(v.summary)}</p>
        <details class="vl-script"><summary>Read the story narration</summary>${shots.map(([, , h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join("")}</details></section>
      <nav class="lect-nav" aria-label="More">${prev ? `<a href="#video/${id}/${i}"><small>← Previous</small><b>${esc(setTextLabel(guide, prev))} · ${esc(prev[1])}</b></a>` : `<a href="#texts/${id}"><small>Back to</small><b>${esc(guide.title)}</b></a>`}${next ? `<a href="#video/${id}/${i + 2}"><small>Next →</small><b>${esc(setTextLabel(guide, next))} · ${esc(next[1])}</b></a>` : `<a href="#texts/${id}"><small>Then practise</small><b>Whole-text essays for ${esc(guide.title)}</b></a>`}</nav>`;
  }

  async function wireLesson(id, n) {
    if (current) { current.stop(); current = null; }
    const v = get(id, n - 1);
    if (!v) return;
    await withTrack(v);
    const box = document.querySelector("#page .vl-main");
    if (!box || location.hash.split("/")[1] !== id || Number(location.hash.split("/")[2]) !== n) return;
    if (current) current.stop();
    // Hullabaloo's chapters play the teacher's lesson film (course/films/hbc.json, the poetry films' tone);
    // the illustrated story video stays one tap away as the Story version
    const film = id === "hullabaloo" && typeof LitFilm === "object" ? await fetch("course/films/hbc.json?v=3").then(r => r.ok ? r.json() : null).then(d => d?.films?.["hbc-" + n], () => null) : null;
    if (!box.isConnected) return;
    const side = document.querySelector("#page .vl-side");
    if (film) {
      const story = () => { if (current) current.stop(); current = player(box, v); side.classList.remove("is-film"); if (meta) meta.textContent = was; };
      const stop = LitFilm.mount(box, { id: "film-hbc-" + n, title: v.label + " · " + (setTextGuides[id].entries[n - 1]?.[1] || ""), sub: setTextGuides[id].title, kicker: "Hullabaloo", scenes: film.scenes });
      current = { stop: () => { if (typeof stop === "function") stop(); }, play() {}, seek() {} };
      side.classList.add("is-film");
      const meta = document.querySelector("#page .vl-meta"), was = meta?.textContent;
      if (meta) meta.textContent = "Lesson film · the teacher talks you through the chapter · " + v.questions + " questions after it";
      side.insertAdjacentHTML("afterbegin", `<p class="vl-filmnote">A teacher talks you through the chapter. Choose a part to open that point in the illustrated story, or use <button type="button" class="vl-story">Story version</button> to start at the beginning.</p>`);
      side.querySelector(".vl-story").addEventListener("click", e => { e.target.closest(".vl-filmnote").remove(); story(); });
    } else current = player(box, v);
    const btns = [...document.querySelectorAll("#page .vl-side [data-ch]")];
    const sideText = side.querySelector("[data-side-text]");
    const updateSideText = k => {
      const chapter = v.chapters[k];
      if (!chapter || !sideText) return;
      sideText.querySelector("b").textContent = chapter.t;
      sideText.querySelector("p").textContent = chapter.sub || "This part develops the ideas and examples in the video.";
    };
    updateSideText(0);
    btns.forEach(b => b.addEventListener("click", () => {
      const k = +b.dataset.ch;
      if (side.classList.contains("is-film")) side.querySelector(".vl-story")?.click();
      current.seek(v.chapters[k].t0);
      updateSideText(k);
      box.scrollIntoView({behavior: "smooth", block: "start"});
    }));
    box.addEventListener("vl-chapter", e => {
      btns.forEach((b, k) => b.classList.toggle("is-on", k === e.detail));
      updateSideText(e.detail);
    });
    const doneB = document.querySelector("#page [data-done]");
    const paint = () => { const done = setTextPathStore.read(id).done[v.key]; doneB.className = (done ? "secondary" : "primary") + " vl-done"; doneB.textContent = done ? "Done ✓" : "Mark " + unitName(id) + " done"; };
    doneB.onclick = () => { setTextPathStore.update(id, st => { if (st.done[v.key]) delete st.done[v.key]; else st.done[v.key] = Date.now(); }); paint(); };
    const check = document.querySelector("#page .vl-check");
    check?.addEventListener("click", event => {
      const b = event.target.closest(".vl-q-options button"); if (!b) return;
      const item = b.closest(".vl-q"); if (item.dataset.answered) return;
      const right = +b.dataset.o === +item.dataset.answer;
      item.dataset.answered = right ? "right" : "wrong";
      item.querySelectorAll("button").forEach((x, j) => { x.disabled = true; if (j === +item.dataset.answer) x.dataset.result = "right"; });
      if (!right) b.dataset.result = "wrong";
      const why = item.querySelector(".vl-q-why"); why.hidden = false; why.querySelector("b").textContent = right ? "Correct." : "Not quite.";
      const items = [...check.querySelectorAll(".vl-q")];
      if (items.every(q => q.dataset.answered)) {
        const score = items.filter(q => q.dataset.answered === "right").length;
        setTextPathStore.update(id, st => { st.scores[v.key] = Math.max(score, st.scores[v.key] ?? 0); if (score === items.length) st.done[v.key] = st.done[v.key] || Date.now(); });
        check.querySelector(".vl-q-score").textContent = `${score} out of ${items.length}.` + (score === items.length ? " Full marks, so this " + unitName(id) + " is marked done." : " Rewatch the part you missed, then mark it done.");
        paint();
      }
    });
    if (/[?&]play\b/.test(location.hash)) current.play();
  }

  function titleFor(sub, n) {
    const guide = setTextGuides[sub], entry = guide?.entries[n - 1];
    return entry ? setTextLabel(guide, entry) + " · " + entry[1] : null;
  }
  addEventListener("hashchange", () => { if (current && !/^#video\//.test(location.hash)) { current.stop(); current = null; } });
  return {_cues: v => ({id: trackId(v), sig: sig(v), cues: cueList(v)}), get, hub, pathView, heroView, lessonView, wireLesson, titleFor, stop: () => { if (current) { current.stop(); current = null; } }};
})();
