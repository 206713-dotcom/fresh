/* Fresh Biology: short written answers (up to 3 marks) marked at once by their mark-scheme points, on the page.
   Built on Fresh's shared key-word marker (../local-marker.js, window.LocalMarker): its fair-play rules (blank, copied
   or off-topic answers score 0) and its key words (endings, plurals, words that mean the same, a formula and its name,
   which way something goes). Biology adds:
   - word families the shared marker splits (denatured / denaturation, osmosis / osmotic, broken / break …);
   - a point said only after "not", "no" or "never" does not count, unless the point itself says not;
   - parts labelled A, B, C … are read label by label, so swapped labels do not score;
   - a letter the point names (student R, vessel C) must be in the answer;
   - in a calculation, the right answer earns the working marks too, as Cambridge mark schemes allow;
   - "max 3" and "any two from" lines are notes, not points.
   Longer answers (4 marks and more) are marked the same way, point by point up to the part's marks ("max 4"), and more
   carefully, since a long answer holds many key words:
   - a point has to be made within one or two sentences next to each other, not from words scattered over the answer;
   - where points differ only in a word or two (right atrium / left atrium, oxygen in / carbon dioxide out, sensory /
     motor neurone), that word has to be there: the other point's sentence does not earn this one;
   A question marked by levels (`levels` on the part, format in site/sub/FORMAT.md) is not given a mark: its points are
   its indicative content, and levelGuide() suggests a level and a mark from the points found, as a guide the student
   confirms.
   keyMark(q, answer) -> { score, max, hits: [per rubric line], denied: [per rubric line], flag, reason, level } */
const LM = () => globalThis.LocalMarker || null;
export const SHORT_MAX = 3;
const NOTE = /^\s*(?:max(?:imum)?\.?\s*\d+|any\s+(?:one|two|three|four|five|\d)\b[^;]*?(?:from|of)?\s*:?)\s*;?\s*$/i;
export const isNote = p => NOTE.test(String(p == null ? '' : p));
export const canCheck = q => !!LM() && !!q && q.type === 'written' && (q.rubric || []).some(p => !isNote(p));
export const isLong = q => !!q && q.max > SHORT_MAX;

// word families the shared marker does not join, and a few fixed phrasings, as one spelling for answer and point alike
const FAM = [
  [/\bdenatur\w*/gi, 'denatured'], [/\bphotosynthe\w*/gi, 'photosynthesis'], [/\bosmo(?:sis|tic|tically)\b/gi, 'osmosis'],
  [/\bfilt(?:er|ers|ered|ering|ration|rate|rates|rated)\b/gi, 'filtration'], [/\bre-?absor\w*/gi, 'reabsorb'], [/\bcomplement\w*/gi, 'complementary'],
  [/\b(?:broke|broken|breaks|breaking)\b/gi, 'break'], [/\bbacteri(?:a|um|al)\b/gi, 'bacteria'], [/\bstomat(?:a|al|es)\b|\bstoma\b/gi, 'stomata'],
  [/\bhormon(?:e|es|al)\b/gi, 'hormone'], [/\breproduc\w*/gi, 'reproduce'], [/\bshiver\w*/gi, 'shiver'], [/\bmitochondri(?:a|on|al)\b/gi, 'mitochondria'],
  [/\balveol(?:i|us|ar)\b/gi, 'alveoli'], [/\bvill(?:i|us)\b/gi, 'villi'], [/\bstimul(?:i|us)\b/gi, 'stimulus'], [/\bfung(?:i|us|al)\b/gi, 'fungus'],
  [/\bnucle(?:us|i)\b/gi, 'nucleus'], [/\bembryo(?:s|nic)?\b/gi, 'embryo'], [/\brbcs?\b/gi, 'red blood cell'], [/\bwbcs?\b/gi, 'white blood cell'],
  [/\b(?:is |are )?not (?:changed|altered|used up)\b/gi, 'unchanged'], [/\bspeeds? up\b/gi, 'increases'], [/\bslows? down\b/gi, 'decreases']
];
const bio = s => FAM.reduce((t, [a, b]) => t.replace(a, b), String(s == null ? '' : s));
/* a mark-scheme line as the ways of earning it. Cambridge's marks: ";" ends a point; after it "A …" is accepted, "R …"
   rejected, "I …" ignored, and ORA, ecf and max are notes. " / " gives alternatives: a lone word swaps for the word
   beside it ("less blood / oxygen / glucose reaches the heart" is three ways); longer pieces are ways of their own. */
