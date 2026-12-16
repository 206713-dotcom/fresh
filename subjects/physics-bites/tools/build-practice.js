#!/usr/bin/env node
/* Physics Bites: copies Twistor's practice questions into data/pq-gcse.js and data/pq-alevel.js, topic by topic (the topic
   ids are the same on both sites). Run from anywhere:  node subjects/physics-bites/tools/build-practice.js
   Reads Twistor (subjects/physics/js): notes-school.js (every topic's practice problems: question, answer, worked solution,
   level) and written.js (explain-in-words questions: model answer and key ideas). The exam-style questions and concept
   checks are copied already by tools/build-data.js. Twistor itself is left as it is.
   Each question becomes one of:
     { t: 'n', d, q, n, u, s }            one number: n the value, u its unit, s the worked solution (the mark scheme)
     { t: 'm', d, q, n: [..], u: [..], a, s }   several numbers, in order, each with its unit
     { t: 'w', d, q, a, ms, s? }          written: ms the mark-scheme points ("a|b" are alternatives), a the model answer
   Used by Exam prep and the Level test (js/exam.js), not by the videos, so their narration is unchanged. */
const fs = require('fs'), path = require('path');
const TW = path.join(__dirname, '../../physics/js'), OUT = path.join(__dirname, '../data');
const read = (f) => fs.readFileSync(path.join(TW, f), 'utf8');
global.window = global;
global.WL = {};
for (const f of ['notes-school.js', 'written.js']) eval(read(f));
require('../js/grade.js');
const G = global.PB.grade;
const cx = read('curriculum-x.js');
const ORDER = eval('(' + cx.match(/const ORDER = (\{[\s\S]*?\n  \});/)[1] + ')');

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pretty = (u) => String(u || '').replace(/\^(-?\d+)/g, (_, e) => e.split('').map((c) => SUP[c]).join(''));
const lev = (l) => Math.min(3, Math.max(1, l || 2));
/* questions Physics Bites leaves out (tools/syllabus/*.js, drop: the start of each question), where the model answer
   goes against what the syllabus expects */
const DROP = {};
for (const f of fs.readdirSync(path.join(__dirname, 'syllabus')).filter((f) => f.endsWith('.js'))) {
  const m = require(path.join(__dirname, 'syllabus', f));
  for (const id in m) DROP[id] = (DROP[id] || []).concat(m[id].drop || []);
}
const dropped = (id, q) => (DROP[id] || []).some((d) => String(q).startsWith(d));

const out = { gcse: {}, alevel: {} }, count = { n: 0, m: 0, w: 0 };
for (const stage of ['gcse', 'alevel']) for (const id of ORDER[stage]) {
  const list = [];
  for (const p of (WL.notes[id] || {}).probs || []) {
    if (dropped(id, p.q)) continue;
    let segs = String(p.a).split(/;\s*/).map((x) => x.trim()).filter(Boolean);
    // one long worded answer: each sentence is a point
    if (segs.length === 1 && !G.numbers(segs[0]).length) segs = segs[0].split(/(?<=[.!?])\s+(?=[A-Z])/).map((x) => x.trim()).filter(Boolean);
    const nums = segs.map((s) => G.numbers(s));
    const s = (p.s || []).map(esc);
    if (nums.every((n) => n.length)) {
      const all = [].concat(...nums);
      if (all.length === 1) { list.push({ t: 'n', d: lev(p.l), q: esc(p.q), n: all[0].v, u: pretty(all[0].unit), s }); count.n++; }
      else { list.push({ t: 'm', d: lev(p.l), q: esc(p.q), n: all.map((x) => x.v), u: all.map((x) => pretty(x.unit)), a: esc(p.a), s }); count.m++; }
    } else {
      // a worded answer: each part of it (split at ';') is one mark-scheme point
      list.push({ t: 'w', d: lev(p.l), q: esc(p.q), a: esc(p.a), ms: segs.map(esc), s }); count.w++;
    }
  }
  for (const w of WL.written[id] || []) {
    if (dropped(id, w.q)) continue;
    list.push({ t: 'w', d: lev(w.l), q: esc(w.q), a: esc(w.a), ms: (w.k || []).map(esc) }); count.w++;
  }
  if (list.length) out[stage][id] = list;
}
const head = '/* Physics Bites: Twistor\'s practice questions, made by tools/build-practice.js from subjects/physics/js. Do not edit by hand. */\n';
for (const st of ['gcse', 'alevel']) fs.writeFileSync(path.join(OUT, 'pq-' + st + '.js'), head + `(window.PB_PQ = window.PB_PQ || {})['${st}'] = ` + JSON.stringify(out[st]) + ';\n');
const tot = (st) => Object.values(out[st]).reduce((a, l) => a + l.length, 0);
console.log(`IGCSE ${tot('gcse')} questions in ${Object.keys(out.gcse).length} topics, A Level ${tot('alevel')} in ${Object.keys(out.alevel).length} topics.`,
  `One number: ${count.n}, several numbers: ${count.m}, written: ${count.w}.`);
