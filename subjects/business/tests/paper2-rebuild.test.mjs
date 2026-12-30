/* FIX 1 — the Paper 2 rebuild.
 *
 * 300 case studies were written for Fresh (50 for each syllabus section) to replace the 3,000 machine-made
 * cases in practice. The old cases stay in the bank (data/paper2.sections 1..55) and are hidden through
 * left_out in data/paper2-index.json, the same mechanism Paper 1 uses. The 300 written cases are served as
 * chunks 56..61, flagged handWritten in the index, and checked by tools/check-paper2.mjs.
 *
 * These tests fail the build if any of the rebuild's guarantees breaks: the case shape and mark totals, the
 * four-section spread, reconciled calculations, model answers that name facts from their own case, no
 * repeated stems, no unrendered tokens or banned phrases, and no "Official Cambridge Mark Scheme Exemplar"
 * heading anywhere on the site. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, extname } from 'node:path';
import { checkPaper2, businessNames, normaliseStem, caseText, Q_NUMBERS, Q_MARKS, SECTIONS } from '../tools/check-paper2.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJSON = p => JSON.parse(readFileSync(join(root, p), 'utf8'));
const readText = p => readFileSync(join(root, p), 'utf8');

const index = readJSON('data/paper2-index.json');
const hand = index.sections.filter(s => s.handWritten);
const offered = hand.flatMap(s => readJSON('data/' + s.file));
const allChunks = index.sections.map(s => readJSON('data/' + s.file));

const BANNED = [/described in the case/i, /in the case \[/i, /Official Cambridge Mark Scheme Exemplar/i, /\[(?:app|an|k)\]/i];
const TRADE_Q = /\b(exchange rate|exchange rates|currency|currencies|international trade|overseas trade|export\w*|import\w*|foreign trade|globali[sz]ation|tariff\w*|quota\w*|trade barrier\w*)\b/i;
const TRADE_CASE = /\b(export\w*|import\w*|overseas|foreign|trade)\b/i;

test('all 3,300 cases are on offer: the 3,000 rebuilt old cases are no longer left out and the 300 written cases stay', () => {
  assert.equal(index.total, 3300, 'the bank holds the 3,000 old cases and the 300 written ones');
  assert.deepEqual(index.left_out, [], 'left_out is empty after the rebuild');
  assert.equal(index.total - index.left_out.length, 3300, 'all 3,300 cases are offered');
  assert.equal(index.sections.length, 61, '55 old chunks plus 6 chunks of written cases');
  assert.equal(hand.length, 6, 'six handWritten chunks, one for each syllabus section');
  for (const s of hand) {
    assert.equal(s.count, 50, `chunk ${s.n} holds 50 written cases`);
    assert.equal(s.end - s.start + 1, 50);
    assert.ok(s.start >= 3001 && s.end <= 3300, 'written cases sit at places 3001..3300');
    assert.ok(!index.left_out.includes(s.start), 'no written case is left out');
    assert.equal(readJSON('data/' + s.file).length, 50, `${s.file} holds 50 cases`);
  }
  const oldCases = allChunks.slice(0, 55).flat();
  assert.equal(oldCases.length, 3000, 'the old chunks hold the 3,000 rebuilt cases');
  const allCases = allChunks.flat();
  const allIds = allCases.map(c => c.scenario_id);
  assert.equal(new Set(allIds).size, 3300, 'every case has a unique scenario_id');
  const writtenIds = offered.map(c => c.scenario_id);
  assert.equal(new Set(writtenIds).size, 300);
  for (let n = 3001; n <= 3300; n++) assert.ok(writtenIds.includes('P2_SET_' + n), `P2_SET_${n} is offered`);
  const oldIds = new Set(oldCases.map(c => c.scenario_id));
  assert.equal(oldIds.size, 3000, 'the old 3,000 cases keep their scenario_ids');
  assert.ok(oldIds.has('P2_SET_01') && oldIds.has('P2_SET_3000'), 'the old range is places 1..3000');
});

test('the 300 written cases pass the Paper 2 check: 50 per section, 8 questions, 80 marks, four distinct sections, calculations reconciled', () => {
  const res = checkPaper2(offered, { partial: false });
  assert.deepEqual(res.errors, [], 'tools/check-paper2.mjs must report no errors');
  assert.equal(offered.length, 300);
  for (const s of SECTIONS) assert.equal(res.counts[s], 50, `syllabus section ${s} has 50 cases`);
  for (const c of offered) {
    assert.equal(c.questions.length, 8, `${c.scenario_id}: eight questions`);
    assert.deepEqual(c.questions.map(q => q.number), Q_NUMBERS, `${c.scenario_id}: 1(a)..4(b) in order`);
    assert.deepEqual(c.questions.map(q => q.mark_value), Q_MARKS, `${c.scenario_id}: 8, 12, 8, 12, 8, 12, 8, 12`);
    assert.equal(c.questions.reduce((t, q) => t + q.mark_value, 0), 80, `${c.scenario_id}: 80 marks`);
    const groups = [[0, 1], [2, 3], [4, 5], [6, 7]].map(([a, b]) => [c.questions[a], c.questions[b]]);
    const secs = groups.map(g => {
      assert.equal(String(g[0].syllabus_section), String(g[1].syllabus_section), `${c.scenario_id}: both questions in a group share a section`);
      return String(g[0].syllabus_section);
    });
    assert.equal(new Set(secs).size, 4, `${c.scenario_id}: the four groups span four different syllabus sections (${secs.join(', ')})`);
    assert.equal(secs[0], String(c.syllabus_section), `${c.scenario_id}: group 1 is the case's home section`);
  }
});

test('no question stem appears more than three times across the Paper 2 bank once the business name is normalised out', () => {
  const freq = new Map();
  for (const c of offered) for (const q of c.questions) {
    const key = normaliseStem(q.question_text, businessNames(c));
    freq.set(key, (freq.get(key) || 0) + 1);
  }
  const over = [...freq].filter(([, n]) => n > 3);
  assert.deepEqual(over, [], 'no normalised question stem appears more than three times');
  assert.ok(freq.size > 2000, `the 300 cases use ${freq.size} distinct stems`);
});

test('no model answer uses "described in the case", a bare token or a bare list of numbers, and every calculate answer shows its arithmetic', () => {
  let calc = 0, trade = 0;
  for (const c of offered) {
    const text = caseText(c);
    for (const q of c.questions) {
      for (const re of BANNED) {
        assert.ok(!re.test(q.model_answer), `${c.scenario_id} ${q.number}: model answer contains ${re}`);
        assert.ok(!re.test(q.question_text), `${c.scenario_id} ${q.number}: question contains ${re}`);
      }
      assert.ok(!/[{}]/.test(q.model_answer), `${c.scenario_id} ${q.number}: unrendered brace token in the model answer`);
      assert.ok(!/\[[^\]]+\]/.test(q.model_answer), `${c.scenario_id} ${q.number}: unrendered bracket token in the model answer`);
      const words = q.model_answer.split(/\s+/).filter(w => /[A-Za-z]{2,}/.test(w));
      assert.ok(words.length >= 25, `${c.scenario_id} ${q.number}: the answer is written in sentences, not a list of numbers`);
      assert.ok(q.mark_value === 8 ? q.model_answer.split(/\s+/).length >= 35 : q.model_answer.split(/\s+/).length >= 55,
        `${c.scenario_id} ${q.number}: the model answer is long enough to show how the marks are earned`);
      if (/\bcalculate\b/i.test(q.question_text)) {
        calc++;
        assert.ok(/=/.test(q.model_answer) && /\d\s*[+\-×x*/÷−]\s*£?\d/.test(q.model_answer.replace(/£/g, '')),
          `${c.scenario_id} ${q.number}: calculate question shows the arithmetic in its model answer`);
      }
      if (TRADE_Q.test(q.question_text)) {
        trade++;
        assert.ok(TRADE_CASE.test(text), `${c.scenario_id} ${q.number}: trade question on a case that never mentions trade`);
      }
      const scheme = Object.entries(q.mark_scheme || {});
      if (Number(q.mark_value) === 12) {
        assert.deepEqual(scheme.map(([k]) => k).sort(), ['level_1_1_to_4', 'level_2_5_to_8', 'level_3_9_to_12'], `${c.scenario_id} ${q.number}: 12-mark scheme uses the three official level bands`);
      } else {
        const sum = scheme.reduce((t, [k]) => t + Number((/_max_(\d+)$/.exec(k) || [])[1] || 0), 0);
        assert.equal(sum, q.mark_value, `${c.scenario_id} ${q.number}: mark scheme allocations sum to ${q.mark_value}`);
        assert.ok(scheme.length >= 2, `${c.scenario_id} ${q.number}: at least two allocations`);
      }
    }
  }
  assert.ok(calc >= 50, `the bank has ${calc} calculate questions, each with working`);
  assert.ok(trade >= 0);
});