const wordsOf = s => s.trim().split(/\s+/).filter(Boolean);
export function altsOf(line) {
  const segs = String(line).split(/\s*;\s*/).map(x => x.trim()).filter(Boolean), pieces = [];
  segs.forEach((g, k) => {
    if (k && /^(?:ORA|owtte|ecf\b|max\b|ignore\b|reject\b|[IR]\s)/i.test(g)) return;
    const acc = k ? /^(?:A|accept|allow)\s+(.+)$/.exec(g) : null;
    if (acc) { if (!/[×÷*]/.test(acc[1])) pieces.push(acc[1]); return; }
    // "sensitivity A movement": a capital A between words is "accept" (not where the line names other letters: "to A than C")
    pieces.push(/(?:^|[^A-Za-z])[B-Z](?:$|[^A-Za-z])/.test(g) ? g : g.replace(/([a-z0-9)%])\s+A\s+(?=[a-z(\d])/g, '$1 / '));
  });
  const out = [];
  for (const piece of pieces) {
    // numbers on both sides of " / " are alternatives of one number: 4.85 / 5
    const parts = []; piece.split(/\s+\/\s+/).forEach(x => { const l = parts.length ? wordsOf(parts[parts.length - 1]).pop().replace(/[()%]/g, '') : ''; if (parts.length && /^~?\d/.test(l) && /^\(?\d/.test(x)) parts[parts.length - 1] += ' or ' + x; else parts.push(x); });
    const first = wordsOf(parts[0]), last = wordsOf(parts[parts.length - 1]);
    if (parts.length > 1 && parts.slice(1, -1).every(x => wordsOf(x).length === 1) && (first.length <= 2 || last.length <= 2) && !(first.length > 1 && last.length > 1 && parts.length === 2 && first.length + last.length > 4)) {
      const pre = first.slice(0, -1).join(' '), suf = last.slice(1).join(' ');
      parts.forEach((x, i) => { const w = i === 0 ? first[first.length - 1] : i === parts.length - 1 ? last[0] : x.trim(); out.push([pre, w, suf].filter(Boolean).join(' ')); });
    } else out.push(...parts);
  }
  return out.map(x => {
    x = x.replace(/\bbetween\s+(~?\d[\d.]*)\s*%?\s+and\s+(\d[\d.]*)/gi, '$1 to $2');
    // "less oxygen (16% compared with 21%)": figures in brackets are support, unless the point is about a figure
    if (!/\d/.test(x.replace(/\([^()]*\)/g, ''))) x = x.replace(/\s*\([^()]*\d[^()]*\)/g, '');
    return x.trim();
  }).filter(x => /[A-Za-z0-9]/.test(x));
}

const NEG = /\b(?:not|no|never|cannot|nor|none|neither|nothing)\b|n['’]t\b/i;
const CLAUSE = /([.;:!?\n]+|,|\s(?:but|whereas|however|although|though|instead|while|so|therefore|because|which|and then)\s)/i;
/* the answer with everything said after "not", "no" or "never" in each clause taken out: what it says is so.
   A clause that follows with "so" or "because" goes with it ("not X because Y" does not say Y). */
function affirmed(a) {
  const bits = String(a).replace(/\be\.\s?g\.?/gi, 'eg').replace(/\bi\.\s?e\.?/gi, 'ie').split(CLAUSE), out = []; let denied = false;
  for (let i = 0; i < bits.length; i += 2) {
    const c = bits[i], joint = i ? bits[i - 1] : '';
    if (denied && /^\s*(?:so|because|therefore)\s*$/i.test(joint)) continue;
    const m = NEG.exec(c); denied = !!m; out.push(m ? c.slice(0, m.index) : c);
  }
  return out.join('. ');
}

// "A left ventricle", "B septum": a point that names a labelled part
const LABEL = /^\s*\(?([A-H])\)?\s+(\S.*)$/;
function labelled(answer, letters) {
  // pieces such as "A is the substrate", "B: active site", "(C) products"
  const out = {}, pieces = String(answer).split(/[,;\n]+|\.(?:\s+|$)|\s+and\s+(?=\(?[A-H]\b)/);
  for (const s of pieces) {
    const m = /^\s*\(?([A-H])\)?\s*(?:[:=.)\-–]|\bis\b|\bare\b|\s)\s*(.*)$/.exec(s);
    if (m && letters.includes(m[1]) && m[2].trim()) out[m[1]] = (out[m[1]] ? out[m[1]] + ' ' : '') + m[2];
  }
  if (Object.keys(out).length >= 2) return out;
  // no labels written: the parts in order, when there are as many as the letters asked for
  const bare = pieces.map(s => s.trim()).filter(Boolean);
  if (bare.length === letters.length) { letters.forEach((l, i) => { out[l] = bare[i]; }); return out; }
  return null;
}
// a line of working (64 × 100, size = image ÷ magnification) and a result (109 %, ×1200)
const working = p => /[\w)]\s*[×÷*+−]\s*[\w(]|[\w)]\/[\w(]|\d\s+-\s+\d/.test(p) && (/\d/.test(p) || /=/.test(p));
const result = p => /\d/.test(p) && !working(p);
// "A has the largest clear zone": a lone letter as the answer, not "A bacterium …"
const letterIn = (l, raw) => new RegExp('(?:^|[^A-Za-z])' + l + '(?:$|[^A-Za-z])').test(raw) && (l !== 'A' || /(?:^|[^A-Za-z])A(?:$|[^A-Za-z\s]|\s+(?:is|has|was|had|because|shows|would|will|does|did|grew|gives|as)\b|\s*$)/.test(raw));

/* ---------- long answers ---------- */
// the sentences of an answer, each alone and with the one after it ("It", "This" … start no new sentence of their own)
function windows(raw) {
  const ss = [];
  for (const x of String(raw).replace(/\be\.\s?g\.?/gi, 'eg').replace(/\bi\.\s?e\.?/gi, 'ie').split(/(?<=[.!?;])\s+|\n+/)) {
    if (!x.trim()) continue;
    if (ss.length && /^\s*(?:it|they|this|these|that|those|so|therefore|which|and|also|because|thus|hence|as a result)\b/i.test(x)) ss[ss.length - 1] += ' ' + x; else ss.push(x);
  }
  const out = ss.map(text => ({ text, pair: false })); for (let i = 0; i + 1 < ss.length; i++) out.push({ text: ss[i] + ' ' + ss[i + 1], pair: true });
  return out;
}
// the key words a text uses, spelled as the shared marker spells a point's (a formula beside its name). A point's words
// in brackets are optional, so they are left out; an answer's all count
const formula = s => s.replace(/\bco[2₂]\b/gi, 'CO2 carbon dioxide').replace(/\bcarbon dioxide\b/gi, 'carbon dioxide CO2');
function keysOf(text, point) {
  const L = LM(), out = new Set(), t = formula(bio(text));
  for (const a of L.derive(point ? t : t.replace(/[/()[\]:]/g, ' '))) for (const g of a.groups || []) for (const k of g.any || []) out.add(k);
  return out;
}
// "Continuous: caused by genes": the shared marker drops a label before a colon; here it has to be said too (not
// "Advantage:", "one use from:" and the like, which only say what kind of point it is)
const LEAD = /^\s*([A-Za-z][\w -]{0,30}?)\s*:\s+\S/;
const META = /^(?:dis)?advantages?$|^(?:one|any|max|control|example|reason|explanation|similarity|difference|feature|method|use|result|conclusion)\b/i;
/* Which ways of a long answer's points are really made. A way counts where one sentence, or two side by side, earns it
   (a short way of one or two key words, in one sentence) and also has:
   - a key word of its own if it has any (one no other point uses), and its label's words ("Continuous:");
   - where another point is earned in the same sentences, a key word that tells this one from it ("left" for left
     atrium beside right atrium; "carbon dioxide" for CO₂ out beside O₂ in; "sensory" beside motor neurone). */
function longOk(lines, ok, w, raw) {
  const L = LM(), K = lines.map(l => l.map(x => keysOf(x, true))), lineKeys = K.map(ks => new Set(ks.flatMap(set => [...set])));
  const at = []; lines.forEach((l, k) => l.forEach((x, i) => at.push([k, i, x])));
  const ws = windows(raw).map(v => ({ ...v, r: L.instant(w, 'It is ' + bio(v.text), {}), keys: keysOf(v.text) }));
  ws.forEach(v => { v.lines = new Set(at.filter((y, j) => v.r.hits[j]).map(y => y[0])); });
  return ok.map((yes, j) => {
    const [k, i, x] = at[j]; if (!yes || /^\s*\(?[A-Z]\)?\s*$/.test(x)) return yes;
    const mine = K[k][i], own = [...mine].filter(y => lineKeys.every((s, m) => m === k || !s.has(y)));
    const m = LEAD.exec(x), lead = m && !META.test(m[1]) ? [...keysOf(m[1])] : [];
    return ws.some(v => v.r.hits[j] && (!v.pair || mine.size > 2) && (!own.length || own.some(y => v.keys.has(y))) && lead.every(y => v.keys.has(y))
      && [...v.lines].every(n => { if (n === k) return true; const diff = [...mine].filter(y => !lineKeys[n].has(y)); return !diff.length || diff.some(y => v.keys.has(y)); }));
  });
}
/* A question marked by levels: levels [{ level, marks: [lo, hi], text }] from the top down, its rubric the indicative
   content. The level suggested follows the share of the indicative points found; it is a guide, never the mark. */
export function levelGuide(q, found) {
  const lv = (q.levels || []).slice().sort((a, b) => b.level - a.level), pts = (q.rubric || []).filter(p => !isNote(p)).length;
  if (!lv.length || !pts) return null;
  const share = found / Math.max(1, Math.min(pts, q.max)), top = lv[0].level;
  const want = found === 0 ? 0 : Math.max(1, Math.min(top, Math.ceil(share * top - 1e-9)));
  const L = lv.find(x => x.level === want);
  if (!L) return { level: 0, mark: 0, lo: 0, hi: 0, text: 'No creditable content.' };
  const [lo, hi] = L.marks, inBand = Math.min(1, Math.max(0, share * top - (want - 1)));
  return { level: want, mark: Math.round(lo + (hi - lo) * inBand), lo, hi, text: L.text || '' };
}

export function keyMark(q, answer) {
  const L = LM(), rub = q.rubric || [], max = q.max || 0;
  const none = (flag, reason) => ({ score: 0, max, hits: rub.map(() => false), denied: rub.map(() => false), flag, reason });
  if (!L) return none('none', 'The marker did not load.');
  const idx = rub.map((p, i) => i).filter(i => !isNote(rub[i])), lines = idx.map(i => altsOf(rub[i])), firsts = lines.map(l => l[0] || '');
  const raw = String(answer == null ? '' : answer).trim(), a = bio(raw);
  const pack = (list, ri) => { const H = rub.map(() => false); idx.forEach((r, k) => { H[r] = list[k]; }); return H; };
  // "Which tubes …? W and Y": letters only, all of them and no others
  const only = firsts.map(p => /^\s*[A-Z](?:\s*(?:,|and|&)\s*[A-Z])*\s*$/.test(p) ? p.match(/[A-Z]/g) : null);
  if (lines.length && only.every(Boolean)) {
    if (!raw) return none('blank', 'Write an answer first.');
    const said = new Set((raw.match(/(?:^|[^A-Za-z])([B-Z]|A(?=\s*(?:$|[^a-z\s]|\s+(?:and|or)\b)))(?=$|[^A-Za-z])/g) || []).map(x => x.replace(/[^A-Z]/g, '')));
    const hits = only.map(ls => ls.every(l => said.has(l)) && [...said].every(l => only.some(o => o.includes(l)) && (only.length > 1 || ls.includes(l))));
    return { score: Math.min(max, hits.filter(Boolean).length), max, hits: pack(hits), denied: rub.map(() => false), flag: '', reason: '' };
  }
  // every way of earning every line, marked together; a line is earned by any of its ways
  const flat = [], owner = []; lines.forEach((l, k) => l.forEach(x => { flat.push(x); owner.push(k); }));
  const w = { q: q.stem, marks: max, markScheme: flat.map(bio), model: q.explanation || '' };
  let r = L.instant(w, a, {});
  // "State the type of molecule …": one word can be the whole answer
  if (r.flag === 'short' && (max <= 1 || /^\s*(?:state|name|identify|give|which|what)\b/i.test(q.stem))) r = L.instant(w, 'It is ' + a, {});
  if (['blank', 'short', 'copy', 'offtopic'].includes(r.flag)) return none(r.flag, r.reason);
  const ok = r.hits.slice(), neg = flat.map(() => false);
  // a letter a way names must be in the answer (student R, vessel C); a way that is just a letter ("P") is that letter
  flat.forEach((x, j) => {
    const m = /^\s*\(?([A-Z])\)?\s*(?:\([^()]*\))?\s*$/.exec(x); if (m) { ok[j] = letterIn(m[1], raw); return; }
    const need = (x.match(/(?:^|[\s(])([B-Z])(?=$|[\s,;.)])/g) || []).map(y => y.trim().replace('(', ''));
    if (ok[j] && need.length && !/^\s*\(?[A-H]\)?\s/.test(x) && !need.some(l => letterIn(l, raw))) ok[j] = false;
  });
  // said only after "not": a way that is not itself a "not" must be made where the answer says it is so
  if (NEG.test(raw)) {
    const yes = L.instant(w, 'It is ' + bio(affirmed(raw)), {});
    flat.forEach((x, j) => { if (ok[j] && !NEG.test(x) && !yes.hits[j]) { ok[j] = false; neg[j] = true; } });
  }
  // a long answer: each point made within a sentence or two, with the words that tell it from the others
  if (max > SHORT_MAX && lines.length > 1) {
    longOk(lines, ok, w, raw).forEach((y, j) => { ok[j] = y; });
  }
  const hits = lines.map((l, k) => owner.some((o, j) => o === k && ok[j]));
  const denied = lines.map((l, k) => !hits[k] && owner.some((o, j) => o === k && neg[j]));
  // labelled parts, label by label: "A left ventricle", "B septum"
  const lab = firsts.map(p => LABEL.exec(p)), letters = lab.filter(Boolean).map(m => m[1]);
  if (letters.length >= 2 && /\blabell?ed\b|\b[A-H] and [A-H]\b/i.test(q.stem)) {
    const by = labelled(raw, letters);
    lines.forEach((l, k) => {
      if (!lab[k]) return;
      const part = by && by[lab[k][1]], ways = l.map(x => bio(x.replace(LABEL, '$2')));
      hits[k] = !!part && L.instant({ q: q.stem, marks: 1, markScheme: ways, model: '' }, 'It is ' + bio(part), {}).hits.some(Boolean); denied[k] = false;
    });
  }
  // a calculation with the right answer earns its working marks
  if (firsts.some((p, k) => result(p) && hits[k])) firsts.forEach((p, k) => { if (working(p)) hits[k] = true; });
  const score = Math.min(max, hits.filter(Boolean).length);
  return { score, max, hits: pack(hits), denied: pack(denied), flag: r.flag || '', reason: r.flag ? r.reason : '', level: q.levels ? levelGuide(q, score) : null };
}
