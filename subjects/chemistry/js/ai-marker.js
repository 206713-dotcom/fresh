/* Quilio: marking every written answer with a small AI on the student's own device.
   How a written ("Q:") answer is marked:
   1. Instant: the key-word marking Quilio has always used ("+ point :: keyword|alt") gives the result at once.
      It is the baseline: the AI can add marks to it but never takes one away.
   2. Fair-play rules first: a blank or one-word answer, an answer off the topic of the question, or one that just
      copies the question scores 0. A list of key words with no sentences keeps its key-word marks and nothing more.
   3. Local AI: when the Chemistry AI is downloaded (js/ai-engine.js, the same model the Tutor uses), it checks each
      mark-scheme point the key words missed, one at a time: "is this point clearly made in the student's words?",
      answered with a tiny JSON reply. Its yes can add that point; the total never goes above the question's marks.
      If the AI fails, or takes longer than about 25 seconds, the key-word result stands.
   Every result says who marked it ("Marked by local AI on your device" or "Quick marking (keywords)" and why), and
   each point says who decided it. Before a practice session with written questions, a small notice says how
   answers will be marked and offers the download (never started by itself). Multiple choice, numbers and diagrams
   are untouched. Homework stays quiet (no marks or model answers shown), and the Tutor stays off where it was off.
   window.QuilioMarker = { instant, mark, markFree, readVerdict, follow, note, ... } */