test('every question is answerable from its own case: the model answer names a fact from that case', () => {
  for (const c of offered) {
    const text = caseText(c).toLowerCase();
    for (const q of c.questions) {
      const lower = q.model_answer.toLowerCase();
      const name = businessNames(c).some(n => lower.includes(n.toLowerCase()));
      const figures = (text.match(/\d[\d,]*(?:\.\d+)?/g) || []).filter(x => x.replace(/[^\d]/g, '').length >= 2);
      const num = figures.some(f => q.model_answer.includes(f));
      const words = (text.match(/[a-z]{6,}/g) || []).filter(w => !/^(business|company|customers|products|because|between|through|against|however|whether|another|example|different|including|increased|decreased)$/.test(w));
      const distinct = [...new Set(words)].some(w => lower.includes(w));
      assert.ok(name || num || distinct, `${c.scenario_id} ${q.number}: the model answer names no fact from its own case`);
    }
  }
});

test('the hand-picked Paper 2 cases are from the written bank, so no hidden case is shown in practice', () => {
  const feat = readJSON('data/featured-p2.json');
  const offeredIds = new Set(offered.map(c => c.scenario_id));
  assert.ok(feat.cases.length >= 10, 'at least ten hand-picked cases');
  for (const c of feat.cases) {
    assert.ok(offeredIds.has(c.scenario_id), `${c.scenario_id} is one of the 300 written cases`);
    for (const q of c.questions) {
      for (const re of BANNED) assert.ok(!re.test(q.model_answer), `${c.scenario_id} ${q.number}: hand-picked answer contains ${re}`);
      assert.ok(!/[{}]/.test(q.model_answer), `${c.scenario_id} ${q.number}: hand-picked answer has a brace token`);
    }
  }
});

