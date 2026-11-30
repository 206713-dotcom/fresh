/* Quilio Tutor — a chemistry tutor that runs entirely on the student's device.
 *
 * Two layers, so it is instant AND accurate:
 *   1. Instant answer (no download, no AI): every question searches Quilio's own mark-scheme wording,
 *      past-paper model answers and lecture notes (src/*.txt) and shows the best matches word for word,
 *      with links to the lectures. Mr and equation balancing are worked out exactly in code.
 *   2. "Explain simply" (optional AI): a small model (Qwen3 0.6B, ~400 MB, downloaded once only when a
 *      student presses the button) rewrites the instant answer in simpler words. It only sees that answer,
 *      so the prompt is short and it answers quickly.
 *
 * Teacher features: off during homework links and the Level Test (or "hints only" if the teacher chose it
 * when making the link), a Hints mode, Board mode (big text for the class screen) and a Copy button.
 *
 * Engine:  @wllama/wllama (llama.cpp compiled to WebAssembly), the same engine Fresh Business uses.
 * Privacy: questions never leave the browser. Chats live in memory only. No names are asked for.
 */
(function () {
  "use strict";

  var MODEL = { url: "https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf", mb: 397, name: "Qwen3 0.6B" };
  var WLLAMA_PATH = "https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/";
  var CACHE_NAME = "quilio-local-tutor-v3";
  var OLD_CACHES = ["quilio-local-tutor-v1", "quilio-local-tutor-v2"];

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
  var STOP = "a an the of to in on for and or is are was were be been by with as at it its this that these those what why how which who when where do does did can could should would will from into than then there their them they you your i me my we our explain describe state give show define about please tell mean means meaning happen happens".split(" ");
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });
  function stem(w) {
    if (w.length > 4) w = w.replace(/ies$/, "y").replace(/(sses|xes|ches|shes)$/, function (m) { return m.slice(0, -2); }).replace(/([^s])s$/, "$1").replace(/ing$/, "").replace(/ed$/, "");
    if (w.length > 6 && /or$/.test(w)) w = w.slice(0, -2);      /* conductor -> conduct */
    if (w.length > 4 && /e$/.test(w)) w = w.slice(0, -1);       /* indicate / indicator -> indicat */
    return w;
  }
  function toks(s) {
    return String(s).toLowerCase().replace(/\*\*/g, "").replace(/[’']s\b/g, "").split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1 && !STOPSET[w]; }).map(stem);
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
      var docs = [];
      texts.forEach(function (t) { parseFile(t, docs); });
      var df = {}, lens = { ms: 0, qa: 0, note: 0 }, counts = { ms: 0, qa: 0, note: 0 };
      docs.forEach(function (d) {
        d.tf = {}; var ts = toks(d.key + " " + d.key + " " + d.body); d.len = ts.length;
        lens[d.t] += ts.length; counts[d.t]++;
        ts.forEach(function (w) { d.tf[w] = (d.tf[w] || 0) + 1; });
        for (var w in d.tf) df[w] = (df[w] || 0) + 1;
      });
      KB = { docs: docs, df: df, N: docs.length, avg: { ms: lens.ms / Math.max(1, counts.ms), qa: lens.qa / Math.max(1, counts.qa), note: lens.note / Math.max(1, counts.note) } };
      return KB;
    })["catch"](function (e) { KB_P = null; throw e; });
    return KB_P;
  }

  function plain(s) {
    return String(s).replace(/^!def\s+([^|\n]+?)\s*\|\s*/gm, "$1: ").replace(/\*\*/g, "").replace(/\$([^$]*)\$/g, "$1")
      .replace(/_\{([^}]*)\}/g, "$1").replace(/([A-Za-z])_([a-z0-9]+)\b/g, "$1$2");
  }

  /* Each lecture gives three kinds of document: mark-scheme lines (ms), exam questions with model answers (qa)
     and note sections (note). */
  function parseFile(text, out) {
    var blocks = String(text).split(/^== /m).slice(1);
    blocks.forEach(function (b) {
      var nl = b.indexOf("\n"), id = b.slice(0, nl).trim(), lines = b.slice(nl + 1).split("\n");
      var info = LECT[id] || { title: id, code: "", stage: "" };
      var base = { id: id, title: info.title, code: info.code, stage: info.stage };
      function add(t, key, body, extra) { var d = { t: t, key: key, body: body }; for (var k in base) d[k] = base[k]; for (var e in extra || {}) d[e] = extra[e]; out.push(d); }
      var inNotes = false, sec = "", head = "", lastQ = null;
      function flush() { if (sec.trim()) add("note", head || info.title, sec.trim()); sec = ""; }
      for (var i = 0; i < lines.length; i++) {
        var L = lines[i];
        if (L.indexOf("<<<") === 0) { inNotes = true; continue; }
        if (L.indexOf(">>>") === 0) { inNotes = false; flush(); continue; }
        if (inNotes) {
          var hm = /^#{2,3} (.+)/.exec(L);
          if (hm) { flush(); head = hm[1]; continue; }
          sec += L + "\n";
          if (sec.length > 1600) flush();
          continue;
        }
        if (/^S: /.test(L)) add("note", info.title, L.slice(3), { first: true });
        else if (/^M: /.test(L)) {
          var parts = L.slice(3).split(" :: ");
          add("ms", parts[0], parts.slice(1).join(" :: ") || parts[0], { raw: L.slice(3) });
        } else if (/^Q: /.test(L)) lastQ = L.slice(3).replace(/^\[\d+\]\s*/, "");
        else if (/^A: /.test(L) && lastQ) { add("qa", lastQ, L.slice(3)); lastQ = null; }
      }
      flush();
    });
  }

  /* BM25 search inside one kind of document. cover = share of the question's (idf-weighted) words found. */
  function search(type, q, curId, k) {
    if (!KB) return [];
    var qs = {}, qlist = [], total = 0;
    toks(q).forEach(function (w) { if (!qs[w]) { qs[w] = 1; qlist.push(w); } });
    function idf(w) { var df = KB.df[w] || 0; return Math.log(1 + (KB.N - df + .5) / (df + .5)); }
    qlist.forEach(function (w) { total += idf(w); });
    if (!total) return [];
    /* the most specific words must be there (graphite AND conductor, not just "conductor");
       try the two rarest words first, then relax to one, then to none */
    var known = qlist.filter(function (w) { return KB.df[w]; }).sort(function (a, b) { return idf(b) - idf(a); });
    var tries = known.length > 2 ? [known.slice(0, 2), [known[0]], [known[1]], []] : known.length > 1 ? [[known[0]], [known[1]], []] : [[]];
    for (var t = 0; t < tries.length; t++) {
      var r = run(tries[t]);
      if (r.length || t === tries.length - 1) return r;
    }
    function run(must) {
    var res = [];
    KB.docs.forEach(function (d) {
      if (d.t !== type) return;
      for (var m = 0; m < must.length; m++) if (!d.tf[must[m]]) return;
      var s = 0, hit = 0;
      qlist.forEach(function (w) {
        var f = d.tf[w]; if (!f) return;
        var i = idf(w); hit += i;
        s += i * f * 2.2 / (f + 1.2 * (.25 + .75 * d.len / KB.avg[type]));
      });
      if (!s) return;
      if (d.id === curId) s *= 1.3;
      if (d.t !== "note") {   /* prefer a heading that is all about the question: "Define isotopes" for "what is an isotope" */
        var kt = toks(d.key), kin = 0; kt.forEach(function (w) { if (qs[w]) kin++; });
        if (kt.length) s *= 1 + kin / kt.length;
      }
      res.push({ d: d, score: s, cover: hit / total });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, k || 5);
    }
  }

  /* the 2-3 sentences of the best note sections that match the question best, in their original order */
  function bestSentences(q, notes) {
    var qs = {}, nq = 0; toks(q).forEach(function (w) { if (!qs[w]) nq++; qs[w] = 1; });
    var minHit = nq >= 3 ? 2 : 1;
    var all = [], seenS = {};
    notes.forEach(function (n, ni) {
      plain(n.d.body).split("\n").forEach(function (line) {
        line = line.trim();
        if (!line || line[0] === "|" || /^#/.test(line) || line.length < 25) return;
        line = line.replace(/^[-*]\s+/, "");
        line.split(/(?<=[.!?])\s+(?=[A-Z])/).forEach(function (sn, si) {
          if (sn.length < 25 || /\\[a-z]+\{|^!/.test(sn)) return;
          var sig = sn.toLowerCase().replace(/[^a-z]/g, "").slice(0, 40); if (seenS[sig]) return; seenS[sig] = 1;
          var s = 0, seen = {};
          toks(sn).forEach(function (w) { if (qs[w] && !seen[w]) { seen[w] = 1; s++; } });
          if (s >= minHit) all.push({ s: s + (ni === 0 ? .5 : 0), text: sn, order: ni * 1000 + all.length });
        });
      });
    });
    all.sort(function (a, b) { return b.s - a.s; });
    var top = all.slice(0, 3).filter(function (x) { return x.s >= Math.max(1, all.length ? all[0].s - 1.5 : 1); });
    top.sort(function (a, b) { return a.order - b.order; });
    return top.map(function (x) { return x.text; });
  }

  /* The instant answer: built only from Quilio's own text. */
  function answerFromQuilio(q, curId) {
    var ms = search("ms", q, curId, 6).filter(function (x) { return x.cover >= 0.5; });
    var mk = {}; ms = ms.filter(function (x) { var k = plain(x.d.key).toLowerCase().replace(/[^a-z]/g, ""); if (mk[k]) return false; mk[k] = 1; return true; });
    if (ms.length) ms = ms.filter(function (x) { return x.score >= ms[0].score * 0.6; }).slice(0, 3);
    var qa = search("qa", q, curId, 3).filter(function (x) { return x.cover >= 0.75; }).slice(0, 1);
    var notes = search("note", q, curId, 4).filter(function (x) { return x.cover >= 0.45; }).slice(0, 2);
    var sentences = notes.length ? bestSentences(q, notes) : [];
    var lectures = [], seen = {};
    ms.concat(qa, notes).forEach(function (x) {
      if (seen[x.d.id]) return; seen[x.d.id] = 1;
      lectures.push({ id: x.d.id, label: x.d.stage + " " + x.d.code + " " + x.d.title });
    });
    return { ms: ms, qa: qa, sentences: sentences, lectures: lectures.slice(0, 3), found: !!(ms.length || qa.length || sentences.length) };
  }

  function keywords(ms) {
    var out = [];
    ms.forEach(function (x) { (x.d.body.match(/\*\*(.+?)\*\*/g) || []).forEach(function (k) { k = k.slice(2, -2); if (out.indexOf(k) < 0) out.push(k); }); });
    return out.slice(0, 6);
  }

  /* =====================================================================
     AI (optional, only when the student presses "Explain simply")
     ===================================================================== */
  var engine = null, engineP = null;

  function cleanOldCaches() {
    if (!window.caches || !caches["delete"]) return;
    OLD_CACHES.forEach(function (n) { try { caches["delete"](n)["catch"](function () {}); } catch (e) {} });
  }

  function getModelBlob(onProgress) {
    var cacheP = (window.caches && caches.open) ? caches.open(CACHE_NAME)["catch"](function () { return null; }) : Promise.resolve(null);
    return cacheP.then(function (cache) {
      return (cache ? cache.match(MODEL.url) : Promise.resolve(null)).then(function (hit) {
        if (hit) { onProgress("Loading the AI from this device…"); return hit.blob(); }
        return fetch(MODEL.url).then(function (r) {
          if (!r.ok) throw new Error("download failed (" + r.status + ")");
          var total = +r.headers.get("content-length") || MODEL.mb * 1048576;
          if (!r.body || !r.body.getReader) return r.blob();
          var reader = r.body.getReader(), chunks = [], got = 0;
          function pump() {
            return reader.read().then(function (res) {
              if (res.done) return new Blob(chunks);
              chunks.push(res.value); got += res.value.length;
              onProgress("Downloading the AI (only once): " + Math.round(got / 1048576) + " / " + Math.round(total / 1048576) + " MB");
              return pump();
            });
          }
          return pump();
        }).then(function (blob) {
          if (cache) { try { cache.put(MODEL.url, new Response(blob))["catch"](function () {}); } catch (e) {} }
          return blob;
        });
      });
    });
  }

  function loadEngine(onProgress) {
    if (engine) return Promise.resolve(engine);
    if (engineP) return engineP;
    cleanOldCaches();
    engineP = getModelBlob(onProgress).then(function (blob) {
      onProgress("Starting the AI…");
      return import(WLLAMA_PATH + "index.js").then(function (mod) {
        var w = new mod.Wllama({ "default": WLLAMA_PATH + "wasm/wllama.wasm" });
        try { w.setCompat("default", "firefox_safari"); } catch (e) {}
        return w.loadModel([blob], { n_ctx: 2048 }).then(function () { engine = w; return w; });
      });
    })["catch"](function (e) { engineP = null; throw e; });
    return engineP;
  }

  function clean(s) {
    return String(s || "").replace(/<think>[\s\S]*?(<\/think>|$)/g, "").replace(/<\|im_end\|>[\s\S]*$/, "").replace(/<\|im_start\|>[\s\S]*$/, "").replace(/<\|[^|]*$/, "").trim();
  }

  function chatPrompt(system, user) {
    return "<|im_start|>system\n" + system + "<|im_end|>\n<|im_start|>user\n" + user + "<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n";
  }

  /* Streams the text into onText when the engine supports it; otherwise shows it all at once. */
  function generate(prompt, maxTokens, onText) {
    var base = { prompt: prompt, max_tokens: maxTokens, temperature: 0.2, penalty_repeat: 1.1 };
    function whole(res) {
      var t = res && res.choices && res.choices[0] ? (res.choices[0].text || (res.choices[0].message && res.choices[0].message.content) || "") : "";
      onText(clean(t)); return clean(t);
    }
    var first;
    try { first = engine.createCompletion(Object.assign({ stream: true }, base)); } catch (e) { first = Promise.reject(e); }
    return Promise.resolve(first).then(function (res) {
      if (res && typeof res[Symbol.asyncIterator] === "function") {
        var it = res[Symbol.asyncIterator](), text = "";
        function step() {
          return it.next().then(function (r) {
            if (r.done) return clean(text);
            var c = r.value && r.value.choices && r.value.choices[0];
            text += c ? (c.text || (c.delta && c.delta.content) || "") : (typeof r.value === "string" ? r.value : "");
            onText(clean(text));
            return step();
          });
        }
        return step();
      }
      return whole(res);
    }, function () {
      return Promise.resolve(engine.createCompletion(base)).then(whole);
    });
  }

  function aiPrompt(q, ans, hintMode) {
    var notes = [];
    ans.ms.forEach(function (x) { notes.push(plain(x.d.key) + ": " + plain(x.d.body)); });
    ans.qa.forEach(function (x) { notes.push("Model answer: " + plain(x.d.body)); });
    ans.sentences.forEach(function (s) { notes.push(s); });
    var ctx = notes.join("\n").slice(0, 900);
    var system = hintMode
      ? "You are a friendly chemistry tutor. Do NOT give the answer. Give ONE short hint or guiding question (max 40 words) that helps the student work it out." + (ctx ? " Base it on the NOTES." : "")
      : ctx
        ? "You are a friendly chemistry tutor for IGCSE and A Level. Answer the student's question in simple, clear words using ONLY the facts in the NOTES. Keep the chemistry terms. Max 90 words."
        : "You are a friendly chemistry tutor for IGCSE and A Level. Answer briefly and carefully in max 90 words. Keep correct chemistry terms. If unsure, say so.";
    return chatPrompt(system, (ctx ? "NOTES:\n" + ctx + "\n\n" : "") + "QUESTION: " + q);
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
    "html.lt2-start .start-foot{padding-right:200px}@media (max-width:700px){html.lt2-start .start-foot{padding-right:84px}}" +
    ".lt2{position:fixed;right:16px;bottom:132px;z-index:103;width:min(420px,calc(100vw - 24px));height:min(620px,calc(100vh - 150px));display:none;flex-direction:column;background:#fbfdff;border:1px solid var(--line,rgba(10,36,64,.13));border-radius:18px;box-shadow:0 18px 50px rgba(10,60,120,.22);overflow:hidden;font-family:var(--display,system-ui);color:var(--ink,#0a2440)}" +
    ".lt2.is-open{display:flex}" +
    ".lt2.is-big{width:min(900px,calc(100vw - 24px));height:calc(100vh - 150px)}.lt2.is-big .lt2-body{font-size:21px}.lt2.is-big .lt2-foot textarea{font-size:18px}" +
    ".lt2-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,rgba(10,36,64,.13));background:#fff}" +
    ".lt2-head b{font-size:15px}.lt2-head small{display:block;font-size:11.5px;color:var(--ink-3,#6a849d)}" +
    ".lt2-ib{border:1px solid var(--line,rgba(10,36,64,.13));background:#fff;border-radius:999px;height:30px;padding:0 11px;font:500 12.5px var(--display,system-ui);color:var(--ink-2,#3a5673);cursor:pointer;white-space:nowrap}" +
    ".lt2-ib:hover{border-color:var(--accent,#0b5fca);color:var(--accent,#0b5fca)}" +
    ".lt2-ib.is-on{background:var(--tint,#e6f2fe);border-color:var(--accent,#0b5fca);color:var(--accent,#0b5fca)}.lt2-ib:disabled{opacity:.5;cursor:default}" +
    ".lt2-ai-btn{background:linear-gradient(135deg,#eef4ff,#f3edff);border-color:#c9b8f5;color:#4b32b8}" +
    ".lt2-x{border:0;background:none;font-size:22px;line-height:1;color:var(--ink-3,#6a849d);cursor:pointer;padding:0 2px}" +
    ".lt2-tools{display:flex;gap:6px;padding:8px 14px;border-bottom:1px solid var(--line-2,rgba(10,36,64,.07));background:#fff}" +
    ".lt2-tools[hidden]{display:none}" +
    ".lt2-body{flex:1;min-height:0;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:14.5px;line-height:1.5}" +
    ".lt2-msg{max-width:90%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}" +
    ".lt2-me{align-self:flex-end;background:var(--accent,#0b5fca);color:#fff;border-bottom-right-radius:4px}" +
    ".lt2-ai{align-self:flex-start;background:#fff;border:1px solid var(--line,rgba(10,36,64,.13));border-bottom-left-radius:4px}" +
    ".lt2-ai.is-gen{background:linear-gradient(135deg,#fbf9ff,#f4f0ff);border-color:#d9cdf7}" +
    ".lt2-card{align-self:stretch;border-radius:12px;padding:10px 12px;font-size:.94em;white-space:normal;background:#fff;border:1px solid var(--line,rgba(10,36,64,.13))}" +
    ".lt2-exact{background:#e9f8ef;border-color:#9bd8b2}.lt2-ms{background:var(--sun-tint,#fff3df);border-color:#f2cf95}.lt2-warn{background:#fff1f0;border-color:#f3b4ae}.lt2-hint{background:#fffbe6;border-color:#f0dc8a}" +
    ".lt2-card b.t{display:block;font-size:.76em;letter-spacing:.07em;text-transform:uppercase;margin-bottom:5px;opacity:.72}" +
    ".lt2-card ul{margin:0;padding-left:18px}.lt2-card li{margin:3px 0}.lt2-card p{margin:0 0 6px}.lt2-card p:last-child{margin:0}" +
    ".lt2-card .q{font-style:italic;color:var(--ink-2,#3a5673)}" +
    ".lt2-src{align-self:stretch;display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px}" +
    ".lt2-src a{background:var(--tint,#e6f2fe);border-radius:999px;padding:3px 10px;color:var(--accent,#0b5fca)}" +
    ".lt2-note{font-size:12.5px;color:var(--ink-3,#6a849d);text-align:center}" +
    ".lt2-btn{border:0;border-radius:999px;background:var(--accent,#0b5fca);color:#fff;font:600 14px var(--display,system-ui);padding:10px 18px;cursor:pointer}" +
    ".lt2-btn:disabled{opacity:.5;cursor:default}" +
    ".lt2-foot{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,rgba(10,36,64,.13));background:#fff}" +
    ".lt2-foot textarea{flex:1;resize:none;height:42px;max-height:120px;border:1px solid var(--line,rgba(10,36,64,.13));border-radius:12px;padding:10px 12px;font:400 14px var(--display,system-ui);color:inherit}" +
    ".lt2-foot textarea:disabled{background:#f2f5f9}" +
    ".lt2-lock{margin:auto;text-align:center;padding:24px;font-size:15px;color:var(--ink-2,#3a5673)}.lt2-lock big{display:block;font-size:40px;margin-bottom:8px}" +
    ".lt2-dots::after{content:'';animation:lt2d 1.2s steps(4,end) infinite}@keyframes lt2d{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}" +
    "@media (max-width:520px){.lt2{right:12px;bottom:126px}.lt2-fab{right:12px;bottom:62px;height:54px;padding:0 16px}.lt2-fab span{display:none}}";

  var el = {}, hints = false, busy = false;
  function h(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chem(s) { return esc(s).replace(/([A-Za-z)\]])(\d+)/g, "$1<sub>$2</sub>"); }
  function rich(s) {
    return esc(String(s).replace(/\$([^$]*)\$/g, "$1").replace(/_\{([^}]*)\}/g, "_$1")).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\b([A-Z])_([a-z0-9]{1,3})\b/g, "$1<sub>$2</sub>").replace(/\b(M|A|E|K)(r|a|c|p|w)\b(?![a-z])/g, function (m, a, b) { return a + "<sub>" + b + "</sub>"; });
  }

  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    el.fab = h("button", "lt2-fab"); el.fab.type = "button";
    el.fab.setAttribute("aria-label", "Open Quilio Tutor");
    el.fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 14h9"/></svg><span>Ask Tutor</span>';

    el.panel = h("section", "lt2"); el.panel.setAttribute("role", "dialog"); el.panel.setAttribute("aria-label", "Quilio Tutor");
    var head = h("div", "lt2-head");
    var t = h("div"); t.style.flex = "1"; t.appendChild(h("b", null, "Quilio Tutor"));
    el.sub = h("small", null, "Answers from Quilio's lectures · on your device 🔒"); t.appendChild(el.sub);
    el.big = h("button", "lt2-ib", "Board mode"); el.big.type = "button"; el.big.title = "Big text for the classroom screen";
    var x = h("button", "lt2-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Close");
    head.appendChild(t); head.appendChild(el.big); head.appendChild(x);

    el.tools = h("div", "lt2-tools");
    el.mFull = h("button", "lt2-ib is-on", "Full answers"); el.mFull.type = "button";
    el.mHint = h("button", "lt2-ib", "Hints only"); el.mHint.type = "button";
    el.clear = h("button", "lt2-ib", "New chat"); el.clear.type = "button"; el.clear.style.marginLeft = "auto";
    el.tools.appendChild(el.mFull); el.tools.appendChild(el.mHint); el.tools.appendChild(el.clear);

    el.body = h("div", "lt2-body");
    var foot = h("div", "lt2-foot");
    el.input = h("textarea"); el.input.placeholder = "Ask a chemistry question…"; el.input.rows = 1;
    el.send = h("button", "lt2-btn", "Ask"); el.send.type = "button";
    foot.appendChild(el.input); foot.appendChild(el.send);
    el.panel.appendChild(head); el.panel.appendChild(el.tools); el.panel.appendChild(el.body); el.panel.appendChild(foot);
    document.body.appendChild(el.panel); document.body.appendChild(el.fab);

    el.fab.addEventListener("click", toggle);
    x.addEventListener("click", toggle);
    el.big.addEventListener("click", function () { el.big.classList.toggle("is-on", el.panel.classList.toggle("is-big")); });
    el.mFull.addEventListener("click", function () { setHints(false); });
    el.mHint.addEventListener("click", function () { setHints(true); });
    el.clear.addEventListener("click", function () { el.body.innerHTML = ""; greet(); });
    el.send.addEventListener("click", ask);
    el.input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } });
    window.addEventListener("hashchange", applyLock);
    applyLock();
  }

  function toggle() {
    var open = el.panel.classList.toggle("is-open"); el.fab.classList.toggle("is-open", open);
    if (open) { loadKB()["catch"](function () {}); if (!el.input.disabled) el.input.focus(); }
  }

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
    var wasForced = locked === "hints";
    locked = key;
    el.body.innerHTML = "";
    if (L.off) {
      el.tools.hidden = true;
      var box = h("div", "lt2-lock"); box.innerHTML = "<big>📝</big>" + esc(L.why);
      el.body.appendChild(box);
      el.input.disabled = true; el.send.disabled = true;
      return;
    }
    el.tools.hidden = false; el.input.disabled = false; el.send.disabled = false;
    if (L.hintsOnly) setHints(true, true); else if (wasForced) setHints(false, false);
    greet(L.why);
  }

  function greet(note) {
    if (note) el.body.appendChild(h("div", "lt2-note", note));
    addMsg("ai", hints
      ? "Hints mode 💡 Ask the question you're stuck on and I'll point you to the key words, without giving the answer away."
      : "Hi! Ask me anything in chemistry and I'll answer straight from Quilio's lectures and mark schemes ⚡ Try:\n• Why do ionic compounds have high melting points?\n• Balance Fe + O2 -> Fe2O3\n• What is the Mr of CuSO4·5H2O?");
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

  function answerText(ans) {
    var out = [];
    ans.ms.forEach(function (x) { out.push(plain(x.d.key) + ": " + plain(x.d.body)); });
    ans.qa.forEach(function (x) { out.push(plain(x.d.body)); });
    ans.sentences.forEach(function (s) { out.push(s); });
    return out.join("\n");
  }

  function ask() {
    var q = el.input.value.trim();
    if (!q || busy || el.input.disabled) return;
    el.input.value = "";
    addMsg("me", q);
    busy = true;
    var wait = addMsg("ai", ""); wait.innerHTML = '<span class="lt2-dots">Searching Quilio</span>';
    loadKB().then(function () { wait.remove(); render(q); }, function () { wait.remove(); render(q); })
      .then(function () { busy = false; el.body.scrollTop = el.body.scrollHeight; if (!el.input.disabled) el.input.focus(); });
  }

  function render(q) {
    var start = el.body.lastElementChild;
    /* 1) exact results, done in code */
    var eq = findEquation(q), mrs = findMr(q);
    if ((eq || mrs.length) && !hints) {
      addCard("lt2-exact", "✔ Exact result · worked out by Quilio",
        "<ul>" + (eq ? "<li>" + chem(eq.text) + "</li>" : "") + mrs.map(function (r) { return "<li>M<sub>r</sub> of " + chem(r.formula) + " = " + esc(r.working) + "</li>"; }).join("") + "</ul>");
    } else if ((eq || mrs.length) && hints) {
      addCard("lt2-hint", "💡 Hint", eq ? "<p>Count the atoms of each element on both sides. Start with the element that appears in the fewest formulas, and change only the big numbers in front, never the small ones.</p>"
        : "<p>Add up the A<sub>r</sub> of every atom in the formula. Remember to multiply by the small numbers, and by the number outside any brackets.</p>");
    }

    /* 2) Quilio's own words */
    var ans = KB ? answerFromQuilio(q, currentLecture()) : { ms: [], qa: [], sentences: [], lectures: [], found: false };
    if (hints) {
      var kw = keywords(ans.ms);
      if (kw.length || ans.lectures.length) addCard("lt2-hint", "💡 Hint",
        (kw.length ? "<p>Key words examiners look for: <b>" + kw.map(esc).join("</b>, <b>") + "</b></p><p>Try to write an answer that uses them. Then check it in the lecture below.</p>" : "<p>The lecture below explains this. Read it, then try again.</p>"));
    } else {
      if (ans.ms.length) addCard("lt2-ms", "📋 What examiners want · Quilio mark scheme",
        "<ul>" + ans.ms.map(function (x) { return "<li><b>" + rich(x.d.key) + "</b>: " + rich(x.d.body) + "</li>"; }).join("") + "</ul>");
      if (ans.sentences.length) addCard("", "📖 From the lecture notes", "<p>" + ans.sentences.map(rich).join(" ") + "</p>");
      if (ans.qa.length) addCard("", "📝 Exam question · model answer",
        '<p class="q">' + rich(ans.qa[0].d.key) + "</p><p>" + rich(ans.qa[0].d.body) + "</p>");
    }
    if (!ans.found && !eq && !mrs.length) {
      addCard("lt2-warn", "🔍 Not found in Quilio",
        "<p>Quilio's lectures don't seem to cover this. Try other words (e.g. the chemistry term), or ask the AI below. AI answers can be wrong, so check them.</p>");
    }

    /* 3) sources + actions */
    var row = h("div", "lt2-src");
    ans.lectures.forEach(function (L) { var a = h("a", null, "📖 " + L.label); a.href = "#" + encodeURIComponent(L.id); row.appendChild(a); });
    var ai = h("button", "lt2-ib lt2-ai-btn", hints ? "✨ AI hint" : (ans.found ? "✨ Explain simply (AI)" : "✨ Ask the AI")); ai.type = "button";
    ai.title = "Uses a small AI on this device. First time: about " + MODEL.mb + " MB download.";
    ai.addEventListener("click", function () { ai.disabled = true; runAI(q, ans, row); });
    row.appendChild(ai);
    if (!hints && (ans.found || eq || mrs.length)) {
      var cp = h("button", "lt2-ib", "Copy"); cp.type = "button";
      cp.addEventListener("click", function () {
        var txt = (eq ? eq.text + "\n" : "") + mrs.map(function (r) { return "Mr of " + r.formula + " = " + r.working; }).join("\n") + (mrs.length ? "\n" : "") + answerText(ans);
        try { navigator.clipboard.writeText(txt.trim()).then(function () { cp.textContent = "Copied ✓"; }); } catch (e) {}
      });
      row.appendChild(cp);
    }
    el.body.appendChild(row);
    if (start && start.nextElementSibling) start.nextElementSibling.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function runAI(q, ans, after) {
    var bubble = h("div", "lt2-msg lt2-ai is-gen");
    after.parentNode.insertBefore(bubble, after.nextSibling);
    var hintMode = hints;
    function status(t) { bubble.innerHTML = '<span class="lt2-dots">' + esc(t) + "</span>"; }
    status(engine ? "Thinking" : "Getting the AI ready (first time: about " + MODEL.mb + " MB)");
    loadEngine(status).then(function () {
      status("Thinking");
      var gotText = false;
      return generate(aiPrompt(q, ans, hintMode), hintMode ? 80 : 170, function (t) {
        if (!t) return; gotText = true; bubble.textContent = "✨ " + t;
        el.body.scrollTop = el.body.scrollHeight;
      }).then(function (final) {
        if (!final && !gotText) bubble.textContent = "✨ Hmm, I couldn't explain that. Try asking another way.";
        var n = h("div", "lt2-note", "AI on your device · can make mistakes, so check with the cards above");
        n.style.textAlign = "left"; bubble.parentNode.insertBefore(n, bubble.nextSibling);
      });
    })["catch"](function (err) {
      bubble.textContent = "Couldn't start the AI: " + (err && err.message ? err.message : err) + ". The Quilio answer above still works without it.";
      try { console.warn("[Quilio Tutor]", err); } catch (e) {}
    });
  }

  /* exposed for the build checks */
  window.QuilioTutor = { balance: balance, findEquation: findEquation, mrOf: mrOf, findMr: findMr, toks: toks, loadKB: loadKB, search: search, answerFromQuilio: answerFromQuilio,
    _testEngine: function (e) { engine = e; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
