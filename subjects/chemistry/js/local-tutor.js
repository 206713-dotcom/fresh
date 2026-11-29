/* Quilio Tutor — a chemistry tutor that runs entirely on the student's device.
 *
 * How it stays accurate (the AI is never the only thing deciding):
 *   1. Grounded: every question first searches Quilio's own lecture notes, mark-scheme wording and
 *      model answers (src/*.txt). The best matches are handed to the AI, and the AI is told to answer
 *      from them. The sources are shown under each answer as links to the lectures.
 *   2. Exact maths in code: relative formula mass (Mr) and equation balancing are worked out by this
 *      file, not by the AI, using the Ar values printed on the Cambridge periodic table.
 *   3. Mark-scheme points shown word-for-word from Quilio, never rewritten by the AI.
 *   4. If Quilio's notes don't cover a question, the answer is clearly flagged "check this".
 *
 * Teacher features:
 *   - Off during homework links and the Level Test. A teacher can choose "Hints only" when making a
 *     homework link (the Tutor then gives hints, never answers).
 *   - Hints mode for students who want to work it out themselves.
 *   - Board mode: big text for showing an explanation on the classroom screen.
 *   - Copy button on every answer.
 *
 * Model:   Qwen3 1.7B (Q4_K_M GGUF, ~1.1 GB) — or Qwen3 0.6B (~400 MB) on low-memory devices.
 * Engine:  @wllama/wllama (llama.cpp compiled to WebAssembly), the same engine Fresh Business uses.
 * Privacy: questions never leave the browser. The only network traffic is the one-time download of
 *          the engine and the model, kept in the Cache API. Chats live in memory only. No names.
 */