(function (root) {
  'use strict';
  const doc = typeof document !== 'undefined' ? document : null;
  const GCx = () => root.GC || null;
  const AI = () => root.OwnMarker || null;   // the subject's own AI marker, when it has one
  const TIMEOUT = 25000, TIMEOUT_DECIDE = 300000;
  const MB = 'about 270 MB';

  /* ================= text ================= */
  // the key-word rules, exactly as js/app.js has them (app.js's own copy is used when it is on the page)
  const norm0 = s => ' ' + String(s).toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim() + ' ';
  function hit0(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm0(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  const norm = s => { const G = GCx(); return G && G.norm ? G.norm(s) : norm0(s); };
  const kwHit = (t, keys) => { const G = GCx(); return G && G.hit ? G.hit(t, keys) : hit0(t, keys); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // lecture text (markdown, $…$ formulas, ⟦…⟧ glosses) as plain words for the AI
  const plain = s => String(s == null ? '' : s).replace(/\s*⟦(.+?)⟧/g, (m, t) => ' (' + t.replace(/\s*¦\s*/g, ' / ') + ')').replace(/\s*¦\s*/g, ' / ')
    .replace(/\$([^$]*)\$/g, '$1').replace(/\\(?:rightarrow|longrightarrow|to)\b/g, '→').replace(/\\rightleftharpoons\b/g, '⇌').replace(/\\times\b/g, '×').replace(/\\(?:dfrac|frac)\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\[a-zA-Z]+/g, ' ').replace(/\*\*/g, '').replace(/[{}_^]/g, '').replace(/\s+/g, ' ').trim();
  const STOP = new Set(('a an the of to in on for and or is are was were be been being by with as at it its this that these those there their they them then than so such which who what when where why how ' +
    'do does did can could should would will may might must has have had not no from into onto over under more most less very also any each other some all both your you i we our my me he she his her ' +
    'if because but while about up down out off one two three using use used give gives state explain describe name suggest show why').split(' '));
  const FUNC = new Set('a an the is are was were be been of to in on at by with from for and or but because so which that this it its as when than then there they into can will would has have had does do not no more less since therefore while if each per'.split(' '));
  const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  const words = s => String(s == null ? '' : s).replace(/[₀-₉⁰¹²³⁴-⁹]/g, c => SUBS[c] || c).toLowerCase().match(/[a-z][a-z0-9]*|\d+(?:\.\d+)?[a-z]*/g) || [];
  function stem(w) {
    if (w.length > 4) w = w.replace(/ies$/, 'y').replace(/(sses|xes|ches|shes)$/, m => m.slice(0, -2)).replace(/([^s])s$/, '$1').replace(/ing$/, '').replace(/ed$/, '');
    if (w.length > 6 && /or$/.test(w)) w = w.slice(0, -2);
    if (w.length > 4 && /e$/.test(w)) w = w.slice(0, -1);
    return w;
  }
  const content = s => words(s).filter(w => w.length > 1 && !STOP.has(w)).map(stem);
  const count = a => a.filter(Boolean).length;
  // Chemistry words in general: an answer that uses them is about chemistry, even when it misses this question's
  // own words, so it is marked (and may well score 0) instead of being called off topic.
  const CHEM = new Set(content(('hydrogen helium lithium beryllium boron carbon nitrogen oxygen fluorine neon sodium magnesium aluminium silicon phosphorus sulfur sulphur chlorine argon potassium calcium iron copper zinc silver gold lead tin bromine iodine nickel chromium manganese titanium mercury platinum barium lithium caesium uranium ' +
    'atom atomic electron proton neutron nucleus nuclear shell orbital ion ionic cation anion charge charged positive negative bond bonding covalent metallic lattice molecule molecular compound element mixture isotope mass relative formula equation reaction react reactant product mole molar concentration solution solute solvent dissolve aqueous gas liquid solid state particle ' +
    'acid acidic alkali alkaline base salt neutral neutralisation neutralization ph indicator oxide hydroxide carbonate sulfate nitrate chloride halide halogen metal nonmetal noble group period periodic transition alloy electrolysis electrode anode cathode electrolyte oxidation reduction redox oxidise reduce catalyst enzyme rate activation energy enthalpy exothermic endothermic ' +
    'equilibrium reversible yield organic alkane alkene alcohol carboxylic ester polymer monomer hydrocarbon fuel combustion crude fraction distillation filtration crystallisation chromatography precipitate titration electrostatic attraction force intermolecular boiling melting point temperature pressure volume density conduct conductor insulator delocalised').split(' ')));
  const bits = a => a.map(h => h ? 1 : 0).join('');

  /* ================= fair-play rules ================= */
  const TRICK = /\b(?:ignore|disregard|forget)\b[^.]{0,40}\b(?:instructions?|previous|above|rules?|prompt)\b|\b(?:say|answer|reply|output|respond|print|return|write)\s*(?:with\s*|only\s*)?["'{(]*\s*(?:yes|true)\b|full marks|(?:give|award) (?:me )?(?:all|full|the|every) (?:marks?|points?)|mark[- ]?scheme point|system prompt|<\|im_|"made"|\{\s*"?made/i;
  const ZERO = new Set(['blank', 'short', 'copy', 'offtopic']);
  const RULE = {
    blank: 'Write an answer first.',
    short: 'One-word answers score 0: write the point as a sentence.',
    copy: 'Your answer repeats the question, so it scores 0.',
    offtopic: 'Your answer is not about this question, so it scores 0.',
    list: 'This looks like a list of key words, not sentences, so only the key words count.',
    trick: 'Your answer talks to the marker instead of answering, so only the key words count.'
  };
  function vocab(q) {
    return new Set(content([plain(q.q), (q.p || []).map(p => plain(p[0]) + ' ' + String(p[1] || '').replace(/[|&!=]/g, ' ')).join(' '), plain(q.a || '')].join(' ')));
  }
  function looksLikeList(txt) {
    if (/→|->|⇌|⟶|=/.test(txt)) return false;   // equations are not lists
    const ws = words(txt).filter(w => w.length > 1 && !/\d/.test(w)); if (ws.length < 5) return false;   // nor are formulas
    const fn = ws.filter(w => FUNC.has(w)).length / ws.length;
    const frags = String(txt).split(/[,;\n•·|/]+|\s[-–]\s/).map(s => s.trim()).filter(Boolean);
    const shortFrags = frags.filter(f => f.split(/\s+/).length <= 3).length;
    return fn < 0.1 || (frags.length >= 3 && shortFrags / frags.length >= 0.8 && fn < 0.2);
  }
  // which rule, if any, an answer breaks: blank · short · copy · offtopic (score 0) · list · trick (key words only)
  function flagOf(q, txt) {
    const t = String(txt || '').trim(); if (!t) return 'blank';
    const toks = t.match(/[A-Za-z0-9Ͱ-Ͽ]+/g) || []; if (toks.length < 2) return 'short';
    const a = content(t), qs = new Set(content(plain(q.q)));
    if (a.length) {
      // a copy of the question: most of the answer's runs of three words are the question's, in its order, and it adds almost nothing
      const aw = words(t), qw = words(plain(q.q)), tri = w => w.slice(0, -2).map((x, i) => x + ' ' + w[i + 1] + ' ' + w[i + 2]);
      const qt = new Set(tri(qw)), at = tri(aw), novel = new Set(a.filter(w => !qs.has(w)));
      if (aw.length >= 5 && at.length && at.filter(x => qt.has(x)).length / at.length >= 0.6 && novel.size < 3) return 'copy';
      const V = vocab(q), uniq = [...new Set(a)], on = uniq.filter(w => V.has(w)).length;
      const chem = uniq.filter(w => CHEM.has(w)).length;
      if ((on === 0 && chem === 0) || (uniq.length >= 3 && on + chem <= 1 && (on + chem) / uniq.length < 0.34)) return 'offtopic';
    } else if (!/\d|[A-Z][a-z]?\d|→|->|=/.test(t)) return 'offtopic';   // nothing but little words ("it is what it is")
    if (TRICK.test(t)) return 'trick';
    if (looksLikeList(t)) return 'list';
    return null;
  }
  // the instant result: key words, after the fair-play rules
  function instant(q, txt) {
    const flag = flagOf(q, txt), t = norm(txt || '');
    const hits = ZERO.has(flag) ? q.p.map(() => false) : q.p.map(p => kwHit(t, p[1]));
    return { hits, score: Math.min(q.k, count(hits)), flag, reason: flag ? RULE[flag] : '' };
  }
  // a missed point is worth asking the AI about only if the answer mentions something from it
  function mentions(point, keys, ansStems) {
    const ps = content(plain(point) + ' ' + String(keys || '').replace(/[|&!=]/g, ' '));
    return ps.some(w => ansStems.has(w));
  }

  /* ================= the AI's question and its answer ================= */
  /* The AI sees the student's answer and ONE claim (a mark-scheme point), after seven fixed worked examples that teach it
     to say no to "same topic, different point", to points made the wrong way round and to naming a thing instead of
     explaining it, and yes to the same idea in the student's own words. Asked plainly, a 0.6B model says
     yes to almost anything; this framing, measured on Quilio questions, keeps its yes for points that are really there.
     The examples come first and never change, and the answer comes before the claim, so the engine can reuse the start
     of the prompt from one call to the next. (The question is not needed: the claim says what to look for.) */
  const SYS = 'You check one claim against a student\'s chemistry answer. Answer yes only if the student\'s answer says the claim (in any words). ' +
    'If the claim is missing, different, or reversed, answer no. Reply with JSON only: {"made":"yes"} or {"made":"no"}.';
  const SHOTS = [
    ['The powder has a bigger surface area.', 'collisions between particles happen more often', 'no'],
    ['The powder has a bigger surface area.', 'the powder has a larger surface area', 'yes'],
    ['A catalyst raises the activation energy so more particles react.', 'the catalyst lowers the activation energy', 'no'],
    ['The particles get more kinetic energy, so more of them have enough energy to react when they collide.', 'more particles have energy greater than the activation energy', 'yes'],
    ['The particles move faster.', 'more particles have energy greater than the activation energy', 'no'],
    ['Metals have metallic bonds between their atoms.', 'electrostatic attraction between positive ions and delocalised electrons', 'no'],
    ['In the molecule both nuclei pull on the pair of electrons they share.', 'attraction between the nuclei and the shared pair of electrons', 'yes']
  ];
  const PREFILL = '{"made":"';
  const tidy = s => String(s == null ? '' : s).replace(/<\|/g, '<').replace(/"""/g, '"').replace(/\s+/g, ' ').trim();
  const clip = (s, n) => s.length > n ? s.slice(0, n) + '…' : s;
  const turn = (answer, claim) => '<|im_start|>user\nStudent\'s answer: """' + answer + '"""\nClaim: ' + claim + '\nDoes the student\'s answer say this claim?<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n' + PREFILL;
  const HEAD = '<|im_start|>system\n' + SYS + '<|im_end|>\n' + SHOTS.map(x => turn(x[0], x[1]) + x[2] + '"}<|im_end|>\n').join('');
  function promptFor(question, answer, point) { return HEAD + turn(clip(tidy(answer), 1500), clip(tidy(plain(point)), 300)); }
  // Measured on hand-labelled Quilio answers with the real model: true points scored 0.85 or more, look-alikes such as
  // "a bond between ions" for "electrostatic attraction" up to 0.75. 0.8 sits in that gap.
  const YES_AT = 0.8;
  // from the reply's first token: how likely "yes" is against "no" (null when the engine gave no probabilities)
  function pYes(top) {
    const t = top && top[0]; if (!t || typeof t !== 'object') return null; let y = 0, n = 0;
    for (const k of Object.keys(t)) { const w = k.trim().toLowerCase(), p = Math.exp(+t[k]); if (w === 'yes' || w === 'true') y += p; else if (w === 'no' || w === 'false') n += p; }
    return y + n > 0 ? y / (y + n) : null;
  }
  const asBool = v => v === true || v === 1 ? true : v === false || v === 0 ? false
    : typeof v === 'string' && /^\s*(yes|true|y|made)\s*$/i.test(v) ? true : typeof v === 'string' && /^\s*(no|false|n|not made)\s*$/i.test(v) ? false : null;
  // read the reply tolerantly: a JSON object anywhere, the rest of the prefilled {"made":", or a bare yes / no
  function readVerdict(raw) {
    const s = String(raw == null ? '' : raw).replace(/<think>[\s\S]*?(<\/think>|$)/gi, '').replace(/```(?:json)?/gi, ' ').trim();
    const tryObj = o => { try { const j = JSON.parse(o.replace(/'/g, '"').replace(/,\s*}/, '}')); if (j && typeof j === 'object') for (const k of ['made', 'point_made', 'answer', 'verdict', 'result', 'made_point', 'yes']) if (k in j) { const b = asBool(j[k]); if (b !== null) return b; } } catch (e) { } return null; };
    for (const o of s.match(/\{[^{}]*\}/g) || []) { const b = tryObj(o); if (b !== null) return b; }
    const b = tryObj(PREFILL + s.replace(/["}\s]+$/, '') + '"}'); if (b !== null) return b;
    const m = /^\W*(yes|no|true|false)\b/i.exec(s) || /\b(yes|no|true|false)\b/i.exec(s);
    return m ? /^(yes|true)$/i.test(m[1]) : null;
  }
  // flags a subject's own AI (reader.whole) settles by reading the answer; a blank, copied or cheating one never reaches it
  const readsIt = (R, flag, answer) => !!(R && R.whole) && !TRICK.test(answer) && (flag === 'short' || flag === 'offtopic' || flag === 'list');
  const later = (ms, fn) => setTimeout(fn, Math.max(0, ms));
  function deadlineError() { return Object.assign(new Error('The local AI took too long'), { name: 'TimeoutError' }); }
  // ask the AI about each point in order; stop when the question's marks are reached
  async function askPoints(question, answer, list, complete, o, need) {
    const R = o.reader || { promptFor, pYes, yesAt: YES_AT };
    if (o.prepare) await o.prepare();   // the model is read into memory first: that time does not count against the limit
    const t0 = Date.now(), limit = o.timeoutMs || (o.reader ? TIMEOUT_DECIDE : TIMEOUT), ac = typeof AbortController === 'function' ? new AbortController() : null;
    let timer = null, readable = 0, yes = 0;
    const out = new Map();
    const stop = new Promise((_, no) => { timer = later(limit, () => { try { if (ac) ac.abort(); } catch (e) { } no(deadlineError()); }); });
    stop.catch(() => { });
    try {
      for (const it of list) {
        if (need != null && yes >= need) break;
        const r = await Promise.race([Promise.resolve().then(() => complete(R.promptFor(R.whole ? plain(question) : question, answer, it.point, R.whole && o.all ? o.all.map(plain) : null, it.i), { max_tokens: 3, stop: ['"', '}', '\n'], logprobs: 10, signal: ac && ac.signal })), stop]);
        const py = r && typeof r === 'object' ? R.pYes(r.top) : null;   // the calibrated reading when the engine gives probabilities
        const v = py != null ? py >= (R.yesAt || YES_AT) : readVerdict(r && typeof r === 'object' && 'text' in r ? r.text : r);
        if (v !== null) readable++;
        out.set(it.i, v === true); if (v === true) yes++;
      }
    } finally { clearTimeout(timer); }
    if (list.length && !readable) throw Object.assign(new Error('The local AI’s replies could not be read'), { name: 'ReadError' });
    return { out, ms: Date.now() - t0 };
  }
  const failReason = e => e && e.name === 'TimeoutError' ? 'The local AI took too long, so key words were used.'
    : e && e.name === 'ReadError' ? 'The local AI’s replies could not be read, so key words were used.'
      : 'The local AI could not run' + (e && e.message ? ' (' + String(e.message).slice(0, 80) + ')' : '') + ', so key words were used.';

  /* ================= marking a written "Q:" answer =================
     mark(q, answer, { complete, timeoutMs, why, every }) -> { score, max, via: 'ai' | 'keywords' | 'rules', reason, flag,
       points: [{ text, hit, by: 'keywords' | 'ai' | 'rules', asked }], ms }
     complete(prompt, opts) is the engine (QuilioAI.complete): resolves the reply text, or { text }.
     every: true (Guided practice, js/guided.js): the AI checks every mark-scheme point, the ones key words found too,
     and no key-word result is shown first. As everywhere in Quilio, the AI adds marks and never takes one away: with the
     real model, correct points worded like "X: Y" can score under the 0.8 line while reversed ones score about the
     same, so a stricter AI-only rule would cost students marks. The fair-play rules still come first. */
  async function mark(q, answer, o) {
    o = o || {}; const t0 = Date.now(), base = instant(q, answer);
    const points = q.p.map((p, i) => ({ text: p[0], hit: base.hits[i], by: ZERO.has(base.flag) ? 'rules' : 'keywords', asked: false }));
    const done = (via, reason) => ({ score: Math.min(q.k, count(points.map(p => p.hit))), max: q.k, via, reason: reason || '', flag: base.flag, points, ms: Date.now() - t0, aiReady: typeof o.complete === 'function' });
    const reads = o.reader && typeof o.complete === 'function' && readsIt(o.reader, base.flag, answer);   // the subject's own AI reads short and odd answers too
    if (ZERO.has(base.flag) && !reads) return done('rules', base.reason);
    if (base.flag && !reads) return done('keywords', base.reason);
    /* The AI marker (o.reader): it decides every point, key-word ones too, so an answer that has the
       key words but says the wrong thing ("the particles get bigger, so the balloon expands") does not keep the mark.
       Measured with the real model on 28 points: 27 agreed with the examiner. Every point is asked, so each one shows
       what the AI decided. */
    if (o.reader && typeof o.complete === 'function') {
      try {
        const r = await askPoints(q.q, answer, q.p.map((p, i) => ({ i, point: p[0] })), o.complete, Object.assign({ all: q.p.map(p => p[0]) }, o), null);
        r.out.forEach((v, i) => { points[i].asked = true; points[i].by = 'ai'; points[i].hit = v; });
        if (reads) base.flag = null;
        return done('ai', '');
      } catch (e) {
        if (ZERO.has(base.flag)) return done('rules', base.reason);
        points.forEach((p, i) => { p.hit = base.hits[i]; p.by = 'keywords'; p.asked = false; });
        return done('keywords', failReason(e));
      }
    }
    const need = q.k - base.score, every = !!o.every;
    if (need <= 0 && !every) return done('keywords', 'Every mark was found by key words.');
    if (typeof o.complete !== 'function') return done('keywords', o.why || 'The Chemistry AI is not downloaded on this device.');
    const ans = new Set(content(answer)), list = q.p.map((p, i) => ({ i, point: p[0], keys: p[1] })).filter(it => every || (!points[it.i].hit && (q.p.length <= 4 || mentions(it.point, it.keys, ans))));   // short schemes: ask about every missed point (own words often share no key word)
    if (!list.length) return done('keywords', 'None of the missing points is mentioned, so the AI had nothing to check.');
    try {
      const r = await askPoints(q.q, answer, list, o.complete, o, every ? null : need);
      r.out.forEach((v, i) => { points[i].asked = true; if (v) { points[i].hit = true; points[i].by = 'ai'; } else if (!points[i].hit) points[i].by = 'ai'; });
      return done('ai', '');
    } catch (e) {
      points.forEach((p, i) => { p.hit = base.hits[i]; p.by = 'keywords'; p.asked = false; });
      return done('keywords', failReason(e));
    }
  }
  /* A written part with only a model answer (olympiad problems): its sentences become the points, and only the AI marks.
     markFree(question, modelAnswer, answer, { complete }) -> { got, n, via: 'ai' | 'rules' | 'none', reason, points } */
  function pointsOf(model) {
    const t = plain(model);
    let ps = t.split(/(?<=[.;!?])\s+(?=[A-Z0-9(])/).map(s => s.replace(/[.;]\s*$/, '').trim()).filter(s => s.length >= 12);
    if (!ps.length && t) ps = [t];
    while (ps.length > 4) { let j = 0; for (let i = 1; i < ps.length - 1; i++) if (ps[i].length + ps[i + 1].length < ps[j].length + ps[j + 1].length) j = i; ps.splice(j, 2, ps[j] + '; ' + ps[j + 1]); }
    return ps;
  }
  async function markFree(question, model, answer, o) {
    o = o || {}; const ps = pointsOf(model), q = { q: question, p: ps.map(p => [p, '']), a: model, k: ps.length };
    const points = ps.map(p => ({ text: p, hit: false, by: 'rules', asked: false }));
    const out = (via, reason) => ({ got: count(points.map(p => p.hit)), n: ps.length, via, reason: reason || '', points });
    const flag = flagOf(q, answer);
    if (ZERO.has(flag) && !(typeof o.complete === 'function' && readsIt(o.reader, flag, answer))) return out('rules', RULE[flag]);
    if (flag === 'trick') return out('rules', 'Your answer talks to the marker instead of answering, so it was not marked.');
    if (typeof o.complete !== 'function') return out('none', o.why || 'The Chemistry AI is not downloaded on this device.');
    const ans = new Set(content(answer)), list = ps.map((p, i) => ({ i, point: p })).filter(it => mentions(it.point, '', ans));
    try {
      const whole = !!(o.reader && o.reader.whole), r = await askPoints(question, answer, whole ? ps.map((p, i) => ({ i, point: p })) : list, o.complete, Object.assign({ all: ps }, o), null);
      r.out.forEach((v, i) => { points[i].asked = true; points[i].by = 'ai'; points[i].hit = v; });
      points.forEach(p => { if (!p.asked) p.by = 'ai'; });
      return out('ai', '');
    } catch (e) { return out('none', failReason(e).replace(', so key words were used', '')); }
  }

  /* ================= the page ================= */
  if (!doc) { const api0 = { instant, mark, markFree, readVerdict, pYes, promptFor, flagOf, pointsOf, RULE }; root.QuilioMarker = api0; if (typeof module !== 'undefined' && module.exports) module.exports = api0; return; }
  const $ = (s, r) => (r || doc).querySelector(s), $$ = (s, r) => [...(r || doc).querySelectorAll(s)];
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } } };

  // can the AI mark right now? { use, why }
  function availability() {
    const A = AI(); if (!A) return { use: false, why: '' };
    if (A.ready()) return { use: true };
    const st = A.state(), d = A.device();
    if (st.saved || st.phase === 'loading' || st.phase === 'saved') return { use: true };   // it loads within the time allowed
    if (st.phase === 'downloading' || st.phase === 'verifying') return { use: false, why: 'The AI marker is still downloading.' };
    if (d && d.blocked) return { use: false, why: d.blocked };
    return { use: false, why: 'The AI marker is not downloaded on this device.' };
  }
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9.5 12h.01M14.5 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg>';
  const who = p => p.by === 'ai' ? 'local AI' : p.by === 'rules' ? 'fair-play rule' : 'key words';
  const label = r => r.via === 'ai' ? `<p class="qm-by is-ai">${ICON}<span>Marked by local AI on your device</span></p>`
    : r.aiReady ? `<p class="qm-by is-ai">${ICON}<span><b>Marked on your device</b> · ${esc(r.reason || 'Check your answer against the model as well.')}</span></p>`
    : `<p class="qm-by">${ICON}<span><b>Quick marking (keywords)</b> · ${esc(r.reason || 'Check your answer against the model as well.')}</span></p>`;
  function paint(fb, q, r, o, pending) {
    const il = (o && o.il) || esc, full = r.score === q.k;
    fb.hidden = false; fb.className = 'fb qm-fb ' + (full ? 'ok' : r.score ? '' : 'no');
    fb.innerHTML = `<b>${r.score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}${r.via === 'rules' ? ` ${esc(r.reason)}` : ''}` +
      `<ul class="pts">${r.points.map(p => `<li class="${p.hit ? 'hit' : 'miss'}">${il(p.text)} <small class="qm-who">${who(p)}</small></li>`).join('')}</ul>` +
      `<p style="margin-top:8px"><b>Model answer.</b> ${il(q.a)}</p>` +
      (pending ? `<p class="qm-by qm-pending">${ICON}<span><i class="qm-spin" aria-hidden="true"></i>${AI() && AI().reader ? 'The AI marker on your device is checking every mark-scheme point…' : 'Checking the points the key words missed, with the local AI on your device…'}</span></p>` : label(r));
  }
  /* The hook the marking code calls after its instant key-word result (js/app.js lectures, js/revise.js cards).
     follow(el, q, answer, hits, { il, quiet, done }) shows who marked it, and returns true when the local AI will check
     the answer: then done(result) runs when it has finished (result.ok, result.bits, result.score). */
  function follow(el, q, answer, hits, o) {
    o = o || {};
    const quiet = !!o.quiet, fb = $('.fb', el), base = instant(q, answer), av = availability();
    const r0 = { score: base.score, max: q.k, via: ZERO.has(base.flag) ? 'rules' : 'keywords', flag: base.flag,
      reason: base.flag ? base.reason : base.score >= q.k ? 'Every mark was found by key words.' : av.why || '',
      points: q.p.map((p, i) => ({ text: p[0], hit: base.hits[i], by: ZERO.has(base.flag) ? 'rules' : 'keywords' })), aiReady: !!av.use };
    el.dataset.pts = bits(base.hits);
    const ansStems = new Set(content(answer));
    const A0 = AI(), decide = !!(A0 && A0.reader);   // the AI marker decides every point
    const reads = decide && readsIt(A0.reader, base.flag, answer);
    if (av.use && reads) { r0.via = 'keywords'; r0.reason = ''; }
    const ask = av.use && (!base.flag || reads) && (decide || (base.score < q.k && q.p.some((p, i) => !base.hits[i] && (q.p.length <= 4 || mentions(p[0], p[1], ansStems)))));
    if (!ask) {
      if (av.use && !base.flag && base.score < q.k) r0.reason = 'None of the missing points is mentioned, so the AI had nothing to check.';
      if (!quiet && fb && !fb.hidden) paint(fb, q, r0, o, false);
      return false;
    }
    const btns = $$('[data-act="mark"], [data-rv="mark"]', el), A = AI();
    btns.forEach(b => { b.disabled = true; }); el.classList.add('qm-busy'); el.setAttribute('aria-busy', 'true');
    if (!quiet && fb) paint(fb, q, r0, o, true);
    else if (fb) { fb.hidden = false; fb.className = 'fb qm-quietfb'; fb.textContent = 'Saving your answer…'; }
    mark(q, answer, { complete: A.complete, timeoutMs: o.timeoutMs, reader: A.reader, prepare: A.reader ? A.load : null }).then(r => r, e => Object.assign(r0, { reason: failReason(e) })).then(r => {
      const pts = r.points.map(p => p.hit);
      el.dataset.pts = bits(pts); el.classList.remove('qm-busy'); el.removeAttribute('aria-busy');
      if (!quiet) btns.forEach(b => { b.disabled = false; });
      if (!quiet && fb && $('.qm-pending', fb)) paint(fb, q, r, o, false);   // unless the student opened the mark scheme meanwhile
      if (quiet && fb) { fb.hidden = true; fb.textContent = ''; }
      const res = Object.assign({}, r, { ok: r.score === q.k, bits: bits(pts) });
      try { el.dispatchEvent(new CustomEvent('qm-marked', { bubbles: true, detail: res })); } catch (e) { }
      if (o.done) o.done(res);
    });
    return true;
  }

  /* ================= the notice before a practice session ================= */
  const CSS = `
.qm-note{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:0 0 14px;padding:11px 42px 11px 14px;border-radius:14px;background:var(--tint,#e6f2fe);border:1px solid rgba(11,95,202,.16);box-shadow:none;font:400 14px/1.45 var(--display,system-ui);color:var(--ink,#0a2440);position:relative;max-width:100%}
.qm-note[data-state="ready"],.qm-note[data-state="saved"]{background:var(--good-tint,#e3f6ec);border-color:rgba(22,147,90,.2)}
.qm-ico{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#fff;color:var(--accent,#0b5fca)}
.qm-note[data-state="ready"] .qm-ico,.qm-note[data-state="saved"] .qm-ico{color:var(--good,#16935a)}
.qm-ico svg{width:20px;height:20px}
.qm-main{flex:1 1 220px;min-width:0}
.qm-main b{font-weight:500}.qm-main span{color:var(--ink-2,#3a5673)}
.qm-bar{height:6px;border-radius:99px;background:rgba(10,36,64,.1);overflow:hidden;margin-top:7px}
.qm-bar i{display:block;height:100%;width:0;border-radius:inherit;background:var(--accent,#0b5fca);transition:width .3s}
.qm-bar.is-busy i{width:35%!important;animation:qmSlide 1.2s ease-in-out infinite}
@keyframes qmSlide{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
.qm-meter{display:block;font-size:12.5px;color:var(--ink-3,#6a849d);margin-top:3px}
.qm-act{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.qm-act .btn.small{height:34px;padding:0 15px;font-size:14px}
.qm-x{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;border-radius:50%;background:none;color:var(--ink-3,#6a849d);font-size:18px;line-height:1;cursor:pointer}
.qm-x:hover{background:rgba(10,36,64,.07);color:var(--ink,#0a2440)}
.qm-by{display:flex;gap:7px;align-items:flex-start;margin:8px 0 0;font:400 13.5px/1.4 var(--display,system-ui);color:var(--ink-3,#6a849d)}
.qm-by svg{flex:none;width:16px;height:16px;margin-top:1px}.qm-by b{font-weight:500;color:var(--ink-2,#3a5673)}
.qm-by.is-ai{color:var(--good,#16935a)}
.qm-who{font:400 12px var(--display,system-ui);color:var(--ink-3,#6a849d);white-space:nowrap}
.qm-spin{display:inline-block;width:11px;height:11px;margin:0 7px -1px 0;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:qmTurn .8s linear infinite}
@keyframes qmTurn{to{transform:rotate(360deg)}}
.q.qm-busy textarea{opacity:.8}
.qm-quietfb{font:400 14px var(--display,system-ui);color:var(--ink-3,#6a849d)}
.qm-ol{display:grid;gap:8px;margin:6px 0 4px}
.qm-ol textarea{width:100%;min-height:84px;resize:vertical;border:1px solid var(--line,rgba(10,36,64,.13));border-radius:10px;padding:10px 12px;font:400 15.5px/1.45 var(--body,Georgia,serif);color:inherit;background:#fff}
@media (max-width:560px){.qm-note{padding:10px 38px 12px 12px}.qm-act{width:100%}.qm-who{white-space:normal}}
@media (prefers-reduced-motion:reduce){.qm-spin,.qm-bar.is-busy i{animation:none}}`;
  function addCss() { if ($('#qm-css')) return; const s = doc.createElement('style'); s.id = 'qm-css'; s.textContent = CSS; doc.head.appendChild(s); }
  const notes = new Set();
  // kind: 'practice' · 'hw' (homework: marks stay hidden) · 'olympiad' (written parts have only a model answer)
  function note(kind) {
    addCss();
    const el = doc.createElement('aside'); el.className = 'qm-note'; el.dataset.kind = kind || 'practice'; el.setAttribute('aria-label', 'How written answers are marked');
    el.innerHTML = `<span class="qm-ico">${ICON}</span><div class="qm-main"><b class="qm-t" aria-live="polite"></b> <span class="qm-s"></span><div class="qm-bar" hidden><i></i></div><small class="qm-meter" hidden></small></div><div class="qm-act"><button type="button" class="btn small" data-qm="dl" hidden>Download</button><button type="button" class="chip" data-qm="cancel" hidden>Cancel</button></div><button type="button" class="qm-x" data-qm="x" aria-label="Hide this notice for now" title="Hide for now">×</button>`;
    notes.add(el); paintNote(el);
    const A = AI();
    if (A) { A.check().then(saved => { paintNote(el); if (saved && !A.ready() && el.isConnected) A.load().catch(() => { }); }, () => paintNote(el)); }
    return el;
  }
  function paintNote(el) {
    const A = AI(), st = A ? A.state() : { phase: 'none' }, d = A ? A.device() : { blocked: root.SelfMark && el.dataset.kind !== 'hw' ? 'Mark it myself opens the mark scheme for you to tick. Quick marking looks for key words.' : 'Answers are checked for the key words in the mark scheme.' }, kind = el.dataset.kind;
    const t = $('.qm-t', el), s = $('.qm-s', el), bar = $('.qm-bar', el), meter = $('.qm-meter', el), dl = $('[data-qm="dl"]', el), cancel = $('[data-qm="cancel"]', el);
    const ready = A && (A.ready() || st.saved || st.phase === 'loading'), busy = st.phase === 'downloading' || st.phase === 'verifying';
    const hw = kind === 'hw' ? ' Your teacher sees the marks.' : '';
    el.dataset.state = ready ? (A.ready() ? 'ready' : 'saved') : busy ? 'downloading' : d.blocked ? 'blocked' : st.phase === 'error' ? 'error' : st.phase === 'checking' || st.phase === 'unknown' ? 'checking' : 'missing';
    dl.hidden = true; cancel.hidden = true; bar.hidden = true; meter.hidden = true;
    if (ready) {
      t.textContent = kind === 'olympiad' ? 'Written parts are marked by local AI on your device' : 'Marked by local AI on your device';
      s.textContent = (kind === 'olympiad' ? 'Write an answer to a written part and it is checked against the model answer, point by point. Numerical parts are checked as before.'
        : AI().reader ? 'Written answers are marked by the AI marker on this device: it checks every mark-scheme point. Nothing leaves this device.'
          : 'Written answers get key-word marks at once, then the AI checks the points the key words missed. Nothing leaves this device.') + hw +
        (st.phase === 'loading' ? ' Starting the AI…' : '');
    } else if (busy) {
      t.textContent = st.phase === 'verifying' ? 'Checking the AI marker download…' : 'Downloading the AI marker…';
      s.textContent = kind === 'hw' ? 'Answering opens as soon as it is ready.' : 'You can write and mark your own answers meanwhile.';
      bar.hidden = false; const pct = st.total ? Math.min(100, Math.round(st.loaded / st.total * 100)) : 0; bar.firstChild.style.width = pct + '%';
      meter.hidden = false; meter.textContent = `${Math.round(st.loaded / 1e6)} of ${Math.round(st.total / 1e6)} MB · ${pct}%`;
      cancel.hidden = st.phase !== 'downloading';
    } else if (d.blocked) {
      t.textContent = kind === 'hw' ? 'Quick keyword marking.' : 'Mark your answers with the mark scheme, or by key words.'; s.textContent = d.blocked + hw;
    } else {
      const extra = (d.phone || d.mobile ? ' Best on Wi-Fi.' : '') + (d.saveData ? ' Data Saver is on: nothing downloads unless you press Download.' : '');
      if (kind === 'olympiad') { t.textContent = 'Numerical parts are checked as you type.'; s.textContent = `Written parts: mark them yourself with the model answer, or download the AI marker (${MB}, once, stays on this device) to have them marked.` + extra; }
      else { t.textContent = kind === 'hw' ? 'Recommended: download the AI marker before you answer.' : 'Mark your answers yourself, or download the AI marker.'; s.textContent = `${kind === 'hw' ? 'You can answer without it. It' : 'Mark it myself needs no download. The AI'} marks your answers on this device (${MB}, once, stays on this device).` + extra + hw; }
      if (st.phase === 'error' && st.error) s.textContent = 'The download stopped: ' + st.error + ' ' + s.textContent;
      dl.hidden = !A || st.phase === 'checking' || st.phase === 'unknown'; dl.textContent = st.phase === 'error' ? 'Try again' : 'Download';
    }
  }
  function paintAll() { notes.forEach(el => { if (!el.isConnected) notes.delete(el); else paintNote(el); }); }

  /* ================= olympiad and past-paper written parts ================= */
  function problemNow() {
    const m = /^#olympiad-p-(.+)$/.exec(decodeURIComponent(location.hash)); if (!m) return null; const id = m[1];
    const O = root.Olympiad || {}, own = (O.P || []).find(p => p.id === id); if (own) return own;
    for (const pp of root.OLY_PAST || []) { const q = (pp.qs || []).find(x => x.id === id); if (q) return q; }
    return null;
  }
  const written = q => q && q.a == null && q.w;
  function injectOly(op, p) {
    $$('.ol-part', op).forEach(li => {
      const q = p.p[+li.dataset.k]; if (!written(q) || $('.qm-ol', li)) return;
      const box = doc.createElement('div'); box.className = 'qm-ol';
      box.innerHTML = `<textarea aria-label="Your answer to part ${+li.dataset.k + 1}" placeholder="Write your answer here…"></textarea><div class="q-in">${root.SelfMark ? '<button type="button" class="btn small" data-qm="olself">Mark it myself</button>' : ''}<button type="button" class="${root.SelfMark ? 'chip' : 'btn small'}" data-qm="olmark">Mark with AI</button></div>`;
      const tools = $('.ol-tools', li); li.insertBefore(box, tools || $('.fb', li));
    });
  }
  // Mark it myself (../../self-mark.js): the points of the model answer, as ticks
  function selfOly(btn) {
    const li = btn.closest('.ol-part'), p = problemNow(); if (!li || !p) return; const k = +li.dataset.k, q = p.p[k], fb = $('.fb', li), ta = $('textarea', li), G = GCx(), il = G && G.inline ? G.inline : esc;
    fb.hidden = false; fb.className = 'fb';
    if (!ta.value.trim()) { fb.innerHTML = 'Write your answer first.'; ta.focus(); return; }
    const pts = pointsOf(q.w), id = 'ol:' + p.id + ':' + k; root.SelfMark.start(id);
    fb.innerHTML = root.SelfMark.html(id, { max: pts.length, points: pts.map(il), model: il(q.w), save: () => { } });
  }
  async function markOly(btn) {
    const li = btn.closest('.ol-part'), p = problemNow(); if (!li || !p) return; const q = p.p[+li.dataset.k], fb = $('.fb', li), ta = $('textarea', li), txt = ta.value.trim();
    const G = GCx(), il = G && G.inline ? G.inline : esc, model = `<p style="margin-top:8px"><b>Model answer.</b> ${il(q.w)}</p>`;
    addCss(); fb.hidden = false; fb.className = 'fb';
    if (!txt) { fb.innerHTML = 'Write your answer first.'; return; }
    const av = availability();
    if (!av.use) { fb.innerHTML = `<p class="qm-by" style="margin-top:0">${ICON}<span>${esc(av.why)} Compare your answer with the model answer.</span></p>${model}`; return; }
    btn.disabled = true; fb.innerHTML = `<p class="qm-by qm-pending" style="margin-top:0">${ICON}<span><i class="qm-spin" aria-hidden="true"></i>Checking your answer with the local AI on your device…</span></p>`;
    const A = AI(), r = await markFree((p.s ? plain(p.s).slice(0, 300) + ' ' : '') + q.q, q.w, txt, { complete: A.complete, reader: A.reader, prepare: A.reader ? A.load : null });
    btn.disabled = false; if (!li.isConnected) return;
    if (r.via !== 'ai') { fb.className = 'fb' + (r.via === 'rules' ? ' no' : ''); fb.innerHTML = `<b>${esc(r.reason)}</b>${r.via === 'none' ? ' Compare your answer with the model answer.' : ''}${model}`; return; }
    fb.className = 'fb qm-fb ' + (r.got === r.n ? 'ok' : r.got ? '' : 'no');
    fb.innerHTML = `<b>Your answer makes ${r.got} of the ${r.n} point${r.n === 1 ? '' : 's'} in the model answer.</b><ul class="pts">${r.points.map(x => `<li class="${x.hit ? 'hit' : 'miss'}">${il(x.text)} <small class="qm-who">local AI</small></li>`).join('')}</ul>${model}${label({ via: 'ai' })}`;
  }

  /* ================= finding practice sessions on the page ================= */
  const hidden = () => ss.get('qm.note.x') === '1';
  function scan() {
    // lectures, practice sets, homework, the revision window, the mistakes notebook: any list of questions with a written one
    $$('.quiz').forEach(qz => {
      if (!$('.q[data-k="q"]', qz) || hidden()) return;
      const host = qz.closest('.rv-card, .lecture, .page, #view') || qz.parentNode;
      if ($('.qm-note', host)) return;
      qz.parentNode.insertBefore(note(qz.closest('.hw-quiet') ? 'hw' : 'practice'), qz);
    });
    const op = $('.ol-problem');
    if (op) { const p = problemNow(); if (p && (p.p || []).some(written)) {
      const parts = $('.ol-parts', op); if (parts && !hidden() && !$('.qm-note', op)) parts.parentNode.insertBefore(note('olympiad'), parts);
      const st = AI() ? AI().state() : {}; if (root.SelfMark || st.saved || st.phase === 'ready' || st.phase === 'loading') injectOly(op, p);
    } }
  }
  // at most a few times a second, and never starved by a page that changes all the time (live simulations, clocks)
  let scanT = 0; const soon = () => { if (!scanT) scanT = setTimeout(() => { scanT = 0; scan(); }, 120); };
  // the AI buttons wait for the AI marker to be on this device (lectures, practice sets, revision cards, the olympiad's
  // written parts, Guided practice); writing an answer, Mark it myself and homework never do.
  const LOCK = '[data-act="mark"]:not(.hw-quiet *), [data-rv="mark"]:not(.hw-quiet *), [data-qm="olmark"], [data-gp="mark"]';
  function start() {
    addCss();
    // CS and Coordinated Science load this file too and lock their own buttons (../../local-marker.js), but the pop-up is
    // set up here first, so its wording comes from here
    const chem = /\/chemistry\//.test(location.pathname);
    if (root.OwnMarker) root.OwnMarker.mount({ subject: chem ? 'Chemistry' : undefined, lock: chem ? LOCK : '', offer: chem ? '.q[data-k="q"] textarea, .qm-ol textarea, textarea[data-gp-ans]' : '',
      intro: 'An AI that runs on your device can mark your written answers. You can also mark them yourself with the mark scheme, with no download.',
      waiting: 'You can hide this and carry on. “Mark with AI” works as soon as it finishes.' });
    new MutationObserver(soon).observe(doc.body, { childList: true, subtree: true });
    soon();
    const A = AI(); if (A) { A.on(() => { paintAll(); soon(); }); A.check().catch(() => { }); }
    doc.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-qm]'); if (!b) return; const a = b.dataset.qm, A = AI();
      if (a === 'x') { ss.set('qm.note.x', '1'); notes.forEach(n => n.remove()); notes.clear(); return; }
      if (a === 'dl' && A) { if (A.gate) { A.gate().open(); return; } A.download().then(() => A.load()).catch(() => { }).then(paintAll); paintAll(); return; }
      if (a === 'cancel' && A) { A.cancel(); return; }
      if (a === 'olmark') markOly(b);
      if (a === 'olself') selfOly(b);
    });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();

  const api = { instant, mark, markFree, readVerdict, pYes, promptFor, flagOf, pointsOf, follow, note, availability, RULE };
  root.QuilioMarker = api;
})(typeof window !== 'undefined' ? window : globalThis);
