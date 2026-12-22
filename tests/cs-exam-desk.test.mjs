// The Exam desk's added originals: every algorithm, trace table, truth table and query is run and compared with the
// answer the page gives, and drafts saved before they were added stay with their questions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { parse, run } from '../subjects/pyquest/pseudocode.js';
import { parse as parseLogic, value } from '../subjects/igcse-cs/circuit.js';
import { banks } from '../subjects/igcse-cs/exam/bank.mjs';
import { moreScenarios } from '../subjects/igcse-cs/exam/scenarios-more.mjs';
import { moreDrills, moreSql, moreTraces, moreTruths } from '../subjects/igcse-cs/exam/skills-more.mjs';

const go = (code, inputs = []) => { const r = run(parse(code), { inputs, seed: 7 }); assert.equal(r.status, 'done', r.error?.message || 'waits for more input'); return r.events.filter(e => e.t === 'out').map(e => e.s); };
// "For Values[1:4] = [7, 12]" and "the input is 22" in a prompt are the algorithm's data
const setup = text => { const m = /Values\[1:(\d+)\] = \[([^\]]+)\]/.exec(text); return m ? `DECLARE Values : ARRAY[1:${m[1]}] OF INTEGER\n` + m[2].split(', ').map((v, i) => `Values[${i + 1}] ← ${v}\n`).join('') : ''; };
const inputsIn = text => { const m = /inputs? (?:is|are) (.+?)[.?](?:\s|$)/.exec(text); return m ? m[1].split(' and ').map(v => v.replace(/"/g, '')) : []; };

test('drills give the output on the page and the written models run', () => {
  let written = 0;
  for (const [title, prompt, code, out, solution] of moreDrills) if (code) assert.deepEqual(go(code, inputsIn(prompt)), [out], title); else written++;
  assert.equal(written, 2);
  assert.deepEqual(go(moreDrills.find(d => d[0] === 'Writing a function')[4]), ['40']);
  assert.equal(go(moreDrills.find(d => d[0] === 'Writing a validation check')[4], ['24', '9', '60', '-1', '30']).at(-1), 'Minutes since midnight: 570');
});

test('trace tables match a run of the algorithm', () => {
  for (const [title, prompt, code, head, rows, why] of moreTraces) {
    const cols = head.slice(1), probe = code.replace(/^(NEXT|ENDWHILE|UNTIL)/m, `OUTPUT "@", ${cols.join(', "|", ')}\n$1`);
    const out = go(setup(prompt) + probe, inputsIn(prompt));
    assert.deepEqual(out.filter(s => s[0] === '@').map((s, i) => [String(i + 1), ...s.slice(1).split('|')]), rows.map(r => r.map(String)), title);
    assert.ok(why.includes(out.at(-1)), title);
  }
});

test('truth tables: the steps and the drawn circuit give the same Q', () => {
  for (const [title, , code, head, rows, , whole] of moreTruths) for (const row of rows) {
    const inputs = head.filter(h => h < 'Q'), set = inputs.map(h => `${h} ← ${row[head.indexOf(h)] ? 'TRUE' : 'FALSE'}`).join('\n') + '\n';
    const plain = e => e.replace(/(\(?[A-Z)( ]+?\)?) (NAND|NOR|XOR) (.+)/, (m, a, op, b) => op === 'XOR' ? `((${a}) <> (${b}))` : `NOT ((${a}) ${op.slice(1) === 'AND' ? 'AND' : 'OR'} (${b}))`);
    const steps = code.split('\n').map(l => l.replace(' = ', ' ← ')).map(l => { const [n, e] = l.split(' ← '); return `${n} ← ${plain(e)}`; }).join('\n');
    const names = head.slice(inputs.length);
    assert.deepEqual(go(set + steps + '\n' + names.map(n => `OUTPUT ${n}`).join('\n')).map(v => v === 'TRUE' ? 1 : 0), row.slice(inputs.length), `${title} ${row}`);
    assert.equal(value(parseLogic(whole.slice(4)), Object.fromEntries(inputs.map((h, i) => [h, row[i]]))), row.at(-1), `${title}: the drawing`);
  }
});

test('SQL models give the expected output', async t => {
  let sqlite; try { sqlite = await import('node:sqlite'); } catch { return t.skip('this version of Node has no SQLite'); }
  for (const [title, , query, , rows, data, from] of moreSql) {
    const db = new sqlite.DatabaseSync(':memory:');
    db.exec(`CREATE TABLE ${from.name} (${from.head.map((h, i) => `${h} ${typeof data[0][i] === 'number' ? 'INTEGER' : /^(TRUE|FALSE)$/.test(data[0][i]) ? 'INTEGER' : 'TEXT'}`).join(', ')})`);
    for (const r of data) db.exec(`INSERT INTO ${from.name} VALUES (${r.map(v => typeof v === 'number' || /^(TRUE|FALSE)$/.test(v) ? v : `'${v}'`).join(', ')})`);
    assert.deepEqual(db.prepare(query).all().map(r => Object.values(r)), rows, title);
  }
});

const RUNS = {
  league: [[[], ['1 Ants 25', '2 Hawks 23', '3 Foxes 22', '4 Deer 21', '5 Bears 20', '6 Goats 17', '7 Eels 16', '8 Cats 15', 'Average total: 19.9', 'Teams above the average: 5']]],
  kiosk: [[['PEN', '4', 'XYZ', 'NUT', '0', '6', 'NUT', '3', 'RUL', '4', 'END'], ['Cost: 6', 'Error: there is no product with this code', 'Not enough stock. Number left: 5', 'Cost: 13.5', 'Cost: 8', 'Total sales: 27.5', 'Low stock: RUL', 'Low stock: NUT']], [['END'], ['Total sales: 0', 'Low stock: RUL']]],
  meters: [[['1200', '1150', '1301', '1600', '1650', '1800', '1700', '1810', '1900', '2100', '2002'], ['Flat 1: 100 units, bill 33', 'Flat 2: 101 units, bill 33.25', 'Flat 3: 300 units, bill 108', 'Flat 6: 100 units, bill 33', 'Flat that used the most: 3', 'Total of all bills: 533.25']]],
  election: [[['Ana', 'Ben', 'Cai', 'Dev', 'Eve', '1', '3', '3', '7', '-2', '5', '0'], ['Ana 1 25%', 'Cai 2 50%', 'Spoiled votes: 2', 'Most votes: Cai']], [['A', 'B', 'C', 'D', 'E', '1', '2', '4', '0'], ['A 1 33.3%', 'Most votes: A', 'Most votes: B', 'Most votes: D', 'Tie']], [['A', 'B', 'C', 'D', 'E', '9', '0'], ['There were no valid votes']]],
  plane: [[['1', '4', '7', '3', '5', '2', '3', '2', '-1', '0'], ['Booked. Price: 300', 'Booked. Price: 180', 'That seat is already booked', 'Seats booked: 2', 'Total income: 480', 'No bookings in row 2', 'No bookings in row 6']],
    [Array.from({ length: 24 }, (_, i) => [String((i >> 2) + 1), String(i % 4 + 1)]).flat(), ['Seats booked: 24', 'Total income: 5280']]],
};
// the same output, whatever way a language writes 33.0 or puts prompts on a line
const tidy = lines => lines.join('\n').replace(/(\d)\.0\b/g, '$1').split('\n').map(s => s.trim()).filter(Boolean);
const pySetup = code => { // the arrays filled by `data`, as Python lists
  if (!code) return '';
  const names = [...code.matchAll(/^DECLARE (\w+) : ARRAY\[1:(\d+)(?:, 1:(\d+))?\]/gm)], out = [];
  for (const [, n, a, b] of names) {
    const cells = Array.from({ length: +a }, (_, i) => b ? Array.from({ length: +b }, (_, j) => `${n}[${i + 1}, ${j + 1}]`) : [`${n}[${i + 1}]`]);
    const vals = go(code + '\n' + cells.flat().map(c => 'OUTPUT ' + c).join('\n')).map(v => /^-?[\d.]+$/.test(v) ? v : JSON.stringify(v));
    const w = b ? +b : 1, rows = Array.from({ length: +a }, (_, i) => b ? `[${vals.slice(i * w, i * w + w)}]` : vals[i]);
    out.push(`${n.replace(/(?<!^)([A-Z])/g, '_$1').toLowerCase()} = [${rows.join(', ')}]`);
  }
  return out.join('\n') + '\n';
};
test('scenario models run, in pseudocode and in Python, and their points add up', t => {
  const py = spawnSync('python3', ['--version']).status === 0;
  for (const s of moreScenarios) {
    assert.equal(s.criteria.reduce((n, [, m]) => n + m, 0), s.marks, s.id); assert.equal(s.marks, 15);
    s.criteria.forEach(([name, cap], i) => assert.equal(s.points[i].length, cap, `${s.id}: ${name}`));
    for (const [inputs, want] of RUNS[s.id]) {
      const out = tidy(go((s.data ? s.data + '\n' : '') + s.model, inputs));
      for (const line of want) assert.ok(out.includes(line), `${s.id}: no "${line}" in\n${out.join('\n')}`);
      if (!py) continue;
      const r = spawnSync('python3', ['-c', pySetup(s.data) + s.python], { input: inputs.join('\n') + '\n', encoding: 'utf8' });
      assert.equal(r.status, 0, s.id + ' ' + r.stderr); assert.deepEqual(tidy(r.stdout.split('\n')), out, s.id + ' in Python');
    }
  }
  if (!py) t.diagnostic('Python is not installed, so only the pseudocode models were run');
});

test('drafts written before the new questions keep their questions', () => {
  const added = { pseudocode: moreDrills, scenario: moreScenarios, 'trace-tables': moreTraces, 'truth-tables': moreTruths, sql: moreSql };
  for (const [name, bank] of Object.entries(banks)) {
    const more = (added[name] || []).length, old = bank.originals.length - more, slots = new Set();
    for (let i = 0; i < bank.length; i++) slots.add(String(bank.slot(i)));
    assert.equal(slots.size, bank.length, name);
    assert.equal(bank.slot(0), 0); assert.equal(bank.slot(bank.originals.length), old, name);
    if (more) assert.equal(bank.slot(old), 'more-1', name);
  }
});
