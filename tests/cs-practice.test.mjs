import assert from 'node:assert/strict';
import test from 'node:test';
import { banks, writtenBank, writtenMarks } from '../subjects/igcse-cs/exam/bank.mjs';
import { practiceSections } from '../subjects/igcse-cs/exam/view.mjs';

test('each exam practice bank has 4,000 distinct questions', () => {
  assert.deepEqual(Object.keys(practiceSections).sort(), [...Object.keys(banks), 'written'].sort());
  for (const [name, bank] of [...Object.entries(banks), ...writtenMarks.map(marks => [marks, writtenBank(marks)])]) {
    const keys = new Set();
    assert.equal(bank.length, 4000);
    assert.equal(bank.get(0), bank.originals[0]);
    for (let i = 0; i < bank.length; i++) {
      const item = bank.get(i);
      const key = Array.isArray(item) ? JSON.stringify(name === 'sql' ? [item[1], item[5]] : item.slice(1, 3)) : item.prompt;
      keys.add(key);
      if (item.criteria) {
        assert.equal(item.criteria.reduce((sum, [, cap]) => sum + cap, 0), item.marks);
        assert.ok(item.prompt && item.model && item.id);
      }
      if (name === 'scenario' && i >= bank.originals.length) assert.ok(item.python);
      if (name === 'trace-tables' || name === 'truth-tables') {
        assert.ok(item[4].every(row => row.length === item[3].length));
      }
    }
    assert.equal(keys.size, bank.length, String(name));
  }
});
