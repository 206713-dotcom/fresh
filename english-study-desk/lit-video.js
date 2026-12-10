/* Literature video lessons, built the same way as Chemistry's: one video for every chapter of the novel and
   every scene of the play. Each frame is drawn live on a canvas from a script of scenes (title, the illustrated
   story, key points, a quotation to learn, pause-and-think questions, exam tips, a checklist), so a video costs a
   few kilobytes and can be scrubbed. The illustrated story uses the recorded narration; the other scenes are
   read by the device's own voice. Routes: #videos · #video/<text>/<number>                                    */
const LitVideo = (() => {
  const W = 960, H = 540, TAU = Math.PI * 2;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, sg = (u, a, b) => ez((u - a) / (b - a));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const COL = {ink: "#eefaf1", dim: "#a9cdb5", gold: "#ffd84a", leaf: "#8fe0a8", pink: "#ff7ab6", green: "#4fd08a", blue: "#7cc4ff", red: "#ff8a7a", card: "rgba(255,255,255,.06)", line: "rgba(190,240,205,.32)"};
  const TEXTS = ["hullabaloo", "midsummer"];
  const words = s => String(s).split(/\s+/).filter(Boolean).length;

  /* ---------- the script for one chapter or scene ---------- */
  function script(id, i) {
    const guide = setTextGuides[id], entry = guide.entries[i];
    if (!entry) return null;
    const [key, title, , subtitle, summary, phrase, analysis, speaker] = entry;
    const data = setTextPath[id]?.units?.[key] || {};
    const shots = setTextStoryboards[id]?.[key] || [];
    const rec = typeof setTextRecordings === "object" ? setTextRecordings[id]?.[key] : null;
    const label = setTextLabel(guide, entry);
    const unit = guide.unit.toLowerCase();
    const next = guide.entries[i + 1];
    const story = shots.map((shot, j) => ({k: "art", h: shot[2], n: shot[3], j, cue: shot[4], fixed: rec?.points[j]?.duration, starts: rec?.points[j]?.starts}));
    const quote = data.quote ? {k: "quote", q: data.quote[0], who: data.quote[1], p: data.quote[2]} :
      phrase ? {k: "quote", q: phrase, who: speaker || "", p: analysis} : null;
    const chapters = [
      {t: "The story", sub: subtitle, s: story},
      {t: "What matters", sub: "The points to remember" + (quote ? " and a quotation to learn" : ""), s: [
        {k: "pts", h: "Key points", p: data.points?.length ? data.points : [summary]},
        ...(quote ? [quote] : []),
      ]},
    ];
    if (data.check?.length) chapters.push({t: "Your turn", sub: `${data.check.length} questions. Pause the video and decide before the answer appears.`,
      s: data.check.map(([q, opts, ai, why]) => ({k: "q", q, opts, ai, w: why ? [why] : []}))});
    const exam = [];
    if (data.think) exam.push({k: "tip", h: "Plan this exam question", p: data.think});
    if (data.link) exam.push({k: "tip", link: 1, h: "Link it to the whole " + (guide.unit === "Chapter" ? "novel" : "play"), p: data.link});
    exam.push({k: "sum", h: "Checklist", p: [
      data.goal ? data.goal.replace(/^After this (chapter|scene),? you can /i, "I can ") : "I can retell what happens in " + label + ".",
      "I know the key points and the quotation.",
      data.check?.length ? "I answered the quick-check questions below the video." : "I read the summary below the video.",
      next ? "Next: " + setTextLabel(guide, next) + " · " + next[1] : "That is the end of the " + (guide.unit === "Chapter" ? "novel" : "play") + ". Try a whole-text essay.",
    ]});
    chapters.push({t: "Exam focus", sub: "Turn what you know into marks", s: exam});
    return prepare({id, i, key, label, title, drama: guide.unit === "Scene", unit, intro: data.goal || summary, summary,
      audio: rec ? setTextMedia + rec.key + ".mp3" : null, chapters});
  }

  // As in Chemistry: every chapter opens with a title card; a question becomes two scenes, the question with a
  // countdown and then the answer with the reason.
  function prepare(v) {
    const scenes = [], chapters = []; let qn = 0;
    v.chapters.forEach((c, ci) => {
      chapters.push({t: c.t, at: scenes.length});
      scenes.push({k: "title", ch: ci, n: `Part ${ci + 1}. ${c.t}.`, t: c.t, sub: c.sub || ""});
      c.s.forEach(x => {
        if (x.k === "q") {
          qn++;
          const letters = x.opts.map((o, j) => "ABCD"[j] + ", " + o).join(". ");
          scenes.push(Object.assign({}, x, {ch: ci, phase: 0, qi: qn, n: `Question ${qn}. ${x.q} ${letters}. Pause the video and choose.`, min: 9}));
          scenes.push(Object.assign({}, x, {ch: ci, phase: 1, qi: qn, n: `The answer is ${"ABCD"[x.ai]}: ${x.opts[x.ai]}. ${x.w.length ? "Here is why. " + x.w.join(" ") : ""}`}));
        } else if (x.k === "pts" || x.k === "sum") scenes.push(Object.assign({ch: ci, n: x.h + ". " + x.p.join(" ")}, x));
        else if (x.k === "quote") scenes.push(Object.assign({ch: ci, n: `A quotation to learn${x.who ? ", from " + x.who : ""}: ${x.q}. ${x.p}`}, x));
        else if (x.k === "tip") scenes.push(Object.assign({ch: ci, n: x.h + ". " + x.p}, x));
        else scenes.push(Object.assign({ch: ci}, x));
      });
    });
    let at = 0, artStart = null, artEnd = null;
    scenes.forEach(s => {
      s.d = s.fixed || Math.max(s.min || 4, words(s.n) / 2.9 + 1.1);
      s.t0 = at;
      if (s.k === "art") { if (artStart === null) artStart = at; artEnd = at + s.d; }
      at += s.d;
    });
    chapters.forEach(c => { c.t0 = scenes[c.at].t0; });
    return Object.assign({}, v, {scenes, chapters, dur: at, artStart, artEnd, questions: qn});
  }
  const cache = new Map();
  const get = (id, i) => { const k = id + "/" + i; if (!cache.has(k)) cache.set(k, script(id, i)); return cache.get(k); };

  /* ---------- drawing (the same scene designs as Chemistry's) ---------- */
  function wrap(g, s, maxW) {
    const out = [];
    String(s).split("\n").forEach(par => { let line = ""; par.split(" ").forEach(w => { const t = line ? line + " " + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); });
    return out;
  }
  function text(g, s, x, y, o = {}) {
    const px = o.px || 24, a = o.a == null ? 1 : o.a; if (a <= 0.01) return y;
    g.save(); g.globalAlpha = cl(a); g.fillStyle = o.col || COL.ink; g.font = `${o.it ? "italic " : ""}${o.wt || 400} ${px}px ${o.serif ? "Georgia, serif" : "Jost, sans-serif"}`; g.textAlign = o.al || "left"; g.textBaseline = "top";
    const L = o.max ? wrap(g, s, o.max) : [String(s)], lh = o.lh || px * 1.32;
    L.forEach((l, i) => g.fillText(l, x, y + i * lh)); g.restore();
    return y + L.length * lh;
  }
  function card(g, x, y, w, h, col, a = 1, fill) { g.save(); g.globalAlpha = cl(a); g.fillStyle = fill || COL.card; g.strokeStyle = col || COL.line; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 16) : g.rect(x, y, w, h); g.fill(); g.stroke(); g.restore(); }
  const head = (g, s, u, col) => { text(g, s, 60, 44, {px: 34, wt: 300, a: sg(u, 0, 0.06)}); g.save(); g.globalAlpha = sg(u, 0, 0.08); g.fillStyle = col || COL.gold; g.fillRect(60, 92, 70 * sg(u, 0, 0.12), 3); g.restore(); };
  const reveal = (n, u, span = 0.75) => i => sg(u, 0.04 + i * span / Math.max(1, n), 0.04 + i * span / Math.max(1, n) + 0.06);
  function ring(g, u, d, col, x = W / 2, y = 470, r = 30) { const k = 1 - u; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.stroke(); g.restore(); text(g, String(Math.ceil(k * d)), x, y - 15, {px: 24, al: "center", wt: 500}); }
  function fitPx(g, items, base, lhK, gap, y0, maxW, bottom = H - 40) {
    for (let px = base; px > 13; px -= 1) {
      g.save(); g.font = `400 ${px}px Jost, sans-serif`; let h = y0; items.forEach(t => { h += wrap(g, t, maxW).length * px * lhK + gap; }); g.restore();
      if (h <= bottom) return px;
    }
    return 14;
  }
  const rnd = i => ((Math.sin(i * 91.341) * 17289.529) % 1 + 1) % 1;
  const art = document.createElement("canvas");
  art.width = 1080; art.height = 540;

  const DRAW = {
    title(g, s, u, t, T, v) {
      for (let i = 0; i < 34; i++) {   // drifting leaves of light, in place of Chemistry's atoms
        g.save(); g.globalAlpha = 0.16 + rnd(i + 5) * 0.2; g.fillStyle = i % 3 ? COL.leaf : COL.gold;
        const x = ((rnd(i) * 960 + T * 10 * (rnd(i + 3) - 0.3)) % 960 + 960) % 960, y = 50 + rnd(i + 7) * 440 + Math.sin(T * 0.6 + i) * 8;
        g.translate(x, y); g.rotate(T * 0.2 + i); g.beginPath(); g.ellipse(0, 0, 3 + rnd(i + 2) * 7, 1.6 + rnd(i + 2) * 3, 0, 0, TAU); g.fill(); g.restore();
      }
      text(g, `${v.label.toUpperCase()} · PART ${s.ch + 1} OF ${v.chapters.length}`, W / 2, 168, {px: 18, al: "center", col: COL.gold, a: sg(u, 0, 0.15), wt: 500});
      text(g, s.t, W / 2, 208, {px: 50, al: "center", wt: 300, a: sg(u, 0.05, 0.25), max: 820, lh: 60});
      if (s.sub) text(g, s.sub, W / 2, 320, {px: 21, al: "center", col: COL.dim, a: sg(u, 0.15, 0.35), max: 720});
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
      const shade = g.createLinearGradient(0, 0, 0, 120); shade.addColorStop(0, "rgba(6,20,12,.72)"); shade.addColorStop(1, "rgba(6,20,12,0)");
      g.fillStyle = shade; g.fillRect(0, 0, W, 120);
      text(g, "THE STORY · " + (s.j + 1) + " OF " + v.scenes.filter(x => x.k === "art").length, 30, 22, {px: 14, wt: 600, col: COL.gold, a: sg(u, 0, 0.05)});
      text(g, s.h, 30, 42, {px: 28, wt: 400, a: sg(u, 0, 0.08)});
    },
    pts(g, s, u) {
      head(g, s.h, u); const r = reveal(s.p.length, u); let y = 126; const PX = fitPx(g, s.p, s.px || 26, 1.35, 16, 126, 790);
      s.p.forEach((p, i) => { const a = r(i); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = COL.leaf; g.beginPath(); g.arc(78, y + PX * 0.6, 6, 0, TAU); g.fill(); g.restore(); y = text(g, p, 100, y + (1 - a) * 8, {px: PX, a, max: 790, lh: PX * 1.35}) + 16; });
    },
    quote(g, s, u) {
      text(g, "QUOTATION · learn it word for word", 80, 60, {px: 16, wt: 600, col: COL.gold, a: sg(u, 0, 0.08)});
      card(g, 60, 92, 840, 370, COL.gold, sg(u, 0, 0.1), "rgba(255,216,74,.07)");
      text(g, "“", 84, 92, {px: 96, serif: true, col: COL.gold, a: sg(u, 0.02, 0.12) * 0.6});
      let y = text(g, s.q, 130, 132, {px: s.q.length > 90 ? 27 : 33, serif: true, it: true, a: sg(u, 0.03, 0.15), max: 730, lh: s.q.length > 90 ? 38 : 46});
      if (s.who) y = text(g, "— " + s.who, 130, y + 8, {px: 19, col: COL.gold, a: sg(u, 0.08, 0.2), wt: 500});
      const PX = fitPx(g, [s.p], 22, 1.4, 0, y + 26, 740, 450);
      text(g, s.p, 130, y + 26, {px: PX, a: sg(u, 0.15, 0.3), max: 740, lh: PX * 1.4, col: COL.dim});
    },
    q(g, s, u) {
      if (!s.phase) {
        text(g, `YOUR TURN · QUESTION ${s.qi}`, 80, 46, {px: 16, wt: 600, col: COL.pink});
        let y = text(g, s.q, 80, 78, {px: s.q.length > 110 ? 24 : 28, max: 800, lh: s.q.length > 110 ? 32 : 37}) + 18;
        const PX = fitPx(g, s.opts, 21, 1.3, 30, y, 690, 420);
        s.opts.forEach((o, j) => {
          const a = sg(u, 0.03 + j * 0.05, 0.1 + j * 0.05), lines = (() => { g.save(); g.font = `400 ${PX}px Jost, sans-serif`; const n = wrap(g, o, 690).length; g.restore(); return n; })();
          const h = lines * PX * 1.3 + 18;
          card(g, 70, y, 820, h, COL.pink, a * 0.9, "rgba(255,122,182,.06)");
          text(g, "ABCD"[j], 96, y + 9, {px: PX, wt: 600, col: COL.pink, a});
          text(g, o, 140, y + 9, {px: PX, max: 690, lh: PX * 1.3, a});
          y += h + 10;
        });
        ring(g, u, s.d, COL.pink, 880, 488, 26); return;
      }
      text(g, `QUESTION ${s.qi} · ANSWER AND EXPLANATION`, 80, 56, {px: 16, wt: 600, col: COL.green});
      let y = text(g, s.q, 84, 88, {px: 19, max: 800, lh: 25, col: COL.dim}) + 16;
      card(g, 60, y - 6, 840, 4, COL.line, 0.5);
      text(g, "ANSWER", 84, y + 12, {px: 15, wt: 600, col: COL.gold, a: sg(u, 0, 0.08)});
      y = text(g, "ABCD"[s.ai] + "   " + s.opts[s.ai], 84, y + 36, {px: 27, max: 800, lh: 36, a: sg(u, 0, 0.1)}) + 18;
      if (s.w.length) {
        const a0 = sg(u, 0.2, 0.3); text(g, "WHY", 84, y, {px: 15, wt: 600, col: COL.green, a: a0}); y += 26;
        const PX = fitPx(g, s.w, 22, 1.35, 6, y, 800);
        s.w.forEach(l => { y = text(g, l, 84, y, {px: PX, max: 800, lh: PX * 1.35, a: a0}) + 6; });
      }
    },
    tip(g, s, u) {
      const col = s.link ? COL.blue : COL.green;
      text(g, s.link ? "THE BIG PICTURE" : "EXAM TIP", 80, 70, {px: 16, wt: 600, col, a: sg(u, 0, 0.08)});
      card(g, 60, 104, 840, 340, col, sg(u, 0, 0.1), s.link ? "rgba(124,196,255,.07)" : "rgba(79,208,138,.07)");
      let y = text(g, s.h, 100, 136, {px: 32, wt: 400, a: sg(u, 0.03, 0.15), max: 760});
      const PX = fitPx(g, [s.p], 27, 1.4, 0, y + 20, 760, 430);
      text(g, s.p, 100, y + 20, {px: PX, a: sg(u, 0.1, 0.25), max: 760, lh: PX * 1.4, serif: !s.link});
    },
    sum(g, s, u) {
      head(g, s.h, u, COL.green); const r = reveal(s.p.length, u, 0.8); let y = 124; const PX = fitPx(g, s.p, 24, 1.3, 14, 124, 790);
      s.p.forEach((p, i) => { const a = r(i); if (a <= 0) return; text(g, "✓", 70, y, {px: 24, col: COL.green, a, wt: 600}); y = text(g, p, 106, y, {px: PX, a, max: 790, lh: PX * 1.3}) + 14; });
    },
  };

  /* ---------- the device voice, used where there is no recording ---------- */
  const SS = "speechSynthesis" in window ? window.speechSynthesis : null;
  let VOICE = null;
  function pickVoice() {
    if (!SS) return null; if (VOICE) return VOICE; let vs = []; try { vs = SS.getVoices() || []; } catch {}
    const en = vs.filter(v => /^en([-_]|$)/i.test(v.lang || "")); if (!en.length) return null;
    const sc = v => { const n = v.name || ""; let k = 0; if (v.localService) k += 6; if (/en[-_]GB/i.test(v.lang)) k += 3; else if (/en[-_](US|AU|IE|NZ)/i.test(v.lang)) k += 2; if (/premium|enhanced|natural|neural/i.test(n)) k += 4; if (/compact|novelty|whisper|bells|bubbles|cellos|zarvox|trinoids|jester|organ|bad news|good news|boing|albert|fred|junior|ralph|superstar|wobble/i.test(n)) k -= 8; return k; };
    en.sort((a, b) => sc(b) - sc(a)); VOICE = en[0]; return VOICE;
  }
  if (SS) try { SS.addEventListener("voiceschanged", () => { VOICE = null; }); } catch {}
  const unlock = () => { if (!SS || unlock.done) return; unlock.done = true; try { const u = new SpeechSynthesisUtterance("."); u.volume = 0; SS.speak(u); } catch {} };
  const say = s => String(s).replace(/[‘’“”]/g, "").replace(/·/g, ",").replace(/—|–/g, ", ").replace(/\s+/g, " ").trim();
  const VOX = SS ? {
    speak: (s, r) => new Promise(ok => { try { SS.cancel(); const u = new SpeechSynthesisUtterance(say(s)), v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB"; u.rate = cl(r * 0.98, 0.5, 2); u.onend = ok; u.onerror = ok; if (SS.paused) SS.resume(); SS.speak(u); } catch { ok(); } }),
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

    // captions: the recorded story uses its real sentence timings; other scenes show one short phrase at a time
    const capEl = root.querySelector(".vl-cap"), capTx = capEl.firstChild, ccB = root.querySelector(".vl-cc");
    let capNow = null;
    const capOf = sc => {
      if (sc._cap) return sc._cap;
      if (sc.k === "art" && sc.starts) {
        const sentences = sc.n.split(/(?<=[.!?])\s+/);
        sc._cap = sentences.map((x, j) => [sc.starts[j] ?? 0, sc.starts[j + 1] ?? sc.d, x]); sc._capEnd = sc.d; return sc._cap;
      }
      const raw = String(sc.n || "").replace(/\s+/g, " ").trim(), out = [];
      (raw.match(/[^.!?]+[.!?]*/g) || []).forEach(sen => {
        sen = sen.trim(); if (!sen) return;
        const w = sen.split(" ");
        if (w.length <= 13) { out.push(sen); return; }
        let cur = [];
        w.forEach((x, j) => { cur.push(x); const left = w.length - j - 1; if ((cur.length >= 8 && /[,;:]$/.test(x) && left > 3) || cur.length >= 12 && left > 3) { out.push(cur.join(" ")); cur = []; } });
        if (cur.length) out.push(cur.join(" "));
      });
      const speak = Math.max(0.5, Math.min(sc.d - 0.3, words(raw) / 2.9 + 0.3));
      const tot = out.reduce((a, x) => a + x.length + 12, 0) || 1; let acc = 0.08;
      sc._cap = out.map(x => { const st = acc; acc += (x.length + 12) / tot * (speak - 0.08); return [st, acc, x]; });
      sc._capEnd = speak + 1.2; return sc._cap;
    };
    const caption = (sc, t) => {
      let txt = "";
      if (cc) { const L = capOf(sc); if (t <= sc._capEnd) for (const q of L) { if (t >= q[0]) txt = q[2]; else break; } }
      if (txt !== capNow) { capNow = txt; capTx.textContent = txt; capEl.classList.toggle("on", !!txt); }
    };
    const setCC = () => { ccB.setAttribute("aria-pressed", cc); ccB.classList.toggle("off", !cc); capEl.hidden = !cc; };
    setCC();
    ccB.addEventListener("click", () => { cc = !cc; remember("video-cc", cc); setCC(); capNow = null; draw(); });
    const flash = on => { flashEl.firstChild.innerHTML = on ? '<path d="M8 5v14l11-7z" fill="currentColor"/>' : '<path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/>'; flashEl.classList.remove("on"); void flashEl.offsetWidth; flashEl.classList.add("on"); };

    // the recorded narration for the illustrated story: while it plays, its clock drives the picture
    let au = null;
    if (v.audio && v.artStart !== null) {
      au = new Audio(); au.preload = "metadata"; au.src = v.audio;
      au.addEventListener("error", () => { au = null; });
    }
    const inArt = t => v.artStart !== null && t >= v.artStart && t < v.artEnd - 0.05;
    const kick = () => {
      if (!au || !playing || !narr) return;
      try { au.playbackRate = rate; } catch {}
      const want = T - v.artStart;
      if (au.readyState > 0 && Math.abs(au.currentTime - want) > 0.3) { try { au.currentTime = want; } catch {} }
      else if (au.readyState === 0) au.addEventListener("loadedmetadata", () => { if (au && inArt(T)) { try { au.currentTime = T - v.artStart; } catch {} } }, {once: true});
      try { const p = au.play(); if (p && p.catch) p.catch(err => { if (err && err.name === "NotAllowedError" && playing) { set(false); big.hidden = false; } }); } catch {}
    };
    const setVoice = () => { voiceB.textContent = "Voice: " + (narr ? "on" : "off"); voiceB.setAttribute("aria-pressed", narr); voiceB.hidden = !VOX && !au; };
    setVoice();
    const at = t => { let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
    const hush = () => { token++; speaking = false; spoken = -1; if (VOX) VOX.stop(); if (au) au.pause(); };
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, Math.round(c.clientWidth * dpr)); if (c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } }
    function draw() {
      size(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#08190f"); bg.addColorStop(1, "#12351f"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      const vg = g.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 620); vg.addColorStop(0, "rgba(120,230,160,.12)"); vg.addColorStop(1, "rgba(0,0,0,.3)"); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      const i = at(T), s = S[i], t = Math.min(s.d, T - s.t0), u = t / s.d;
      g.save(); try { (DRAW[s.k] || DRAW.pts)(g, s, u, t, T, v); } catch {} g.restore();
      const fade = Math.min(1, t / 0.3, (s.d - t) / 0.25 + 0.001); if (fade < 1) { g.fillStyle = `rgba(6,22,13,${(1 - cl(fade)) * 0.8})`; g.fillRect(0, 0, W, H); }
      if (s.k !== "art") text(g, `${v.label} · ${v.chapters[s.ch].t}`, 22, H - 30, {px: 14, col: "rgba(238,250,241,.5)", wt: 500});
      caption(s, t);
      if (s.ch !== lastCh) { lastCh = s.ch; root.dispatchEvent(new CustomEvent("vl-chapter", {detail: s.ch})); }
      maxSeen = Math.max(maxSeen, T / v.dur);
      bar.value = T; fill.style.width = (T / v.dur * 100) + "%"; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
    }
    function finish() { T = v.dur; maxSeen = 1; set(false); persist(); draw(); root.dispatchEvent(new CustomEvent("vl-ended")); }
    function tick(now) {
      if (dead || !playing) return; const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (au && narr && inArt(T)) {
        if (au.ended) T = v.artEnd;
        else if (au.paused) { if (now - kickAt > 700) { kickAt = now; kick(); } }
        else if (!au.seeking) T = Math.max(T, Math.min(v.artEnd, v.artStart + au.currentTime));
      } else {
        if (au && !au.paused) au.pause();
        const i = at(T), s = S[i], end = s.t0 + s.d;
        if (narr && VOX && s.k !== "art" && spoken !== i) { spoken = i; speaking = true; spokeAt = now; const my = ++token, done = () => { if (my === token) speaking = false; }; voice(s, done); }
        if (speaking && now - spokeAt > (s.d * 1.6 / rate + 4) * 1000) speaking = false;   // a voice that never reports the end must not freeze the video
        if (speaking && T + dt * rate >= end - 0.05) { T = end - 0.05; draw(); raf = requestAnimationFrame(tick); return; }   // the picture waits for the voice
        T += dt * rate;
      }
      if (T >= v.dur) return finish();
      if (now - saveAt > 3000) { saveAt = now; persist(); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function voice(s, done) { try { VOX.speak(s.n, rate).then(done, done); } catch { speaking = false; } }
    function set(on) {
      playing = on;
      if (on) { if (stopActive && stopActive !== stopMe) stopActive(); stopActive = stopMe; big.hidden = true; if (T >= v.dur - 0.05) T = 0; last = performance.now(); kickAt = last; cancelAnimationFrame(raf); if (inArt(T)) kick(); raf = requestAnimationFrame(tick); }
      else { hush(); persist(); }
      pp.textContent = on ? "❚❚" : "▶"; pp.setAttribute("aria-label", on ? "Pause" : "Play");
    }
    function stopMe() { if (playing) set(false); }
    const seek = t => { T = cl(t, 0, v.dur - 0.01); hush(); if (playing && inArt(T)) { kickAt = performance.now(); kick(); } persist(); draw(); };
    big.addEventListener("click", () => { unlock(); set(true); });
    pp.addEventListener("click", () => { unlock(); set(!playing); flash(playing); });
    c.addEventListener("click", () => { unlock(); set(!playing); flash(playing); });
    bar.addEventListener("input", () => seek(+bar.value));
    root.querySelectorAll(".vl-sk").forEach(b => b.addEventListener("click", () => { const i = at(T), j = cl(i + +b.dataset.sk, 0, S.length - 1); seek(+b.dataset.sk < 0 && T - S[i].t0 > 2 ? S[i].t0 : S[j].t0); }));
    rateB.addEventListener("click", () => { rate = {1: 1.25, 1.25: 1.5, 1.5: 2, 2: 0.75, 0.75: 1}[rate]; rateB.textContent = rate + "×"; if (au) au.playbackRate = rate; if (speaking) { const keep = T; hush(); T = keep; } });
    voiceB.addEventListener("click", () => { narr = !narr; remember("video-voice", narr); setVoice(); if (!narr) hush(); else if (playing && inArt(T)) kick(); });
    root.querySelector(".vl-fs").addEventListener("click", () => { const el = root.querySelector(".vl-player"); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); });
    const onKey = e => { if (!root.isConnected || /input|textarea|select|button/i.test(e.target.tagName || "")) return; if (e.key === " " || e.key === "k") { e.preventDefault(); set(!playing); flash(playing); } else if (e.key === "ArrowRight") seek(T + 10); else if (e.key === "ArrowLeft") seek(T - 10); };
    document.addEventListener("keydown", onKey);
    const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener("visibilitychange", onVis);
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { if (!playing) draw(); }); ro.observe(c); }
    if (T > 5) big.setAttribute("aria-label", "Carry on from " + mmss(T));
    setTextArt.preload(v.drama, () => { if (!dead && !playing) draw(); });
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
    return parts.map(([name, from, to, about]) => [name, indexOf(from), indexOf(to), about]);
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
    return partsOf(id).map(([name, from, to, about]) => {
      const slice = guide.entries.slice(from, to + 1), done = slice.filter(entry => state.done[entry[0]]).length;
      return `<section class="ps-stage vl-part"><header><h3>${esc(name)}</h3><span>${done}/${slice.length} done</span></header>${about ? `<p>${esc(about)}</p>` : ""}
        <div class="ps-topics">${slice.map((_, k) => topicCard(id, from + k, state, next)).join("")}</div></section>`;
    }).join("");
  }

  function heroView(id) {
    const guide = setTextGuides[id], state = setTextPathStore.read(id), total = guide.entries.length;
    const done = guide.entries.filter(entry => state.done[entry[0]]).length, next = guide.entries.findIndex(entry => !state.done[entry[0]]);
    const target = next < 0 ? 0 : next, entry = guide.entries[target];
    const minutes = Math.round(guide.entries.reduce((sum, _, i) => sum + get(id, i).dur, 0) / 60);
    const questions = guide.entries.reduce((sum, _, i) => sum + get(id, i).questions, 0);
    return `<a class="panel vl-banner" href="#video/${id}/${target + 1}"><span class="vl-play">▶</span><span>
      <b>${next < 0 ? "Path complete · watch again from the start" : (done ? "Carry on: " : "Start the path: ") + esc(setTextLabel(guide, entry)) + " · " + esc(entry[1])}</b>
      <small>${total} ${unitName(id)} videos · ${minutes} min · ${questions} pause-and-think questions · ${done} of ${total} done</small></span>
      <span class="vl-ring" style="--done:${Math.round(done / total * 100)}" aria-hidden="true"></span></a>`;
  }

  function hub() {
    return `<header class="page-head vl-head"><p class="kicker">Watch · one video for every chapter and scene</p>
      <p>Work through the novel and the play in order. Every video tells the story with illustrated scenes, then gives you the key points, a quotation to learn, questions to pause and think about, and an exam tip. Mark each one done as you go.</p></header>
      ${TEXTS.filter(id => setTextGuides[id]).map(id => `<section class="vl-text"><h2><small>${bookName(id)}</small>${esc(setTextGuides[id].title)}</h2><p class="vl-text-more"><a href="#texts/${id}">Characters, themes and essays →</a></p>${heroView(id)}${pathView(id)}</section>`).join("")}`;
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

  function wireLesson(id, n) {
    if (current) { current.stop(); current = null; }
    const v = get(id, n - 1), box = document.querySelector("#page .vl-main");
    if (!v || !box) return;
    current = player(box, v);
    const btns = [...document.querySelectorAll("#page .vl-side [data-ch]")];
    btns.forEach(b => b.addEventListener("click", () => { current.seek(v.chapters[+b.dataset.ch].t0); box.scrollIntoView({behavior: "smooth", block: "start"}); }));
    box.addEventListener("vl-chapter", e => btns.forEach((b, k) => b.classList.toggle("is-on", k === e.detail)));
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
  return {get, hub, pathView, heroView, lessonView, wireLesson, titleFor, stop: () => { if (current) { current.stop(); current = null; } }};
})();