(function () {
  "use strict";

  var MODELS = {
    full: { url: "https://huggingface.co/unsloth/Qwen3-1.7B-GGUF/resolve/main/Qwen3-1.7B-Q4_K_M.gguf", mb: 1110, name: "Qwen3 1.7B" },
    lite: { url: "https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf", mb: 397, name: "Qwen3 0.6B (lite)" }
  };
  var WLLAMA_PATH = "https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/";
  var CACHE_NAME = "quilio-local-tutor-v2";

  /* Relative atomic masses as printed on the Cambridge IGCSE periodic table (same as js/ptable.js). */
  var AR = {"H":1,"He":4,"Li":7,"Be":9,"B":11,"C":12,"N":14,"O":16,"F":19,"Ne":20,"Na":23,"Mg":24,"Al":27,"Si":28,"P":31,"S":32,"Cl":35.5,"Ar":40,"K":39,"Ca":40,"Sc":45,"Ti":48,"V":51,"Cr":52,"Mn":55,"Fe":56,"Co":59,"Ni":59,"Cu":64,"Zn":65,"Ga":70,"Ge":73,"As":75,"Se":79,"Br":80,"Kr":84,"Rb":85,"Sr":88,"Y":89,"Zr":91,"Nb":93,"Mo":96,"Ru":101,"Rh":103,"Pd":106,"Ag":108,"Cd":112,"In":115,"Sn":119,"Sb":122,"Te":128,"I":127,"Xe":131,"Cs":133,"Ba":137,"La":139,"Ce":140,"Pr":141,"Nd":144,"Sm":150,"Eu":152,"Gd":157,"Tb":159,"Dy":163,"Ho":165,"Er":167,"Tm":169,"Yb":173,"Lu":175,"Hf":178,"Ta":181,"W":184,"Re":186,"Os":190,"Ir":192,"Pt":195,"Au":197,"Hg":201,"Tl":204,"Pb":207,"Bi":209,"Th":232,"Pa":231,"U":238};

  /* =====================================================================
     EXACT CHEMISTRY (pure functions, no AI)
     ===================================================================== */
  var STATE_RE = /\((?:s|l|g|aq)\)/g;

  /* "Ca(OH)2" -> {Ca:1,O:2,H:2}; supports brackets and hydrates (CuSO4·5H2O / CuSO4.5H2O). null if invalid. */
  function parseFormula(f) {
    f = String(f).replace(STATE_RE, "").replace(/\s+/g, "");
    if (!f) return null;
    var parts = f.split(/[·•.*]/), total = {};
    for (var p = 0; p < parts.length; p++) {
      var part = parts[p], mult = 1, m = /^(\d+)(.*)$/.exec(part);
      if (m) { if (p === 0) return null; mult = +m[1]; part = m[2]; }
      var one = parseGroup(part);
      if (!one) return null;
      for (var k in one) total[k] = (total[k] || 0) + one[k] * mult;
    }
    return total;
  }
  function parseGroup(s) {
    var stack = [{}], i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === "(" || c === "[") { stack.push({}); i++; }
      else if (c === ")" || c === "]") {
        if (stack.length < 2) return null;
        i++; var n = ""; while (i < s.length && /\d/.test(s[i])) n += s[i++];
        var top = stack.pop(), mul = n ? +n : 1, into = stack[stack.length - 1];
        for (var k in top) into[k] = (into[k] || 0) + top[k] * mul;
      } else if (/[A-Z]/.test(c)) {
        var el = c; i++;
        if (i < s.length && /[a-z]/.test(s[i])) el += s[i++];
        if (!(el in AR)) return null;
        var d = ""; while (i < s.length && /\d/.test(s[i])) d += s[i++];
        var cur = stack[stack.length - 1]; cur[el] = (cur[el] || 0) + (d ? +d : 1);
      } else return null;
    }
    if (stack.length !== 1) return null;
    for (var x in stack[0]) return stack[0];
    return null;
  }
  function round(x) { return Math.round(x * 1000) / 1000; }
  function mrOf(f) {
    var c = parseFormula(f); if (!c) return null;
    var sum = 0, steps = [];
    for (var el in c) { sum += AR[el] * c[el]; steps.push(c[el] > 1 ? "(" + c[el] + " × " + AR[el] + ")" : String(AR[el])); }
    return { formula: f, mr: round(sum), working: steps.join(" + ") + " = " + round(sum) };
  }

  /* fractions for exact Gaussian elimination */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
  function fsub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fmul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
  function fdiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }

  /* Balance "Fe + O2 -> Fe2O3". Returns {text, coefs} or null if it can't be balanced uniquely. */
  function balance(left, right) {
    var species = left.concat(right), comps = [], els = {};
    for (var i = 0; i < species.length; i++) {
      var c = parseFormula(species[i]); if (!c) return null;
      comps.push(c); for (var e in c) els[e] = 1;
    }
    var E = Object.keys(els), n = species.length;
    if (n < 2) return null;
    var M = E.map(function (e) { return comps.map(function (c, j) { return fr((c[e] || 0) * (j < left.length ? 1 : -1)); }); });
    var row = 0, piv = [];
    for (var col = 0; col < n && row < M.length; col++) {
      var r = row; while (r < M.length && M[r][col][0] === 0) r++;
      if (r === M.length) continue;
      var tmp = M[r]; M[r] = M[row]; M[row] = tmp;
      var pv = M[row][col];
      M[row] = M[row].map(function (v) { return fdiv(v, pv); });
      for (var k = 0; k < M.length; k++) if (k !== row && M[k][col][0] !== 0) {
        var f = M[k][col];
        M[k] = M[k].map(function (v, j) { return fsub(v, fmul(f, M[row][j])); });
      }
      piv.push(col); row++;
    }
    if (n - piv.length !== 1) return null; /* no unique balance */
    var free = 0; while (piv.indexOf(free) >= 0) free++;
    var sol = []; for (var j = 0; j < n; j++) sol[j] = fr(0);
    sol[free] = fr(1);
    for (var q = 0; q < piv.length; q++) sol[piv[q]] = fr(-M[q][free][0], M[q][free][1]);
    var lcm = 1; sol.forEach(function (s) { lcm = lcm * s[1] / gcd(lcm, s[1]); });
    var ints = sol.map(function (s) { return s[0] * lcm / s[1]; });
    var g = ints.reduce(function (a, b) { return gcd(a, b); });
    ints = ints.map(function (x) { return x / g; });
    if (ints[0] < 0) ints = ints.map(function (x) { return -x; });
    if (ints.some(function (x) { return x <= 0 || x > 999; })) return null;
    return ints;
  }

  var SPECIES = "[A-Z(\\[][A-Za-z0-9()\\[\\]·•.]*(?:\\s*\\((?:s|l|g|aq)\\))?";
  var SIDE = "(?:\\d*\\s*" + SPECIES + "\\s*\\+\\s*)*\\d*\\s*" + SPECIES;
  var EQ_RE = new RegExp("(" + SIDE + ")\\s*(?:->|-->|→|⟶|=>|=)\\s*(" + SIDE + ")");

  function findEquation(q) {
    var m = EQ_RE.exec(q); if (!m) return null;
    function split(side) {
      return side.split(/\s+\+\s+|\+(?=\s*\d*\s*[A-Z(\[])/).map(function (s) { return s.trim().replace(/^\d+\s*/, ""); }).filter(Boolean);
    }
    var L = split(m[1]), R = split(m[2]);
    if (!L.length || !R.length) return null;
    var co = balance(L, R); if (!co) return null;
    function show(list, off) {
      return list.map(function (s, i) { var c = co[off + i]; return (c === 1 ? "" : c + " ") + s.replace(/\s+/g, " "); }).join(" + ");
    }
    return { text: show(L, 0) + " → " + show(R, L.length), coefs: co };
  }

  var FORMULA_TOKEN = /^(?:[A-Z][a-z]?\d*|[(\[][A-Za-z0-9]+[)\]]\d*)+(?:[·•.]\d*(?:[A-Z][a-z]?\d*|\([A-Za-z0-9]+\)\d*)+)?$/;
  function findMr(q) {
    var km = /\bM\s*r\b|molar mass|relative (?:formula |molecular )?mass|formula mass|\bmass of one mole/i.exec(q);
    if (!km) return [];
    var seen = {}, out = [];
    q.slice(km.index + km[0].length).replace(STATE_RE, "").split(/[\s,;:?!]+|\band\b/).forEach(function (tok) {
      tok = tok.replace(/^[("'“]+|[)"'”.]+$/g, "");
      if (!tok || tok === "Mr" || tok === "I" || seen[tok] || !FORMULA_TOKEN.test(tok)) return;
      var r = mrOf(tok); if (r) { seen[tok] = 1; out.push(r); }
    });
    return out.slice(0, 4);
  }

  /* =====================================================================
     QUILIO KNOWLEDGE (search over the site's own lecture text)
     ===================================================================== */
  var KB = null, KB_P = null, LECT = {};
  var STOP = "a an the of to in on for and or is are was were be by with as at it its this that what why how which do does did can could should would from into than then there their them they you your i me my we our explain describe state give show define about".split(" ");
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });
  function stem(w) { return w.replace(/(ies)$/, "y").replace(/(ing|ed|es|s)$/, "").replace(/(.)\1$/, "$1"); }
  function toks(s) {
    return String(s).toLowerCase().replace(/\*\*/g, "").split(/[^a-z0-9+-]+/).filter(function (w) { return w.length > 1 && !STOPSET[w]; }).map(stem);
  }

  function loadKB() {
    if (KB_P) return KB_P;
    KB_P = fetch("data/tree.json?v=bank5").then(function (r) { return r.json(); }).then(function (tree) {
      var files = [];
      tree.stages.forEach(function (S) {
        S.files.forEach(function (f) { if (files.indexOf(f) < 0) files.push(f); });
        S.topics.forEach(function (T) { T.lectures.forEach(function (L) { LECT[L.id] = { title: L.title, code: L.code, stage: S.label }; }); });
      });
      return Promise.all(files.map(function (f) { return fetch(f).then(function (r) { return r.ok ? r.text() : ""; })["catch"](function () { return ""; }); }));
    }).then(function (texts) {
      var chunks = [];
      texts.forEach(function (t) { parseFile(t, chunks); });
      var df = {}, totalLen = 0;
      chunks.forEach(function (c) {
        c.tf = {}; var ts = toks(c.title + " " + c.title + " " + c.text); c.len = ts.length; totalLen += ts.length;
        ts.forEach(function (w) { c.tf[w] = (c.tf[w] || 0) + 1; });
        for (var w in c.tf) df[w] = (df[w] || 0) + 1;
      });
      KB = { chunks: chunks, df: df, N: chunks.length, avg: totalLen / Math.max(1, chunks.length) };
      return KB;
    })["catch"](function (e) { KB_P = null; throw e; });
    return KB_P;
  }

  function parseFile(text, out) {
    var blocks = String(text).split(/^== /m).slice(1);
    blocks.forEach(function (b) {
      var nl = b.indexOf("\n"), id = b.slice(0, nl).trim(), lines = b.slice(nl + 1).split("\n");
      var info = LECT[id] || { title: id, code: "", stage: "" };
      var summary = [], marks = [], qa = [], notes = [], inNotes = false, sec = "";
      function flush() { if (sec.trim()) notes.push(sec.trim()); sec = ""; }
      for (var i = 0; i < lines.length; i++) {
        var L = lines[i];
        if (L.indexOf("<<<") === 0) { inNotes = true; continue; }
        if (L.indexOf(">>>") === 0) { inNotes = false; flush(); continue; }
        if (inNotes) {
          if (/^#{2,3} /.test(L) && sec.length > 300) flush();
          sec += L + "\n";
          if (sec.length > 1400) flush();
          continue;
        }
        if (/^[SWF]: /.test(L)) summary.push(L.slice(3));
        else if (/^M: /.test(L)) marks.push(L.slice(3));
        else if (/^Q: /.test(L)) qa.push("Question: " + L.slice(3).replace(/^\[\d+\]\s*/, ""));
        else if (/^A: /.test(L)) qa.push("Model answer: " + L.slice(3));
      }
      flush();
      var base = { id: id, title: info.title, code: info.code, stage: info.stage, marks: marks };
      if (summary.length || marks.length) out.push(mk(base, "Key points", summary.join("\n") + (marks.length ? "\nMark-scheme wording:\n- " + marks.join("\n- ") : "")));
      notes.forEach(function (n) { out.push(mk(base, "Notes", n)); });
      for (var j = 0; j < qa.length; j += 4) out.push(mk(base, "Exam questions", qa.slice(j, j + 4).join("\n")));
    });
  }
  function mk(base, kind, text) { return { id: base.id, title: base.title, code: base.code, stage: base.stage, marks: base.marks, kind: kind, text: text.replace(/\*\*/g, "") }; }

  function search(q, curId) {
    var qs = toks(q), scores = [];
    if (!qs.length || !KB) return [];
    KB.chunks.forEach(function (c, i) {
      var s = 0;
      qs.forEach(function (w) {
        var f = c.tf[w]; if (!f) return;
        var idf = Math.log(1 + (KB.N - KB.df[w] + .5) / (KB.df[w] + .5));
        s += idf * f * 2.2 / (f + 1.2 * (.25 + .75 * c.len / KB.avg));
      });
      if (s > 0 && c.id === curId) s *= 1.35;
      if (s > 0) scores.push([s, i]);
    });
    scores.sort(function (a, b) { return b[0] - a[0]; });
    var picked = [], perLecture = {};
    for (var k = 0; k < scores.length && picked.length < 3; k++) {
      var c = KB.chunks[scores[k][1]];
      if ((perLecture[c.id] || 0) >= 2) continue;
      perLecture[c.id] = (perLecture[c.id] || 0) + 1;
      picked.push({ c: c, score: scores[k][0] });
    }
    return picked;
  }

  /* exact mark-scheme lines from the top lectures that share the most words with the question */
  function markPoints(q, hits) {
    var qs = {}; toks(q).forEach(function (w) { qs[w] = 1; });
    var seen = {}, scored = [];
    hits.forEach(function (h) {
      if (seen[h.c.id]) return; seen[h.c.id] = 1;
      h.c.marks.forEach(function (m) {
        var s = 0; toks(m).forEach(function (w) { if (qs[w]) s++; });
        if (s >= 2) scored.push([s, m, h.c]);
      });
    });
    scored.sort(function (a, b) { return b[0] - a[0]; });
    return scored.slice(0, 3);
  }

  /* =====================================================================
     AI ENGINE
     ===================================================================== */
  var engine = null, loading = false, busy = false, history = [], hints = false, modelKey = "full";

  function getModelBlob(M, onProgress) {
    var cacheP = (window.caches && caches.open) ? caches.open(CACHE_NAME)["catch"](function () { return null; }) : Promise.resolve(null);
    return cacheP.then(function (cache) {
      return (cache ? cache.match(M.url) : Promise.resolve(null)).then(function (hit) {
        if (hit) { onProgress(1, "Loading from this device's cache…"); return hit.blob(); }
        return fetch(M.url).then(function (r) {
          if (!r.ok) throw new Error("model download failed (" + r.status + ")");
          var total = +r.headers.get("content-length") || M.mb * 1048576;
          if (!r.body || !r.body.getReader) return r.blob();
          var reader = r.body.getReader(), chunks = [], got = 0;
          function pump() {
            return reader.read().then(function (res) {
              if (res.done) return new Blob(chunks);
              chunks.push(res.value); got += res.value.length;
              onProgress(Math.min(got / total, 1), "Downloading the AI… " + Math.round(got / 1048576) + " / " + Math.round(total / 1048576) + " MB (only the first time)");
              return pump();
            });
          }
          return pump();
        }).then(function (blob) {
          if (cache) { try { cache.put(M.url, new Response(blob))["catch"](function () {}); } catch (e) {} }
          return blob;
        });
      });
    });
  }

  var SYSTEM =
    "You are Quilio Tutor, a careful chemistry tutor for Cambridge IGCSE (0620) and A Level (9701) students.\n" +
    "Rules:\n" +
    "- Base your answer on the QUILIO NOTES given below. Use their wording, especially the mark-scheme wording.\n" +
    "- If the notes do not contain the answer, begin with: \"Quilio's notes don't cover this, so check it with your teacher.\" Then answer briefly and carefully.\n" +
    "- EXACT RESULTS were calculated by code and are always correct. Copy those numbers and equations exactly. Never recalculate or change them.\n" +
    "- Use correct chemistry terms, state symbols and balanced equations. Never invent data.\n" +
    "- Be clear and short: at most 150 words, in short steps.\n" +
    "- Only help with chemistry and studying. Never ask for personal information.";
  var HINTS =
    "\nHINT MODE: Do NOT give the final answer or a full model answer. Give one helpful hint or guiding question so the student can work it out. At most 60 words.";

  function buildPrompt(q, hits, facts) {
    var sys = SYSTEM + (hints ? HINTS : "");
    var ctx = hits.length ? hits.map(function (h, i) {
      return "[" + (i + 1) + "] " + h.c.stage + " " + h.c.code + " " + h.c.title + " (" + h.c.kind + "):\n" + h.c.text.slice(0, 1300);
    }).join("\n\n") : "(no matching notes)";
    var user = "QUILIO NOTES:\n" + ctx + (facts.length ? "\n\nEXACT RESULTS (calculated by code):\n" + facts.join("\n") : "") + "\n\nSTUDENT'S QUESTION: " + q;
    var msgs = [{ role: "system", content: sys }].concat(history.slice(-4), [{ role: "user", content: user }]);
    var out = "";
    for (var i = 0; i < msgs.length; i++) out += "<|im_start|>" + msgs[i].role + "\n" + msgs[i].content + "<|im_end|>\n";
    return out + "<|im_start|>assistant\n<think>\n\n</think>\n\n";
  }
  function clean(s) {
    return String(s || "").replace(/<think>[\s\S]*?<\/think>/g, "").replace(/<\|im_end\|>[\s\S]*$/, "").replace(/<\|im_start\|>[\s\S]*$/, "").trim();
  }

  /* =====================================================================
     LOCKS: homework links and the Level Test
     ===================================================================== */
  function lockState() {
    var h = location.hash;
    if (/^#level-test/.test(h)) return { off: true, why: "The Tutor is off during the Level Test. Good luck! 🍀" };
    if (h.indexOf("#hw=") === 0) {
      var P = null;
      try { var s = h.slice(4); P = JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4))))); } catch (e) {}
      if (P && P.tu === "h") return { off: false, hintsOnly: true, why: "Your teacher allows hints only during this homework." };
      return { off: true, why: "Your teacher turned the Tutor off for this homework. You've got this! 💪" };
    }
    return { off: false };
  }

  /* =====================================================================
     UI
     ===================================================================== */
  var css =
    ".lt2-fab{position:fixed;right:16px;bottom:66px;z-index:102;display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 24px 0 18px;border:0;border-radius:999px;background:linear-gradient(135deg,#2f8cff 0%,#0b5fca 55%,#5a3fd6 100%);color:#fff;font:700 16px/1 var(--display,system-ui);letter-spacing:.01em;box-shadow:0 10px 30px rgba(11,95,202,.45),inset 0 1px 0 rgba(255,255,255,.35);cursor:pointer;overflow:hidden;isolation:isolate;transition:transform .2s cubic-bezier(.2,.8,.2,1.4),box-shadow .2s}" +
    ".lt2-fab svg{width:24px;height:24px;flex:none;transition:transform .35s cubic-bezier(.2,.8,.2,1.4)}" +
    ".lt2-fab::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%);transform:translateX(-120%);animation:lt2shine 4.5s ease-in-out infinite}" +
    ".lt2-fab::after{content:'';position:absolute;inset:-3px;border-radius:inherit;z-index:-2;box-shadow:0 0 0 0 rgba(47,140,255,.55);animation:lt2pulse 2.6s ease-out infinite}" +
    ".lt2-fab:hover{transform:translateY(-3px) scale(1.06);box-shadow:0 16px 40px rgba(11,95,202,.55),0 0 24px rgba(90,63,214,.45),inset 0 1px 0 rgba(255,255,255,.35)}" +
    ".lt2-fab:hover svg{transform:rotate(-14deg) scale(1.15)}.lt2-fab:active{transform:scale(.96)}" +
    ".lt2-fab.is-open{background:linear-gradient(135deg,#0b5fca,#094a9e)}.lt2-fab.is-open::after{animation:none}" +
    ".lt2-fab{animation:lt2pop .7s cubic-bezier(.2,.8,.2,1.4) both}" +
    "@keyframes lt2pop{0%{opacity:0;transform:translateY(30px) scale(.6)}100%{opacity:1;transform:none}}" +
    "@keyframes lt2shine{0%,62%{transform:translateX(-120%)}82%,100%{transform:translateX(120%)}}" +
    "@keyframes lt2pulse{0%{box-shadow:0 0 0 0 rgba(47,140,255,.55)}70%{box-shadow:0 0 0 16px rgba(47,140,255,0)}100%{box-shadow:0 0 0 0 rgba(47,140,255,0)}}" +
    ".lt2.is-open{animation:lt2in .28s cubic-bezier(.2,.8,.2,1.2)}@keyframes lt2in{0%{opacity:0;transform:translateY(16px) scale(.96)}100%{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.lt2-fab,.lt2-fab::before,.lt2-fab::after,.lt2.is-open{animation:none}}" +
    "html.lt2-start .lt2-fab{bottom:64px;right:auto;left:24px}html.lt2-start .lt2{bottom:132px;right:auto;left:24px}" +
    ".lt2{position:fixed;right:16px;bottom:132px;z-index:103;width:min(400px,calc(100vw - 24px));height:min(600px,calc(100vh - 150px));display:none;flex-direction:column;background:#fbfdff;border:1px solid var(--line,rgba(10,36,64,.13));border-radius:18px;box-shadow:0 18px 50px rgba(10,60,120,.22);overflow:hidden;font-family:var(--display,system-ui);color:var(--ink,#0a2440)}" +
    "" +
    ".lt2.is-open{display:flex}" +
    ".lt2.is-big{width:min(900px,calc(100vw - 24px));height:calc(100vh - 150px)}.lt2.is-big .lt2-body{font-size:21px}.lt2.is-big .lt2-foot textarea{font-size:18px}" +
    ".lt2-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,rgba(10,36,64,.13));background:#fff}" +
    ".lt2-head b{font-size:15px}.lt2-head small{display:block;font-size:11.5px;color:var(--ink-3,#6a849d)}" +
    ".lt2-ib{border:1px solid var(--line,rgba(10,36,64,.13));background:#fff;border-radius:999px;height:30px;padding:0 10px;font:500 12.5px var(--display,system-ui);color:var(--ink-2,#3a5673);cursor:pointer;white-space:nowrap}" +
    ".lt2-ib.is-on{background:var(--tint,#e6f2fe);border-color:var(--accent,#0b5fca);color:var(--accent,#0b5fca)}" +
    ".lt2-x{border:0;background:none;font-size:22px;line-height:1;color:var(--ink-3,#6a849d);cursor:pointer;padding:0 2px}" +
    ".lt2-tools{display:flex;gap:6px;padding:8px 14px;border-bottom:1px solid var(--line-2,rgba(10,36,64,.07));background:#fff}" +
    ".lt2-tools[hidden]{display:none}" +
    ".lt2-body{flex:1;min-height:0;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:14.5px;line-height:1.5}" +
    ".lt2-msg{max-width:90%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}" +
    ".lt2-me{align-self:flex-end;background:var(--accent,#0b5fca);color:#fff;border-bottom-right-radius:4px}" +
    ".lt2-ai{align-self:flex-start;background:#fff;border:1px solid var(--line,rgba(10,36,64,.13));border-bottom-left-radius:4px}" +
    ".lt2-card{align-self:flex-start;max-width:90%;border-radius:12px;padding:9px 12px;font-size:.92em;white-space:normal}" +
    ".lt2-exact{background:#e9f8ef;border:1px solid #9bd8b2}.lt2-ms{background:var(--sun-tint,#fff3df);border:1px solid #f2cf95}.lt2-warn{background:#fff1f0;border:1px solid #f3b4ae}" +
    ".lt2-card b.t{display:block;font-size:.8em;letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px;opacity:.75}" +
    ".lt2-card ul{margin:0;padding-left:18px}.lt2-card li{margin:2px 0}" +
    ".lt2-src{align-self:flex-start;display:flex;flex-wrap:wrap;gap:6px;font-size:12.5px}" +
    ".lt2-src a{background:var(--tint,#e6f2fe);border-radius:999px;padding:3px 10px;color:var(--accent,#0b5fca)}" +
    ".lt2-src button{border:0;background:none;color:var(--ink-3,#6a849d);font:500 12.5px var(--display,system-ui);cursor:pointer;padding:3px 6px}" +
    ".lt2-note{font-size:12.5px;color:var(--ink-3,#6a849d);text-align:center}" +
    ".lt2-intro{background:var(--tint,#e6f2fe);border-radius:14px;padding:14px;font-size:14px}" +
    ".lt2-intro ul{margin:8px 0 12px;padding-left:18px}.lt2-intro li{margin:3px 0}" +
    ".lt2-btn{border:0;border-radius:999px;background:var(--accent,#0b5fca);color:#fff;font:600 14px var(--display,system-ui);padding:10px 18px;cursor:pointer}" +
    ".lt2-btn:disabled{opacity:.5;cursor:default}" +
    ".lt2-bar{height:8px;border-radius:99px;background:#dbe7f5;overflow:hidden;margin-top:10px}.lt2-bar i{display:block;height:100%;width:0;background:var(--accent,#0b5fca);transition:width .2s}" +
    ".lt2-foot{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,rgba(10,36,64,.13));background:#fff}" +
    ".lt2-foot textarea{flex:1;resize:none;height:42px;max-height:120px;border:1px solid var(--line,rgba(10,36,64,.13));border-radius:12px;padding:10px 12px;font:400 14px var(--display,system-ui);color:inherit}" +
    ".lt2-foot textarea:disabled{background:#f2f5f9}" +
    ".lt2-lock{margin:auto;text-align:center;padding:24px;font-size:15px;color:var(--ink-2,#3a5673)}.lt2-lock big{display:block;font-size:40px;margin-bottom:8px}" +
    ".lt2-dots::after{content:'';animation:lt2d 1.2s steps(4,end) infinite}@keyframes lt2d{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}" +
    "@media (max-width:520px){.lt2{right:12px;bottom:126px}.lt2-fab{right:12px;bottom:62px;height:54px;padding:0 16px}.lt2-fab span{display:none}}";

  var el = {};
  function h(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chem(s) { return esc(s).replace(/([A-Za-z)\]])(\d+)/g, "$1<sub>$2</sub>"); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }

  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    if (navigator.deviceMemory && navigator.deviceMemory < 4) modelKey = "lite";

    el.fab = h("button", "lt2-fab"); el.fab.type = "button";
    el.fab.setAttribute("aria-label", "Open Quilio Tutor (runs on your device)");
    el.fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 14h9"/></svg><span>Ask Tutor</span>';

    el.panel = h("section", "lt2"); el.panel.setAttribute("role", "dialog"); el.panel.setAttribute("aria-label", "Quilio Tutor");
    var head = h("div", "lt2-head");
    var t = h("div"); t.style.flex = "1"; t.appendChild(h("b", null, "Quilio Tutor"));
    el.sub = h("small", null, "Local AI · runs on your device 🔒"); t.appendChild(el.sub);
    el.big = h("button", "lt2-ib", "Board mode"); el.big.type = "button"; el.big.title = "Big text for the classroom screen";
    var x = h("button", "lt2-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Close");
    head.appendChild(t); head.appendChild(el.big); head.appendChild(x);

    el.tools = h("div", "lt2-tools"); el.tools.hidden = true;
    el.mFull = h("button", "lt2-ib is-on", "Full answers"); el.mFull.type = "button";
    el.mHint = h("button", "lt2-ib", "Hints only"); el.mHint.type = "button";
    el.clear = h("button", "lt2-ib", "New chat"); el.clear.type = "button"; el.clear.style.marginLeft = "auto";
    el.tools.appendChild(el.mFull); el.tools.appendChild(el.mHint); el.tools.appendChild(el.clear);

    el.body = h("div", "lt2-body");
    var foot = h("div", "lt2-foot");
    el.input = h("textarea"); el.input.placeholder = "Ask a chemistry question…"; el.input.disabled = true; el.input.rows = 1;
    el.send = h("button", "lt2-btn", "Send"); el.send.type = "button"; el.send.disabled = true;
    foot.appendChild(el.input); foot.appendChild(el.send);
    el.panel.appendChild(head); el.panel.appendChild(el.tools); el.panel.appendChild(el.body); el.panel.appendChild(foot);
    document.body.appendChild(el.panel); document.body.appendChild(el.fab);

    el.fab.addEventListener("click", toggle);
    x.addEventListener("click", toggle);
    el.big.addEventListener("click", function () { el.big.classList.toggle("is-on", el.panel.classList.toggle("is-big")); });
    el.mFull.addEventListener("click", function () { setHints(false); });
    el.mHint.addEventListener("click", function () { setHints(true); });
    el.clear.addEventListener("click", function () { history = []; el.body.innerHTML = ""; greet(); });
    el.send.addEventListener("click", ask);
    el.input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } });
    window.addEventListener("hashchange", applyLock);
    applyLock();
  }

  function toggle() { var open = el.panel.classList.toggle("is-open"); el.fab.classList.toggle("is-open", open); if (open && engine && !el.input.disabled) el.input.focus(); }

  function setHints(on, forced) {
    hints = on;
    el.mHint.classList.toggle("is-on", on); el.mFull.classList.toggle("is-on", !on);
    el.mFull.disabled = !!forced;
  }

  var locked = null;
  function applyLock() {
    var hs = location.hash;
    document.documentElement.classList.toggle("lt2-start", !hs || hs === "#start" || hs === "#enter");
    var L = lockState(), key = L.off ? "off" : (L.hintsOnly ? "hints" : "on");
    if (key === locked) return;
    locked = key;
    if (L.off) {
      el.body.innerHTML = ""; el.tools.hidden = true;
      var box = h("div", "lt2-lock"); box.innerHTML = "<big>📝</big>" + esc(L.why);
      el.body.appendChild(box);
      el.input.disabled = true; el.send.disabled = true;
      return;
    }
    el.body.innerHTML = "";
    if (L.hintsOnly) setHints(true, true); else setHints(hints && el.mFull.disabled ? false : hints, false);
    if (engine) { el.tools.hidden = false; greet(L.why); el.input.disabled = false; el.send.disabled = false; }
    else showIntro(L.why);
  }

  function showIntro(note) {
    var M = MODELS[modelKey], box = h("div", "lt2-intro");
    box.innerHTML =
      "<b>A chemistry tutor that lives on your device 🔒</b>" +
      "<ul><li>Your questions never leave this computer.</li>" +
      "<li>Answers come from Quilio's own notes and mark schemes, with links to the lectures.</li>" +
      "<li>Mr and equation balancing are worked out exactly by code, not guessed.</li>" +
      "<li>One-time download of about " + (M.mb >= 1000 ? (M.mb / 1000).toFixed(1) + " GB" : M.mb + " MB") + " (" + M.name + "), then it loads from cache.</li></ul>";
    var go = h("button", "lt2-btn", "Start tutor"); go.type = "button";
    el.bar = h("div", "lt2-bar"); el.bar.appendChild(h("i")); el.bar.hidden = true;
    el.status = h("div", "lt2-note"); el.status.style.cssText = "margin-top:8px;text-align:left";
    if (note) { var n = h("p", null, note); n.style.margin = "0 0 10px"; box.appendChild(n); }
    box.appendChild(go); box.appendChild(el.bar); box.appendChild(el.status);
    el.body.appendChild(box);
    el.start = go;
    go.addEventListener("click", start);
    if (typeof WebAssembly === "undefined") { go.disabled = true; el.status.textContent = "This browser can't run the local tutor. Try Chrome or Edge."; }
    else if (modelKey === "lite") el.status.textContent = "This device has little memory, so the lighter model will be used.";
  }

  function progress(p, text) {
    if (!el.bar) return;
    el.bar.hidden = false; el.bar.firstChild.style.width = Math.round(p * 100) + "%";
    if (text) el.status.textContent = text;
  }

  function start() {
    if (loading || engine) return;
    loading = true; el.start.disabled = true;
    var M = MODELS[modelKey];
    progress(0, "Getting ready…");
    var kbP = loadKB();
    getModelBlob(M, progress).then(function (blob) {
      progress(1, "Loading the AI into memory… (up to a minute)");
      return import(WLLAMA_PATH + "index.js").then(function (mod) {
        var w = new mod.Wllama({ "default": WLLAMA_PATH + "wasm/wllama.wasm" });
        try { w.setCompat("default", "firefox_safari"); } catch (e) {}
        return w.loadModel([blob], { n_ctx: 4096 }).then(function () { return w; });
      });
    }).then(function (w) {
      return kbP.then(function () { return w; }, function () { return w; });
    }).then(function (w) {
      engine = w; loading = false;
      el.sub.textContent = M.name + " · ready · nothing leaves your device 🔒";
      locked = null; applyLock();
    })["catch"](function (err) {
      loading = false; el.start.disabled = false; el.start.textContent = "Try again";
      el.status.textContent = "Couldn't start the tutor: " + (err && err.message ? err.message : err) + ". Check your internet for the first download, or try Chrome / Edge.";
      try { console.warn("[Quilio Tutor]", err); } catch (e) {}
    });
  }

  function greet(note) {
    if (note) el.body.appendChild(h("div", "lt2-note", note));
    addMsg("ai", hints
      ? "Hints mode 💡 Tell me the question you're stuck on and I'll nudge you in the right direction, without giving the answer away."
      : "Hi! Ask me anything in chemistry. Try:\n• Why do ionic compounds have high melting points?\n• Balance Fe + O2 -> Fe2O3\n• What is the Mr of CuSO4·5H2O?");
  }

  function addMsg(who, text) {
    var m = h("div", "lt2-msg " + (who === "me" ? "lt2-me" : "lt2-ai"), text);
    el.body.appendChild(m); el.body.scrollTop = el.body.scrollHeight;
    return m;
  }
  function addCard(kind, title, html) {
    var c = h("div", "lt2-card " + kind); c.innerHTML = '<b class="t">' + esc(title) + "</b>" + html;
    el.body.appendChild(c); return c;
  }

  function currentLecture() {
    var id = decodeURIComponent(location.hash.slice(1));
    return LECT[id] ? id : null;
  }

  function ask() {
    var q = el.input.value.trim();
    if (!q || busy || !engine || el.input.disabled) return;
    busy = true; el.input.value = ""; el.send.disabled = true;
    addMsg("me", q);

    /* 1) exact results, done in code */
    var facts = [], eq = findEquation(q), mrs = findMr(q);
    if (eq) facts.push("Balanced equation: " + eq.text);
    mrs.forEach(function (r) { facts.push("Mr of " + r.formula + " = " + r.working); });
    if (facts.length && !hints) {
      addCard("lt2-exact", "✔ Exact result · worked out by Quilio",
        "<ul>" + (eq ? "<li>" + chem(eq.text) + "</li>" : "") + mrs.map(function (r) { return "<li>M<sub>r</sub> of " + chem(r.formula) + " = " + esc(r.working) + "</li>"; }).join("") + "</ul>");
    }

    /* 2) search Quilio's notes */
    var hits = search(q, currentLecture());
    var grounded = hits.length && hits[0].score >= 4;
    var pending = addMsg("ai", ""); pending.innerHTML = '<span class="lt2-dots">Reading Quilio notes</span>';

    setTimeout(function () {
      pending.innerHTML = '<span class="lt2-dots">Writing ' + (hints ? "a hint" : "an answer") + "</span>";
      engine.createCompletion({
        prompt: buildPrompt(q, grounded ? hits : [], facts),
        max_tokens: hints ? 140 : 360,
        temperature: 0.2,
        penalty_repeat: 1.1
      }).then(function (resp) {
        var a = clean(resp && resp.choices && resp.choices[0] ? resp.choices[0].text : "");
        if (!a) a = "Hmm, I couldn't come up with an answer. Try asking in a different way.";
        pending.textContent = a;
        history.push({ role: "user", content: q }, { role: "assistant", content: a });

        /* 3) exact mark-scheme wording + sources */
        if (grounded && !hints) {
          var mp = markPoints(q, hits);
          if (mp.length) addCard("lt2-ms", "📋 Mark-scheme wording · from Quilio",
            "<ul>" + mp.map(function (x) { return "<li>" + bold(x[1].replace(/ :: /, ": ")) + "</li>"; }).join("") + "</ul>");
        }
        if (!grounded && !facts.length) addCard("lt2-warn", "⚠️ Not in Quilio's notes", "This answer didn't come from Quilio's lectures, so double-check it with your teacher or textbook.");
        var src = h("div", "lt2-src");
        if (grounded) {
          var seen = {};
          hits.forEach(function (x) {
            if (seen[x.c.id]) return; seen[x.c.id] = 1;
            var a2 = h("a", null, "📖 " + x.c.stage + " " + x.c.code + " " + x.c.title); a2.href = "#" + encodeURIComponent(x.c.id);
            src.appendChild(a2);
          });
        }
        var cp = h("button", null, "Copy"); cp.type = "button";
        cp.addEventListener("click", function () {
          try { navigator.clipboard.writeText(a).then(function () { cp.textContent = "Copied ✓"; }); } catch (e) {}
        });
        src.appendChild(cp);
        el.body.appendChild(src);
      })["catch"](function (err) {
        pending.textContent = "Something went wrong: " + (err && err.message ? err.message : err);
      }).then(function () {
        busy = false; el.send.disabled = el.input.disabled; if (!el.input.disabled) el.input.focus();
        el.body.scrollTop = el.body.scrollHeight;
      });
    }, 30);
  }

  /* exposed for the build checks */
  window.QuilioTutor = { balance: balance, findEquation: findEquation, mrOf: mrOf, findMr: findMr, parseFile: parseFile, toks: toks, loadKB: loadKB, search: search, markPoints: markPoints,
    _testEngine: function (e) { engine = e; loadKB().then(function () { locked = null; applyLock(); }); } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