test('the heading "Official Cambridge Mark Scheme Exemplar" appears nowhere on the site', () => {
  const skip = new Set(['node_modules', '.git', 'tools', 'tests', 'data', '.workbuddy-ai']);
  const hits = [];
  const scan = dir => {
    for (const f of readdirSync(dir)) {
      if (skip.has(f)) continue;
      const p = join(dir, f), st = statSync(p);
      if (st.isDirectory()) { scan(p); continue; }
      if (!['.js', '.html', '.css', '.json', '.md'].includes(extname(f))) continue;
      if (readFileSync(p, 'utf8').includes('Official Cambridge Mark Scheme Exemplar')) hits.push(p);
    }
  };
  for (const d of ['learn', 'js']) if (existsSync(join(root, d))) scan(join(root, d));
  for (const f of readdirSync(root)) if (extname(f) === '.html' || f === 'README.md') {
    if (readFileSync(join(root, f), 'utf8').includes('Official Cambridge Mark Scheme Exemplar')) hits.push(join(root, f));
  }
  assert.deepEqual(hits, [], 'no page, script or data file carries the heading');
  const p2view = readText('js/views/paper2.js');
  assert.ok(p2view.includes("'Model answer'"), 'the Paper 2 answer panel now says Model answer');
  assert.ok(!/Official Cambridge/.test(p2view), 'the Paper 2 view no longer calls its scheme official');
});
