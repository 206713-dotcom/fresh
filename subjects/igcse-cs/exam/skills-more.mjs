// More original questions for the Exam desk's banks, added after the first ones (questions.mjs, skills.mjs).
// tests/cs-exam-desk.test.mjs runs every algorithm and query and compares it with the answer given here.
import { inputsOf, parse, value } from '../circuit.js';

// [title, prompt, code, output, explanation], or code and output null and a worked solution to write
export const moreDrills = [
  ['DIV and MOD', 'What is output when the input is 385?', 'INPUT Minutes\nHours ← DIV(Minutes, 60)\nLeft ← MOD(Minutes, 60)\nOUTPUT Hours * 100 + Left', '625', 'DIV(385, 60) = 6 and MOD(385, 60) = 25, so the output is 6 × 100 + 25 = 625.'],
  ['Strings', 'What is output?', 'Word ← "computer"\nPart ← SUBSTRING(Word, 4, 3)\nOUTPUT UCASE(Part), LENGTH(Word) - LENGTH(Part)', 'PUT5', 'SUBSTRING starts at the 4th character and takes 3: "put". UCASE gives PUT, and 8 − 3 = 5.'],
  ['Nested loops', 'What is output?', 'Count ← 0\nFOR Outer ← 1 TO 4\n    FOR Inner ← Outer TO 4\n        Count ← Count + 1\n    NEXT Inner\nNEXT Outer\nOUTPUT Count', '10', 'The inner loop runs 4, then 3, then 2, then 1 times: 4 + 3 + 2 + 1 = 10.'],
  ['A pre-condition loop', 'What is output when the input is 3?', 'INPUT Number\nWHILE Number < 50 DO\n    Number ← Number * 2\nENDWHILE\nOUTPUT Number', '96', 'Number goes 3, 6, 12, 24, 48, 96. The condition is tested before each pass, and 48 is still less than 50, so it doubles once more.'],
  ['CASE', 'What is output when the inputs are "B" and 4?', 'INPUT Size\nINPUT Number\nCASE OF Size\n    "A" : Cost ← 5\n    "B" : Cost ← 7\n    OTHERWISE Cost ← 10\nENDCASE\nIF Number > 3 THEN\n    Cost ← Cost - 2\nENDIF\nOUTPUT Cost * Number', '20', 'Size "B" sets Cost to 7. Number is greater than 3, so Cost becomes 5, and 5 × 4 = 20.'],
  ['Procedures and parameters', 'What is output?', 'PROCEDURE Show(First : INTEGER, Second : INTEGER)\n    IF First > Second THEN\n        OUTPUT First - Second\n    ELSE\n        OUTPUT First + Second\n    ENDIF\nENDPROCEDURE\n\nCALL Show(4, 9)', '13', 'First is 4 and Second is 9. 4 is not greater than 9, so the ELSE part outputs 4 + 9 = 13.'],
  ['Writing a function', 'Write a function called Largest that takes three integers as parameters and returns the largest. Then write the statement that outputs the largest of 12, 40 and 27 by calling it.', null, null, 'FUNCTION Largest(A : INTEGER, B : INTEGER, C : INTEGER) RETURNS INTEGER\n    DECLARE Highest : INTEGER\n    Highest ← A\n    IF B > Highest THEN\n        Highest ← B\n    ENDIF\n    IF C > Highest THEN\n        Highest ← C\n    ENDIF\n    RETURN Highest\nENDFUNCTION\n\nOUTPUT Largest(12, 40, 27)'],
  ['Writing a validation check', 'Write pseudocode that inputs a time as hours and minutes on the 24-hour clock. Ask again until the hours are from 0 to 23 and the minutes are from 0 to 59. Then output the number of minutes since midnight.', null, null, 'DECLARE Hours, Minutes : INTEGER\nREPEAT\n    OUTPUT "Enter the hours, 0 to 23"\n    INPUT Hours\nUNTIL Hours >= 0 AND Hours <= 23\nREPEAT\n    OUTPUT "Enter the minutes, 0 to 59"\n    INPUT Minutes\nUNTIL Minutes >= 0 AND Minutes <= 59\nOUTPUT "Minutes since midnight: ", Hours * 60 + Minutes'],
];

