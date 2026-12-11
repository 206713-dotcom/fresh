import { drills, scenarios, writtenQuestions } from './questions.mjs';
import { tables, flowcharts, sql } from './skills.mjs';
import { generatedDrill, generatedScenario, generatedWritten, generatedTrace, generatedTruth, generatedFlowchart, generatedSql } from './generated.mjs';

function bank(originals, generate) {
  return {
    originals,
    length: 4000,
    get(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.length) throw new RangeError('Unknown question number.');
      return index < originals.length ? originals[index] : generate(index - originals.length);
    },
  };
}

export const writtenMarks = [...new Set(writtenQuestions.map(task => task.marks))].sort((a, b) => a - b);
export function writtenBank(marks) {
  return bank(writtenQuestions.filter(task => task.marks === marks), index => generatedWritten(index, marks));
}

export const banks = {
  pseudocode: bank(drills, generatedDrill),
  scenario: bank(scenarios, generatedScenario),
  'trace-tables': bank(tables['trace-tables'], generatedTrace),
  flowcharts: bank(flowcharts, generatedFlowchart),
  'truth-tables': bank(tables['truth-tables'], generatedTruth),
  sql: bank(sql, generatedSql),
};
