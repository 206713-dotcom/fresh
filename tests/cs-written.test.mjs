// IGCSE Computer Science: every written question added in written-p1.js and written-p2.js is marked and worked out.
// - its model answer earns full marks from the site's own marker, and a wrong answer earns at most a third of them
// - pseudocode model answers run on the site's interpreter and give the right output
// - trace tables, expressions, truth tables, conversions and SQL are computed and compared with the mark scheme
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { parse as parseCode, run } from '../subjects/pyquest/pseudocode.js';
import { PAPER1 } from '../subjects/igcse-cs/content-p1.js';
import { PAPER2 } from '../subjects/igcse-cs/content-p2.js';
import { MORE_P1 } from '../subjects/igcse-cs/written-p1.js';
import { MORE_P2 } from '../subjects/igcse-cs/written-p2.js';
import { circuitSvg, inputsOf, parse, splitExpr, value } from '../subjects/igcse-cs/circuit.js';
import { tableText } from '../subjects/igcse-cs/question-parts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = vm.createContext({ console });
for (const f of ['subjects/chemistry/js/ai-marker.js', 'subjects/local-marker.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const L = ctx.LocalMarker, TOPICS = [...PAPER1, ...PAPER2], MORE = { ...MORE_P1, ...MORE_P2 };
const subject = L.subjectOf(TOPICS), mark = (w, a) => L.instant(w, a, { subject });
const all = Object.entries(MORE).flatMap(([t, list]) => list.map((w, i) => ({ w, name: `${t}[${i}] ${w.q.slice(0, 60)}` })));
const go = (code, opt = {}) => { const r = run(parseCode(code), { seed: 7, ...opt }); assert.equal(r.status, 'done', r.error?.message || 'waits for more input'); return r.events.filter(e => e.t === 'out').map(e => e.s); };

// one wrong or muddled answer for each question, by topic and position; tables are filled in with a wrong word instead
const WRONG = {
  1: ['3FA is 1111 0011 1010 and in denary it is 28', 'The answer is 11011011 and the error is a parity error', 'It can store from 0 to 255 and the register holds 246', 'The answer is 00000101 and the number is divided by 2',
    'It is how many times a second the sound is measured. The recording lasts longer.', '20 bits, one bit for each of the colours', 'It is how many colours there are. The file size doubles.', 'WBWR, and it uses 4 bytes', '32 × 8 = 256 photos and each one is 8000 KiB'],
  2: ['USB uses parallel transmission, so many bits travel together on several wires', null, 'Byte 2 has the error in column 7 because it uses odd parity', 'Each byte is given a parity bit so that the number of 1s is even',
    'The computer makes a loud echo when the packets are lost', '3 + 7 + 1 + 8 = 19, so the check digit is 9', 'Plaintext is a text file and ciphertext is a file that has been compressed'],
  3: [null, 'Computer B is bigger and newer and has a better screen', 'The scanner takes your fingerprint and prints the barcode on paper', 'Both should use a 3D printer because it is modern', 'RAM is bigger and ROM is smaller. They are both kept on the hard disk.',
    'The cloud is in the sky so rain can damage it', 'It has 12 bits and shows which country the laptop is in', 'IPv4 is version 4 and IPv6 is version 6, so it is two versions newer'],
  4: [null, null, 'An interpreter is free and a compiler costs a lot of money', 'It is a language that people speak in assembly, like English'],
  5: [null, 'It protects the computer from viruses and prints documents', 'HTTP is newer than HTTPS and it loads the page faster', 'It is a bank card that you put into a machine to get cash', 'The police check every transaction by hand each morning', 'Somebody guesses your password by looking over your shoulder',
    'The hacker sends an email with a link to a fake website', 'Fingerprints are faster than passwords because hands are warm'],
  6: ['A person watches the camera and presses a button to let the driver in', null, 'Robots look like humans and can talk to the drivers', 'It has a screen, a keyboard and a mouse', 'The manager chooses the films by hand every week and emails a list'],
  7: [null, 'Testing is done by the customer after they buy it', 'Input: the gym. Process: running. Output: getting fit. Storage: a locker.', null, 'DECLARE Codes : STRING\nOUTPUT Codes', null, null, 'OUTPUT "Accepted"', null, '(a) 50 and 60. (b) 60 is an odd number. (c) IF Mark = 0 THEN',
    null, null, null, 'Line 01 is wrong and line 03 is wrong', null, 'Total ← 0\nOUTPUT Total'],
  8: ['TaxRate ← "six"\nINPUT Total', null, 'IF Letter = "C" THEN\n    OUTPUT "Car"\nENDIF', 'INPUT Donation\nOUTPUT Donation', 'REPEAT\n    OUTPUT 7\nUNTIL 12', null, 'INPUT Sentence\nOUTPUT Sentence', 'OUTPUT "Heads"', 'OUTPUT 7 * 7', '(a) Discount and Amount (b) 30 (c) They are shorter to type',
    'INPUT Name\nOUTPUT Name', 'INPUT Seat\nOUTPUT Seat', 'Files are bigger than arrays and look tidier', 'INPUT Today\nOUTPUT Today'],
  9: [null, 'Name is too long to type, so use the class instead', 'SELECT Flower\nFROM Garden\nORDER BY Name', '(a) Basil, Fern, Orchid, Palm (b) Nothing would change', 'SELECT Days\nFROM School\nORDER BY Place',
    '(a) 6 (b) 205 (c) They are the same', 'SELECT Type\nFROM Stock'],
  10: ['(a) X = A OR B\nA   B   X\n0   0   0\n0   1   1\n1   0   1\n1   1   1\n(c) An OR gate', '(a) A NOT gate (b) All 4 (c) It uses too much electricity', null, null, 'X = (A XOR B) AND C', 'An OR gate has inputs A and C and its output goes to a NOT gate', 'X = A OR B, which is 1 in every row', null, null, null, 'L = A AND B, so L = 1 because everything is on'],
};
const wrongTable = w => tableText(w.table, (i, j) => { const h = w.table.head[j]; return w.table.num ? (/^[A-Z]$/.test(h) ? String(1 - Number(trueCell(w, i, j))) : '99') : 'cable'; });
// a cell of the completed table, read from the model answer
const trueCell = (w, i, j) => { const lines = w.model.split('\n'), at = lines.findIndex(l => l.trim() === w.table.head.join('   ')); return lines[at + 1 + i].trim().split(/\s{2,}/)[j]; };

test('there are at least three written questions for every lesson, and the old ones have not moved', () => {
  for (const t of TOPICS) {
    for (const s of t.subtopics) assert.ok(t.written.filter(w => w.sub === s.id).length >= 3, `${s.id} has too few`);
    for (const w of t.written) assert.ok(t.subtopics.some(s => s.id === w.sub), w.q);
    assert.equal(new Set(t.written.map(w => w.q)).size, t.written.length);
    assert.deepEqual(t.written.slice(-MORE[t.id].length), MORE[t.id]);
  }
  assert.deepEqual(TOPICS.map(t => t.written.length - MORE[t.id].length), [8, 7, 8, 7, 8, 8, 8, 8, 8, 7]);
  assert.match(TOPICS[0].written[7].q, /^A musician records/); assert.match(TOPICS[9].written[6].q, /^In a logic circuit, A and B are the inputs to an XOR/);
});

test('mark points add up, the model answer earns every mark and a wrong answer earns few', () => {
  for (const [t, list] of Object.entries(MORE)) list.forEach((w, i) => {
    const name = `${t}[${i}] ${w.q.slice(0, 70)}`, any = /State four|\b[Tt]wo (?:benefits|advantages|differences|ways)|Justify each choice/.test(w.q);   // more points than marks: any of them count
    if (any) assert.ok(w.markScheme.length >= w.marks, name); else assert.equal(w.markScheme.length, w.marks, name);
    const right = mark(w, w.model);
    assert.equal(right.score, w.marks, `${name}\nmissed: ${w.markScheme.filter((p, k) => !right.hits[k]).join(' | ')} (${right.flag})`);
    const bad = WRONG[t][i] ?? wrongTable(w), r = mark(w, bad);
    assert.ok(r.score <= w.marks / 3, `${name}\na wrong answer got ${r.score}/${w.marks}: ${w.markScheme.filter((p, k) => r.hits[k]).join(' | ')}`);
  });
});

test('pseudocode model answers run and give the right output', () => {
  let n = 0;
  for (const { w, name } of all) for (const c of w.test || []) {
    n++;
    let code = w.model; if (c.upTo) code = code.slice(0, code.indexOf(c.upTo) + c.upTo.length);
    let out; try { out = go((c.before ? c.before + '\n' : '') + code, { inputs: c.inputs, files: c.files && { ...c.files } }); } catch (e) { assert.fail(`${name}: ${e.message}`); }
    if (c.match) for (let seed = 1; seed <= 40; seed++) assert.match(go(code, { seed }).join('\n'), c.match, name);
    else assert.deepEqual(out, c.out, name);
  }
  assert.ok(n >= 14, `${n} runs`);
});

test('trace tables match a run of the code', () => {
  for (const { w, name } of all.filter(x => x.w.probe)) {
    const p = w.probe, code = (p.before ? p.before + '\n' : '') + w.code;
    if (p.out) assert.deepEqual(go(code, { inputs: p.inputs }), [p.out], name);
    if (!p.at) continue;
    const probed = code.replace(new RegExp(`^(\\s*)${p.at}`, 'm'), `OUTPUT "@", ${p.cols.join(', "|", ')}\n$&`);
    const rows = go(probed, { inputs: p.inputs }).filter(s => s[0] === '@').map(s => s.slice(1).split('|'));
    assert.equal(rows.length, w.table.rows.length, name);
    rows.forEach((r, i) => r.forEach((v, k) => assert.equal(trueCell(w, i, w.table.head.indexOf(p.cols[k])), v, `${name}, row ${i + 1}, ${p.cols[k]}`)));
    const points = w.markScheme.join('\n');
    if (p.byRow) rows.forEach((r, i) => assert.ok(points.includes(`Row “${i + 1}”: ${r.join(', ')}`), name));
    else p.cols.forEach((c, k) => assert.ok(points.includes(`${c} column: ${rows.map(r => r[k]).join(', ')}`), `${name}: ${c}`));
  }
});

test('expressions, the bubble sort passes and the corrected and completed algorithms are right', () => {
  for (const { w, name } of all.filter(x => x.w.evaluate)) w.table.rows.forEach(([expr], i) => {
    assert.deepEqual(go(`${typeof w.evaluate === 'string' ? w.evaluate + '\n' : ''}OUTPUT ${expr}`), [trueCell(w, i, 1)], `${name}: ${expr}`);
  });
  const sort = all.find(x => /^A bubble sort puts/.test(x.w.q)).w, list = [7, 3, 9, 2, 5];
  sort.table.rows.forEach((_, i) => {
    for (let k = 0; k < list.length - 1; k++) if (list[k] > list[k + 1]) [list[k], list[k + 1]] = [list[k + 1], list[k]];
    assert.ok(sort.markScheme[i].endsWith(list.join(', ')));
  });
  const fix = all.find(x => /until the user types "sesame"/.test(x.w.q)).w, lines = fix.code.split('\n').map(l => l.slice(3));
  for (const p of fix.markScheme) { const [, n, code] = /^Line (\d+): .*: ([^:]+)$/.exec(p); lines[n - 1] = code; }
  assert.deepEqual(go(lines.join('\n'), { inputs: ['a', 'b', 'sesame'] }).at(-1), '3');
  const gaps = all.find(x => /Four parts have been left out/.test(x.w.q)).w;
  let code = gaps.code; gaps.table.rows.forEach(([n], i) => { code = code.replace(`…${n}…`, trueCell(gaps, i, 1)); });
  const heights = Array.from({ length: 25 }, (_, i) => 140 + i), tall = heights.filter(h => h > 150);
  assert.deepEqual(go(code, { inputs: heights.map(String) }), ['Average: ' + tall.reduce((a, b) => a + b) / tall.length]);
});

test('truth tables and circuits match their expressions', () => {
  let n = 0;
  for (const { w, name } of all) {
    for (const c of [w.circuit, w.modelCircuit].filter(Boolean)) assert.match(circuitSvg(c), /^<svg[^>]+aria-label="Logic circuit with inputs/, name);
    const text = w.expr || w.circuit; if (!text || !w.table) continue;
    n++;
    const tree = parse(splitExpr(text)[1]), names = w.table.head.slice(0, w.expr ? 3 : inputsOf(tree).length), out = splitExpr(text)[0];
    w.table.rows.forEach((r, i) => { const env = Object.fromEntries(names.map((v, k) => [v, Number(r[k])])); assert.equal(Number(trueCell(w, i, w.table.head.indexOf(out))), value(tree, env), `${name}, row ${i + 1}`);
      if (w.table.head.includes('P') && w.circuit) { assert.equal(Number(trueCell(w, i, 3)), value(tree.in[0], env)); assert.equal(Number(trueCell(w, i, 4)), value(tree.in[1], env)); } });
  }
  assert.equal(n, 5);
  const gates = all.find(x => /^Each row of the table gives the outputs of one logic gate/.test(x.w.q)).w;
  gates.table.rows.forEach(([bits], i) => assert.equal(['00', '01', '10', '11'].map(p => value(parse(`A ${trueCell(gates, i, 1)} B`), { A: +p[0], B: +p[1] })).join(', '), bits));
  const given = all.find(x => /uses one NOT gate and one AND gate/.test(x.w.q)).w;
  given.table.rows.forEach(([a, b, x]) => assert.equal(value(parse('A AND (NOT B)'), { A: +a, B: +b }), +x));
});

test('SQL model answers give the output the mark scheme says', async t => {
  let sqlite; try { sqlite = await import('node:sqlite'); } catch { return t.skip('this version of Node has no SQLite'); }
  for (const { w, name } of all.filter(x => x.w.sql)) {
    const db = new sqlite.DatabaseSync(':memory:'), { head, rows } = w.data, num = rows.every(r => 1) && head.map((_, k) => rows.every(r => /^[\d.]+$/.test(r[k])));
    db.exec(`CREATE TABLE ${w.sql.name} (${head.map((h, k) => `${h} ${num[k] ? 'REAL' : 'TEXT'}`).join(', ')})`);
    for (const r of rows) db.exec(`INSERT INTO ${w.sql.name} VALUES (${r.map((v, k) => num[k] || /^(TRUE|FALSE)$/.test(v) ? v : `'${v}'`).join(', ')})`);
    const ask = s => db.prepare(s.replace(/= (TRUE|FALSE)/g, (m, v) => `= '${v === 'TRUE' ? 1 : 0}'`)).all().map(r => Object.values(r));
    if (w.sql.queries) for (const [s, v] of w.sql.queries) { assert.ok(w.q.includes(s)); assert.deepEqual(ask(s), [[v]], name); }
    else assert.deepEqual(ask(w.sql.run ? w.code : w.model.split('\n\n')[0]), w.sql.rows, name);
  }
});

test('conversions and calculations are right', () => {
  assert.equal(0x3FA, 1018); assert.equal((0x3FA).toString(2).padStart(12, '0'), '001111111010');
  const sum = 0b01101101 + 0b10110110; assert.equal(sum, 291); assert.equal(sum.toString(2), '100100011'); assert.equal((sum & 255).toString(2).padStart(8, '0'), '00100011');
  assert.equal(0b11110110 - 256, -10); assert.equal(0b00010110, 22);
  assert.equal((0b00010110 << 2).toString(2).padStart(8, '0'), '01011000'); assert.equal(((22 << 4) & 255).toString(2).padStart(8, '0'), '01100000');
  const runs = 'WWWWWWBBBWWWWRRRRR'.match(/(.)\1*/g); assert.equal(runs.map(r => r.length + r[0]).join(' '), '6W 3B 4W 5R'); assert.equal(runs.join('').length, 18); assert.equal(runs.length * 2, 8);
  assert.equal(32 * 1024 / 8, 4096);
  const check = s => 11 - [...s].reduce((a, d, i) => a + d * (5 - i), 0) % 11; assert.equal(check('3718'), 4); assert.equal(check('3781'), 8);
  // the parity block: one row and one column have an odd number of 1s
  const rows = MORE[2].find(w => /parity block/.test(w.q)).table.rows.map(r => r.slice(1).map(Number)), odd = a => a.reduce((x, y) => x + y) % 2;
  assert.deepEqual(rows.map(odd), [0, 0, 1, 0, 0]); assert.deepEqual(rows[0].map((_, k) => odd(rows.map(r => r[k]))), [0, 0, 0, 0, 1, 0, 0, 0]);
  rows[2][4] ^= 1; assert.equal(rows[2].join(''), '11000011');
});