// the first column is given; the student fills in the others, as they stand at the end of each pass
export const moreTraces = [
  ['Repeated remainders', 'The inputs are 84 and 36. Record the values at the end of each pass.', 'INPUT A\nINPUT B\nWHILE B <> 0 DO\n    R ← MOD(A, B)\n    A ← B\n    B ← R\nENDWHILE\nOUTPUT A', ['Pass', 'R', 'A', 'B'], [[1, 12, 36, 12], [2, 0, 12, 0]], 'MOD(84, 36) = 12 and MOD(36, 12) = 0. The output is 12, the highest common factor of 84 and 36.'],
  ['Denary to binary', 'The input is 22. Record the values at the end of each pass.', 'INPUT Number\nResult ← 0\nPlace ← 1\nREPEAT\n    Bit ← MOD(Number, 2)\n    Result ← Result + Bit * Place\n    Place ← Place * 10\n    Number ← DIV(Number, 2)\nUNTIL Number = 0\nOUTPUT Result', ['Pass', 'Bit', 'Result', 'Number'], [[1, 0, 0, 11], [2, 1, 10, 5], [3, 1, 110, 2], [4, 0, 110, 1], [5, 1, 10110, 0]], 'Each pass finds the next bit from the right. The output is 10110, which is 22 in binary.'],
  ['Largest and second largest', 'For Values[1:5] = [6, 9, 4, 11, 10], record the values at the end of each iteration.', 'First ← 0\nSecond ← 0\nFOR I ← 1 TO 5\n    IF Values[I] > First THEN\n        Second ← First\n        First ← Values[I]\n    ELSE\n        IF Values[I] > Second THEN\n            Second ← Values[I]\n        ENDIF\n    ENDIF\nNEXT I\nOUTPUT First, " ", Second', ['I', 'First', 'Second'], [[1, 6, 0], [2, 9, 6], [3, 9, 6], [4, 11, 9], [5, 11, 10]], 'A new largest value pushes the old one into Second. 10 is not greater than 11, but it is greater than 9, so only Second changes. The output is 11 10.'],
  ['Searching a sorted list', 'For Values[1:7] = [3, 8, 15, 21, 30, 42, 57], the input is 42. Record the values at the end of each pass.', 'INPUT Target\nLow ← 1\nHigh ← 7\nREPEAT\n    Middle ← DIV(Low + High, 2)\n    IF Values[Middle] < Target THEN\n        Low ← Middle + 1\n    ELSE\n        High ← Middle\n    ENDIF\nUNTIL Low = High\nOUTPUT Low', ['Pass', 'Middle', 'Low', 'High'], [[1, 4, 5, 7], [2, 6, 5, 6], [3, 5, 6, 6]], 'Each pass keeps only the half that can hold 42. The output is 6, its position in the array.'],
  ['Counting in a string', 'The input is "BANANA". Record the values at the end of each iteration.', 'INPUT Word\nMatches ← 0\nFOR I ← 1 TO LENGTH(Word)\n    Letter ← SUBSTRING(Word, I, 1)\n    IF Letter = "A" THEN\n        Matches ← Matches + 1\n    ENDIF\nNEXT I\nOUTPUT Matches', ['I', 'Letter', 'Matches'], [[1, 'B', 0], [2, 'A', 1], [3, 'N', 1], [4, 'A', 2], [5, 'N', 2], [6, 'A', 3]], 'Matches goes up only when Letter is "A". The output is 3.'],
];

