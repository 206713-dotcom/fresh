#!/usr/bin/env node
/* Checks every case in the Paper 1 bank (data/paper1.json) for faults a student would meet. It changes nothing.
     node subjects/business/tools/check-paper1.mjs             counts, with a few examples of each fault
     node subjects/business/tools/check-paper1.mjs --all sums  every case with one fault
     node subjects/business/tools/check-paper1.mjs --write     also rewrites left_out in data/paper1-index.json, the cases the site skips
   A case in LEAVE_OUT's kinds of fault stays in the bank (saved answers and bookmarks still open it) but the sections,
   mocks and lessons no longer offer it. These are computer checks. Passing them does not mean that a person has read a case. */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const data = f => fileURLToPath(new URL('../data/' + f, import.meta.url));
const bank = JSON.parse(readFileSync(data('paper1.json'), 'utf8'));
const NEW = JSON.parse(readFileSync(data('new-cases-p1.json'), 'utf8')).cases;
const INDEX_LEFT_OUT = new Set((JSON.parse(readFileSync(data('paper1-index.json'), 'utf8')).left_out || []).map(Number));
const LEAVE_OUT = ['repeat', 'thin', 'copy', 'sums', 'unstated', 'currency', 'revenue', 'marks'];
const WHAT = {
  repeat: 'parts (b) and (c) ask for the same thing, so the same answer is wanted twice',
  thin: 'the 6-mark model answer is under 40 words, too short to show how six marks are earned',
  copy: 'the case repeats an earlier case with a new name or new numbers',
  sums: 'a sum written out in an answer does not work',
  unstated: 'an answer uses a figure that is not in the case and cannot be worked out from it',
  currency: 'an answer uses a currency the case does not',
  revenue: 'the quantity and price in the case do not give the revenue it states',
  marks: 'the four parts, their marks or their mark schemes are not complete',
  labels: 'the 6-mark model answer does not label all six marks (the site then shows it without labels)',
  wording: 'American spelling, a sentence with no capital, a doubled word, or a/an',
  decision: 'a visible case\'s part (c) turns on the (d) decision (fails the check; left_out cases are not checked)'
};
/* Flagged by the two number checks, then looked at one by one: the figure follows from the case in more steps than the
   check tries, or the answer offers it as a "what if". */
const FINE = new Set(('P1_U4_SET_69 P1_SET_1259 P1_SET_1444 P1_SET_1452 P1_SET_1481 P1_SET_1498 P1_SET_1500 P1_SET_2497 P1_SET_2513 P1_SET_2525 P1_SET_2531 '
  + 'P1_SET_2533 P1_SET_2534 P1_SET_2538 P1_SET_2541 P1_SET_2543 P1_SET_2627 P1_SET_2645 P1_SET_2766 P1_SET_2815 P1_SET_2940 P1_SET_3228 P1_SET_3374 P1_SET_3505 '
  + 'P1_SET_3525 P1_SET_3533 P1_SET_3544 P1_SET_3781 P1_SET_3795 P1_SET_3906 P1_SET_4720 P1_SET_4828 P1_SET_4882 P1_SET_5184 P1_SET_5286 P1_SET_5372 P1_SET_5941 P1_SET_5974 '
  + 'P1_SET_5986').split(' '));

const found = {};
const add = (kind, c, why) => { const l = found[kind] || (found[kind] = []); if (!l.some(x => x[0] === c.scenario_id)) l.push([c.scenario_id, why]); };
const plain = s => String(s || '').replace(/\[[^\]]*\]/g, ' ');
const count = s => (plain(s).match(/\S+/g) || []).length;
const share = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / (a.size + b.size - n || 1); };

/* ---- numbers ---- */
const SIZE = { million: 1e6, m: 1e6, thousand: 1e3, k: 1e3, billion: 1e9, bn: 1e9 };
const amount = (n, size) => parseFloat(n.replace(/,/g, '')) * (SIZE[(size || '').toLowerCase()] || 1);
const NUM = String.raw`([£$€]?)\s?(\d[\d,]*(?:\.\d+)?)(?:\s?(million|billion|thousand|bn|m|k)\b)?\s?(%)?`;
const numbers = t => [...t.matchAll(new RegExp(NUM, 'gi'))].map(m => ({ raw: m[0].trim(), v: amount(m[2], m[3]), money: !!m[1], pct: !!m[4] }));
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, sixteen: 16, seventeen: 17, twenty: 20, thirty: 30, forty: 40, fifty: 50, eighty: 80, half: .5, quarter: .25, third: 1 / 3 };
const near = (a, b, by) => Math.abs(a - b) <= Math.max(Math.abs(b) * by, 1e-9);

