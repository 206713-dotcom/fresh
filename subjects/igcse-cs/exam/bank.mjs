import { drills, scenarios, writtenQuestions } from './questions.mjs';
import { tables, flowcharts, sql } from './skills.mjs';
import { moreScenarios } from './scenarios-more.mjs';
import { moreDrills, moreSql, moreTraces, moreTruths } from './skills-more.mjs?v=2';
import { generatedDrill, generatedScenario, generatedWritten, generatedTrace, generatedTruth, generatedFlowchart, generatedSql } from './generated.mjs';

// `more` are originals added later. Drafts are saved by slot: the numbers the first originals and the generated questions
// had before are kept, so what a student has already written stays with its question.
function bank(first, generate, more = []) {
  const originals = [...first, ...more];
  return {
    originals,
    length: 4000,
    slot: index => index < first.length ? index : index < originals.length ? 'more-' + (index - first.length + 1) : index - more.length,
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
  pseudocode: bank(drills, generatedDrill, moreDrills),
  scenario: bank(scenarios, generatedScenario, moreScenarios),
  'trace-tables': bank(tables['trace-tables'], generatedTrace, moreTraces),
  flowcharts: bank(flowcharts, generatedFlowchart),
  'truth-tables': bank(tables['truth-tables'], generatedTruth, moreTruths),
  sql: bank(sql, generatedSql, moreSql),
};