// a truth table with a drawn circuit: X and Y are the outputs of the first gates, Q is the output of the circuit
function circuit(title, prompt, steps, whole, explanation) {
  const head = inputsOf(parse(whole)).sort(), rows = [];
  for (let r = 0; r < 2 ** head.length; r++) {
    const env = Object.fromEntries(head.map((v, i) => [v, (r >> (head.length - 1 - i)) & 1]));
    for (const [name, expr] of steps) env[name] = value(parse(expr), env);
    rows.push(Object.values(env));
  }
  return [title, prompt, steps.map(s => s.join(' = ')).join('\n'), [...head, ...steps.map(s => s[0])], rows, explanation, 'Q = ' + whole];
}
export const moreTruths = [
  circuit('NAND, NOT and OR', 'X is the output of the NAND gate and Y is the output of the NOT gate. Complete columns X and Y, then output Q.', [['X', 'A NAND B'], ['Y', 'NOT C'], ['Q', 'X OR Y']], '(A NAND B) OR (NOT C)', 'Q is 0 in only one row: X = 0 needs A = 1 and B = 1, and Y = 0 needs C = 1.'),
  circuit('NOR, AND and XOR', 'Input B goes to two gates. X is the output of the NOR gate and Y is the output of the AND gate. Complete columns X and Y, then output Q.', [['X', 'A NOR B'], ['Y', 'B AND C'], ['Q', 'X XOR Y']], '(A NOR B) XOR (B AND C)', 'X needs B = 0 and Y needs B = 1, so X and Y are never both 1. Q is 1 when either of them is 1.'),
  circuit('Three gates in a row', 'X is the output of the NOT gate and Y is the output of the AND gate. Complete columns X and Y, then output Q.', [['X', 'NOT B'], ['Y', 'A AND X'], ['Q', 'Y NOR C']], '(A AND (NOT B)) NOR C', 'Q is 0 whenever C = 1. When C = 0, Q is the opposite of Y.'),
  circuit('XOR, NOT and NAND', 'X is the output of the XOR gate and Y is the output of the NOT gate. Complete columns X and Y, then output Q.', [['X', 'A XOR B'], ['Y', 'NOT C'], ['Q', 'X NAND Y']], '(A XOR B) NAND (NOT C)', 'Q is 0 only when X and Y are both 1: A and B are different and C = 0.'),
  circuit('A shop alarm', 'An alarm sounds (Q = 1) if the door is open (A = 1) while the system is on (B = 1), or if the panic button is pressed (C = 1). X is the output of the AND gate. Complete column X, then output Q.', [['X', 'A AND B'], ['Q', 'X OR C']], '(A AND B) OR C', 'The panic button works even when the system is off, so Q = 1 in every row with C = 1. The only other row with Q = 1 is A = 1, B = 1, C = 0.'),
];

const MEMBERS = { name: 'Members', head: ['MemberID', 'Surname', 'Level', 'Age', 'Paid'] };
const members = [['M01', 'Tan', 'Junior', 12, 'TRUE'], ['M02', 'Silva', 'Senior', 34, 'FALSE'], ['M03', 'Okoro', 'Junior', 15, 'FALSE'], ['M04', 'Lee', 'Senior', 41, 'TRUE'], ['M05', 'Khan', 'Junior', 14, 'FALSE'], ['M06', 'Novak', 'Senior', 29, 'FALSE']];
const ROOMS = { name: 'Rooms', head: ['RoomNo', 'Type', 'Beds', 'Price', 'Free'] };
const rooms = [[101, 'Single', 1, 180, 'TRUE'], [102, 'Family', 4, 420, 'TRUE'], [103, 'Double', 2, 260, 'FALSE'], [201, 'Double', 2, 275, 'TRUE'], [202, 'Family', 5, 480, 'FALSE'], [203, 'Single', 1, 195, 'TRUE']];
// [title, prompt, query, headers, rows, data, {the table's name and fields}]
export const moreSql = [
  ['A Boolean field', 'Return the Surname and Age of every junior member who has not paid. Put the youngest first.', "SELECT Surname, Age\nFROM Members\nWHERE Level = 'Junior' AND Paid = FALSE\nORDER BY Age ASC;", ['Surname', 'Age'], [['Khan', 14], ['Okoro', 15]], members, MEMBERS],
  ['Adding up a field', 'Find the total number of beds in the rooms that are free.', 'SELECT SUM(Beds)\nFROM Rooms\nWHERE Free = TRUE;', ['SUM(Beds)'], [[8]], rooms, ROOMS],
  ['A range of values', 'Return the RoomNo, Type and Price of every room that costs from 190 to 300 inclusive. Put the most expensive first.', 'SELECT RoomNo, Type, Price\nFROM Rooms\nWHERE Price >= 190 AND Price <= 300\nORDER BY Price DESC;', ['RoomNo', 'Type', 'Price'], [[201, 'Double', 275], [103, 'Double', 260], [203, 'Single', 195]], rooms, ROOMS],
  ['AND with OR', 'Return the RoomNo and Type of every free room that is a double or a family room. Think about where brackets are needed.', "SELECT RoomNo, Type\nFROM Rooms\nWHERE Free = TRUE AND (Type = 'Double' OR Type = 'Family');", ['RoomNo', 'Type'], [[102, 'Family'], [201, 'Double']], rooms, ROOMS],
  ['Counting with a condition', 'Count the senior members who are over 30.', "SELECT COUNT(MemberID)\nFROM Members\nWHERE Level = 'Senior' AND Age > 30;", ['COUNT(MemberID)'], [[2]], members, MEMBERS],
];