/* a sum of two numbers, not part of a longer one */
const UNIT = String.raw`(?:\s(?:[a-z][a-z-]*\s?){0,4})?`;
const SUM = new RegExp(NUM + UNIT + String.raw`\s*(\s[-–]\s|−|\+|x|×|\*|/|÷|minus|plus|times|divided by|multiplied by)\s*` + NUM + UNIT + String.raw`\s*(?:=|equals|gives|leaves)\s*(?:about |around |roughly |approximately |a |an |only |just )?` + NUM, 'gi');
function sums(c, text) {
  if (FINE.has(c.scenario_id)) return;
  for (const m of text.matchAll(SUM)) {
    const before = text.slice(Math.max(0, m.index - 40), m.index);
    if (/(?:[-−–+x×*/÷(]|times|by|plus|minus)\s*$/.test(before)) continue;
    if (/pence|cents?\b/.test(m[0]) || /%\s*$/.test(m[4] || '') || m[9] || (m[13] && !/[/÷]|divided/.test(m[5]))) continue;   // percentages are read by the figures check
    const a = amount(m[2], m[3]), b = amount(m[7], m[8]), r = amount(m[11], m[12]), o = m[5].toLowerCase();
    const v = /-|−|–|minus/.test(o) ? a - b : /\+|plus/.test(o) ? a + b : /x|×|\*|times|multi/.test(o) ? a * b : a / b;
    if (![v, v * 100, -v].some(z => near(z, r, 0.012) || Math.abs(z - r) < 0.006)) add('sums', c, m[0]);
  }
}
/* every figure in an answer should be in the case, or follow from it in a few steps */
function figures(c) {
  if (FINE.has(c.scenario_id)) return;
  const text = c.scenario_stem + ' ' + c.questions.map(q => q.question_text).join(' ');
  const given = numbers(text).flatMap(n => n.pct ? [n.v, n.v / 100, 1 - n.v / 100, 1 + n.v / 100, 100 - n.v] : [n.v]);
  for (const w of text.toLowerCase().match(/[a-z]+/g) || []) if (WORDS[w]) given.push(WORDS[w]);
  const base = [...new Set([...given, 12, 52, 100])].filter(Boolean), one = [];
  for (const a of base) for (const b of base) one.push(a + b, Math.abs(a - b), a * b, a / b, Math.abs(a - b) / b);
  const known = [...base, ...one].filter(v => isFinite(v) && v);
  const told = [];
  for (const q of c.questions) {
    for (const n of numbers(plain(q.model_answer).replace(/\b[A-Z][a-z]+ \d+\s*:/g, ''))) {
      if (n.v <= 12 && !n.money) continue;
      const vs = n.pct ? [n.v, n.v / 100] : [n.v];
      const ok = vs.some(v => known.some(k => near(k, v, .011))
        || told.some(e => base.some(s => [e + s, Math.abs(e - s), e * s, e / s, s / e].some(k => near(k, v, .011))))
        || base.some(s => one.some(k => near(k * s, v, .007) || near(k - s, v, .007) || near(s - k, v, .007) || near(k + s, v, .007) || near(k / s, v, .007) || near(s / k, v, .007)))
        || pairs(base).some(([p, r]) => near(p - r, v, .007) || base.some(s => near(p - r - s, v, .007) || near(p - r * s, v, .007))));
      if (!ok) add('unstated', c, `(${q.part}) ${n.raw}`);
      told.push(n.v);
    }
  }
}
const pairCache = new WeakMap();
function pairs(base) {
  if (pairCache.has(base)) return pairCache.get(base);
  const p = []; for (const a of base) for (const b of base) if (a <= b) p.push(a * b);
  const out = []; for (const a of p) for (const b of p) if (a > b) out.push([a, b]);
  pairCache.set(base, out); return out;
}

/* ---- wording ---- */
const US = /\b(labor|centers?|colors?|favorite|catalog|defense|neighbor\w*|behavior\w*|fulfill|enroll|labeled|gray|(?:organ|special|real|util|maxim|minim|priorit|optim|recogn|emphas|standard|modern|computer|custom|final|summar|author|penal)i?z(?:e|ed|es|ing|ation|ations)|analyz\w*)\b/i;
const FILLER = new Set('explain outline identify state describe analyse define consider whether do you think should justify your answer the a an of for to in on by at and or two ways way in which could might may how that its it with from this business reasons reason why faces face'.split(' '));

/* ---- (c) turning on the (d) decision (visible cases only; fails, never hides) ---- */
const DEC_STOP = new Set(('the a an of for to in on by at and or it they he she this that its their his her should would could may might must do does is are be been ' +
  'better option way options whether deciding decide trade-offs trade off offs facing consider think overall manager board directors owners firm company business we you i just ' +
  'go ahead accept agree approve reject adopt in decision justify answer do you').split(' '));
const DEC_FRAME = /\btrade-offs\b|\bin deciding whether\b|\bwhether (?:it|they|he|she|we|the business|the partners|the owner|the board)\s+should\b|\bwhether to\b|\bpros and cons\b|\bweigh(?:ing)?\b|\bchoosing between\b|\bbetter (?:option|choice|method|way|strategy)\b|\bshould .*?\s+or\s+/i;
const escRe = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function caseBizName(c) {
  const stem = String(c.scenario_stem || '').replace(/^(?:The|The owners of)\s+/, '');
  const m = /^([A-Z][A-Za-z0-9&'’]{1,20}(?:\s+[A-Z][A-Za-z0-9&'’]{1,20}){0,4}(?:\s+(?:Ltd|Limited|PLC|Plc))?)/.exec(stem);
  return m ? m[1] : '';
}
function decisionWords(c, text) {
  let t = String(text || '');
  let m = /deciding whether\s+(.+?)(?:\?|\.(?=\s|$)|$)/i.exec(t) ||
    /deciding\s+(?:continuing\s+)?(?:to\s+)?(.+?)(?:\?|\.(?=\s|$)|$)/i.exec(t) ||
    /(?:consider whether|whether)\s+(.+?)(?:\?|\.(?=\s|$)|$)/i.exec(t);
  if (m) t = m[1];
  else {
    m = /\bshould\s+(.+?)(?:\?|\.|\bDo you think\b|$)/i.exec(t);
    if (m) t = m[1];
    else {
      m = /Do you think\s+(.+?)\s+(?:is|are)\s+(?:a\s+|an\s+)?better/i.exec(t);
      if (m) t = m[1];
    }
  }
  const bn = caseBizName(c);
  if (bn) t = t.replace(new RegExp(escRe(bn), 'gi'), ' ');
  const stem = w => {
    if (w.length <= 4) return w;
    if (w.endsWith('ies')) return w.slice(0, -3) + 'y';
    if (w.endsWith('ing')) return w.slice(0, -3);
    if (w.endsWith('es') && /(?:s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if (w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
    return w;
  };
  return [...new Set(t.toLowerCase().replace(/£?\d[\d,.]*(?:\s?(?:million|m|k|%))?/g, ' ').replace(/[^a-z%\s-]/g, ' ').replace(/-/g, ' ')
    .split(/\s+/).filter(w => w.length > 2 && !DEC_STOP.has(w)).map(stem).filter(w => w.length > 2 && !DEC_STOP.has(w)))];
}
const normSent = s => plain(s).toLowerCase().replace(/^\s*(?:point|reason|benefit|drawback|advantage|disadvantage)\s*\d+\s*[:.-]\s*/i, '').replace(/[^a-z0-9%£$€\s]/g, ' ').replace(/\s+/g, ' ').trim();
function sharedSentenceShare(mc, md) {
  const sc = plain(mc).split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(x => x.length > 12);
  const sd = plain(md).split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(x => x.length > 12);
  if (!sc.length || !sd.length) return 0;
  const bw = sd.map(s => new Set(normSent(s).split(' ').filter(Boolean)));
  let shared = 0;
  for (const s of sc) {
    const ws = new Set(normSent(s).split(' ').filter(Boolean));
    for (const w2 of bw) {
      let n = 0; for (const w of ws) if (w2.has(w)) n++;
      if (n / (ws.size + w2.size - n || 1) >= 0.75) { shared++; break; }
    }
  }
  return shared / Math.min(sc.length, sd.length);
}
function sameDecision(c) {
  const qc = c.questions[2].question_text, qd = c.questions[3].question_text;
  const a = decisionWords(c, qc), b = decisionWords(c, qd);
  let hit = 0; for (const w of a) if (b.includes(w)) hit++;
  const ov = hit / (Math.min(a.length, b.length) || 1);
  const qDup = (DEC_FRAME.test(qc) && ov >= 0.65) ||
    (/analyse the trade-offs facing/i.test(qc) && ov >= 0.5) ||
    (hit >= 3 && ov >= 0.8 && /\b(?:should|whether|weigh|choosing)\b/i.test(qc) && /\b(?:should|whether)\b/i.test(qd) &&
      !/^(?:Explain two (?:benefits|advantages|drawbacks|disadvantages|reasons why|ways))/i.test(qc));
  return qDup || sharedSentenceShare(c.questions[2].model_answer, c.questions[3].model_answer) > 0.5;
}

/* ---- each case ---- */
function check(c, visible = true) {
  const [a, b, d, e] = c.questions, all = JSON.stringify(c.questions);
  const want = { a: 2, b: 4, c: 6, d: 8 };
  if (c.questions.length !== 4 || c.questions.some(q => want[q.part] !== q.mark_value || !String(q.question_text).trim() || !String(q.model_answer).trim() || !Object.values(q.mark_scheme || {}).length || Object.values(q.mark_scheme).some(v => ![].concat(v).join('').trim()))) add('marks', c, 'parts');
  const label = (q, t) => q.model_answer.split('[' + t + ']').length - 1;
  if (['k', 'app', 'an'].some(t => label(d, t) !== 2)) add('labels', c, ['k', 'app', 'an'].map(t => t + label(d, t)).join(' '));
  for (const q of c.questions) {
    const labels = (q.model_answer.match(/\[(?:k|app|an|eval)\]/g) || []).length;
    if (labels > q.mark_value) add('labels', c, `${q.part} has ${labels} mark labels for ${q.mark_value} marks`);
  }
  if (count(d.model_answer) < 40) add('thin', c, count(d.model_answer) + ' words');
  for (const q of c.questions) { sums(c, q.model_answer); sums(c, Object.values(q.mark_scheme || {}).flat().join(' ; ')); }
  figures(c);
  for (const s of new Set(plain(all).match(/[£$€]/g) || [])) if (!c.scenario_stem.includes(s)) add('currency', c, s);

  const m = /\b(?:sell|sells|selling|sold|makes and sells)\s(?:about |around )?([\d,]+)\s(?:[a-z-]+\s){1,4}(?:a|per|each|last)\s(day|week|month|year)\s(?:at|for)\s£([\d,.]*\d)\s(?:each|a |per )/i.exec(c.scenario_stem);
  const r = /(?:revenue|turnover)(?: (?:of|is|was))? £([\d,.]*\d)\s?(million|m)?\b/i.exec(c.scenario_stem);
  if (m && r) { const got = amount(m[1]) * amount(m[3]) * { day: 365, week: 52, month: 12, year: 1 }[m[2].toLowerCase()], said = amount(r[1], r[2]); if (got > said * 1.35) add('revenue', c, `${Math.round(got)} against ${said}`); }

  const name = new Set((c.scenario_stem.slice(0, 60).toLowerCase().match(/[a-z]+/g) || []));
  const topic = t => new Set(t.replace(/\b(Country|Option|Site|Plan|Supplier) ([A-Z])\b/g, '$1$2').toLowerCase().replace(/['’]s\b/g, '').replace(/[^a-z0-9%£ ]/g, ' ').split(/\s+/).filter(w => w && !FILLER.has(w) && !name.has(w)));
  const said = t => new Set(plain(t).toLowerCase().match(/[a-z0-9£%,]{4,}/g) || []);
  const asks = share(topic(b.question_text), topic(d.question_text)), answers = share(said(b.model_answer), said(d.model_answer));
  const opposite = [/advantage|benefit/i, /disadvantage|drawback|problem|risk|limitation/i], side = t => opposite[1].test(t) ? 1 : opposite[0].test(t) ? 0 : -1;
  /* "Outline two ways X could do it" and then "Explain two reasons why X should", or ways to reduce the risks and then the
     risks, share their words but want different answers, as long as the model answers are different too */
  const twoThings = answers < .3 && ((/\bways\b.*\bcould\b/i.test(b.question_text) && /\breasons why\b.*\b(?:should|might respond)\b/i.test(d.question_text)) || (/\breduce the risks\b/i.test(b.question_text) && !/\breduc/i.test(d.question_text)));
  const command = q => (String(q.question_text).trim().match(/^[A-Za-z]+/) || [''])[0].toLowerCase();
  if ((asks >= .75 && side(b.question_text) === side(d.question_text) && !twoThings) || answers >= .5) add('repeat', c, `(b) ${b.question_text} / (c) ${d.question_text}`);
  if (command(b) === command(d) && side(b.question_text) === side(d.question_text) && asks >= .7) add('repeat', c, `same command "${command(d)}" and topic: (b) ${b.question_text} / (c) ${d.question_text}`);
  if (visible && sameDecision(c)) add('decision', c, `(c) ${d.question_text.slice(0, 90)} / (d) ${e.question_text.slice(0, 90)}`);

  const text = [c.scenario_stem, ...c.questions.flatMap(q => [q.question_text, plain(q.model_answer)])].join('\n');
  const w = US.exec(text) || /(?:^|(?<!\b(?:Co|o)\.)(?<=[.!?]) )[a-z]\w+ \w+/.exec(c.scenario_stem) || /\b(?:in in|the the|of of|to to|a a|is is|free free)\b/.exec(text) || /\ban (?:tidy|new|small|large)\b|\ba (?:established|appointment|agency|Egyptian|Indian|Italian|American|Australian)\b/i.exec(text);
  if (w) add('wording', c, w[0]);
}
/* the same case written twice */
function copies() {
  const seen = new Map(), sets = [];
  bank.forEach((c, i) => {
    const t = plain(c.scenario_stem + ' ' + c.questions.map(q => q.question_text + ' ' + q.model_answer).join(' ')).replace(/[£$€]?\d[\d,.]*/g, '#').toLowerCase().match(/[a-z#]+/g), s = new Set();
    for (let k = 0; k + 3 < t.length; k++) s.add(t.slice(k, k + 4).join(' '));
    const hits = new Map(); for (const g of s) { const l = seen.get(g); if (!l) seen.set(g, [i]); else { if (l.length < 400) for (const j of l) hits.set(j, (hits.get(j) || 0) + 1); l.push(i); } }
    let best = 0, at = -1; for (const [j, n] of hits) { const v = n / Math.min(s.size, sets[j].size); if (v > best) { best = v; at = j; } }
    sets.push(s); if (best >= .6) add('copy', c, 'like ' + bank[at].scenario_id);
  });
}

bank.forEach((c, i) => check(c, !INDEX_LEFT_OUT.has(i + 1))); copies();
const inBank = found;
const idAt = new Map(bank.map((c, i) => [i + 1, c.scenario_id]));
const out = new Set([...LEAVE_OUT.flatMap(k => (inBank[k] || []).map(x => x[0])), ...[...INDEX_LEFT_OUT].map(p => idAt.get(p)).filter(Boolean)]);
const only = process.argv.includes('--all') && process.argv[process.argv.indexOf('--all') + 1];
console.log(`${bank.length} cases checked. ${out.size} are left out of the site's sections, mocks and lessons.\n`);
for (const k of Object.keys(WHAT)) {
  if (only && only !== k) continue;
  const l = inBank[k] || []; console.log(`${String(l.length).padStart(5)}  ${k}: ${WHAT[k]}${LEAVE_OUT.includes(k) ? '' : k === 'decision' ? ' (fails)' : ' (kept)'}`);
  for (const x of only ? l : l.slice(0, 2)) console.log(`         ${x[0]}  ${x[1]}`);
}
/* the new cases must have none of these faults, whatever the kind */
NEW.forEach(c => check(c, true));
const bad = Object.entries(found).flatMap(([k, l]) => l.filter(x => NEW.some(c => c.scenario_id === x[0])).map(x => `${k}: ${x.join(' ')}`));
console.log(`\n${NEW.length} new cases (data/new-cases-p1.json): ${bad.length ? '\n  ' + bad.join('\n  ') : 'no faults found.'}`);
const decFails = (inBank.decision || []).filter(x => !NEW.some(c => c.scenario_id === x[0])).length;
if (decFails) console.log(`\nFailed: ${decFails} visible cases have a (c) that turns on its (d) decision.`);
if (bad.length || decFails) process.exitCode = 1;
if (process.argv.includes('--write')) {
  const pos = bank.flatMap((c, i) => out.has(c.scenario_id) ? [i + 1] : []);
  const f = data('paper1-index.json'), raw = readFileSync(f, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const was = raw.replace(/^  "left_out": [^\r\n]*\r?\n/m, '');
  /* one line, by place in the bank (1 = first) */
  writeFileSync(f, was.replace(/^  "chunkSize": [^\r\n]*\r?\n/m, l => `${l}  "left_out": [${pos}],${eol}`));
  console.log(`Wrote left_out in data/paper1-index.json (${pos.length} cases).`);
}
